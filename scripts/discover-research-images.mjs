import fs from 'node:fs';
import path from 'node:path';

const sourcePath = 'src/data/catalogue-research.ts';
const base44SourcePath = 'src/data/base44-source-export.json';
const outputPath = 'src/data/research-image-candidates.json';
const reportDir = 'research/catalogue/image-search';
const source = fs.readFileSync(sourcePath, 'utf8');
const existing = fs.existsSync(outputPath) ? JSON.parse(fs.readFileSync(outputPath, 'utf8')) : {};
const allowedLicences = new Set(['cc0', 'cc-by', 'cc-by-sa']);
const licenceLabels = {
  cc0: 'CC0 1.0',
  'cc-by': 'CC BY (version recorded by iNaturalist)',
  'cc-by-sa': 'CC BY-SA (version recorded by iNaturalist)'
};
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function extractObjects(text) {
  const marker = 'const CATALOGUE_RESEARCH_CANDIDATES_BASE';
  const markerIndex = text.indexOf(marker);
  const arrayAssignment = text.indexOf('= [', markerIndex);
  const arrayStart = arrayAssignment < 0 ? -1 : arrayAssignment + 2;
  if (markerIndex < 0 || arrayStart < 0) throw new Error('Could not locate catalogue research array');
  const objects = [];
  let braceDepth = 0;
  let start = -1;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let i = arrayStart + 1; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (lineComment) { if (ch === '\n') lineComment = false; continue; }
    if (blockComment) { if (ch === '*' && next === '/') { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') {
      if (braceDepth === 0) start = i;
      braceDepth++;
      continue;
    }
    if (ch === '}') {
      braceDepth--;
      if (braceDepth === 0 && start >= 0) {
        objects.push(text.slice(start, i + 1));
        start = -1;
      }
      continue;
    }
    if (ch === ']' && braceDepth === 0) break;
  }
  return objects;
}

function stringField(object, field) {
  const pattern = /(?:^|[,\s])"?([A-Za-z]+)"?\s*:\s*(?:"([^"]*)"|'([^']*)')/gs;
  let value = '';
  for (const match of object.matchAll(pattern)) {
    if (match[1] === field) value = match[2] ?? match[3] ?? '';
  }
  return value.replace(/\\(['"\\])/g, '$1');
}

function queryScientificName(value) {
  const match = String(value || '').match(/^([A-Z][a-z-]+) ([a-z][a-z-]+)/);
  if (!match || ['sp', 'spp', 'cf', 'aff', 'nr'].includes(match[2].toLowerCase())) return '';
  const remainder = String(value).slice(match[0].length);
  if (/\b(complex|provisional|unresolved|cf\.|aff\.|sp\.|spp\.|sensu)\b/i.test(remainder) || /\//.test(remainder)) return '';
  return match[1] + ' ' + match[2];
}

function parseCandidate(object) {
  return {
    id: stringField(object, 'id'),
    commonName: stringField(object, 'commonName'),
    scientificName: stringField(object, 'scientificName'),
    category: stringField(object, 'category'),
    imageUrl: stringField(object, 'imageUrl'),
    imageStatus: stringField(object, 'imageStatus')
  };
}

async function fetchJson(url, attempt = 0) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'AquariumAdventures/1.0 (catalogue image discovery; contact via GitHub repository)' }
  });
  if (response.status === 429 || response.status >= 500) {
    if (attempt >= 5) throw new Error('iNaturalist API returned ' + response.status);
    const retryAfter = Number(response.headers.get('retry-after') || 0);
    await delay(Math.max(retryAfter * 1000, 1500 * (attempt + 1)));
    return fetchJson(url, attempt + 1);
  }
  if (!response.ok) throw new Error('iNaturalist API returned ' + response.status + ' for ' + url);
  return response.json();
}

function allowedPhoto(photo) {
  return photo && allowedLicences.has(String(photo.license_code || '').toLowerCase()) && photo.url;
}

