import fs from 'node:fs';
import path from 'node:path';

const sourcePath = 'src/data/catalogue-research.ts';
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

function arrayStringField(object, field) {
  const match = object.match(new RegExp('(?:^|[,\\s])' + field + '\\s*:\\s*\\[([^\\]]*)\\]', 's'));
  if (!match) return [];
  return [...match[1].matchAll(/["']([^"']+)["']/g)].map(item => item[1].trim()).filter(Boolean);
}

function normalise(value) {
  return plainText(value).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();
}

function commonsLicence(metadata) {
  const shortName = plainText(metadata.LicenseShortName?.value);
  const terms = plainText(metadata.UsageTerms?.value);
  const combined = (shortName + ' ' + terms).toLowerCase();
  if (/\bcc0\b|public domain|no known copyright restrictions|pd-old|pd-us/.test(combined)) return shortName || 'Public domain (Commons metadata)';
  if (/\bcc by-sa(?:\s|$|-)/.test(combined)) return shortName || 'CC BY-SA (Commons metadata)';
  if (/\bcc by(?:\s|$|-)/.test(combined)) return shortName || 'CC BY (Commons metadata)';
  return '';
}
function commonsSearchTerms(record) {
  const values = [record.scientificName, record.commonName, ...arrayStringField(record.rawObject || '', 'aliases')];
  return [...new Set(values.map(value => String(value || '').replace(/\\s*\\([^)]*\\)\\s*/g, ' ').replace(/\\s+/g, ' ').trim()).filter(value => value.length >= 6 && !/\\b(sp|spp|unresolved|provisional)\\b/i.test(value)))].slice(0, 5);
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
    imageStatus: stringField(object, 'imageStatus'),
    rawObject: object
  };
}

async function fetchJson(url, attempt = 0) {
  let response;
  // Keep requests gentle for public biodiversity APIs; this script runs across many taxa.
  await delay(1500);
  try {
    response = await fetch(url, {
      headers: { 'User-Agent': 'AquariumAdventures/1.0 (catalogue image discovery; contact via GitHub repository)' },
      signal: AbortSignal.timeout(12000)
    });
  } catch (error) {
    if (attempt >= 2) throw error;
    await delay(2000 * (attempt + 1));
    return fetchJson(url, attempt + 1);
  }
  if (response.status === 429 || response.status >= 500) {
    if (attempt >= 2) throw new Error('Image source API returned ' + response.status);
    const retryHeader = response.headers.get('retry-after') || '';
    const retrySeconds = Number(retryHeader);
    const retryDateMs = Date.parse(retryHeader) - Date.now();
    const retryMs = Number.isFinite(retrySeconds) && retrySeconds > 0
      ? retrySeconds * 1000
      : (Number.isFinite(retryDateMs) && retryDateMs > 0 ? retryDateMs : 15000 * (attempt + 1));
    await delay(Math.min(Math.max(retryMs, 15000), 120000));
    return fetchJson(url, attempt + 1);
  }
  if (!response.ok) throw new Error('Image source API returned ' + response.status + ' for ' + url);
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
    .replace(/\s+/g, ' ')
    .trim();
}

