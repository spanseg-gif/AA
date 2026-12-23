import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const sourceExport = readJson('src/data/base44-source-export.json');
const researchImageCandidates = readJson('src/data/research-image-candidates.json');
const catalogueResearchSource = fs.readFileSync(path.join(root, 'src/data/catalogue-research.ts'), 'utf8');
const catalogueResearchIds = new Set([...catalogueResearchSource.matchAll(/(?:\bid\s*:\s*|["']id["']\s*:\s*)["']([^"']+)["']/g)].map(match => match[1]));

const taxonomySource = fs.readFileSync(path.join(root, 'src/domain/taxonomy.ts'), 'utf8');
const taxonomyCompiled = ts.transpile(taxonomySource, {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2022,
});
const taxonomySandbox = { exports: {} };
vm.runInNewContext(taxonomyCompiled, taxonomySandbox, { filename: 'taxonomy.cjs' });
const waterTypeTaxonomy = taxonomySandbox.exports.WATER_TYPE_CATEGORIES;
const canonicalFishSubcategories = new Set(Object.values(waterTypeTaxonomy).flatMap(categories =>
  categories.filter(category => category.id === 'fish').flatMap(category => [
    ...(category.subcategories || []),
    ...Object.values(category.nestedSubcategories || {}).flat(),
  ])
));
const canonicalPlantSubcategories = new Set(Object.values(waterTypeTaxonomy).flatMap(categories =>
  categories.filter(category => ['plants', 'plants-algae'].includes(category.id))
    .flatMap(category => category.subcategories || [])
));

const importerSource = fs.readFileSync(path.join(root, 'src/data/base44-import.ts'), 'utf8');
const compiled = ts.transpile(importerSource, {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2022,
  esModuleInterop: true,
});
const sandbox = {
  exports: {},
  require(specifier) {
    if (specifier.endsWith('base44-source-export.json')) return sourceExport;
    if (specifier.endsWith('research-image-candidates.json')) return researchImageCandidates;
    if (specifier.endsWith('/domain/taxonomy')) return taxonomySandbox.exports;
    throw new Error('Unexpected importer dependency: ' + specifier);
  },
};
vm.runInNewContext(compiled, sandbox, { filename: 'base44-import.cjs' });
const importer = sandbox.exports;

const entries = sourceExport.CatalogueEntry || [];
const profiles = sourceExport.FishProfile || [];
const groups = sourceExport.FishGroup || [];
const batches = sourceExport.CatalogueSourceBatch || [];
const ids = new Set(entries.map(row => String(row.id)));
const profileIds = new Set(profiles.map(row => String(row.id)));
const groupSlugs = new Set(groups.map(row => String(row.slug)));

assert.equal(entries.length, 655, 'Base44 CatalogueEntry source count changed; re-audit before proceeding.');
assert.equal(profiles.length, 114, 'Base44 FishProfile source count changed; re-audit before proceeding.');
assert.equal(groups.length, 29, 'Base44 FishGroup source count changed; re-audit before proceeding.');
assert.equal(batches.length, 12, 'Base44 CatalogueSourceBatch source count changed; re-audit before proceeding.');
assert.equal(ids.size, entries.length, 'Duplicate CatalogueEntry IDs detected.');
assert.equal(profileIds.size, profiles.length, 'Duplicate FishProfile IDs detected.');
assert.equal(groupSlugs.size, groups.length, 'Duplicate FishGroup slugs detected.');

for (const row of entries) {
  if (row.linked_fish_profile_id) {
    assert.ok(profileIds.has(String(row.linked_fish_profile_id)), 'Dangling FishProfile link on ' + row.id);
  }
  if (row.duplicate_of_id) {
    assert.ok(ids.has(String(row.duplicate_of_id)), 'Dangling duplicate_of_id on ' + row.id);
  }
}
for (const profile of profiles) {
  if (profile.group_slug) assert.ok(groupSlugs.has(String(profile.group_slug)), 'Unknown FishGroup slug on ' + profile.id);
}

const imported = importer.buildBase44ImportedRecords([]);
const audit = importer.buildBase44ReconciliationAudit([], imported);
assert.equal(audit.catalogueEntries.sourceCount, entries.length);
assert.equal(audit.legacyFishProfiles.sourceCount, profiles.length);
assert.equal(audit.catalogueEntries.counts.unaccounted, 0, 'Some CatalogueEntry rows were not reconciled.');
assert.equal(audit.legacyFishProfiles.counts.unaccounted, 0, 'Some FishProfile rows were not reconciled.');
assert.equal(audit.catalogueEntries.complete, true, 'CatalogueEntry reconciliation is incomplete.');
assert.equal(audit.legacyFishProfiles.complete, true, 'FishProfile reconciliation is incomplete.');
assert.equal(audit.catalogueEntries.counts.sourceOnlyReview, importer.BASE44_SOURCE_ONLY_REVIEW_IDS.length,
  'Every source-only review ID must have one explicit audit disposition.');
assert.equal(audit.catalogueEntries.fullyResolved, false,
  'Source-only review rows must keep the full reconciliation status open until resolved.');

const invalidFishSubcategories = imported.filter(record =>
  record.categoryId === 'fish' && !canonicalFishSubcategories.has(record.subcategory)
);
assert.equal(invalidFishSubcategories.length, 0,
  'Base44 fish subgroup labels must not create new AA navigation categories.');
const invalidPlantSubcategories = imported.filter(record =>
  ['plants', 'plants-algae'].includes(record.categoryId) && !canonicalPlantSubcategories.has(record.subcategory)
);
assert.equal(invalidPlantSubcategories.length, 0,
  'Base44 plant subgroup labels must map into existing AA plant taxonomy.');
assert.equal(imported.filter(record => record.categoryId === 'other-aquatic-life').length, 0,
  'Unresolved non-organism supplier labels must not create an Other aquatic life navigation category.');

const targetById = new Map(imported.map(record => [record.id, record]));
const dispositions = new Map(audit.catalogueEntries.records.map(row => [row.sourceId, row]));
const sourceOnly = new Set(importer.BASE44_SOURCE_ONLY_REVIEW_IDS);
for (const row of entries) {
  const disposition = dispositions.get(String(row.id));
  assert.ok(disposition, 'Missing reconciliation disposition for source row ' + row.id);
  if (sourceOnly.has(String(row.id))) {
    assert.equal(disposition.disposition, 'source-only-review');
    continue;
  }
  if (importer.BASE44_SOURCE_EXCLUDED_IDS.includes(String(row.id))) {
    assert.equal(disposition.disposition, 'excluded-scope');
    assert.ok(disposition.exclusionReason, 'Scope exclusion needs a recorded reason: ' + row.id);
    assert.equal(disposition.targetRecordId, '', 'Excluded source rows must not be attached to aquarium catalogue records: ' + row.id);
    assert.equal(targetById.has('base44-' + row.id), false, 'Excluded source row was imported as a public record: ' + row.id);
    continue;
  }
  assert.ok(disposition.targetRecordId, 'Source row has no destination: ' + row.id);
  const targetExists = targetById.has(disposition.targetRecordId) || catalogueResearchIds.has(disposition.targetRecordId);
  assert.ok(targetExists, 'Reconciliation target does not exist in imported or research catalogue records: ' + row.id + ' -> ' + disposition.targetRecordId);
}

const unresolvedIds = new Set(['6b22afe4e64ed8e9a6fdda0d', '6b22afe4e64ed8e9a6fdda0b']);
const unresolvedTargets = [...unresolvedIds].map(id => {
  const disposition = dispositions.get(id);
  assert.ok(disposition?.targetRecordId, 'Unresolved identity source row is not accounted for: ' + id);
  return targetById.get(disposition.targetRecordId);
});
assert.equal(new Set(unresolvedTargets.map(record => record.id)).size, 2,
  'Unrelated Red Banded Snail and Red Sea Cucumber rows were merged together.');
assert.ok(unresolvedTargets.every(record => !record.scientificName),
  'Placeholder scientific names must not be treated as accepted scientific identities.');

for (const profile of profiles.filter(item => item.group_slug === 'aquatic-plants')) {
  const disposition = audit.legacyFishProfiles.records.find(row => row.sourceId === String(profile.id));
  assert.ok(disposition?.targetRecordId, 'Aquatic plant FishProfile has no destination: ' + profile.id);
  const target = targetById.get(disposition.targetRecordId);
  const sourceRecord = target?.sourceRecord && typeof target.sourceRecord === 'object' ? target.sourceRecord : {};
  const inBase44Data = sourceRecord.base44SourceData?.legacyFishProfile?.id === profile.id;
  const inLegacyField = sourceRecord.legacyFishProfile?.id === profile.id;
  const inAdditional = (target?.additionalSources || []).some(source => source.legacyFishProfile?.id === profile.id);
  assert.ok(inBase44Data || inLegacyField || inAdditional,
    'Raw Base44 plant FishProfile was not retained: ' + profile.id);
}

for (const row of entries.filter(item => item.category === 'aquatic_plant')) {
  const disposition = dispositions.get(String(row.id));
  if (!disposition?.targetRecordId) continue;
  const target = targetById.get(disposition.targetRecordId);
  const sourceRecord = target?.sourceRecord && typeof target.sourceRecord === 'object' ? target.sourceRecord : {};
  const primarySourceId = sourceRecord.base44SourceData?.catalogueEntry?.id;
  const attachedSource = (sourceRecord.base44SourceRecords || []).some(source => String(source.id) === String(row.id));
  const additionalSource = (target?.additionalSources || []).some(source => String(source.record?.id) === String(row.id));
  assert.ok(String(primarySourceId) === String(row.id) || attachedSource || additionalSource,
    'Raw Base44 plant source row was not retained: ' + row.id);
}

const normalise = value => String(value ?? '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const duplicateClusters = field => {
  const map = new Map();
  for (const row of entries) {
    const key = normalise(row[field]);
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return [...map.values()].filter(count => count > 1).length;
};
const linked = entries.filter(row => row.linked_fish_profile_id);
const duplicateRefs = entries.filter(row => row.duplicate_of_id);
const directImageRows = entries.filter(row => row.image_url || row.image_source_url || row.image_creator || row.image_license);
const unknownScientific = entries.filter(row => ['unresolved','unknown','not known','not identified','not identified to species','pending','n a','na','tbc','to be confirmed'].includes(normalise(row.scientific_name)));

const profileById = new Map(profiles.map(profile => [String(profile.id), profile]));
const waterTypes = row => {
  const legacy = profileById.get(String(row.linked_fish_profile_id || ''));
  const group = groups.find(item => item.slug === String(legacy?.group_slug || row.group_slug || ''));
  const habitat = [row.habitat_type,row.subgroup,row.natural_habitat,row.origin,legacy?.natural_habitat,legacy?.origin].filter(Boolean).join('; ').toLowerCase();
  const freshwater = /fresh ?water|river|stream|tributar|creek|lake|pond|peat swamp|swamp|oxbow|floodplain|flooded forest|waterfall pool|headwater|blackwater|inland water|grassland pool|riffle|aquatic stem plant/i.test(habitat);
  const brackish = /brackish|estuarine|estuary|mangrove|salt ?marsh|saline lagoon|tidal creek|freshwater\/brackish/i.test(habitat);
  const marine = /marine|ocean|sea water|seawater|intertidal|coral reef|outer reef|reef slope|reef flat|tropical reefs|indo[- ]?pacific|red sea|kelp forest|seagrass bed|coastal marine|saline water/i.test(habitat);
  const types = [];
  if (freshwater) types.push('Freshwater');
  if (marine) types.push('Marine');
  if (brackish) types.push('Brackish');
  if (/amphidromous|euryhaline|freshwater\/brackish\/marine|freshwater to marine/i.test(habitat)) {
    if (!types.includes('Freshwater')) types.push('Freshwater');
    if (!types.includes('Marine')) types.push('Marine');
  }
  if (types.length) return ['Freshwater','Marine','Brackish'].filter(type => types.includes(type));
  if (['freshwater_fish','freshwater_invertebrate','crayfish'].includes(row.category)) return ['Freshwater'];
  if (row.category === 'brackish_fish') return ['Brackish'];
  if (row.category === 'marine_fish') return ['Marine'];
  if (row.category === 'brackish_marine_fish') return ['Brackish','Marine'];
  const scientific = String(row.scientific_name || '').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  if (row.category === 'aquatic_plant' && /^(taxiphyllum|vesicularia|vallisneria|cryptocoryne)\b/.test(scientific)) return ['Freshwater'];
  if (row.category === 'snail' && /\btarebia\b/.test(String(row.display_name || '').toLowerCase())) return ['Freshwater'];
  const freshwaterShrimpTaxa = new Set([
    'atyoida serrata', 'palaemon capensis', 'caridina spp sulawesi endemics species to be separated',
    'caridina babaulti', 'caridina mariae', 'caridina logemanni', 'neocaridina davidi',
  ]);
  if (freshwaterShrimpTaxa.has(scientific)) return ['Freshwater'];
  const groupHabitat = String(group?.habitat || '').toLowerCase();
  if (groupHabitat === 'freshwater') return ['Freshwater'];
  if (groupHabitat === 'marine') return ['Marine'];
  return [];
};
const unclassifiedWater = entries.filter(row => waterTypes(row).length === 0);
const counts = {};
for (const row of entries) {
  const key = row.catalogue_status || '(blank)';
  counts[key] = (counts[key] || 0) + 1;
}

console.log(JSON.stringify({
  result: 'PASS',
  source: { CatalogueEntry: entries.length, FishProfile: profiles.length, FishGroup: groups.length, CatalogueSourceBatch: batches.length },
  reconciliation: {
    importedRecords: imported.length,
    CatalogueEntry: audit.catalogueEntries.counts,
    FishProfile: audit.legacyFishProfiles.counts,
  },
  sourceChecks: {
    duplicateCatalogueEntryIds: entries.length - ids.size,
    duplicateFishProfileIds: profiles.length - profileIds.size,
    linkedFishProfiles: linked.length,
    explicitDuplicateReferences: duplicateRefs.length,
    scientificNameDuplicateGroups: duplicateClusters('scientific_name'),
    commonNameDuplicateGroups: duplicateClusters('display_name'),
    placeholderScientificNames: unknownScientific.length,
    entriesWithDirectImageMetadata: directImageRows.length,
    entriesWithUnclassifiedWaterType: unclassifiedWater.length,
    unclassifiedWaterTypeRows: unclassifiedWater.map(row => ({ id: row.id, name: row.display_name, category: row.category, entryType: row.entry_type })),
    statusCounts: counts,
  },
}, null, 2));
