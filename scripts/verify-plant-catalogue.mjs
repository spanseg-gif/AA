import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import { chromium } from 'playwright';

const sourcePath = 'src/data/plant-catalogue.ts';
const source = fs.readFileSync(sourcePath, 'utf8');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(js, sandbox, { timeout: 10000 });
const batches = Object.entries(sandbox.exports)
  .filter(([name, value]) => /^FRESHWATER_PLANT_BATCH_\d+$/.test(name) && Array.isArray(value))
  .sort(([a], [b]) => a.localeCompare(b));
if (!batches.length) throw new Error('No freshwater plant catalogue batches were exported.');

const records = batches.flatMap(([, rows]) => rows);
const ids = records.map(record => record.id);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
const withImages = records.filter(record => typeof record.imageUrl === 'string' && record.imageUrl.trim());
const withoutImages = records.filter(record => !record.imageUrl);
const imageUrls = withImages.map(record => record.imageUrl);
const duplicateUrls = [...new Set(imageUrls.filter((url, index) => imageUrls.indexOf(url) !== index))];
const baselinePath = process.env.BASELINE_PATH || '/tmp/aa-verification-baseline.json';
const reportPath = process.env.REPORT_PATH || '/tmp/aa-verification-report.json';
const nextBaselinePath = process.env.NEXT_BASELINE_PATH || '/tmp/aa-verification-baseline.next.json';
let baseline = null;
if (fs.existsSync(baselinePath)) {
  try { baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8')); }
  catch { throw new Error('Previous deployment inventory exists but cannot be read; refusing to reset it.'); }
}

const failures = [];
if (duplicateIds.length) failures.push(`Duplicate plant record IDs: ${[...new Set(duplicateIds)].join(', ')}`);
if (duplicateUrls.length) failures.push(`Duplicate image assignments: ${duplicateUrls.join(', ')}`);
if (baseline) {
  const previousIds = new Set(baseline.recordIds || []);
  const currentIds = new Set(ids);
  const removedIds = [...previousIds].filter(id => !currentIds.has(id));
  const previousImageIds = new Set(baseline.imageRecordIds || []);
  const currentImageIds = new Set(withImages.map(record => record.id));
  const lostImageIds = [...previousImageIds].filter(id => !currentImageIds.has(id));
  const previousRecords = baseline.recordsById || {};
  const changedRecords = Object.keys(previousRecords).filter(id => currentIds.has(id) &&
    JSON.stringify(previousRecords[id]) !== JSON.stringify(records.find(record => record.id === id)));
  const destructiveChanges = changedRecords.filter(id => {
    const before = previousRecords[id];
    const after = records.find(record => record.id === id);
    return (before.imageUrl && !after.imageUrl) ||
      Object.entries(before).some(([key, value]) =>
        value !== undefined && value !== null && value !== '' &&
        (after[key] === undefined || after[key] === null || after[key] === '' ||
         (Array.isArray(value) && value.length > 0 && Array.isArray(after[key]) && after[key].length === 0)));
  });
  if (records.length < Number(baseline.totalPlantRecords || 0)) failures.push(`Plant record count decreased from ${baseline.totalPlantRecords} to ${records.length}.`);
  if (withImages.length < Number(baseline.recordsWithImages || 0)) failures.push(`Image coverage decreased from ${baseline.recordsWithImages} to ${withImages.length}.`);
  if (removedIds.length) failures.push(`Previously tracked plant records disappeared: ${removedIds.join(', ')}`);
  if (lostImageIds.length) failures.push(`Previously assigned plant images disappeared: ${lostImageIds.join(', ')}`);
  if (destructiveChanges.length) failures.push(`Existing plant records lost previously populated fields: ${destructiveChanges.join(', ')}`);
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await fn(items[index], index);
    }
  }));
  return results;
}
const urlResults = await mapLimit(withImages, 8, async record => {
  try {
    const response = await fetch(record.imageUrl, {
      redirect: 'follow',
      signal: AbortSignal.timeout(25000),
      headers: { 'user-agent': 'AquariumAdventures deployment verification' },
    });
    const contentType = response.headers.get('content-type') || '';
    const ok = response.ok && contentType.toLowerCase().startsWith('image/');
    return { id: record.id, commonName: record.commonName, url: record.imageUrl, ok, status: response.status, contentType, finalUrl: response.url };
  } catch (error) {
    return { id: record.id, commonName: record.commonName, url: record.imageUrl, ok: false, error: String(error) };
  }
});
const workingUrls = urlResults.filter(item => item.ok);
const brokenUrls = urlResults.filter(item => !item.ok);
if (brokenUrls.length) failures.push(`${brokenUrls.length} assigned image URL(s) failed HTTP/image-content verification.`);

