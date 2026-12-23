import sourceExport from './base44-source-export.json';
import type { PlantCatalogueRecord } from './plant-catalogue';
import researchImageCandidates from './research-image-candidates.json';

type Row = Record<string, any>;
type CanonicalLike = {
  id: string;
  kind: 'species' | 'research-candidate' | 'imported-entry' | 'plant' | 'food-product' | 'chemistry-product' | 'food-guide' | 'treatment-guide' | 'chemistry-topic' | 'feeding-guild' | 'educational-source';
  mainCategory: string;
  subcategory: string;
  commonName: string;
  scientificName?: string;
  aliases: string[];
  waterTypes: string[];
  summary: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  status: 'research-preview' | 'research-candidate' | 'published' | 'educational-guide' | 'product-reference' | 'legal-review';
  sourceRecord: unknown;
  additionalSources?: unknown[];
  categoryId: string;
  subcategoryId: string;
  domain: 'Organisms' | 'Food' | 'Chemistry' | 'Reference';
};

const entries = sourceExport.CatalogueEntry as Row[];
const legacyProfiles = sourceExport.FishProfile as Row[];
const sourceGroups = sourceExport.FishGroup as Row[];

// One mixed supplier OCR fragment is retained in the source archive for review,
// but it is not a single identifiable organism and must not become a public item.
export const BASE44_SOURCE_ONLY_REVIEW_IDS = ['6b229f637a3bf58651461bab'] as const;

export const BASE44_IMPORT_COUNTS = {
  CatalogueEntry: entries.length,
  FishProfile: legacyProfiles.length,
  FishGroup: sourceGroups.length,
  CatalogueSourceBatch: sourceExport.CatalogueSourceBatch.length,
};

const normalise = (value: unknown) => String(value ?? '').toLocaleLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const normaliseScientificIdentity = (value: unknown) => {
  const identity = normalise(value);
  return ['unresolved', 'unknown', 'not known', 'not identified', 'not identified to species', 'pending', 'n a', 'na', 'tbc', 'to be confirmed'].includes(identity)
    ? ''
    : identity;
};
const unique = (values: unknown[]) => [...new Set(values.map(value => String(value ?? '').trim()).filter(Boolean))];

function getWaterTypes(row: Row, legacy?: Row): string[] {
  const group = sourceGroups.find(item => item.slug === String(legacy?.group_slug || row.group_slug || ''));
  const habitat = [
    row.habitat_type,
    row.subgroup,
    row.natural_habitat,
    row.origin,
    legacy?.natural_habitat,
    legacy?.origin,
  ].filter(Boolean).join('; ').toLowerCase();

  const freshwater = /fresh ?water|river|stream|tributar|creek|lake|pond|peat swamp|swamp|oxbow|floodplain|flooded forest|waterfall pool|headwater|blackwater|inland water|grassland pool|riffle/i.test(habitat);
  const brackish = /brackish|estuarine|estuary|mangrove|salt ?marsh|saline lagoon|tidal creek|freshwater\/brackish/i.test(habitat);
  const marine = /marine|ocean|sea water|seawater|intertidal|coral reef|outer reef|reef slope|reef flat|tropical reefs|indo[- ]?pacific|red sea|kelp forest|seagrass bed|coastal marine|saline water/i.test(habitat);
  const types: string[] = [];
  if (freshwater) types.push('Freshwater');
  if (marine) types.push('Marine');
  if (brackish) types.push('Brackish');

  // Amphidromous/euryhaline life histories can involve both fresh and marine
  // environments. Do not force them into a single water type.
  if (/amphidromous|euryhaline|freshwater\/brackish\/marine|freshwater to marine/i.test(habitat)) {
    if (!types.includes('Freshwater')) types.push('Freshwater');
    if (!types.includes('Marine')) types.push('Marine');
  }

  if (types.length) return ['Freshwater', 'Marine', 'Brackish'].filter(type => types.includes(type));

  // Explicit source water-type classifications are used only as a fallback when
  // the habitat text is silent. They map into GitHub's water-type navigation;
  // Base44's category labels are never copied into the app's navigation.
  if (row.category === 'freshwater_fish' || row.category === 'freshwater_invertebrate' || row.category === 'crayfish') return ['Freshwater'];
  if (row.category === 'brackish_fish') return ['Brackish'];
  if (row.category === 'marine_fish') return ['Marine'];
  if (row.category === 'brackish_marine_fish') return ['Brackish', 'Marine'];

  // FishGroup habitat is source habitat metadata, not a navigation category.
  const groupHabitat = String(group?.habitat || '').toLowerCase();
  if (groupHabitat === 'freshwater') return ['Freshwater'];
  if (groupHabitat === 'marine') return ['Marine'];
  return [];
}

