import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { chromium } from 'playwright';

const files = {
  fish: 'src/data/fish-preview.ts',
  research: 'src/data/catalogue-research.ts',
  plants: 'src/data/plant-catalogue.ts',
  profiles: 'src/data/catalogue-profiles.ts',
};
const failures = [];
const warnings = [];
const read = p => fs.readFileSync(p, 'utf8');
const sourceFiles = Object.fromEntries(Object.entries(files).map(([k,p]) => [k, ts.createSourceFile(p, read(p), ts.ScriptTarget.Latest, true)]));
if (Object.values(sourceFiles).some(f => f.parseDiagnostics.length)) throw new Error('Catalogue TypeScript contains parse errors.');

function propertyName(node) {
  if (ts.isIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
  return undefined;
}
function literal(node) {
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  // Plant batches 3–17 store each record through makePlant({...}, batch).
  // Unwrap the source object so the verifier counts the real records instead of
  // silently dropping every helper-created plant from the inventory.
  if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'makePlant' && node.arguments[0]) return literal(node.arguments[0]);
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
  if (ts.isObjectLiteralExpression(node)) {
    const out = {};
    for (const p of node.properties) {
      if (!ts.isPropertyAssignment(p)) continue;
      const key = propertyName(p.name);
      if (key) out[key] = literal(p.initializer);
    }
    return out;
  }
  return undefined;
}
function findInitializer(sf, name) {
  let found;
  const visit = n => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === name) found = n.initializer;
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return found;
}
function arrayExport(sf, name) {
  const init = findInitializer(sf, name);
  if (!init || !ts.isArrayLiteralExpression(init)) throw new Error('Expected literal array export: ' + name);
  return init.elements.map(literal).filter(Boolean);
}
function objectExport(sf, name) {
  const init = findInitializer(sf, name);
  if (!init || !ts.isObjectLiteralExpression(init)) throw new Error('Expected literal object export: ' + name);
  return literal(init);
}

const fish = arrayExport(sourceFiles.fish, 'FISH_PREVIEW_RECORDS');
const rawResearch = arrayExport(sourceFiles.research, 'CATALOGUE_RESEARCH_CANDIDATES_BASE');
const detailedProfiles = objectExport(sourceFiles.profiles, 'CATALOGUE_DETAILED_PROFILES');
// Match the app's merge order so image URLs, credits, licences and rights statuses
// stored in detailed profile records are included in the durable inventory.
const research = rawResearch.map(r => ({...r, ...(detailedProfiles[r.id] || {})}));
const plantBatches = [];
for (const statement of sourceFiles.plants.statements) {
  if (!ts.isVariableStatement(statement)) continue;
  for (const d of statement.declarationList.declarations) {
    if (ts.isIdentifier(d.name) && /^FRESHWATER_PLANT_BATCH_\d+$/.test(d.name.text) && d.initializer && ts.isArrayLiteralExpression(d.initializer)) {
      plantBatches.push({ name: d.name.text, records: d.initializer.elements.map(literal).filter(Boolean) });
    }
  }
}
if (!plantBatches.length) throw new Error('No plant catalogue batches found.');
const plantRecords = plantBatches.flatMap(b => b.records);
const profileIds = Object.keys(detailedProfiles);

const fishIds = new Set(fish.map(x => x.id));
const researchUnique = research.filter(x => !fishIds.has(x.id));
const freshwaterGroupNames = new Set(['Cichlids', 'Loaches', 'Puffers']);
const waterTypeAssignmentErrors = researchUnique
  .filter(r => r.category === 'Fish' && freshwaterGroupNames.has(r.subcategory))
  .filter(r => {
    const brackishTolerant = new Set(['dichotomyctere-nigroviridis', 'dichotomyctere-ocellatus', 'pseudetroplus-maculatus', 'etroplus-suratensis']);
    const expected = brackishTolerant.has(r.id) ? ['Freshwater', 'Brackish'] : ['Freshwater'];
    return JSON.stringify(r.waterTypes || []) !== JSON.stringify(expected);
  })
  .map(r => r.id + ': ' + JSON.stringify(r.waterTypes || []));