async function findCommonsCandidate(record) {
  const scientificName = queryScientificName(record.scientificName);
  const terms = [...new Set([
    scientificName,
    record.commonName,
    ...arrayStringField(record.rawObject || '', 'aliases')
  ].map(value => String(value || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(value => value.length >= 4 && !/\b(sp|spp|unresolved|provisional)\b/i.test(value)))].slice(0, 5);
  const pagesByTitle = new Map();

  // Commons' generator search does not reliably interpret a quoted OR expression.
  // Search each name independently, then retrieve metadata for the combined result set.
  for (const term of terms) {
    const url = new URL('https://commons.wikimedia.org/w/api.php');
    url.searchParams.set('action', 'query');
    url.searchParams.set('list', 'search');
    url.searchParams.set('srsearch', 'filetype:bitmap "' + term.replace(/"/g, '') + '"');
    url.searchParams.set('srnamespace', '6');
    url.searchParams.set('srlimit', '8');
    url.searchParams.set('format', 'json');
    url.searchParams.set('formatversion', '2');
    const payload = await fetchJson(url);
    summary.commonsQueries++;
    for (const item of payload.query?.search || []) {
      if (item.title && !pagesByTitle.has(item.title)) pagesByTitle.set(item.title, item);
    }
    await delay(200);
  }

  const titles = [...pagesByTitle.keys()].slice(0, 50);
  if (!titles.length) return null;
  const infoUrl = new URL('https://commons.wikimedia.org/w/api.php');
  infoUrl.searchParams.set('action', 'query');
  infoUrl.searchParams.set('titles', titles.join('|'));
  infoUrl.searchParams.set('prop', 'imageinfo');
  infoUrl.searchParams.set('iiprop', 'url|mime|extmetadata');
  infoUrl.searchParams.set('iiurlwidth', '1000');
  infoUrl.searchParams.set('format', 'json');
  infoUrl.searchParams.set('formatversion', '2');
  const infoPayload = await fetchJson(infoUrl);
  const ranked = [];

  for (const page of infoPayload.query?.pages || []) {
    const info = page.imageinfo?.[0];
    if (!info || !/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
    const metadata = info.extmetadata || {};
    const searchable = normalise(page.title + ' ' + plainText(metadata.ImageDescription?.value));
    if (/\b(map|distribution|range chart|diagram|sketch|drawing|illustration|x ray|skeleton|logo|icon)\b/i.test(searchable)) continue;
    const licence = commonsLicence(metadata);
    if (!licence) continue;
    const exactScientificMatch = Boolean(scientificName && searchable.includes(normalise(scientificName)));
    const commonTerms = [record.commonName, ...arrayStringField(record.rawObject || '', 'aliases')]
      .map(normalise).filter(value => value.length >= 4);
    const commonNameMatch = commonTerms.some(value => searchable.includes(value));
    if (!exactScientificMatch && !commonNameMatch) continue;
    ranked.push({ page, info, metadata, licence, rank: exactScientificMatch ? 3 : 2, exactScientificMatch });
  }

  ranked.sort((a, b) => b.rank - a.rank || a.page.title.localeCompare(b.page.title));
  const selected = ranked[0];
  if (!selected) return null;
  const artist = plainText(selected.metadata.Artist?.value);
  const credit = plainText(selected.metadata.Credit?.value);
  const fileName = selected.page.title.replace(/^File:/, '').replace(/ /g, '_');
  return {
    imageUrl: selected.info.thumburl || selected.info.url,
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(fileName),
    imageCredit: artist || credit || 'Wikimedia Commons contributor; attribution needs confirmation',
    imageLicense: selected.licence,
    imageStatus: 'needs_review',
    imageMatchType: selected.exactScientificMatch ? 'exact' : 'lookalike',
    imageTargetId: record.id,
    imageTargetScientificName: record.scientificName,
    imageReviewedAt: new Date().toISOString().slice(0, 10),
    imageNotes: selected.exactScientificMatch
      ? 'Scientific-name match found through an individual Wikimedia Commons file search. Licence metadata was present; human visual identity review is still required.'
      : 'Provisional common-name or alias match. Treat as a lookalike candidate only and confirm the species visually before use.'
  };
}

async function findINaturalistCandidate(record) {
  const scientificName = queryScientificName(record.scientificName);
  const taxaUrl = new URL('https://api.inaturalist.org/v1/taxa');
  taxaUrl.searchParams.set('q', scientificName);
  taxaUrl.searchParams.set('rank', 'species');
  taxaUrl.searchParams.set('is_active', 'true');
  taxaUrl.searchParams.set('per_page', '10');
  const taxaPayload = await fetchJson(taxaUrl);
  const taxon = (taxaPayload.results || []).find(item =>
    normalise(item.name) === normalise(scientificName) && item.rank === 'species' && item.is_active !== false
  );
  if (!taxon?.id) return null;

  const observationsUrl = new URL('https://api.inaturalist.org/v1/observations');
  observationsUrl.searchParams.set('taxon_id', String(taxon.id));
  observationsUrl.searchParams.set('photos', 'true');
  observationsUrl.searchParams.set('quality_grade', 'research');
  observationsUrl.searchParams.set('photo_license', 'cc0,cc-by,cc-by-sa');
  observationsUrl.searchParams.set('photo_licensed', 'true');
  observationsUrl.searchParams.set('per_page', '40');
  observationsUrl.searchParams.set('order_by', 'created_at');
  observationsUrl.searchParams.set('order', 'desc');
  const observationsPayload = await fetchJson(observationsUrl);
  for (const observation of observationsPayload.results || []) {
    if (Number(observation.taxon?.id) !== Number(taxon.id)) continue;
    const photo = (observation.photos || []).find(allowedPhoto);
    if (photo) return makeCandidate(observation, photo, record);
  }
  return null;
}

const candidates = extractObjects(source).map(parseCandidate).filter(record => record.id && record.scientificName && record.category);
const discoveryPool = candidates;
const eligible = discoveryPool.filter(record =>
  ['Fish', 'Snails and molluscs', 'Crustaceans'].includes(record.category) &&
  !record.imageUrl &&
  !['rejected_identity', 'not_reusable'].includes(record.imageStatus) &&
  Boolean(queryScientificName(record.scientificName)) &&
  !existing[record.id]
);

const summary = {
  researchRecordsScanned: candidates.length,
  eligible: eligible.length,
  attached: 0,
  noLicensedObservation: 0,
  commonsQueries: 0,
  commonsAttached: 0,
  commonsNoMatch: 0,
  skippedUnresolvedOrAlreadyCovered: discoveryPool.length - eligible.length,
  errors: []
};
let nextIndex = 0;
async function processRecord(record, index) {
  let inaturalistCandidate = null;
  try {
    inaturalistCandidate = await findINaturalistCandidate(record);
  } catch (error) {
    summary.errors.push({ id: record.id, source: 'iNaturalist', message: String(error?.message || error) });
  }
  if (inaturalistCandidate) {
    existing[record.id] = inaturalistCandidate;
    summary.attached++;
  } else {
    summary.noLicensedObservation++;
    try {
      const commonsCandidate = await findCommonsCandidate(record);
      if (commonsCandidate) {
        existing[record.id] = commonsCandidate;
        summary.commonsAttached++;
      } else {
        summary.commonsNoMatch++;
      }
    } catch (error) {
      summary.errors.push({ id: record.id, source: 'Wikimedia Commons', message: String(error?.message || error) });
    }
  }
  console.log('Processed ' + (index + 1) + '/' + eligible.length + ' (' + record.commonName + '); attached ' + (summary.attached + summary.commonsAttached));
}
const concurrency = 1;
await Promise.all(Array.from({ length: Math.min(concurrency, eligible.length) }, async () => {
  while (nextIndex < eligible.length) {
    const index = nextIndex++;
    await processRecord(eligible[index], index);
  }
}));

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(existing, null, 2) + '\n');
fs.mkdirSync(reportDir, { recursive: true });
const date = new Date().toISOString().slice(0, 10);
const report = [
  '# Automated aquarium image discovery',
  '',
  '**Run date:** ' + date,
  '**Sources:** iNaturalist public API and Wikimedia Commons API.',
  '**Photo licences requested:** CC0, CC BY, CC BY-SA.',
  '',
  '## Results',
  '',
  '- Catalogue research records scanned: ' + summary.researchRecordsScanned,
  '- Records eligible for this pass: ' + summary.eligible,
  '- New image candidates attached to the ID-keyed JSON registry: ' + summary.attached,
  '- No licensed exact-taxon iNaturalist observation returned: ' + summary.noLicensedObservation,
  '- Wikimedia Commons individual name searches completed: ' + summary.commonsQueries,
  '- Commons candidates attached for human review: ' + summary.commonsAttached,
  '- No matching reusable Commons image found: ' + summary.commonsNoMatch,
  '- Skipped (already has image/candidate, excluded status, or unresolved/non-binomial identity): ' + summary.skippedUnresolvedOrAlreadyCovered,
  '- API errors: ' + summary.errors.length,
  '',
  'iNaturalist now resolves the accepted species taxon first and searches licensed research-grade observations by taxon ID. If none is found, Wikimedia Commons searches scientific names, common names and aliases individually. All new candidates remain needs_review; lookalikes are labelled and existing or user-approved images are never overwritten.',
  '',
  summary.errors.length ? '## API errors\n\n' + summary.errors.map(error => '- `' + error.id + '`: ' + error.message).join('\n') : '## API errors\n\nNone.'
].join('\n') + '\n';
fs.writeFileSync(path.join(reportDir, 'automated-inaturalist-discovery-' + date + '.md'), report);
console.log(JSON.stringify(summary, null, 2));