const CORYDORADINAE_GENERA = new Set([
  'Corydoras', 'Aspidoras', 'Scleromystax', 'Gastrodermus',
  'Osteogaster', 'Brochis', 'Hoplisoma',
]);

function corydoradinaeSubcategory(row: Row): string | undefined {
  const scientificName = String(row.scientific_name ?? '').trim();
  const scientificGenus = scientificName.split(/\s+/)[0];
  if (CORYDORADINAE_GENERA.has(scientificGenus)) return 'Corydoras';

  // Keep Corydoradinae together under the app's Corydoras navigation group.
  // Species-level identity remains in the scientific-name/detail fields.
  const identity = normalise([row.display_name, row.subgroup, row.scientific_name].filter(Boolean).join(' '));
  if (/\bsterbai\b|\bpanda cory\b|\bpeppered cory\b|\bpygmy cory\b|\baspidoras\b|\bemerald brochis\b|\bemerald cory\b|\bcory\b|\bcorydoras\b|\bbrochis\b/.test(identity)) return 'Corydoras';
  return undefined;
}

function fishSubcategory(row: Row, waterTypes: string[]): string {
  const raw = String(row.subgroup ?? '').trim();
  const marine = waterTypes.includes('Marine') && !waterTypes.includes('Freshwater');
  const brackish = waterTypes.includes('Brackish') && !waterTypes.includes('Freshwater');
  if (marine) return raw && /reef|damselfish|clownfish|tang|wrasse|goby/i.test(raw) ? raw : 'Other marine fish';
  if (brackish) return raw && /goby|mudskipper|puffer|archerfish|scat|mono/i.test(raw) ? raw : 'Other brackish fish';
  const family = String(row.family ?? '').toLowerCase();
  const name = String(row.display_name ?? '').toLowerCase();
  const corydoradinae = corydoradinaeSubcategory(row);
  if (corydoradinae) return corydoradinae;
  const scientificName = String(row.scientific_name ?? '').trim().toLowerCase();
  const livebearerIdentity = normalise([row.display_name, row.subgroup, row.scientific_name].filter(Boolean).join(' '));
  const isGuppy = /\bguppy\b|poecilia reticulata|poecilia wingei/.test(livebearerIdentity);
  const isEndlerHybrid = isGuppy && /hybrid|cross|endler.?s?\s*[-×x/]\s*guppy|guppy\s*[-×x/]\s*endler/i.test(livebearerIdentity);
  const fancyGuppyTraits = /\b(cobra|snakeskin|mosaic|leopard|grass|tuxedo|half.?black|moscow|koi|platinum|albino|full red|delta tail|deltatail|roundtail|round tail|fantail|lyretail|lyre tail|swordtail|sword tail|pintail|needle tail|spear tail|spade tail|cofer|scarf tail|flag tail|swallow|dumbo|big ear)\b/i.test(livebearerIdentity);
  if (isEndlerHybrid) return 'Guppy–Endler hybrids — identity to confirm';
  if (scientificName === 'poecilia reticulata') return fancyGuppyTraits ? 'Fancy Guppy varieties' : 'Common Guppy';
  if (scientificName === 'poecilia wingei') return 'Endler’s Livebearer';
  if (isGuppy) return 'Guppy identity — species to confirm';
  if (/angelfish/.test(name)) return 'Angelfish';
  if (/cichlid/.test(family)) return 'Cichlids';
  if (/poeciliidae/.test(family)) return 'Other livebearers';
  if (/cyprinidae/.test(family)) return 'Barbs';
  if (/characidae|alestidae/.test(family)) return 'Tetras';
  if (/danionidae/.test(family)) return 'Rasboras';
  if (/botiidae|cobitidae/.test(family)) return 'Loaches';
  if (/callichthyidae/.test(family)) return 'Hoplo & other armoured catfish';
  if (/loricariidae|mochokidae|clariidae|ariidae/.test(family)) return 'Catfish';
  if (/osphronemidae/.test(family)) return 'Gouramis';
  if (/melanotaeniidae/.test(family)) return 'Rainbowfish';
  if (/gobiidae/.test(family)) return 'Gobies';
  if (/tetraodontidae/.test(family)) return 'Puffers';
  if (/aplocheilidae/.test(family)) return 'Killifish';
  return raw || 'Other freshwater fish';
}

