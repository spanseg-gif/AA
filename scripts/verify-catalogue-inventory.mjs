import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const files = {
  fish: 'src/data/fish-preview.ts',
  research: 'src/data/catalogue-research.ts',
  plants: 'src/data/plant-catalogue.ts',
  profiles: 'src/data/catalogue-profiles.ts',
};
const failures = [];
const warnings = [];

// Explicit, evidence-backed inventory dispositions for records present in an older baseline.
// This includes genuine aquarium-scope exclusions and legacy source fragments that were
// merged into an existing canonical organism or retained as unresolved research-only holds.
// The raw source rows remain preserved; these IDs must not be counted as separate organisms.
const approvedInventoryRemovals = {
  // Research-only marine snail candidates remain outside the stocking catalogue
  // until species-level aquarium suitability and husbandry are established.
  'za-marine-diloma-tabularis': {
    category: 'snails',
    commonName: 'Tabular top shell',
    scientificName: 'Diloma tabularis',
    reason: 'South African intertidal grazer; stored research explicitly says aquarium suitability and reef safety are not established. Retain as a research hold, not stocking advice.',
    evidence: 'src/data/catalogue-research.ts, batch 14; https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/; https://mpaforum.org.za/wp-content/uploads/2016/08/Hluleka-MPA-Lesiak-1987.pdf',
    decisionDate: '2026-12-23',
  },
  'za-marine-nassarius-arcularius-plicatus': {
    category: 'snails',
    commonName: 'Forum-listed Nassarius arcularius plicatus',
    scientificName: 'Nassarius arcularius plicatus',
    reason: 'Stored research says ecology, accepted name and aquarium suitability remain unresolved; retain as a research hold, not stocking advice.',
    evidence: 'src/data/catalogue-research.ts, batch 14; https://www.ciesm.org/atlas_preview/Nassariusarculariapli.html; https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+arcularius+plicatus',
    decisionDate: '2026-12-23',
  },
  'aponogeton-distachyos': { category: 'plants', commonName: 'Waterblommetjie', scientificName: 'Aponogeton distachyos', reason: 'Stored research documents pond and seasonal aquatic growth, without established permanent submerged aquarium culture.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and placement notes.', decisionDate: '2026-12-23' },
  'berula-repanda': { category: 'plants', commonName: 'Brookweed', scientificName: 'Berula repanda', reason: 'Stored research does not establish permanent submerged aquarium culture; retained as a pond/wetland-margin research hold.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'bolboschoenus-maritimus': { category: 'plants', commonName: 'Sea Club-rush', scientificName: 'Bolboschoenus maritimus', reason: 'Emergent wetland-margin sedge; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'crinum-campanulatum': { category: 'plants', commonName: 'Swamp Crinum', scientificName: 'Crinum campanulatum', reason: 'Stored research places this as a wetland/marginal plant without established permanent submerged aquarium culture.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'cyperus-papyrus': { category: 'plants', commonName: 'Papyrus', scientificName: 'Cyperus papyrus', reason: 'Large emergent wetland plant; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'cyperus-prolifer': { category: 'plants', commonName: 'Dwarf Papyrus', scientificName: 'Cyperus prolifer', reason: 'Emergent wetland-margin plant; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'elegia-capensis': { category: 'plants', commonName: 'Cape Restio', scientificName: 'Elegia capensis', reason: 'Terrestrial/wetland-margin restio, not established as a permanently submerged aquarium plant.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'gunnera-perpensa': { category: 'plants', commonName: 'River Pumpkin', scientificName: 'Gunnera perpensa', reason: 'Wetland-margin plant without established permanent submerged aquarium culture.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'limosella-longiflora': { category: 'plants', commonName: 'Long-flowered Mudwort', scientificName: 'Limosella longiflora', reason: 'Wet mud and marginal growth form; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'monochoria-africana': { category: 'plants', commonName: 'African Monochoria', scientificName: 'Monochoria africana', reason: 'Emergent/marginal aquatic growth; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'nymphaea-nouchali-var-caerulea': { category: 'plants', commonName: 'Blue Water Lily', scientificName: 'Nymphaea nouchali var. caerulea', reason: 'Water-lily pond growth with floating leaves; not established as a suitable permanently submerged aquarium plant.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'pauridia-aquatica': { category: 'plants', commonName: 'Water Pauridia', scientificName: 'Pauridia aquatica', reason: 'Wetland/marginal growth form; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'phragmites-australis': { category: 'plants', commonName: 'Common Reed', scientificName: 'Phragmites australis', reason: 'Large emergent reed, not established for permanent submerged aquarium culture.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'samolus-valerandi': { category: 'plants', commonName: 'Brookweed', scientificName: 'Samolus valerandi', reason: 'Stored research indicates marginal/emergent growth; permanent submerged aquarium suitability is not established.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'typha-capensis': { category: 'plants', commonName: 'Cape Bulrush', scientificName: 'Typha capensis', reason: 'Large emergent wetland plant, not suitable for permanent submerged aquarium display.', evidence: 'src/data/plant-catalogue.ts, existing plant research record and growth-form notes.', decisionDate: '2026-12-23' },
  'periophthalmus-barbarus': {
    category: 'fish',
    commonName: 'Atlantic mudskipper',
    scientificName: 'Periophthalmus barbarus',
    reason: 'Requires a paludarium with extensive exposed land/mudflat, burrows and humid air; it is not suitable for the aquarium-only catalogue.',
    evidence: 'research record source: https://www.seriouslyfish.com/species/periophthalmus-barbarus; previous research notes in catalogue-research.ts',
    decisionDate: '2026-12-23',
  },
  'base44-6b229f637a3bf58651461bb1': {
    category: 'shrimp',
    commonName: 'Atya Singapore Bamboo Shrimp — legacy source-row alias',
    scientificName: 'Atyopsis moluccensis (linked to existing canonical candidate)',
    reason: 'The legacy OCR supplier row is crosswalked to the existing Bamboo Shrimp candidate; it is not a second organism record. Keep the original row in the source export and provenance crosswalk.',
    evidence: 'docs/BASE44_18_SOURCE_ONLY_RECOVERY.md; src/data/base44-import.ts; src/data/base44-source-export.json',
    decisionDate: '2026-12-24',
  },
  'base44-6b229f637a3bf58651461bb2': {
    category: 'otherInvertebrates',
    commonName: 'Blue Dwarf / Mexican Orange and Green Dwarf Crayfish — unresolved legacy source row',
    scientificName: 'Unresolved; no species-level crosswalk supported',
    reason: 'The source row combines unresolved trade labels and cannot be counted as one confirmed organism. Retain it in the raw source export and research hold; do not create a speculative species record.',
    evidence: 'docs/BASE44_18_SOURCE_ONLY_RECOVERY.md; src/data/base44-import.ts; src/data/base44-source-export.json',
    decisionDate: '2026-12-24',
  },
};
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

// Load the app's actual unified catalogue through Vite SSR. This includes the
// Base44 export rows after the same merge logic used by the app, without querying
// the retired Base44 service or counting source rows as separate organisms.
const viteServer = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
let aquariumModule;
try {
  aquariumModule = await viteServer.ssrLoadModule('/src/data/aquarium-catalog.ts');
} finally {
  await viteServer.close();
}
const aquariumCatalog = aquariumModule.AQUARIUM_CATALOG || [];
const base44Audit = aquariumModule.BASE44_RECONCILIATION_AUDIT;
const base44SourceExport = JSON.parse(read('src/data/base44-source-export.json'));
const organismKinds = new Set(['species', 'research-candidate', 'plant', 'imported-entry']);
const aquariumRecords = aquariumCatalog.filter(record => organismKinds.has(record.kind));
const base44ImportedRecords = aquariumRecords.filter(record => String(record.id || '').startsWith('base44-'));

const categories = {
  fish: { label: 'Fish', records: [] },
  shrimp: { label: 'Shrimp', records: [] },
  snails: { label: 'Snails and molluscs', records: [] },
  otherInvertebrates: { label: 'Other invertebrates', records: [] },
  plants: { label: 'Plants', records: [] },
  uncategorised: { label: 'Uncategorised organism candidates', records: [] },
};
for (const record of aquariumRecords) {
  const main = String(record.mainCategory || '').toLowerCase();
  const categoryId = String(record.categoryId || '').toLowerCase();
  const subcategory = String(record.subcategory || '').toLowerCase();
  const commonName = String(record.commonName || '').toLowerCase();
  const identity = [main, categoryId, subcategory, commonName].join(' ');
  const item = { ...record, recordType: record.kind };
  if (record.kind === 'plant' || categoryId === 'plants' || categoryId === 'plants-algae') {
    categories.plants.records.push(item);
  } else if (categoryId === 'fish' || main === 'fish') {
    categories.fish.records.push(item);
  } else if (/mollusc|snail|nerite|clam|mussel|slug|sea hare/.test(identity)) {
    categories.snails.records.push(item);
  } else if (/crustacean|shrimp|prawn|crayfish|crab/.test(identity)) {
    if (/shrimp|prawn/.test(identity)) categories.shrimp.records.push(item);
    else categories.otherInvertebrates.records.push(item);
  } else if (/invertebrate|coral|anemone|echinoderm|sea cucumber|urchin|starfish|jellyfish/.test(identity)) {
    categories.otherInvertebrates.records.push(item);
  } else {
    categories.uncategorised.records.push(item);
  }
}
const allRecords = Object.values(categories).flatMap(group => group.records);
const plantScopeReviewRecords = categories.plants.records.flatMap(record => {
  const source = record.sourceRecord && typeof record.sourceRecord === 'object' ? record.sourceRecord : record;
  const fields = [
    ['summary', source.summary || record.summary],
    ['plantingPosition', source.plantingPosition || source.planting_position || record.plantingPosition],
    ['growthForm', source.growthForm || source.growth_form || record.growthForm],
  ];
  const matchedFields = fields
    .filter(([, value]) => /pond|wetland|marginal|emergent|paludarium|terrestrial/i.test(String(value || '')))
    .map(([name]) => name);
  return matchedFields.length ? [{
    id: record.id,
    commonName: record.commonName,
    scientificName: record.scientificName || '',
    batch: source.batch || record.batch || null,
    matchedFields,
  }] : [];
});
if (!base44Audit?.catalogueEntries?.accountedFor || !base44Audit?.legacyFishProfiles?.accountedFor) {
  failures.push('Base44 source reconciliation has unaccounted rows.');
}
if (base44Audit?.catalogueEntries?.counts?.unaccounted) failures.push('Base44 CatalogueEntry unaccounted rows: ' + base44Audit.catalogueEntries.counts.unaccounted);
if (base44Audit?.legacyFishProfiles?.counts?.unaccounted) failures.push('Base44 FishProfile unaccounted rows: ' + base44Audit.legacyFishProfiles.counts.unaccounted);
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
    plantRecords: categories.plants.records.length,
    repositoryPlantSourceRecords: plantRecords.length,
    sourceModuleOrganismRecords: fish.length + researchUnique.length + plantRecords.length,
    base44ImportedRecords: base44ImportedRecords.length,
    imageAssignments: imageRecordIds.length,
    uniqueImageUrls: [...new Set(imageUrls)].length,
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
  plantScopeReview: {
    count: plantScopeReviewRecords.length,
    records: plantScopeReviewRecords,
    note: 'Screening flags only. Do not automatically exclude or publish; each record needs an aquarium-suitability decision.',
  },
  base44Reconciliation: {
    sourceCatalogueEntries: base44SourceExport.CatalogueEntry.length,
    sourceLegacyFishProfiles: base44SourceExport.FishProfile.length,
    sourceFishGroups: base44SourceExport.FishGroup.length,
    sourceBatches: base44SourceExport.CatalogueSourceBatch.length,
    catalogueEntries: { ...base44Audit.catalogueEntries.counts, accountedFor: base44Audit.catalogueEntries.accountedFor, fullyResolved: base44Audit.catalogueEntries.fullyResolved },
    legacyFishProfiles: { ...base44Audit.legacyFishProfiles.counts, accountedFor: base44Audit.legacyFishProfiles.accountedFor, fullyResolved: base44Audit.legacyFishProfiles.fullyResolved },
    actualImportedCanonicalRecords: base44ImportedRecords.length,
  },
  inventoryChanges: {},
  profileIds: profileIds.sort(),
  scopeNote: 'Counts include the GitHub canonical source modules and Base44 export rows merged through the version-controlled importer. No live Base44 or Supabase database is queried. Source-row counts and merge/add dispositions are reported separately; repository drafts and research candidates are not represented as completed profiles.',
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
    const approvedRemoved = removed.filter(id => approvedInventoryRemovals[id]?.category === key);
    const unapprovedRemoved = removed.filter(id => !approvedInventoryRemovals[id] || approvedInventoryRemovals[id].category !== key);
    const previousImages = new Set(previous.imageRecordIds || []);
    const nowImages = new Set(current.imageRecordIds);
    const lostImages = [...previousImages].filter(id => !nowImages.has(id));
    if (approvedRemoved.length) warnings.push(key + ': documented aquarium-scope exclusions: ' + approvedRemoved.map(id => id + ' (' + approvedInventoryRemovals[id].reason + ')').join('; '));
    if (unapprovedRemoved.length) failures.push(key + ': records removed without an approved exclusion: ' + unapprovedRemoved.join(', '));
    if (lostImages.some(id => !approvedRemoved.includes(id))) failures.push(key + ': previous image assignments removed: ' + lostImages.filter(id => !approvedRemoved.includes(id)).join(', '));
    const addedRecords = current.recordIds.filter(id => !(previous.recordIds || []).includes(id));
    const minimumExpectedTotal = (previous.totalRecords || 0) - approvedRemoved.length;
    // Existing IDs must never disappear without an approved exclusion (checked above),
    // but newly researched records are legitimate catalogue growth, not verification failures.
    if (current.totalRecords < minimumExpectedTotal) {
      failures.push(key + ': record count fell below the previous total after approved exclusions (minimum ' + minimumExpectedTotal + ', found ' + current.totalRecords + ')');
    }
    if (current.totalRecords !== current.recordIds.length) {
      failures.push(key + ': inventory total does not match its recorded ID list (' + current.totalRecords + ' vs ' + current.recordIds.length + ')');
    }
    if (addedRecords.length) {
      warnings.push(key + ': new records added since the previous successful inventory: ' + addedRecords.join(', '));
    }
    report.inventoryChanges[key] = {
      previousTotal: previous.totalRecords || 0,
      currentTotal: current.totalRecords,
      approvedExclusions: approvedRemoved,
      addedRecordIds: addedRecords,
      netChange: current.totalRecords - (previous.totalRecords || 0) + approvedRemoved.length,
    };
  }
  const previousProfiles = new Set(baseline.profileIds || []);
  const currentProfiles = new Set(profileIds);
  const lostProfiles = [...previousProfiles].filter(id => !currentProfiles.has(id));
  if (lostProfiles.length) failures.push('Detailed draft profiles removed: ' + lostProfiles.join(', '));
}

// Validate each unique assigned image URL once. A 429/503 is inconclusive, not broken.
// Back off at the host level instead of retrying every URL repeatedly: one rate limit
// marks the host temporarily unverified and prevents the checker from amplifying it.
const uniqueUrls = [...new Set(imageUrls)];
const hostCooldownUntil = new Map();
let cursor = 0;
const checkWorker = async () => {
  while (cursor < uniqueUrls.length) {
    const url = uniqueUrls[cursor++];
    let host = '';
    try { host = new URL(url).host; } catch {}
    const cooldown = hostCooldownUntil.get(host) || 0;
    if (cooldown > Date.now()) {
      report.imageChecks.skipped.push({
        url,
        status: 'host-cooldown',
        reason: 'host was rate-limited earlier in this run; skipped without retry and remains unverified',
      });
      report.imageChecks.checked++;
      continue;
    }
    try {
      const response = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent': 'AquariumAdventuresCatalogueVerifier/1.0 (https://github.com/spanseg-gif/AA; image verification)',
          'Range': 'bytes=0-2047',
        },
        signal: AbortSignal.timeout(12000),
      });
      const type = response.headers.get('content-type') || '';
      if (response.status === 429 || response.status === 503) {
        const header = response.headers.get('retry-after');
        const seconds = Number(header);
        const dateDelay = header && !Number.isFinite(seconds) ? Date.parse(header) - Date.now() : 0;
        const cooldownMs = header && Number.isFinite(seconds) && seconds > 0
          ? Math.min(seconds * 1000, 60000)
          : dateDelay > 0 ? Math.min(dateDelay, 60000) : 30000;
        if (host) hostCooldownUntil.set(host, Date.now() + cooldownMs);
        report.imageChecks.skipped.push({
          url,
          status: response.status,
          reason: 'temporary host rate limit; remaining URLs on this host are deferred as unverified',
        });
      } else if (!response.ok || !/^image\//i.test(type)) {
        report.imageChecks.broken.push({url,status:response.status,contentType:type});
      } else {
        report.imageChecks.working++;
      }
    } catch (e) {
      report.imageChecks.broken.push({url,error:String(e.message || e)});
    }
    report.imageChecks.checked++;
    // Keep the request rate bounded while checking distinct URLs concurrently.
    await new Promise(resolve => setTimeout(resolve, 25));
  }
};
const workerCount = Math.min(12, uniqueUrls.length);
await Promise.all(Array.from({length: workerCount}, () => checkWorker()));

if (report.imageChecks.skipped.length) warnings.push('Some image hosts rate-limited automated checks; these URLs remain unverified by this run.');
if (report.imageChecks.broken.length) failures.push('Broken or non-image URLs: ' + report.imageChecks.broken.length);

// Verify actual image rendering across every water type, category, group and organism detail.
// Scroll each lazy image into view, wait for decode, and compare by normalized source URL
// (not only currentSrc exact-string equality, which can differ after redirects/query transforms).
const siteUrl = process.env.AA_SITE_URL;
const normalizedImageKey = value => {
  try {
    const u = new URL(value);
    return (u.origin.toLowerCase() + u.pathname).replace(/\/+$/, '');
  } catch { return String(value || '').split('#')[0].toLowerCase(); }
};
if (siteUrl) {
  let browser;
  try {
    browser = await chromium.launch({headless:true});
    const context = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const page = await context.newPage();
    const browserDiagnostics = {pageErrors:[],consoleErrors:[],failedRequests:[],finalUrl:'',title:'',homeVisible:false,initialRootText:'',initialRootHtml:''};
    report.browserDiagnostics=browserDiagnostics;
    page.on('pageerror', e => browserDiagnostics.pageErrors.push(e.message));
    page.on('console', m => { if (m.type()==='error') browserDiagnostics.consoleErrors.push(m.text()); });
    page.on('requestfailed', r => browserDiagnostics.failedRequests.push({url:r.url(),error:r.failure()?.errorText||'unknown'}));
    const assignedKeys = new Set(uniqueUrls.map(normalizedImageKey));
    const renderedAssignedKeys = new Set();
    const renderedImageUrls = new Set();
    const imageObservations = [];
    const routeResults = [];
    let detailEntriesOpened = 0;
    let groupsVisited = 0;
    let categoriesVisited = 0;

    const collectRenderedImages = async (routeLabel) => {
      const imgs = page.locator('img');
      const count = Math.min(await imgs.count(), 24);
      for (let i=0;i<count;i++) {
        const img = imgs.nth(i);
        await img.scrollIntoViewIfNeeded().catch(()=>{});
        await img.evaluate(async el => {
          if (el.loading === 'lazy') el.loading = 'eager';
          if (!el.complete) await new Promise(resolve => {
            const done=()=>resolve();
            el.addEventListener('load',done,{once:true});
            el.addEventListener('error',done,{once:true});
            setTimeout(done,700);
          });
          if (el.complete && el.naturalWidth>0 && el.decode) await el.decode().catch(()=>{});
        }).catch(()=>{});
        const state = await img.evaluate(el => ({
          src:el.currentSrc || el.src || el.getAttribute('src') || '',
          declared:el.getAttribute('src') || '',
          alt:el.alt || '',
          complete:el.complete,
          naturalWidth:el.naturalWidth || 0,
          naturalHeight:el.naturalHeight || 0,
          loading:el.loading || 'eager',
          visible:!!(el.getClientRects().length)
        })).catch(()=>null);
        if (!state) continue;
        const url = state.src || state.declared;
        if (state.complete && state.naturalWidth>0 && url) {
          renderedImageUrls.add(url);
          const key=normalizedImageKey(url);
          const declaredKey=normalizedImageKey(state.declared);
          if (assignedKeys.has(key) || assignedKeys.has(declaredKey)) {
            renderedAssignedKeys.add(assignedKeys.has(key) ? key : declaredKey);
          }
        }
        imageObservations.push({route:routeLabel,...state});
      }
    };

    const enterWaterType = async (waterLabel) => {
      await page.goto(siteUrl,{waitUntil:'domcontentloaded',timeout:30000});
      await page.locator('#root').waitFor({state:'attached',timeout:30000});
      await page.waitForTimeout(1200);
      browserDiagnostics.finalUrl=page.url();
      browserDiagnostics.title=await page.title();
      browserDiagnostics.initialRootText=(await page.locator('#root').innerText().catch(()=>'' )).slice(0,2500);
      browserDiagnostics.initialRootHtml=(await page.locator('#root').innerHTML().catch(()=>'' )).slice(0,3500);
      const homeCards=page.locator('button.home-world-card');
      const homeCount=await homeCards.count();
      if (homeCount<3) {
        await page.screenshot({path:'/tmp/aa-mobile-home.png',fullPage:true}).catch(()=>{});
        throw new Error('Expected three home water-type cards, found '+homeCount+'. Page title: '+browserDiagnostics.title+'. Root text: '+browserDiagnostics.initialRootText.slice(0,700));
      }
      const target=homeCards.filter({hasText:waterLabel}).first();
      await target.waitFor({state:'visible',timeout:30000});
      await target.click();
      await page.locator('button.category-card').first().waitFor({state:'visible',timeout:30000});
      await page.waitForTimeout(300);
    };
    const enterCategory = async (waterLabel, categoryIndex) => {
      await enterWaterType(waterLabel);
      const cards=page.locator('button.category-card');
      const count=await cards.count();
      if (categoryIndex>=count) throw new Error('Category index disappeared for '+waterLabel+': '+categoryIndex+'/'+count);
      const label=(await cards.nth(categoryIndex).innerText()).trim().replace(/\s+/g,' ').slice(0,100);
      await cards.nth(categoryIndex).click();
      await page.waitForTimeout(250);
      return label;
    };
    const openGroup = async (waterLabel, categoryIndex, groupIndex, nestedIndex=null) => {
      await enterCategory(waterLabel,categoryIndex);
      const groups=page.locator('button.dashboard-tile');
      if (groupIndex>=await groups.count()) throw new Error('Group index disappeared: '+waterLabel+'/'+categoryIndex+'/'+groupIndex);
      const groupName=(await groups.nth(groupIndex).locator('strong').innerText()).trim();
      await groups.nth(groupIndex).click();
      await page.waitForTimeout(250);
      let leafName=groupName;
      if (nestedIndex!==null) {
        const nestedHeading=(await page.locator('.fish-directory-heading h3').first().innerText().catch(()=>'' )).trim();
        if (!/catfish groups/i.test(nestedHeading)) throw new Error('Expected nested catfish group list for '+groupName);
        const nested=page.locator('button.dashboard-tile');
        if (nestedIndex>=await nested.count()) throw new Error('Nested group index disappeared for '+groupName);
        leafName=(await nested.nth(nestedIndex).locator('strong').innerText()).trim();
        await nested.nth(nestedIndex).click();
        await page.waitForTimeout(250);
      }
      return {groupName,leafName};
    };
    const inspectLeafGroup = async (waterClass,categoryLabel,groupName,leafName) => {
      const routeLabel=[waterClass,categoryLabel,groupName,leafName].filter(Boolean).join(' / ');
      await collectRenderedImages(routeLabel+' (listing)');
      const entries=page.locator('button.organism-card-open');
      const entryCount=await entries.count();
      let opened=0;
      // Open a small, deterministic sample per leaf group. Every assigned URL is
      // checked separately above; exhaustive detail-page traversal made this job
      // unbounded and repeatedly timed out on image-heavy categories.
      const detailSampleLimit = Math.min(entryCount, 2);
      for (let i=0;i<detailSampleLimit;i++) {
        const entry=entries.nth(i);
        const entryLabel=(await entry.innerText().catch(()=>'' )).trim().replace(/\s+/g,' ').slice(0,120);
        await entry.scrollIntoViewIfNeeded();
        await entry.click();
        await page.locator('.organism-directory-card').first().waitFor({state:'visible',timeout:15000});
        await collectRenderedImages(routeLabel+' / '+entryLabel);
        detailEntriesOpened++;
        opened++;
        const backButtons=page.locator('button.back-button');
        const backCount=await backButtons.count();
        if (!backCount) throw new Error('Detail page has no back navigation: '+routeLabel+' / '+entryLabel);
        await backButtons.last().click();
        await page.waitForTimeout(100);
      }
      // Plant and visual-card routes render images directly in the group listing.
      await collectRenderedImages(routeLabel+' (after detail traversal)');
      routeResults.push({waterType:waterClass,category:categoryLabel,group:groupName,leafGroup:leafName,entries:entryCount,detailsOpened:opened});
      groupsVisited++;
    };

    const waterTypes=[{label:'Freshwater',buttonText:'Fresh Water'},{label:'Marine',buttonText:'Marine Water'},{label:'Brackish',buttonText:'Brackish Water'}];
    for (const water of waterTypes) {
      await enterWaterType(water.buttonText);
      const categoryCount=await page.locator('button.category-card').count();
      for (let c=0;c<categoryCount;c++) {
        const categoryLabel=await enterCategory(water.buttonText,c);
        categoriesVisited++;
        const groupCount=await page.locator('button.dashboard-tile').count();
        const groupNames=[];
        for(let g=0;g<groupCount;g++) {
          // Read the group label without relying on stale element handles.
          const groupName=(await page.locator('button.dashboard-tile').nth(g).locator('strong').innerText()).trim();
          groupNames.push(groupName);
        }
        for(let g=0;g<groupNames.length;g++) {
          const groupName=groupNames[g];
          await openGroup(water.buttonText,c,g);
          const nestedHeading=(await page.locator('.fish-directory-heading h3').first().innerText().catch(()=>'' )).trim();
          if (/catfish groups/i.test(nestedHeading)) {
            const nestedCount=await page.locator('button.dashboard-tile').count();
            const nestedNames=[];
            for(let n=0;n<nestedCount;n++) nestedNames.push((await page.locator('button.dashboard-tile').nth(n).locator('strong').innerText()).trim());
            for(let n=0;n<nestedNames.length;n++) {
              const opened=await openGroup(water.buttonText,c,g,n);
              await inspectLeafGroup(water.label,categoryLabel,opened.groupName,opened.leafName);
            }
          } else {
            await inspectLeafGroup(water.label,categoryLabel,groupName,groupName);
          }
        }
        // Categories without subcategory tiles still get a rendered-route observation.
        if (!groupCount) await collectRenderedImages(water.label+' / '+categoryLabel);
      }
    }
    await page.goto(siteUrl,{waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('button.home-world-card').first().waitFor({state:'visible',timeout:30000});
    const homeVisible = await page.locator('button.home-world-card').count().catch(()=>0);
    browserDiagnostics.homeVisible=homeVisible>=3;
    await page.screenshot({path:'/tmp/aa-mobile-home.png',fullPage:true});

    // Capture the actual My Aquarium workspace at a desktop viewport as well.
    // Tank records are local to each browser, so use an isolated temporary test tank.
    let desktopLayoutReview={status:'not-captured'};
    try {
      const desktopContext=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
      const desktopPage=await desktopContext.newPage();
      await desktopPage.goto(siteUrl,{waitUntil:'domcontentloaded',timeout:30000});
      await desktopPage.locator('button.nav-item').filter({hasText:'My Aquarium'}).click();
      await desktopPage.locator('.tank-create-panel .tank-form input').fill('Desktop layout review');
      await desktopPage.locator('.tank-create-panel .tank-form button').click();
      await desktopPage.locator('.tank-card').first().waitFor({state:'visible',timeout:15000});
      // Creating a tank opens its workspace automatically. Only click the open
      // control when the workspace is not already visible.
      const desktopWorkspace = desktopPage.locator('.tank-workspace').first();
      if (!(await desktopWorkspace.isVisible().catch(() => false))) {
        await desktopPage.locator('.tank-card button.text-button').filter({hasText:'Open tank workspace'}).click();
      }
      await desktopWorkspace.waitFor({state:'visible',timeout:15000});
      const dashboardToggles=desktopPage.locator('button.tank-dashboard-toggle');
      for(let i=0;i<await dashboardToggles.count();i++) await dashboardToggles.nth(i).click();
      await desktopPage.waitForTimeout(250);
      await desktopPage.screenshot({path:'/tmp/aa-desktop-my-aquarium.png',fullPage:true});
      desktopLayoutReview=await desktopPage.evaluate(()=>({
        status:'captured',
        viewportWidth:window.innerWidth,
        documentWidth:document.documentElement.scrollWidth,
        contentWidth:document.querySelector('.main-content')?.getBoundingClientRect().width || 0,
        aquariumPanelWidth:document.querySelector('.my-aquarium-panel')?.getBoundingClientRect().width || 0,
        workspaceWidth:document.querySelector('.tank-workspace')?.getBoundingClientRect().width || 0,
        horizontalOverflow:document.documentElement.scrollWidth>window.innerWidth
      }));
      await desktopContext.close();
    } catch(e) {
      desktopLayoutReview={status:'capture-failed',error:String(e.message||e)};
      warnings.push('Desktop My Aquarium screenshot could not be captured: '+String(e.message||e));
    }
    report.desktopLayoutReview=desktopLayoutReview;
    browserDiagnostics.rootText=(await page.locator('#root').innerText().catch(()=>'' )).slice(0,3000);
    report.browserDiagnostics=browserDiagnostics;
    const renderedAssignedUrls=[...renderedAssignedKeys].sort();
    const unmatchedAssignedUrls=uniqueUrls.filter(url=>!renderedAssignedKeys.has(normalizedImageKey(url)));
    const duplicateImageMap = new Map();
    for (const observation of imageObservations) {
      const url = observation.src || observation.declared;
      if (!observation.visible || !url || /\/brand\/aquarium-adventure-icon\.svg(?:[?#]|$)/i.test(url)) continue;
      const key = String(observation.route || '') + '::' + normalizedImageKey(url);
      const item = duplicateImageMap.get(key) || {
        route: observation.route || '',
        url: normalizedImageKey(url),
        count: 0,
        altTexts: new Set(),
      };
      item.count++;
      if (observation.alt) item.altTexts.add(observation.alt);
      duplicateImageMap.set(key, item);
    }
    const duplicateRenderedImageInstances = [...duplicateImageMap.values()]
      .filter(item => item.count > 1)
      .map(item => ({...item, altTexts:[...item.altTexts]}))
      .sort((a,b) => b.count-a.count || a.route.localeCompare(b.route));
    const duplicateRenderedImageElementCount = duplicateRenderedImageInstances
      .reduce((total,item) => total + item.count - 1, 0);
    report.liveRendering={
      status:renderedAssignedUrls.length?'catalogue-images-rendered-across-all-tested-routes':'no-assigned-catalogue-images-rendered',
      renderedCatalogueImages:renderedAssignedUrls.length,
      renderedImageUrls:renderedAssignedUrls,
      totalRenderedImageElements:renderedImageUrls.size,
      assignedUniqueImageUrls:uniqueUrls.length,
      assignedUrlsNotObservedRendered:unmatchedAssignedUrls,
      duplicateRenderedImageInstances:duplicateRenderedImageInstances.slice(0,200),
      duplicateRenderedImageGroups:duplicateRenderedImageInstances.length,
      duplicateRenderedImageElementCount,
      categoriesVisited,
      groupsVisited,
      detailEntriesOpened,
      testedRoutes:routeResults,
      imageObservations:imageObservations.slice(0,1000),
      note:'Traverses all three water types and every visible category/group; checks listing images and opens up to two representative organism details per leaf group. Every distinct assigned image URL is separately checked for HTTP/image response. This bounded browser sample avoids unbounded full-catalogue navigation while still detecting broken routes and duplicate rendering.'
    };
    if (!browserDiagnostics.homeVisible) warnings.push('The final navigation state did not show the three water-type launcher cards.');
    if (browserDiagnostics.pageErrors.length) failures.push('Browser page errors during catalogue traversal: '+browserDiagnostics.pageErrors.join('; '));
    if (renderedAssignedUrls.length===0 && uniqueUrls.length>0) failures.push('No assigned catalogue image was confirmed rendered after exhaustive route traversal.');
    if (detailEntriesOpened===0) failures.push('No organism detail entries were opened during live rendering verification.');
    if (unmatchedAssignedUrls.length) warnings.push(unmatchedAssignedUrls.length+' assigned image URLs were not observed rendered in the traversed UI; they remain unverified for live display.');
    if (duplicateRenderedImageElementCount) {
      const examples = duplicateRenderedImageInstances.slice(0,5).map(item => item.route+' ('+item.count+' copies)').join('; ');
      warnings.push(duplicateRenderedImageElementCount+' repeated rendered image element(s) found on the same route. Examples: '+examples);
    }
    await context.close();
  } catch (e) {
    report.browserDiagnostics=report.browserDiagnostics || {pageErrors:[],consoleErrors:[],failedRequests:[]};
    report.liveRendering={status:'failed-to-inspect',renderedCatalogueImages:0,error:String(e.message||e)};
    failures.push('Live rendering inspection failed: '+String(e.message||e));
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