const site = process.env.AA_SITE_URL || 'https://spanseg-gif.github.io/AA/';
let browserResult = { checked: false, renderedImageCount: 0, renderedRecordIds: [], detail: 'Browser check not completed.' };
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  await page.goto(site, { waitUntil: 'networkidle', timeout: 60000 });
  // Open the Plants area if it is reachable through a visible navigation control.
  const plantsControl = page.getByRole('button', { name: /plants/i }).first();
  if (await plantsControl.count()) {
    try { await plantsControl.click({ timeout: 7000 }); } catch { /* may be a heading rather than a control */ }
  }
  await page.waitForTimeout(2500);
  // Trigger lazy-loaded catalogue images while preserving the real published page.
  await page.evaluate(async () => {
    const images = [...document.images];
    for (const img of images) {
      img.loading = 'eager';
      img.scrollIntoView({ block: 'center' });
      await new Promise(resolve => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(4000);
  const imageState = await page.evaluate(() => [...document.images].map(img => ({
    src: img.currentSrc || img.src,
    complete: img.complete,
    naturalWidth: img.naturalWidth,
    naturalHeight: img.naturalHeight,
    alt: img.alt,
  })));
  const urlToId = new Map(withImages.map(record => [new URL(record.imageUrl, site).href, record.id]));
  const rendered = imageState.filter(img => img.complete && img.naturalWidth > 0 && urlToId.has(new URL(img.src, site).href));
  const renderedIds = [...new Set(rendered.map(img => urlToId.get(new URL(img.src, site).href)))];
  browserResult = {
    checked: true,
    renderedImageCount: renderedIds.length,
    renderedRecordIds: renderedIds,
    totalImageElements: imageState.length,
    detail: `Published page loaded; ${renderedIds.length} catalogue-assigned images were observed as successfully rendered in the DOM.`,
  };
  if (!renderedIds.length) failures.push('No catalogue-assigned plant image was confirmed rendered in the published application.');
} catch (error) {
  browserResult = { checked: false, renderedImageCount: 0, renderedRecordIds: [], detail: String(error) };
  failures.push(`Published-app browser image-render check incomplete: ${String(error)}`);
} finally {
  if (browser) await browser.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  site,
  catalogueSource: sourcePath,
  totalPlantRecords: records.length,
  recordsWithImages: withImages.length,
  recordsWithoutImages: withoutImages.length,
  workingImageUrls: workingUrls.length,
  workingImageDetails: workingUrls,
  brokenOrMissingImageUrls: brokenUrls.length,
  renderedImages: browserResult.renderedImageCount,
  duplicateRecordIds: [...new Set(duplicateIds)],
  duplicateImageAssignments: duplicateUrls,
  missingImageRecordIds: withoutImages.map(record => record.id),
  brokenImageDetails: brokenUrls,
  browserCheck: browserResult,
  changedExistingRecords: baseline ? (baseline.recordsById ? Object.keys(baseline.recordsById).filter(id => ids.includes(id) && JSON.stringify(baseline.recordsById[id]) !== JSON.stringify(records.find(record => record.id === id))) : []) : [],
  destructiveRecordChanges: baseline ? (baseline.recordsById ? Object.keys(baseline.recordsById).filter(id => ids.includes(id) && baseline.recordsById[id].imageUrl && !records.find(record => record.id === id).imageUrl) : []) : [],
  previousDeployment: baseline ? {
    totalPlantRecords: baseline.totalPlantRecords,
    recordsWithImages: baseline.recordsWithImages,
    recordsWithoutImages: baseline.recordsWithoutImages,
    deltaPlantRecords: records.length - baseline.totalPlantRecords,
    deltaRecordsWithImages: withImages.length - baseline.recordsWithImages,
    deltaRecordsWithoutImages: withoutImages.length - baseline.recordsWithoutImages,
  } : null,
  baselineInitialized: !baseline,\n  baselineType: baseline?.baselineSourceCommit ? 'initial source snapshot (not a verified prior live deployment)' : 'previous successful deployment inventory',
  failures,
  status: failures.length ? 'FAILED' : 'PASSED',
};
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exit(1);

// Only advance the baseline after every required check passes.
fs.writeFileSync(nextBaselinePath, JSON.stringify({
  generatedAt: report.generatedAt,
  totalPlantRecords: records.length,
  recordsWithImages: withImages.length,
  recordsWithoutImages: withoutImages.length,
  recordIds: ids,
  imageRecordIds: withImages.map(record => record.id),
  imageUrlsByRecordId: Object.fromEntries(withImages.map(record => [record.id, record.imageUrl])),
  recordsById: Object.fromEntries(records.map(record => [record.id, record])),
}, null, 2) + '\n');