function categoryFor(row: Row, waterTypes: string[]) {
  const category = String(row.category ?? '');
  const subgroup = String(row.subgroup ?? '').toLowerCase();
  const label = String(row.display_name ?? '').toLowerCase();
  const identity = [label, subgroup, String(row.scientific_name ?? '').toLowerCase()].join(' ');
  const marine = waterTypes.includes('Marine') && !waterTypes.includes('Freshwater');
  const brackish = waterTypes.includes('Brackish') && !waterTypes.includes('Freshwater');

  // Correct legacy source misclassifications before the broad fish-category
  // fallback. In particular, one imported Rabbit Snails batch was labelled
  // freshwater_fish even though it contains molluscs.
  const isMollusc = /snail|mollusc|mollusk|nerite|bivalve|clam|mussel|sea hare|aplysia|gastropod/i.test(identity);
  if (isMollusc && (
    category === 'snail' ||
    category === 'freshwater_invertebrate' ||
    category === 'other_invertebrate' ||
    category === 'freshwater_fish' ||
    category === 'marine_fish'
  )) {
    const isBivalve = /clam|mussel|bivalve/i.test(identity);
    return {
      mainCategory: 'Snails and molluscs',
      categoryId: marine ? 'molluscs' : 'snails-molluscs',
      subcategory: isBivalve ? 'Bivalves'
        : /sea hare|aplysia/i.test(identity) ? 'Other marine molluscs'
        : marine ? 'Other marine gastropods'
        : brackish ? 'Other brackish gastropods'
        : /rabbit/i.test(identity) ? 'Rabbit snails'
        : /nerite|nerit/i.test(identity) ? 'Nerite-type snails'
        : /ramshorn|planor/i.test(identity) ? 'Ramshorn snails'
        : /bladder|pond snail/i.test(identity) ? 'Bladder and pond snails'
        : /malaysian trumpet|melanoides|tarebia|thiara/i.test(identity) ? 'Malaysian trumpet snails'
        : 'Other freshwater molluscs',
    };
  }

  const isCrustacean = /shrimp|prawn|crayfish|crab|crustacean/i.test(identity);
  if (category === 'shrimp' || category === 'crayfish' || category === 'crab' ||
      (isCrustacean && ['freshwater_invertebrate', 'other_invertebrate', 'freshwater_fish', 'marine_fish'].includes(category))) {
    const isCrayfish = /crayfish/i.test(identity);
    const isCrab = /crab/i.test(identity);
    const subcategory = isCrayfish
      ? marine || brackish ? 'Other brackish crustaceans' : 'Crayfish'
      : isCrab
        ? marine ? 'Marine crabs' : brackish ? 'Crabs' : 'Freshwater crabs'
        : marine ? 'Other marine shrimp'
        : brackish ? 'Brackish shrimp'
        : /neocaridina/i.test(identity) ? 'Neocaridina shrimp'
        : /caridina/i.test(identity) ? 'Caridina shrimp'
        : /amano/i.test(identity) ? 'Amano shrimp'
        : 'Other freshwater shrimp';
    const categoryId = marine ? 'crustaceans' : brackish ? 'shrimp-crustaceans' : 'crustaceans';
    return { mainCategory: 'Crustaceans', categoryId, subcategory };
  }

  if (category === 'aquatic_plant') return { mainCategory: 'Aquatic plants', categoryId: 'plants', subcategory: row.subgroup || 'Other freshwater plants' };
  if (category === 'other_invertebrate' || category === 'freshwater_invertebrate') {
    return { mainCategory: marine ? 'Other marine invertebrates' : 'Other freshwater invertebrates', categoryId: 'invertebrates', subcategory: marine ? 'Other marine invertebrates' : 'Other freshwater invertebrates' };
  }
  if (category === 'snail') {
    return { mainCategory: 'Snails and molluscs', categoryId: marine ? 'molluscs' : 'snails-molluscs', subcategory: marine ? 'Other marine gastropods' : brackish ? 'Other brackish gastropods' : 'Other freshwater molluscs' };
  }
  if (category.includes('fish')) return { mainCategory: 'Fish', categoryId: 'fish', subcategory: fishSubcategory(row, waterTypes) };
  return { mainCategory: 'Other aquatic life', categoryId: 'other-aquatic-life', subcategory: 'Unresolved identities' };
}

function formatRange(min: unknown, max: unknown, unit = ''): string {
  if (min == null && max == null) return '';
  if (min != null && max != null) return min === max ? `${min}${unit}` : `${min}–${max}${unit}`;
  return `${min ?? max}${unit}`;
}