if (waterTypeAssignmentErrors.length) failures.push('Incorrect water-type assignments in Cichlids/Loaches/Puffers: ' + waterTypeAssignmentErrors.join('; '));
const categories = {
  fish: { label: 'Fish', records: fish.map(r => ({...r, category: 'Fish', recordType: 'fish-preview'})) },
  shrimp: { label: 'Shrimp', records: [] },
  snails: { label: 'Snails and molluscs', records: [] },
  otherInvertebrates: { label: 'Other invertebrates', records: [] },
  plants: { label: 'Plants', records: plantRecords.map(r => ({...r, category: 'Plants', recordType: 'plant-research'})) },
  uncategorised: { label: 'Uncategorised organism candidates', records: [] },
};
for (const r of researchUnique) {
  const cat = String(r.category || '').toLowerCase();
  const sub = String(r.subcategory || '').toLowerCase();
  const label = String(r.commonName || '').toLowerCase();
  const item = {...r, recordType: 'research-candidate'};
  if (cat.includes('snail') || cat.includes('mollusc')) categories.snails.records.push(item);
  else if (cat.includes('crustacean') && /(shrimp|prawn)/.test(sub + ' ' + label)) categories.shrimp.records.push(item);
  else if (cat.includes('crustacean') || cat.includes('invertebrate')) categories.otherInvertebrates.records.push(item);
  else if (cat.includes('fish')) categories.fish.records.push(item);
  else categories.uncategorised.records.push(item);
}
const allRecords = Object.values(categories).flatMap(c => c.records);
const ids = allRecords.map(r => r.id).filter(Boolean);
const duplicateIds = [...new Set(ids.filter((id,i) => ids.indexOf(id) !== i))];
if (duplicateIds.length) failures.push('Duplicate organism IDs: ' + duplicateIds.join(', '));