function makeCandidate(observation, photo, record) {
  const code = String(photo.license_code).toLowerCase();
  const imageUrl = String(photo.url).replace(/\/(square|small|thumb)\./, '/medium.');
  const credit = photo.attribution || (observation.user?.login ? '© ' + observation.user.login : 'iNaturalist observer; attribution needs confirmation');
  return {
    imageUrl,
    imageSourceUrl: 'https://www.inaturalist.org/observations/' + observation.id,
    imageCredit: credit,
    imageLicense: licenceLabels[code],
    imageStatus: 'needs_review',
    imageReviewedAt: new Date().toISOString().slice(0, 10),
    imageNotes: 'Retrieved automatically from an iNaturalist research-grade observation. Exact returned observation taxon: ' + String(observation.taxon?.name || record.scientificName) + '. Photo licence code: ' + code + '. Review the visible specimen against the species diagnosis before promoting to cleared.'
  };
}


function plainText(value) {
  return String(value || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\\s+/g, ' ')
    .trim();
}

async function findCommonsCandidate(record) {
  const scientificName = queryScientificName(record.scientificName);
  if (!scientificName) return null;
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrsearch', 'filetype:bitmap "' + scientificName + '"');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrlimit', '8');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|extmetadata');
  url.searchParams.set('iiurlwidth', '900');
  url.searchParams.set('format', 'json');
  const payload = await fetchJson(url);
  const pages = Object.values(payload.query?.pages || {});
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info || !/^image\\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
    const title = String(page.title || '');
    const metadata = info.extmetadata || {};
    const description = plainText(metadata.ImageDescription?.value);
    const searchable = (title + ' ' + description).toLowerCase();
    if (!searchable.includes(scientificName.toLowerCase())) continue;
    if (/\\b(map|distribution|range|chart|diagram|sketch|drawing|illustration|x-ray|skeleton)\\b/i.test(title)) continue;
    const license = plainText(metadata.LicenseShortName?.value);
    if (!/^(CC0 1\\.0|CC BY(?:-SA)?(?: \\d+(?:\\.\\d+)?)?|Public domain(?:\\s|$))/i.test(license)) continue;
    const artist = plainText(metadata.Artist?.value);
    const credit = plainText(metadata.Credit?.value);
    const fileName = title.replace(/^File:/, '').replace(/ /g, '_');
    return {
      imageUrl: info.thumburl || info.url,
      imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(fileName),
      imageCredit: artist || credit || 'Wikimedia Commons contributor; attribution needs confirmation',
      imageLicense: license,
      imageStatus: 'needs_review',
      imageReviewedAt: new Date().toISOString().slice(0, 10),
      imageNotes: 'Discovered through Wikimedia Commons API using the exact scientific name in the file title or description. Licence metadata was present; visual specimen identity and attribution formatting still require human review before clearance.'
    };
  }
  return null;
}

const candidates = extractObjects(source).map(parseCandidate).filter(record => record.id && record.scientificName && record.category);
const base44Source = JSON.parse(fs.readFileSync(base44SourcePath, 'utf8'));
const importedRows = base44Source.CatalogueEntry || [];
const importedCrustaceans = importedRows
  .filter(row => {
    const identity = [row.display_name, row.scientific_name, row.subgroup, row.category].join(' ').toLowerCase();
    const isCrustacean = ['shrimp', 'crayfish', 'crab'].includes(String(row.category || '').toLowerCase()) ||
      (['freshwater_invertebrate', 'other_invertebrate'].includes(String(row.category || '').toLowerCase()) &&
        /shrimp|prawn|crayfish|crab|crustacean/.test(identity));
    return isCrustacean && row.catalogue_status !== 'excluded' && !row.image_url;
  })
  .map(row => ({
    id: 'base44-' + row.id,
    commonName: String(row.display_name || 'Unresolved crustacean'),
    scientificName: String(row.scientific_name || ''),
    category: 'Crustaceans',
    imageUrl: '',
    imageStatus: ''
  }));
const fishSourceCategories = new Set(['freshwater_fish', 'brackish_fish', 'brackish_marine_fish', 'marine_fish']);
const importedFish = importedRows
  .filter(row =>
    fishSourceCategories.has(String(row.category || '').toLowerCase()) &&
    row.catalogue_status !== 'excluded' &&
    !row.image_url
  )
  .map(row => ({
    id: 'base44-' + row.id,
    commonName: String(row.display_name || 'Unresolved fish'),
    scientificName: String(row.scientific_name || ''),
    category: 'Fish',
    imageUrl: '',
    imageStatus: ''
  }));