function profileFrom(row: Row, legacy?: Row) {
  // A linked FishProfile is not guaranteed to be more complete than its
  // CatalogueEntry. Resolve every field independently so a blank legacy
  // value never hides useful information from the primary source row.
  const preferred = (key: string) => legacy?.[key] !== undefined && legacy?.[key] !== null && legacy?.[key] !== '' ? legacy[key] : row[key];
  const preferredText = (key: string) => legacy?.[key] || row[key] || '';
  const tankParts = [
    preferred('minimum_tank_litres') != null ? `Minimum volume: ${preferred('minimum_tank_litres')} L.` : '',
    preferred('minimum_tank_length_cm') != null ? `Minimum tank length: ${preferred('minimum_tank_length_cm')} cm.` : '',
    preferred('minimum_group_size') != null ? `Minimum group size: ${preferred('minimum_group_size')}.` : '',
    preferred('adult_size_cm') != null ? `Adult size: ${preferred('adult_size_cm')} cm.` : '',
    preferred('lifespan_years') != null ? `Reported lifespan: ${preferred('lifespan_years')} years.` : '',
    preferredText('aquascape_needs'),
    preferredText('oxygenation_needs'),
    preferred('water_flow') ? `Water flow: ${preferred('water_flow')}.` : '',
    preferredText('hiding_places'),
  ].filter(Boolean);
  const waterParts = [
    formatRange(preferred('ph_min'), preferred('ph_max'), ' pH'),
    formatRange(preferred('gh_min'), preferred('gh_max'), ' dGH'),
    formatRange(preferred('kh_min'), preferred('kh_max'), ' dKH'),
    formatRange(preferred('tds_min'), preferred('tds_max'), ' ppm TDS'),
    formatRange(preferred('salinity_min'), preferred('salinity_max'), ' salinity'),
  ].filter(Boolean);
  const reproduction = preferredText('breeding');
  return {
    identification: preferredText('identification_notes'),
    origin: preferredText('origin'),
    habitat: preferredText('natural_habitat'),
    aquariumRequirements: tankParts.join(' ') || '',
    waterParameters: waterParts.join('; '),
    temperature: formatRange(preferred('temperature_min_c'), preferred('temperature_max_c'), ' °C'),
    feeding: preferredText('diet') || preferredText('feeding_notes'),
    feedingFrequency: preferredText('feeding_frequency'),
    temperament: preferredText('temperament') || preferredText('social_behaviour'),
    suitableTankmates: preferredText('compatibility'),
    incompatibleSpecies: '',
    communitySuitability: undefined,
    commonProblems: preferredText('health_notes'),
    reproduction: {
      breedingConditions: reproduction,
      eggsOrYoung: '',
      parentalCare: '',
    },
    southAfricaStatus: legacy?.south_africa_legal_notes || legacy?.conservation_notes || row.south_africa_legal_notes || row.conservation_notes || '',
    researchStatus: `Source status retained: catalogue=${row.catalogue_status || 'legacy profile'}, profile=${legacy?.profile_status || 'draft'}, research=${legacy?.research_status || row.research_status || 'not assessed'}. This is not an approved care profile.`,
  };
}

function hasProfileValue(value: unknown): boolean {
  return value !== undefined && value !== null && value !== '' &&
    !(Array.isArray(value) && value.length === 0);
}

function mergeProfile(current: Row | undefined, row: Row, legacy?: Row): Row {
  const incoming = profileFrom(row, legacy) as Row;
  const merged: Row = { ...(current || {}) };
  for (const [key, value] of Object.entries(incoming)) {
    if (key === 'reproduction' && value && typeof value === 'object') {
      const existing = merged.reproduction && typeof merged.reproduction === 'object'
        ? merged.reproduction as Row
        : {};
      const next: Row = { ...existing };
      for (const [nestedKey, nestedValue] of Object.entries(value as Row)) {
        if (!hasProfileValue(next[nestedKey]) && hasProfileValue(nestedValue)) {
          next[nestedKey] = nestedValue;
        }
      }
      if (Object.keys(next).length) merged.reproduction = next;
    } else if (!hasProfileValue(merged[key]) && hasProfileValue(value)) {
      merged[key] = value;
    }
  }
  return merged;
}

function notesFrom(row: Row): string[] {
  const labelled = (label: string, value: unknown): string[] => {
    if (value === undefined || value === null || value === '') return [];
    if (Array.isArray(value)) return value.map(item =>
      `${label}: ${typeof item === 'string' ? item : JSON.stringify(item)}`
    );
    return [`${label}: ${typeof value === 'string' ? value : JSON.stringify(value)}`];
  };
  return unique([
    row.taxonomy_notes, row.identification_notes, row.natural_habitat,
    row.evidence_notes, row.admin_notes, row.research_summary,
    ...labelled('Taxonomy confidence', row.taxonomy_confidence),
    ...labelled('Care difficulty', row.difficulty),
    ...labelled('Difficulty notes', row.difficulty_explanation),
    ...labelled('Temperament', row.temperament),
    ...labelled('Social behaviour', row.social_behaviour),
    ...labelled('Activity zone', row.activity_zone),
    ...labelled('Distinguishing features', row.distinguishing_features),
    ...labelled('Similar species', row.similar_species),
    ...labelled('Varieties and forms', row.varieties),
    ...labelled('Feeding frequency', row.feeding_frequency),
    ...labelled('Feeding notes', row.feeding_notes),
    ...labelled('Breeding difficulty', row.breeding_difficulty),
    ...labelled('Sourcing notes', row.sourcing_notes),
    ...labelled('Image research notes', row.image_research_notes),
    ...labelled('Conflicting evidence', row.conflicting_evidence),
    ...(Array.isArray(row.research_gaps) ? row.research_gaps : []),
    ...(Array.isArray(row.source_records) ? row.source_records.map((source: Row) => source.title ? `${source.title}: ${source.evidence_scope || source.notes || ''}` : '') : []),
  ]);
}