const profileIdSet = new Set(profileIds);
const imageRecordIds = [];
const imageUrls = [];
const categoryReport = {};
for (const [key, group] of Object.entries(categories)) {
  const records = group.records;
  const withImage = records.filter(r => typeof r.imageUrl === 'string' && /^https?:\/\//i.test(r.imageUrl));
  const missing = records.filter(r => !r.imageUrl);
  const rowIds = records.map(r => r.id);
  const duplicateCategoryIds = [...new Set(rowIds.filter((id,i) => rowIds.indexOf(id) !== i))];
  if (duplicateCategoryIds.length) failures.push('Duplicate IDs in ' + key + ': ' + duplicateCategoryIds.join(', '));
  const imageStatusCounts = records.reduce((counts, r) => {
    const status = r.imageStatus || (r.imageUrl ? 'status_missing' : 'no_image_assigned');
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, {});
  categoryReport[key] = {
    label: group.label,
    totalRecords: records.length,
    recordsWithImages: withImage.length,
    recordsWithoutImages: missing.length,
    imageCoveragePercent: records.length ? Math.round(withImage.length / records.length * 1000) / 10 : 0,
    imageStatusCounts,
    recordIds: rowIds.sort(),
    imageRecordIds: withImage.map(r => r.id).sort(),
    imageUrls: [...new Set(withImage.map(r => r.imageUrl))].sort(),
  };
  for (const r of withImage) { imageRecordIds.push(r.id); imageUrls.push(r.imageUrl); }
}
const duplicateImageUrls = [...new Set(imageUrls.filter((u,i) => imageUrls.indexOf(u) !== i))];
if (duplicateImageUrls.length) warnings.push('Image URLs assigned to multiple records: ' + duplicateImageUrls.length);
const missingImageCount = Object.values(categoryReport).reduce((n,c)=>n+c.recordsWithoutImages,0);

const report = {
  generatedAt: new Date().toISOString(),
  sourceCommit: process.env.GITHUB_SHA || 'local',
  baselineStatus: 'not-loaded',
  totals: {
    organismRecords: allRecords.length,
    fishPreviewRecords: fish.length,
    researchCandidates: researchUnique.length,
    repositoryDetailedDraftProfiles: profileIds.length,
    repositoryPublishedProfiles: allRecords.filter(r => /published/i.test(String(r.status || '')) && !/not yet published/i.test(String(r.status || ''))).length,
    externalDatabaseProfileRecords: 'not queried by this GitHub source inventory',
    plantRecords: plantRecords.length,
    imageAssignments: imageUrls.length,
    recordsWithoutImages: missingImageCount,
    imageRights: {
      cleared: allRecords.filter(r => r.imageStatus === 'cleared').length,
      needsReview: allRecords.filter(r => r.imageStatus === 'needs_review').length,
      permissionRequired: allRecords.filter(r => r.imageStatus === 'permission_required').length,
      notReusable: allRecords.filter(r => r.imageStatus === 'not_reusable').length,
      rejectedIdentity: allRecords.filter(r => r.imageStatus === 'rejected_identity').length,
      noMatchFound: allRecords.filter(r => r.imageStatus === 'no_match_found').length,
      assignedButStatusMissing: allRecords.filter(r => r.imageUrl && r.imageStatus !== 'cleared' && !r.imageStatus).length,
    },
  },
  categories: categoryReport,
  profileIds: profileIds.sort(),
  scopeNote: 'Counts describe records present in the GitHub source modules. Supabase/Base44 FishProfile or other live database rows are not queried here and must be reported separately; repository drafts and research candidates are never represented as database profiles.',
  duplicateImageUrls,
  imageChecks: { checked: 0, working: 0, broken: [], skipped: [] },
  liveRendering: { status: 'not-run', renderedCatalogueImages: 0, note: 'Will be measured against image elements rendered by the published app.' },
  warnings,
  failures,
};

const baselinePath = process.env.BASELINE_PATH || 'verification/catalogue-inventory-baseline.json';
const reportPath = process.env.REPORT_PATH || '/tmp/aa-catalogue-verification-report.json';
const nextPath = process.env.NEXT_BASELINE_PATH || '/tmp/aa-catalogue-inventory-baseline.next.json';
let baseline;
try { baseline = JSON.parse(read(baselinePath)); }
catch (e) { throw new Error('Catalogue baseline missing or unreadable; refusing to reset history: ' + e.message); }
const hasHistory = baseline?.version === 1 && baseline?.categories && Object.keys(baseline.categories).length > 0;
report.baselineStatus = hasHistory ? 'previous-successful-run' : 'initial-source-snapshot';
if (hasHistory) {
  for (const [key, previous] of Object.entries(baseline.categories)) {
    const current = categoryReport[key];
    if (!current) { failures.push('Previously tracked category missing: ' + key); continue; }
    const now = new Set(current.recordIds);
    const removed = (previous.recordIds || []).filter(id => !now.has(id));
    const previousImages = new Set(previous.imageRecordIds || []);
    const nowImages = new Set(current.imageRecordIds);
    const lostImages = [...previousImages].filter(id => !nowImages.has(id));
    if (removed.length) failures.push(key + ': records removed since last successful verification: ' + removed.join(', '));
    if (lostImages.length) failures.push(key + ': previous image assignments removed: ' + lostImages.join(', '));
    if (current.totalRecords < (previous.totalRecords || 0)) failures.push(key + ': total record count decreased from ' + previous.totalRecords + ' to ' + current.totalRecords);
  }
  const previousProfiles = new Set(baseline.profileIds || []);
  const currentProfiles = new Set(profileIds);
  const lostProfiles = [...previousProfiles].filter(id => !currentProfiles.has(id));
  if (lostProfiles.length) failures.push('Detailed draft profiles removed: ' + lostProfiles.join(', '));
}

// Validate every unique assigned image URL. Use modest concurrency and retry transient
// Wikimedia/CDN rate limits; a 429/503 is inconclusive, not proof that an image is broken.
const uniqueUrls = [...new Set(imageUrls)];
const concurrency = 2;
let cursor = 0;
const requestWithRetries = async (url, options) => {
  let response;
  for (let attempt = 0; attempt < 5; attempt++) {
    response = await fetch(url, {...options, redirect: 'follow', signal: AbortSignal.timeout(20000)});
    if (response.status !== 429 && response.status !== 503) return response;
    if (attempt < 4) {
      const retryAfter = Number(response.headers.get('retry-after'));
      const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(retryAfter * 1000, 30000)
        : Math.min(2000 * (2 ** attempt), 30000);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
  return response;
};
const checkWorker = async () => {
  while (cursor < uniqueUrls.length) {
    const url = uniqueUrls[cursor++];
    try {
      let response = await requestWithRetries(url, {method: 'HEAD'});
      if (!response.ok || !/^image\\//i.test(response.headers.get('content-type') || '')) {
        response = await requestWithRetries(url, {method: 'GET', headers: {Range: 'bytes=0-1023'}});
      }
      const type = response?.headers.get('content-type') || '';
      if (response && (response.status === 429 || response.status === 503)) {
        report.imageChecks.skipped.push({url,status:response.status,reason:'temporary host rate limit after exponential backoff; still unverified'});
      } else if (!response?.ok || !/^image\\//i.test(type)) {
        report.imageChecks.broken.push({url,status:response?.status ?? 'no-response',contentType:type});
      } else {
        report.imageChecks.working++;
      }
    } catch (e) { report.imageChecks.broken.push({url,error:String(e.message || e)}); }
    report.imageChecks.checked++;
  }
};
await Promise.all(Array.from({length:concurrency}, checkWorker));
if (report.imageChecks.skipped.length) warnings.push('Some image hosts rate-limited automated checks; these URLs remain unverified by this run.');
if (report.imageChecks.broken.length) failures.push('Broken or non-image URLs: ' + report.imageChecks.broken.length);

// Confirm that the published app renders at least the image URLs present on its currently loaded routes.
const siteUrl = process.env.AA_SITE_URL;
if (siteUrl) {
  let browser;
  try {
    browser = await chromium.launch({headless:true});
    const page = await browser.newPage();
    const invalidUrlErrors = [];
    const browserDiagnostics = { pageErrors: [], consoleErrors: [], failedRequests: [], initialUrl: siteUrl, finalUrl: '', title: '', rootHtml: '', bodyText: '' };
    page.on('pageerror', error => {
      browserDiagnostics.pageErrors.push(error.message);
      if (/invalid url|err_invalid_url/i.test(error.message)) invalidUrlErrors.push({source:'pageerror',message:error.message});
    });
    page.on('console', message => {
      if (message.type() === 'error') {
        browserDiagnostics.consoleErrors.push(message.text());
        if (/invalid url|err_invalid_url/i.test(message.text())) invalidUrlErrors.push({source:'console',message:message.text()});
      }
    });
    page.on('requestfailed', request => browserDiagnostics.failedRequests.push({url:request.url(),error:request.failure()?.errorText || 'unknown'}));
    await page.goto(siteUrl, {waitUntil:'networkidle', timeout:60000});
    await page.waitForTimeout(2500);
    browserDiagnostics.finalUrl = page.url();
    browserDiagnostics.title = await page.title();
    browserDiagnostics.rootHtml = (await page.locator('#root').innerHTML().catch(() => '')).slice(0,5000);
    browserDiagnostics.bodyText = (await page.locator('body').innerText().catch(() => '')).slice(0,3000);
    report.browserDiagnostics = browserDiagnostics;
    const assigned = new Set(uniqueUrls);
    const renderedCatalogueImageUrls = new Set();
    const collectRenderedCatalogueImages = async targetPage => {
      const rendered = await targetPage.locator('img').evaluateAll(nodes => nodes
        .filter(img => img.complete && img.naturalWidth > 0)
        .map(img => img.currentSrc || img.src));
      for (const url of rendered) if (assigned.has(url)) renderedCatalogueImageUrls.add(url);
    };
    // The home screen is a water-type launcher, not a catalogue listing. Catalogue
    // images are measured after real group and organism-detail navigation below.
    // Reproduce a real narrow Android-sized viewport and capture the first screen.
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mobilePage = await mobileContext.newPage();
    const mobileDiagnostics = {
      viewport: { width: 390, height: 844 },
      initialUrl: siteUrl + (siteUrl.includes('?') ? '&' : '?') + 'utm_source=chatgpt.com',
      finalUrl: '',
      title: '',
      pageErrors: [],
      consoleErrors: [],
      failedRequests: [],
      rootText: '',
      rootHtml: '',
      visibility: {},
      screenshot: '/tmp/aa-mobile-home.png',
    };
    mobilePage.on('pageerror', error => mobileDiagnostics.pageErrors.push(error.message));
    mobilePage.on('console', message => {
      if (message.type() === 'error') mobileDiagnostics.consoleErrors.push(message.text());
    });
    mobilePage.on('requestfailed', request => mobileDiagnostics.failedRequests.push({
      url: request.url(), error: request.failure()?.errorText || 'unknown',
    }));
    await mobilePage.goto(mobileDiagnostics.initialUrl, { waitUntil: 'networkidle', timeout: 60000 });
    await mobilePage.waitForTimeout(2500);
    mobileDiagnostics.finalUrl = mobilePage.url();
    mobileDiagnostics.title = await mobilePage.title();
    mobileDiagnostics.rootText = (await mobilePage.locator('#root').innerText().catch(() => '')).slice(0, 3000);
    mobileDiagnostics.rootHtml = (await mobilePage.locator('#root').innerHTML().catch(() => '')).slice(0, 2500);
    mobileDiagnostics.visibility = await mobilePage.evaluate(() => {
      const selectors = ['#root', '.app-shell', '.topbar', '.main-content', '.welcome', '.home-world-grid', '.home-world-card'];
      return Object.fromEntries(selectors.map(selector => {
        const el = document.querySelector(selector);
        if (!el) return [selector, { exists: false }];
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return [selector, {
          exists: true, display: style.display, visibility: style.visibility, opacity: style.opacity,
          width: Math.round(rect.width), height: Math.round(rect.height),
          text: (el.innerText || '').slice(0, 250),
        }];
      }));
    });
    await mobilePage.screenshot({ path: mobileDiagnostics.screenshot, fullPage: true });
    report.mobileBrowserDiagnostics = mobileDiagnostics;
    const mobileHomeVisible = await mobilePage.locator('.home-world-card').count() >= 3
      && await mobilePage.locator('.home-world-card').first().isVisible()
      && /Freshwater|Fresh Water/i.test(mobileDiagnostics.rootText)
      && /Marine/i.test(mobileDiagnostics.rootText)
      && /Brackish/i.test(mobileDiagnostics.rootText);
    report.mobileBrowserDiagnostics.homeVisible = mobileHomeVisible;
    if (!mobileHomeVisible) failures.push('Mobile viewport did not render all three primary water-type home cards.');
    if (mobileDiagnostics.pageErrors.length || mobileDiagnostics.failedRequests.length) {
      failures.push('Mobile browser reported runtime errors or failed requests.');
    }
    await mobileContext.close();

    const categoryNavigation = [];
    for (const group of ['Puffers','Loaches','Cichlids']) {
      // Start each group from a clean app state so one failed navigation cannot
      // contaminate the next category check.
      await page.goto(siteUrl, {waitUntil:'networkidle', timeout:60000});
      await page.locator('button.home-world-card.freshwater-world').click();
      await page.getByRole('button', {name:'Fish Freshwater fish groups', exact:true}).click();
      await page.locator('button.dashboard-tile').filter({has: page.locator('strong').getByText(group, {exact:true})}).click();
      await page.waitForTimeout(500);
      await page.waitForTimeout(800);
      await collectRenderedCatalogueImages(page);
      const heading = (await page.locator('.selection-title h2').first().textContent())?.trim() || '';
      const entries = await page.locator('.organism-card-open').count();
      let detailOpened = false;
      if (entries > 0) {
        await page.locator('.organism-card-open').first().click();
        await page.waitForTimeout(900);
        detailOpened = await page.locator('.organism-directory-card').count() > 0;
        await collectRenderedCatalogueImages(page);
      }
      const visibleError = await page.locator('body').innerText();
      if (/Invalid URL string|ERR_INVALID_URL/i.test(visibleError)) invalidUrlErrors.push({source:'visible-page',group,message:'Invalid URL string shown in page'});
      categoryNavigation.push({group,heading,entries,detailOpened,passed:heading.toLowerCase()===group.toLowerCase() && entries > 0 && detailOpened});
    }
    report.categoryNavigation = {checks:categoryNavigation,invalidUrlErrors};
    if (categoryNavigation.some(check => !check.passed)) failures.push('Fish category navigation failed for: ' + categoryNavigation.filter(check=>!check.passed).map(check=>check.group).join(', '));
    if (invalidUrlErrors.length) failures.push('Invalid URL errors detected while opening fish categories: ' + JSON.stringify(invalidUrlErrors));
    report.liveRendering = {
      status: renderedCatalogueImageUrls.size ? 'catalogue-images-rendered-on-tested-category-detail-routes' : 'no-assigned-catalogue-images-detected-on-tested-category-detail-routes',
      renderedCatalogueImages: renderedCatalogueImageUrls.size,
      renderedImageUrls: [...renderedCatalogueImageUrls].sort(),
      testedCategoryRoutes: categoryNavigation.map(check => check.group),
      note: 'Image rendering is measured after opening actual Puffers, Loaches and Cichlids catalogue routes and organism detail views. The water-type launcher is not treated as a catalogue listing.',
    };
    if (!renderedCatalogueImageUrls.size) warnings.push('No assigned catalogue image was detected on the tested category/detail routes; this is a rendering warning, not a homepage-only failure.');
  } catch (e) {
    report.liveRendering = {status:'failed-to-inspect',renderedCatalogueImages:0,error:String(e.message || e)};
    failures.push('Live rendering inspection failed: ' + String(e.message || e));
  } finally { if (browser) await browser.close(); }
}

report.failures = failures;
report.warnings = warnings;
fs.mkdirSync(path.dirname(reportPath), {recursive:true});
fs.writeFileSync(reportPath, JSON.stringify(report,null,2));
const nextBaseline = {
  version: 1,
  generatedAt: report.generatedAt,
  sourceCommit: report.sourceCommit,
  categories: categoryReport,
  profileIds: profileIds.sort(),
  totals: report.totals,
};
if (!failures.length) fs.writeFileSync(nextPath, JSON.stringify(nextBaseline,null,2));
console.log(JSON.stringify({totals:report.totals,categories:Object.fromEntries(Object.entries(categoryReport).map(([k,v])=>[k,{total:v.totalRecords,withImages:v.recordsWithImages,withoutImages:v.recordsWithoutImages}])),baselineStatus:report.baselineStatus,imageChecks:report.imageChecks,liveRendering:report.liveRendering,warnings,failures},null,2));
if (failures.length) process.exitCode = 1;