const discoveryPool = [...candidates, ...importedCrustaceans, ...importedFish];
const eligible = discoveryPool.filter(record =>
  ['Fish', 'Snails and molluscs', 'Crustaceans'].includes(record.category) &&
  !record.imageUrl &&
  !['rejected_identity', 'not_reusable'].includes(record.imageStatus) &&
  Boolean(queryScientificName(record.scientificName)) &&
  !existing[record.id]
);

const summary = {
  researchRecordsScanned: candidates.length,
  importedFishScanned: importedFish.length,
  importedCrustaceansScanned: importedCrustaceans.length,
  eligible: eligible.length,
  attached: 0,
  noLicensedObservation: 0,
  commonsAttached: 0,
  commonsNoMatch: 0,
  skippedUnresolvedOrAlreadyCovered: discoveryPool.length - eligible.length,
  errors: []
};
for (let index = 0; index < eligible.length; index++) {
  const record = eligible[index];
  try {
    const url = new URL('https://api.inaturalist.org/v1/observations');
    const queryName = queryScientificName(record.scientificName);
    url.searchParams.set('taxon_name', queryName);
    url.searchParams.set('photos', 'true');
    url.searchParams.set('quality_grade', 'research');
    url.searchParams.set('photo_license', 'cc0,cc-by,cc-by-sa');
    url.searchParams.set('per_page', '5');
    url.searchParams.set('order_by', 'observed_on');
    url.searchParams.set('order', 'desc');
    const payload = await fetchJson(url);
    let selected = null;
    for (const observation of payload.results || []) {
      if (String(observation.taxon?.name || '').toLowerCase() !== queryName.toLowerCase()) continue;
      const photo = (observation.photos || []).find(allowedPhoto);
      if (photo) { selected = { observation, photo }; break; }
    }
    if (selected) {
      existing[record.id] = makeCandidate(selected.observation, selected.photo, record);
      summary.attached++;
    } else {
      summary.noLicensedObservation++;
      const commonsCandidate = await findCommonsCandidate(record);
      if (commonsCandidate) {
        existing[record.id] = commonsCandidate;
        summary.commonsAttached++;
      } else {
        summary.commonsNoMatch++;
      }
    }
  } catch (error) {
    summary.errors.push({ id: record.id, message: String(error?.message || error) });
  }
  if ((index + 1) % 25 === 0) {
    console.log('Processed ' + (index + 1) + '/' + eligible.length + '; attached ' + summary.attached);
  }
  await delay(850);
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(existing, null, 2) + '\n');
fs.mkdirSync(reportDir, { recursive: true });
const date = new Date().toISOString().slice(0, 10);
const report = [
  '# Automated iNaturalist image discovery',
  '',
  '**Run date:** ' + date,
  '**Source:** iNaturalist public API; research-grade observations only.',
  '**Photo licences requested:** CC0, CC BY, CC BY-SA.',
  '',
  '## Results',
  '',
  '- Catalogue research records scanned: ' + summary.researchRecordsScanned,
  '- Imported fish records without an image scanned: ' + summary.importedFishScanned,
  '- Imported crustacean records without an image scanned: ' + summary.importedCrustaceansScanned,
  '- Records eligible for this pass: ' + summary.eligible,
  '- New image candidates attached to the ID-keyed JSON registry: ' + summary.attached,
  '- No licensed exact-taxon iNaturalist observation returned: ' + summary.noLicensedObservation,
  '- Commons exact-name image candidates attached for human review: ' + summary.commonsAttached,
  '- No matching reusable Commons image found: ' + summary.commonsNoMatch,
  '- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): ' + summary.skippedUnresolvedOrAlreadyCovered,
  '- API errors: ' + summary.errors.length,
  '',
  'Every result is stored as `needs_review`, with the original iNaturalist observation URL, attribution, and photo licence. No result is automatically promoted to `cleared`.',
  '',
  summary.errors.length ? '## API errors\n\n' + summary.errors.map(error => '- `' + error.id + '`: ' + error.message).join('\n') : '## API errors\n\nNone.'
].join('\n') + '\n';
fs.writeFileSync(path.join(reportDir, 'automated-inaturalist-discovery-' + date + '.md'), report);
console.log(JSON.stringify(summary, null, 2));