function toPlantRecord(row: Row, legacy?: Row): PlantCatalogueRecord {
  const sourceRecords = Array.isArray(row.source_records) && row.source_records.length
    ? row.source_records
    : Array.isArray(legacy?.source_records) ? legacy.source_records : [];
  const firstSource = sourceRecords[0] || {};
  const subcategory = String(row.subgroup || legacy?.subgroup || row.planting_position || legacy?.planting_position || 'Other freshwater plants');
  const record: PlantCatalogueRecord = {
    id: `base44-${row.id || legacy?.id}`,
    commonName: String(row.display_name || legacy?.display_name || 'Unresolved aquatic plant'),
    scientificName: String(row.scientific_name || legacy?.scientific_name || ''),
    aliases: unique([...(row.common_names || []), ...(row.synonyms || []), ...(row.trade_names || []), ...(legacy?.common_names || []), ...(legacy?.synonyms || []), ...(legacy?.trade_names || [])]),
    subcategory: subcategory as PlantCatalogueRecord['subcategory'],
    summary: String(row.care_summary || legacy?.care_summary || row.identification_notes || legacy?.identification_notes || 'Plant research record retained; a complete care summary has not yet been recorded.'),
    care: {
      growthForm: String(row.subgroup || legacy?.subgroup || 'Not recorded'),
      placement: String(row.planting_position || legacy?.planting_position || 'Not recorded'),
      growthRate: String(row.growth_rate || legacy?.growth_rate || 'Not recorded'),
      lightDemand: String(row.light_requirement || legacy?.light_requirement || 'Not recorded'),
      co2Demand: String(row.co2_requirement || legacy?.co2_requirement || 'Not recorded'),
      typicalHeight: formatRange(row.mature_height_cm, row.mature_height_cm, ' cm') || 'Not recorded',
      plantingOrAttachment: String(row.planting_position || legacy?.planting_position || 'Not recorded'),
      propagation: String(row.propagation || legacy?.propagation || 'Not recorded'),
      notes: notesFrom(row),
    },
    waterTypes: getWaterTypes(row, legacy) as PlantCatalogueRecord['waterTypes'],
    evidenceUrl: String(firstSource.url || row.image_source_url || legacy?.image_source_url || ''),
    evidenceLabel: String(firstSource.title || 'Base44 source record'),
    evidenceLevel: 'Limited',
    imageStatus: 'Not cleared — no image displayed',
    southAfricaRegulatoryReview: String(row.south_africa_legal_notes || legacy?.conservation_notes || 'Pending species-specific South African regulatory and biosecurity review.'),
    batch: 18,
    status: 'Research preview — not yet a completed care profile',
  };
  return record;
}

function makeCanonical(row: Row, legacy?: Row): CanonicalLike {
  const waterTypes = getWaterTypes(row, legacy);
  const category = categoryFor(row, waterTypes);
  const profile = profileFrom(row, legacy);
  const curatedAliasesByScientificName: Record<string, string[]> = {
    'caridina multidentata': ['Yamato Shrimp', 'Algae-Eating Shrimp', 'Japonica Shrimp'],
  };
  const names = unique([...(row.common_names || []), ...(row.synonyms || []), ...(row.trade_names || []), ...(curatedAliasesByScientificName[normalise(row.scientific_name)] || []), ...(legacy?.common_names || []), ...(legacy?.synonyms || []), ...(legacy?.trade_names || []), ...(legacy?.lnumbers || [])]);
  const sourceRecord = {
    ...row,
    profile,
    researchNotes: notesFrom(row),
    legacyFishProfile: legacy || undefined,
  };
  const imageCandidate = (researchImageCandidates as Record<string, Partial<CanonicalLike>>)[`base44-${row.id}`];
  const imageUrl = String(imageCandidate?.imageUrl || row.image_url || legacy?.image_url || '') || undefined;
  const imageSourceUrl = String(imageCandidate?.imageSourceUrl || row.image_source_url || legacy?.image_source_url || '') || undefined;
  const imageCredit = String(imageCandidate?.imageCredit || row.image_creator || legacy?.image_creator || '') || undefined;
  const imageLicense = String(imageCandidate?.imageLicense || row.image_license || legacy?.image_license || '') || undefined;
  return {
    id: `base44-${row.id}`,
    kind: category.mainCategory === 'Aquatic plants' ? 'plant' : 'imported-entry',
    domain: 'Organisms',
    categoryId: category.categoryId,
    mainCategory: category.mainCategory,
    subcategory: category.subcategory,
    subcategoryId: normalise(category.subcategory).replace(/ /g, '-'),
    commonName: String(row.display_name || legacy?.display_name || 'Unresolved entry'),
    scientificName: normaliseScientificIdentity(row.scientific_name || legacy?.scientific_name)
      ? String(row.scientific_name || legacy?.scientific_name)
      : undefined,
    aliases: names,
    waterTypes,
    summary: String(row.care_summary || legacy?.care_summary || row.identification_notes || legacy?.identification_notes || row.origin || 'Research entry retained; further species-specific information is required.'),
    imageUrl,
    imageSourceUrl,
    imageCredit,
    imageLicense,
    status: row.catalogue_status === 'excluded' ? 'legal-review' : 'research-preview',
    sourceRecord: category.mainCategory === 'Aquatic plants'
      ? { ...toPlantRecord(row, legacy), base44SourceData: { catalogueEntry: row, legacyFishProfile: legacy || undefined } }
      : sourceRecord,
  };
}

function makeLegacyOnly(legacy: Row): CanonicalLike {
  const group = String(legacy.group_slug || '');
  const groupRecord = sourceGroups.find(item => item.slug === group);
  const habitat = String(groupRecord?.habitat || '').toLowerCase();
  const category = group === 'aquatic-plants' ? 'aquatic_plant'
    : group === 'marine-fish' ? 'marine_fish'
    : group === 'shrimp-crayfish' ? 'shrimp'
    : group === 'invertebrates' ? 'other_invertebrate'
    : 'freshwater_fish';
  const row = {
    ...legacy,
    category,
    display_name: legacy.display_name,
    scientific_name: legacy.scientific_name,
    subgroup: legacy.subgroup || groupRecord?.name || '',
    family: legacy.family || '',
    habitat_type: habitat,
    care_summary: legacy.care_summary,
    source_records: legacy.source_records || [],
  };
  const result = makeCanonical(row, legacy);
  result.id = `base44-legacy-${legacy.id}`;
  result.status = 'research-preview';
  if (category === 'aquatic_plant') {
    result.sourceRecord = {
      ...toPlantRecord(row, legacy),
      base44SourceData: { catalogueEntry: undefined, legacyFishProfile: legacy },
    };
  }
  return result;
}

export function buildBase44ImportedRecords(existingRecords: CanonicalLike[]): CanonicalLike[] {
  const allKnown = [...existingRecords];
  const imported: CanonicalLike[] = [];
  const profileUsed = new Set<string>();
  const byScientific = new Map<string, CanonicalLike>();
  const byName = new Map<string, CanonicalLike>();
  const addIndex = (record: CanonicalLike) => {
    const scientificIdentity = normaliseScientificIdentity(record.scientificName);
    if (scientificIdentity) byScientific.set(scientificIdentity, record);
    byName.set(normalise(record.commonName), record);
    for (const alias of record.aliases || []) if (!byName.has(normalise(alias))) byName.set(normalise(alias), record);
  };
  allKnown.forEach(addIndex);

  // Current accepted combination is retained as the canonical key; older
  // combinations resolve to it so the same taxon is not imported twice.
  const scientificAliasTargets: Record<string, string> = {
    'neripteron auriculata': 'neripteron auriculatum',
    'sturisoma panamense': 'sturisomatichthys panamensis',
    'pethia titteya': 'puntius titteya',
    'taxiphyllum barbieri commonly sold under this name verify': 'taxiphyllum barbieri',
    'vesicularia montagnei commonly sold under this name verify': 'vesicularia montagnei',
  };
  // This legacy source row is a collection-level Rabbit Snail label, not a
  // separate taxon. Preserve it as provenance on the canonical Tylomelania group.
  const sourceRecordTargets: Record<string, string> = {
    '6b229f637a3bf58651461bae': 'tylomelania spp',
  };
  const findMatch = (row: Row) => {
    const sourceTarget = sourceRecordTargets[String(row.id || '')];
    if (sourceTarget && byScientific.has(sourceTarget)) return byScientific.get(sourceTarget);
    const sci = normaliseScientificIdentity(row.scientific_name);
    const canonicalSci = scientificAliasTargets[sci] || sci;
    if (canonicalSci && byScientific.has(canonicalSci)) return byScientific.get(canonicalSci);
    if (sci && byName.has(sci)) return byName.get(sci);
    const name = normalise(row.display_name);
    const nameMatch = name ? byName.get(name) : undefined;
    if (!nameMatch) return undefined;
    const existingScientific = normaliseScientificIdentity(nameMatch.scientificName);
    // Do not merge two explicitly different taxa just because a trade/common name matches.
    // Name-only matching is retained when at least one side has no scientific identity.
    if (sci && existingScientific && sci !== existingScientific) return undefined;
    return nameMatch;
  };
  const attach = (match: CanonicalLike, row: Row, legacy?: Row) => {
    const current = match.sourceRecord && typeof match.sourceRecord === 'object' ? match.sourceRecord as Row : {};
    const currentSources = Array.isArray(match.additionalSources) ? match.additionalSources : [];
    match.additionalSources = [...currentSources, { source: 'Base44 CatalogueEntry', record: row, legacyFishProfile: legacy || undefined }];
    match.waterTypes = unique([...(match.waterTypes || []), ...getWaterTypes(row, legacy)]);
    const discoveredImage = (researchImageCandidates as Record<string, Partial<CanonicalLike>>)[`base44-${row.id}`];
    if (discoveredImage?.imageUrl && !match.imageUrl) {
      match.imageUrl = discoveredImage.imageUrl;
      match.imageSourceUrl = discoveredImage.imageSourceUrl;
      match.imageCredit = discoveredImage.imageCredit;
      match.imageLicense = discoveredImage.imageLicense;
    } else if ((row.image_url || legacy?.image_url) && !match.imageUrl) {
      match.imageUrl = String(row.image_url || legacy?.image_url);
      match.imageSourceUrl = String(row.image_source_url || legacy?.image_source_url || '');
      match.imageCredit = String(row.image_creator || legacy?.image_creator || 'Base44 source attribution unavailable');
      match.imageLicense = String(row.image_license || legacy?.image_license || 'Licence not recorded');
    }
    match.aliases = unique([...(match.aliases || []), ...(row.common_names || []), ...(row.synonyms || []), ...(row.trade_names || []), ...(legacy?.common_names || []), ...(legacy?.synonyms || []), ...(legacy?.trade_names || []), ...(legacy?.lnumbers || [])]);
    match.sourceRecord = {
      ...current,
      profile: mergeProfile(current.profile as Row | undefined, row, legacy),
      researchNotes: unique([...(Array.isArray(current.researchNotes) ? current.researchNotes : []), ...notesFrom(row)]),
      base44SourceRecords: [...(Array.isArray(current.base44SourceRecords) ? current.base44SourceRecords : []), row],
      legacyFishProfile: current.legacyFishProfile || legacy,
    };
  };

  const profileById = new Map<string, Row>();
  const profileByScientific = new Map<string, Row>();
  const profileByName = new Map<string, Row>();
  legacyProfiles.forEach(profile => {
    if (profile.id) profileById.set(String(profile.id), profile);
    const sci = normaliseScientificIdentity(profile.scientific_name);
    if (sci) profileByScientific.set(sci, profile);
    const name = normalise(profile.display_name);
    if (name) profileByName.set(name, profile);
  });

  // This source row is an unresolved mixed fish fragment (including mudskipper),
  // not a single identifiable aquarium species. Keep it in the raw source archive,
  // but never expose it as a catalogue organism.
  const nonSpeciesSourceIds = new Set<string>(BASE44_SOURCE_ONLY_REVIEW_IDS);

  for (const row of entries) {
    if (nonSpeciesSourceIds.has(String(row.id || ''))) continue;
    const sci = normaliseScientificIdentity(row.scientific_name);
    const linkedLegacy = row.linked_fish_profile_id ? profileById.get(String(row.linked_fish_profile_id)) : undefined;
    const linkedScientific = normaliseScientificIdentity(linkedLegacy?.scientific_name);
    const linkedIdentityMatches = !sci || !linkedScientific || sci === linkedScientific || scientificAliasTargets[sci] === linkedScientific;
    const exactLegacy = sci ? profileByScientific.get(scientificAliasTargets[sci] || sci) || profileByScientific.get(sci) : undefined;
    const nameLegacyCandidate = profileByName.get(normalise(row.display_name));
    const nameLegacyScientific = normaliseScientificIdentity(nameLegacyCandidate?.scientific_name);
    const nameLegacyMatches = !sci || !nameLegacyScientific || sci === nameLegacyScientific || scientificAliasTargets[sci] === nameLegacyScientific;
    // A common-name collision must not attach a legacy profile for a different taxon.
    const legacy = (linkedLegacy && linkedIdentityMatches ? linkedLegacy : undefined) || exactLegacy || (nameLegacyMatches ? nameLegacyCandidate : undefined);
    if (legacy) profileUsed.add(String(legacy.id));
    // Excluded rows still need reconciliation against an existing canonical record.
    // If a match exists, attach the source evidence and exclusion rationale there;
    // only unmatched excluded rows remain separate hidden legal-review records.
    const match = findMatch(row);
    if (match) {
      attach(match, row, legacy);
      continue;
    }
    const record = makeCanonical(row, legacy);
    imported.push(record);
    addIndex(record);
  }

  for (const legacy of legacyProfiles) {
    if (profileUsed.has(String(legacy.id))) continue;
    const match = findMatch(legacy);
    if (match) {
      attach(match, legacy, legacy);
      profileUsed.add(String(legacy.id));
      continue;
    }
    const record = makeLegacyOnly(legacy);
    imported.push(record);
    addIndex(record);
    profileUsed.add(String(legacy.id));
  }

  return imported;
}


/**
 * Explicitly accounts for every source row in the 655-entry Base44 export and
 * every linked legacy FishProfile. This is an internal reconciliation register,
 * not public catalogue navigation or a claim that care profiles are complete.
 */
export function buildBase44ReconciliationAudit(existingRecords: CanonicalLike[], importedRecords: CanonicalLike[]) {
  const mergedEntryTargets = new Map<string, string>();
  const mergedLegacyTargets = new Map<string, string>();
  const allRecords = [...existingRecords, ...importedRecords];

  for (const record of allRecords) {
    const additional = Array.isArray(record.additionalSources) ? record.additionalSources as Row[] : [];
    for (const source of additional) {
      if (source.source === 'Base44 CatalogueEntry' && source.record?.id) {
        mergedEntryTargets.set(String(source.record.id), record.id);
      }
      if (source.legacyFishProfile?.id) {
        mergedLegacyTargets.set(String(source.legacyFishProfile.id), record.id);
      }
    }
    const sourceRecord = record.sourceRecord && typeof record.sourceRecord === 'object' ? record.sourceRecord as Row : {};
    for (const source of Array.isArray(sourceRecord.base44SourceRecords) ? sourceRecord.base44SourceRecords as Row[] : []) {
      if (source.id) mergedEntryTargets.set(String(source.id), record.id);
    }
    if (sourceRecord.legacyFishProfile?.id) {
      mergedLegacyTargets.set(String(sourceRecord.legacyFishProfile.id), record.id);
    }
  }

  const addedEntryTargets = new Map<string, string>();
  const addedLegacyTargets = new Map<string, string>();
  for (const record of importedRecords) {
    if (record.id.startsWith('base44-legacy-')) {
      addedLegacyTargets.set(record.id.slice('base44-legacy-'.length), record.id);
    } else if (record.id.startsWith('base44-')) {
      addedEntryTargets.set(record.id.slice('base44-'.length), record.id);
    }
  }

  const sourceOnly = new Set<string>(BASE44_SOURCE_ONLY_REVIEW_IDS);
  const catalogueEntries = entries.map(row => {
    const id = String(row.id || '');
    const addedTarget = addedEntryTargets.get(id);
    const mergedTarget = mergedEntryTargets.get(id);
    const disposition = addedTarget ? 'added' : mergedTarget ? 'merged' : sourceOnly.has(id) ? 'source-only-review' : 'unaccounted';
    return {
      sourceId: id,
      commonName: String(row.display_name || ''),
      scientificName: String(row.scientific_name || ''),
      entryType: String(row.entry_type || ''),
      sourceStatus: String(row.catalogue_status || ''),
      duplicateOfId: String(row.duplicate_of_id || ''),
      disposition,
      targetRecordId: addedTarget || mergedTarget || '',
    };
  });
  const legacyFishProfiles = legacyProfiles.map(profile => {
    const id = String(profile.id || '');
    const addedTarget = addedLegacyTargets.get(id);
    const mergedTarget = mergedLegacyTargets.get(id);
    const disposition = addedTarget ? 'added' : mergedTarget ? 'merged' : 'unaccounted';
    return {
      sourceId: id,
      commonName: String(profile.display_name || ''),
      scientificName: String(profile.scientific_name || ''),
      groupSlug: String(profile.group_slug || ''),
      disposition,
      targetRecordId: addedTarget || mergedTarget || '',
    };
  });
  const summarize = (items: { disposition: string }[]) => ({
    added: items.filter(item => item.disposition === 'added').length,
    merged: items.filter(item => item.disposition === 'merged').length,
    sourceOnlyReview: items.filter(item => item.disposition === 'source-only-review').length,
    unaccounted: items.filter(item => item.disposition === 'unaccounted').length,
  });
  const catalogueEntryCounts = summarize(catalogueEntries);
  const legacyProfileCounts = summarize(legacyFishProfiles);
  return {
    catalogueEntries: {
      sourceCount: entries.length,
      counts: catalogueEntryCounts,
      complete: catalogueEntryCounts.unaccounted === 0 && entries.length === catalogueEntries.length,
      records: catalogueEntries,
    },
    legacyFishProfiles: {
      sourceCount: legacyProfiles.length,
      counts: legacyProfileCounts,
      complete: legacyProfileCounts.unaccounted === 0 && legacyProfiles.length === legacyFishProfiles.length,
      records: legacyFishProfiles,
    },
  };
}
