/**
 * Aquarium Adventures — canonical application catalogue.
 *
 * All catalogue-backed screens should import from this module rather than
 * independently assembling taxonomy, species, food, chemistry and guide data.
 * Source modules remain as import/migration inputs until their records have
 * been fully normalised and reviewed; this registry is the single read model.
 *
 * Important: a catalogue record is not automatically a verified care profile.
 * Preserve each record's evidence/research status and never infer compatibility
 * or water-type suitability from its category alone.
 */
import { WATER_TYPE_CATEGORIES, WATER_TYPES, WATER_TYPE_LABELS, CHEMISTRY_TOPICS as SOURCE_CHEMISTRY_TOPICS, CHEMISTRY_DIRECTORY } from '../domain/taxonomy';
import { FISH_PREVIEW_RECORDS as SOURCE_FISH_PREVIEW_RECORDS, type FishPreviewRecord } from './fish-preview';
import { CATALOGUE_RESEARCH_CANDIDATES as SOURCE_RESEARCH_CANDIDATES, type CatalogueResearchCandidate } from './catalogue-research';
import { CATALOGUE_SHRIMP_PROFILES } from './shrimp-profile-enrichments';
import { TANGANYIKA_FISH_RESEARCH_CANDIDATES_01 } from './tanganyika-fish-research-candidates-01';
import { MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110 } from './marine-crustacean-research-candidates-110';

const ALL_RESEARCH_CANDIDATES: CatalogueResearchCandidate[] = [...SOURCE_RESEARCH_CANDIDATES, ...TANGANYIKA_FISH_RESEARCH_CANDIDATES_01, ...MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110];
import { FOOD_PRODUCT_PREVIEW as SOURCE_FOOD_PRODUCTS, AQUARIUM_PRODUCT_PREVIEW as SOURCE_AQUARIUM_PRODUCTS, type AquariumProductPreview } from './aquarium-products';
import { TREATMENT_GUIDES as SOURCE_TREATMENT_GUIDES, FOOD_GUIDES as SOURCE_FOOD_GUIDES, FEEDING_GUILDS as SOURCE_FEEDING_GUILDS, LEARNING_SOURCES as SOURCE_LEARNING_SOURCES, type TreatmentGuide, type FoodGuide } from './learning-guides';
import researchImageCandidates from './research-image-candidates.json';
import { FRESHWATER_PLANT_BATCH_01, FRESHWATER_PLANT_BATCH_02, FRESHWATER_PLANT_BATCH_03, FRESHWATER_PLANT_BATCH_04, FRESHWATER_PLANT_BATCH_05, FRESHWATER_PLANT_BATCH_06, FRESHWATER_PLANT_BATCH_07, FRESHWATER_PLANT_BATCH_08, FRESHWATER_PLANT_BATCH_09, FRESHWATER_PLANT_BATCH_10, FRESHWATER_PLANT_BATCH_11, FRESHWATER_PLANT_BATCH_12, FRESHWATER_PLANT_BATCH_13, FRESHWATER_PLANT_BATCH_14, FRESHWATER_PLANT_BATCH_15, FRESHWATER_PLANT_BATCH_16, FRESHWATER_PLANT_BATCH_17, type PlantCatalogueRecord } from './plant-catalogue';
import { MARINE_PLANT_BATCH_18 } from './marine-plant-catalogue';
import { FRESHWATER_PLANT_BATCH_18 } from './freshwater-plant-batch-18';
import fishRegisterMarkdown from '../../docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md?raw';
import { FISH_RESEARCH_PROFILES, createPendingFishResearchProfile, createCorydoradinaeResearchProfile, FISH_RESEARCH_CHECKLIST, type FishResearchProfile } from './fish-research-profiles';
import { BRACKISH_FISH_RESEARCH_BATCH_15 } from './brackish-fish-research-batch-15';
import { BRACKISH_FISH_RESEARCH_BATCH_17 } from './brackish-fish-research-batch-17';
import { BRACKISH_FISH_RESEARCH_BATCH_18 } from './brackish-fish-research-batch-18';
import { MARINE_FISH_RESEARCH_BATCH_01 } from './marine-fish-research-batch-01';
import { MARINE_FISH_RESEARCH_BATCH_02 } from './marine-fish-research-batch-02';
import { MARINE_FISH_RESEARCH_BATCH_02_ENRICHMENT } from './marine-fish-research-batch-02-enrichment';
import { MARINE_FISH_RESEARCH_BATCH_03 } from './marine-fish-research-batch-03';
import { FRESHWATER_FISH_RESEARCH_BATCH_02 } from './freshwater-fish-research-batch-02';
import { FRESHWATER_FISH_RESEARCH_BATCH_03 } from './freshwater-fish-research-batch-03';
import { FRESHWATER_FISH_RESEARCH_BATCH_07 } from './freshwater-fish-research-batch-07';
import { FRESHWATER_FISH_RESEARCH_BATCH_08 } from './freshwater-fish-research-batch-08';
// Discus remains one freshwater cichlid trade-group profile; colour strains are not separate catalogue species.
import { FRESHWATER_FISH_RESEARCH_BATCH_09 } from './freshwater-fish-research-batch-09';
import { FRESHWATER_FISH_RESEARCH_BATCH_12 } from './freshwater-fish-research-batch-12';
import { FRESHWATER_FISH_RESEARCH_BATCH_13 } from './freshwater-fish-research-batch-13';
import { FRESHWATER_FISH_RESEARCH_BATCH_14 } from './freshwater-fish-research-batch-14';
import { FRESHWATER_FISH_RESEARCH_BATCH_28 } from './freshwater-fish-research-batch-28';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101 } from './freshwater-shrimp-research-candidates-101';
import { FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102 } from './freshwater-shrimp-research-candidates-102';
import { FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104 } from './freshwater-mollusc-research-candidates-104';
import { FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_107 } from './freshwater-mollusc-research-candidates-107';
import { FRESHWATER_FISH_RESEARCH_BATCH_33 } from './freshwater-fish-research-batch-33';
import { FRESHWATER_FISH_RESEARCH_BATCH_35 } from './freshwater-fish-research-batch-35';
import { FRESHWATER_FISH_RESEARCH_BATCH_36 } from './freshwater-fish-research-batch-36';
import { FRESHWATER_FISH_RESEARCH_BATCH_37 } from './freshwater-fish-research-batch-37';
import { FRESHWATER_FISH_RESEARCH_BATCH_38 } from './freshwater-fish-research-batch-38';
import { FRESHWATER_FISH_RESEARCH_BATCH_39 } from './freshwater-fish-research-batch-39';
import { FRESHWATER_FISH_RESEARCH_BATCH_40 } from './freshwater-fish-research-batch-40';
import { FRESHWATER_FISH_RESEARCH_BATCH_41 } from './freshwater-fish-research-batch-41';
import { FRESHWATER_FISH_RESEARCH_BATCH_42 } from './freshwater-fish-research-batch-42';

// Batch 15 enriches existing rows; Batches 17 and 18 add new canonical fish profiles.
// Marine fish Batches 01 and 02 add 30 research-incomplete profiles; legal holds remain active.
Object.assign(FISH_RESEARCH_PROFILES, BRACKISH_FISH_RESEARCH_BATCH_15, BRACKISH_FISH_RESEARCH_BATCH_17, BRACKISH_FISH_RESEARCH_BATCH_18, MARINE_FISH_RESEARCH_BATCH_01);
Object.assign(FISH_RESEARCH_PROFILES, MARINE_FISH_RESEARCH_BATCH_02);
Object.assign(FISH_RESEARCH_PROFILES, MARINE_FISH_RESEARCH_BATCH_03);
for (const [id, update] of Object.entries(MARINE_FISH_RESEARCH_BATCH_02_ENRICHMENT)) {
  const current = FISH_RESEARCH_PROFILES[id];
  if (!current) continue;
  FISH_RESEARCH_PROFILES[id] = {
    ...current,
    ...update,
    sources: [...(current.sources || []), ...(update.sources || [])],
    unresolved: current.unresolved,
  };
}
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_02, FRESHWATER_FISH_RESEARCH_BATCH_03);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_07, FRESHWATER_FISH_RESEARCH_BATCH_08);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_09);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_12, FRESHWATER_FISH_RESEARCH_BATCH_13, FRESHWATER_FISH_RESEARCH_BATCH_14);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_28);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_33);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_35);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_36);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_37);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_38);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_39);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_40);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_41);
Object.assign(FISH_RESEARCH_PROFILES, FRESHWATER_FISH_RESEARCH_BATCH_42);

export { WATER_TYPE_CATEGORIES, WATER_TYPES, WATER_TYPE_LABELS, CHEMISTRY_DIRECTORY };
export type { WaterType } from '../domain/taxonomy';
export type { FishPreviewRecord, CatalogueResearchCandidate, AquariumProductPreview, TreatmentGuide, FoodGuide, PlantCatalogueRecord };

export type CatalogueRecordKind = 'species' | 'research-candidate' | 'imported-entry' | 'plant' | 'food-product' | 'chemistry-product' | 'medical-product' | 'food-guide' | 'treatment-guide' | 'chemistry-topic' | 'feeding-guild' | 'educational-source';
export type CatalogueReviewStatus = 'research-preview' | 'research-candidate' | 'published' | 'educational-guide' | 'product-reference' | 'legal-review';

export interface CanonicalCatalogueRecord {
  id: string;
  kind: CatalogueRecordKind;
  domain: 'Organisms' | 'Food' | 'Chemistry' | 'Medical Care' | 'Reference';
  categoryId: string;
  parentSubcategoryId?: string;
  parentSubcategory?: string;
  mainCategory: string;
  subcategory: string;
  subcategoryId: string;
  commonName: string;
  scientificName?: string;
  aliases: string[];
  waterTypes: string[];
  /** The single water-type category assigned to this catalogue item. */
  primaryWaterType?: string;
  summary: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: string;
  imageMatchType?: 'exact' | 'lookalike';
  imageNotes?: string;
  waterTypeAssignmentPending?: boolean;
  evidenceUrl?: string;
  status: CatalogueReviewStatus;
  sourceRecord: unknown;
  researchProfile?: FishResearchProfile;
  additionalSources?: unknown[];
}

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const sameLabel = (left: string, right: string) => slug(left) === slug(right);

/**
 * Single water-type category overrides for species whose adult aquarium home
 * must take precedence over temporary or secondary habitat use.
 */
const REGISTERED_FISH_PRIMARY_WATER_OVERRIDES: Record<string, 'Freshwater' | 'Brackish' | 'Marine'> = {
  // Knight goby: freshwater aquarium keeping is documented; low-brackish tolerance is secondary.
  'stigmatogobius-sadanundio': 'Freshwater',
  // Identified B. doriae: brackish is the safer primary aquarium home; hard alkaline freshwater is reported for some populations.
  'brachygobius-doriae': 'Brackish',
  // Monos: OATA says juveniles can be brackish, while adults do best in full-strength seawater.
  'monodactylus-argenteus': 'Marine',
  'monodactylus-sebae': 'Marine',
  // Spotted scat adults do best in full-strength seawater; do not apply the juvenile brackish option as the adult home.
  'scatophagus-argus': 'Marine',
  // Copperband butterflyfish is a marine reef species; occasional estuarine records are not a second browse category.
  'chelmon-rostratus': 'Marine',
  // Green spotted puffer can be maintained in freshwater; low brackish salinity may support longer life.
  'dichotomyctere-nigroviridis': 'Freshwater',
  // Figure-eight puffer occurs most often in freshwater and can be maintained there; a little salt may support longevity.
  'dichotomyctere-ocellatus': 'Freshwater',
  // Violet goby is primarily a brackish aquarium fish; freshwater juveniles are not a long-term freshwater recommendation.
  'gobioides-broussonnetii': 'Brackish',
  // Jarbua terapon is mainly marine; aquarium care source gives SG 1.020–1.025.
  'terapon-jarbua': 'Marine',
  // Banded archerfish is best placed in brackish; distinguish it from the freshwater-capable seven-spot archerfish.
  'toxotes-jaculatrix': 'Brackish',
  'toxotes-chatareus': 'Freshwater',
  // Mangrove red snapper and tarpon move into estuaries/freshwater as juveniles but adults use marine habitats.
  'lutjanus-argentimaculatus': 'Marine',
  'megalops-atlanticus': 'Marine',
  // Freshwater-capable species remain Freshwater even when they tolerate brackish habitat.
  'toxotes-microlepis': 'Freshwater',
  'etroplus-suratensis': 'Freshwater',
  'pseudetroplus-maculatus': 'Freshwater',
  'hypseleotris-compressa': 'Freshwater',
  'zenarchopterus-dunckeri': 'Freshwater',
  'datnioides-campbelli': 'Freshwater',
  'polynemus-paradiseus': 'Freshwater',
  'oryzias-dancena': 'Freshwater',
  'platystacus-cotylephorus': 'Freshwater',
  'selenotoca-multifasciata': 'Marine',
  'omobranchus-zebra': 'Brackish',
  'pseudomugil-cyanodorsalis': 'Brackish',
  // Captive guidance supports freshwater adaptation; retain brackish habitat as a compatibility note.
  'pseudomugil-inconspicuus': 'Freshwater',
  // Mostly freshwater stream/pond fish; brackish occurrence is compatibility, not a second browse home.
  'dawkinsia-filamentosa': 'Freshwater',
  // Predominantly freshwater lowland swamps and streams; only some localities are slightly brackish.
  'epiplatys-annulatus': 'Freshwater',
  // Field records show adults and juveniles mainly in freshwater or mildly brackish streams; freshwater is primary.
  'gymnothorax-polyuranodon': 'Freshwater',
  // Specialist aquarium guidance prefers brackish water; freshwater entry is tidal.
  'butis-butis': 'Brackish',
};

function selectExclusiveWaterType(waterTypes: string[] = [], preferredWaterType?: string): string | undefined {
  const allowed = ['Freshwater', 'Brackish', 'Marine'];
  if (preferredWaterType && allowed.includes(preferredWaterType) && waterTypes.includes(preferredWaterType)) {
    return preferredWaterType;
  }
  // Freshwater-capable fish remain in Freshwater; brackish compatibility is not a second category.
  return allowed.find(waterType => waterTypes.includes(waterType));
}

const REGISTERED_FISH_WATER_TYPE_PENDING = new Set([
  'mangarinus-waterousi',
  'acentrogobius-viridipunctatus',
  'glossogobius-callidus',
  'croilia-mossambica',
  'mugilogobius-wilsoni',
  'mugilogobius-rivulus',
  'pseudogobius-olorum',
  'stenogobius-genivittatus',
  'redigobius-bikolanus',
  'redigobius-balteatus',
  'redigobius-chrysosoma',
  'psammogobius-biocellatus',
  'awaous-ocellaris',
  'mugilogobius-notospilus',
  'brachygobius-sp',
  // Other mixed-water species held until adult aquarium salinity is resolved.
  'ariopsis-seemanni',
  'plotosus-canius',
  'bostrychus-sinensis',
  'scatophagus-tetracanthus',
  // Population- or habitat-dependent species without a reliable captive salinity target.
  'oryzias-javanicus',
  'fundulus-grandis',
  'zenarchopterus-dispar',
]);
function resolveOrganismPath(category: string, rawSubcategory: string, waterTypes: string[] = [], primaryWaterType?: string) {
  const categoryAliases: Record<string, string[]> = {
    'Fish': ['fish'],
    'Crustaceans': ['crustaceans', 'shrimp-crustaceans'],
    'Shrimp': ['crustaceans', 'shrimp-crustaceans'],
    'Snails and molluscs': ['snails-molluscs', 'molluscs'],
    'Aquatic plants': ['plants'],
    'Suitable plants': ['plants'],
    'Marine plants and algae': ['plants-algae'],
    'Other freshwater invertebrates': ['invertebrates'],
    'Other marine invertebrates': ['invertebrates'],
    'Other verified brackish organisms': ['invertebrates'],
  };
  const aliases = categoryAliases[category] || [slug(category)];
  const subcategory = category === 'Fish' && sameLabel(rawSubcategory, 'Corydoras') ? 'Corydoras & Aspidoras' : rawSubcategory;
  const waterTypePriority = ['Freshwater', 'Brackish', 'Marine'] as (keyof typeof WATER_TYPE_CATEGORIES)[];
  // Resolve a fish group only inside its one assigned water-type taxonomy.
  // Falling through to another water type can place "Other brackish fish"
  // inside Fresh Water when the fish's primary home is Freshwater.
  const selectedWaterType = (
    primaryWaterType && primaryWaterType in WATER_TYPE_CATEGORIES
      ? primaryWaterType as keyof typeof WATER_TYPE_CATEGORIES
      : waterTypePriority.find(value => waterTypes.includes(value)) || (category === 'Fish' ? 'Freshwater' : undefined)
  );
  const taxonomy = selectedWaterType
    ? WATER_TYPE_CATEGORIES[selectedWaterType].find(item => aliases.includes(item.id) || sameLabel(item.label, category))
    : undefined;
  const categoryId = taxonomy?.id || aliases[0];
  if (taxonomy) {
    const nested = Object.entries(taxonomy.nestedSubcategories || {}).find(([, children]) => children.some(child => sameLabel(child, subcategory)));
    if (nested) return { categoryId, parentSubcategoryId: slug(nested[0]), parentSubcategory: nested[0], subcategory, subcategoryId: slug(subcategory) };
    const direct = taxonomy.subcategories.find(item => sameLabel(item, subcategory));
    if (direct) return { categoryId, subcategory: direct, subcategoryId: slug(direct) };
    if (category === 'Fish') {
      const fallbackLabel = selectedWaterType === 'Freshwater' ? 'Other freshwater fish'
        : selectedWaterType === 'Brackish' ? 'Other brackish fish'
          : 'Other marine fish';
      const fallback = taxonomy.subcategories.find(item => sameLabel(item, fallbackLabel));
      if (fallback) return { categoryId, subcategory: fallback, subcategoryId: slug(fallback) };
    }
  }
  return { categoryId, subcategory, subcategoryId: slug(subcategory) };
}

const foodSubcategoryById: Record<string, { label: string; id: string }> = {
  'hikari-algae-wafers': { label: 'Wafers and tablets', id: 'wafers-tablets' },
  'tetra-pleco-spirulina': { label: 'Wafers and tablets', id: 'wafers-tablets' },
  'tetramin-flakes': { label: 'Flakes', id: 'flakes' },
  'hikari-micro-pellets': { label: 'Micro pellets and granules', id: 'micro-pellets' },
};

const chemistrySubcategoryById: Record<string, { label: string; id: string; parent: string; parentLabel: string }> = {
  'daro-aqua-chlor': { label: 'Water conditioners', id: 'conditioners', parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment' },
  'api-stress-coat': { label: 'Water conditioners', id: 'conditioners', parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment' },
  'tetra-aquasafe': { label: 'Water conditioners', id: 'conditioners', parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment' },
  'seachem-acid-buffer': { label: 'pH and KH buffers', id: 'buffers', parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment' },
  'seachem-clarity': { label: 'Water clarifiers', id: 'clarifiers', parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment' },
};

const speciesRecords: CanonicalCatalogueRecord[] = SOURCE_FISH_PREVIEW_RECORDS.map(record => {
  const placement = resolveOrganismPath('Fish', record.subcategory || record.group, record.waterTypes || []);
  // A matching research-candidate record can carry a confirmed user-supplied
  // photograph even when the detailed preview record predates that image.
  // Preserve an image already assigned directly to the preview record.
  const researchMatch = ALL_RESEARCH_CANDIDATES.find(candidate => candidate.id === record.id);
  const resolvedRecord = record.imageUrl || !researchMatch?.imageUrl
    ? record
    : { ...record, ...researchMatch };
  return {
    id: resolvedRecord.id,
    kind: 'species',
    domain: 'Organisms',
    categoryId: placement.categoryId,
    parentSubcategoryId: placement.parentSubcategoryId,
    parentSubcategory: placement.parentSubcategory,
    mainCategory: 'Fish',
    subcategory: placement.subcategory,
    subcategoryId: placement.subcategoryId,
    commonName: resolvedRecord.commonName,
    scientificName: resolvedRecord.scientificName,
    aliases: resolvedRecord.formerNames || [],
    waterTypes: resolvedRecord.waterTypes || [],
    summary: resolvedRecord.beginnerNote,
    imageUrl: resolvedRecord.imageUrl,
    imageSourceUrl: resolvedRecord.imageSourceUrl,
    imageCredit: resolvedRecord.imageCredit,
    imageLicense: resolvedRecord.imageLicense,
    imageStatus: resolvedRecord.imageStatus,
    evidenceUrl: resolvedRecord.evidenceUrl,
    status: 'research-preview',
    sourceRecord: resolvedRecord,
  };
});

function mergeResearchCandidatesByIdentity(records: CatalogueResearchCandidate[]): CatalogueResearchCandidate[] {
  const byId = new Map<string, CatalogueResearchCandidate>();
  for (const incoming of records) {
    const existing = byId.get(incoming.id);
    if (!existing) { byId.set(incoming.id, incoming); continue; }
    const isCorydoras = existing.category === 'Fish' && incoming.category === 'Fish'
      && [existing.subcategory, incoming.subcategory].some(value => sameLabel(value, 'Corydoras') || sameLabel(value, 'Corydoras & Aspidoras'));
    const preferIncomingCoryEntry = isCorydoras && sameLabel(incoming.subcategory, 'Corydoras & Aspidoras');
    const useIncomingImage = Boolean(incoming.imageUrl && (!existing.imageUrl || incoming.imageStatus === 'cleared'));
    byId.set(incoming.id, {
      ...existing,
      commonName: preferIncomingCoryEntry ? incoming.commonName : existing.commonName,
      scientificName: preferIncomingCoryEntry ? incoming.scientificName : existing.scientificName,
      subcategory: isCorydoras ? 'Corydoras & Aspidoras' : existing.subcategory,
      aliases: [...new Set([...(existing.aliases || []), ...(incoming.aliases || []), ...(existing.commonName !== incoming.commonName ? [existing.commonName] : []), ...(existing.scientificName !== incoming.scientificName ? [existing.scientificName] : [])].filter(Boolean))],
      waterTypes: [...new Set([...(existing.waterTypes || []), ...(incoming.waterTypes || [])])],
      imageUrl: useIncomingImage ? incoming.imageUrl : existing.imageUrl || incoming.imageUrl,
      imageSourceUrl: useIncomingImage ? incoming.imageSourceUrl : existing.imageSourceUrl || incoming.imageSourceUrl,
      imageCredit: useIncomingImage ? incoming.imageCredit : existing.imageCredit || incoming.imageCredit,
      imageLicense: useIncomingImage ? incoming.imageLicense : existing.imageLicense || incoming.imageLicense,
      imageStatus: useIncomingImage ? incoming.imageStatus : existing.imageStatus || incoming.imageStatus,
      imageReviewedAt: useIncomingImage ? incoming.imageReviewedAt : existing.imageReviewedAt || incoming.imageReviewedAt,
      imageNotes: useIncomingImage ? incoming.imageNotes : existing.imageNotes || incoming.imageNotes,
    });
  }
  return [...byId.values()];
}


/**
 * Publish established ornamental shrimp colour/pattern lines as independently
 * searchable catalogue listings while retaining their shared taxonomic record.
 * These are trade forms, not invented species. Variety photos are deliberately
 * left unset until an image actually depicts that exact line.
 */
function expandShrimpTradeListings(records: CatalogueResearchCandidate[]): CatalogueResearchCandidate[] {
  const variants: Record<string, Array<{ name: string; aliases: string[] }>> = {
    'neocaridina-davidi': [
      { name: 'Blue Dream Shrimp', aliases: ['Dream Blue Shrimp', 'Blue Neocaridina', 'Blue Dream'] },
      { name: 'Blue Velvet Shrimp', aliases: ['Blue Velvet Neocaridina', 'Blue Velvet'] },
      { name: 'Blue Jelly Shrimp', aliases: ['Blue Jelly Neocaridina', 'Blue Jelly'] },
      { name: 'Aura Blue Shrimp (Neocaridina)', aliases: ['Aura Blue Neocaridina Shrimp', 'QPS Aura Blue', 'Aura Blue (Neocaridina)'] },
      { name: 'Yellow Goldenback Shrimp', aliases: ['Yellow Golden Back', 'Yellow Goldenback', 'Golden Back Shrimp', '24K Yellow', '24k Yellow', 'Yellow Neon Shrimp'] },
      { name: 'Yellow Fire Shrimp', aliases: ['Yellow Fire Neocaridina', 'Yellow Fire/Neon Shrimp', 'Yellow Fire'] },
      { name: 'Bloody Mary Shrimp', aliases: ['Bloody Mary Neocaridina', 'Supreme Red Shrimp', 'Red Bloody Mary Shrimp', 'Bloody Mary'] },
      { name: 'Sakura Red Shrimp', aliases: ['Sakura Red', 'Sakura Shrimp', 'Deep Red Shrimp', 'Red Sakura Shrimp'] },
      { name: 'Fire Red Shrimp', aliases: ['Fire Reds', 'Fire Red Neocaridina', 'Red Fire Shrimp', 'Painted Fire Red Shrimp', 'Fire Red'] },
      { name: 'Red Rili Shrimp', aliases: ['Rili Red Shrimp', 'Red Rili Neocaridina', 'Red Rili'] },
      { name: 'Orange Rili Shrimp', aliases: ['Orange Rili Neocaridina', 'Orange Rili'] },
      { name: 'Black Rose Shrimp', aliases: ['Black Neocaridina Shrimp', 'Black Shrimp', 'Black Sakura', 'Black Chocolate Shrimp', 'Black Diamond Shrimp', 'Black Rose'] },
      { name: 'Orange Sunkist Shrimp', aliases: ['Orange Pumpkin Shrimp', 'Sunkist Orange Shrimp', 'Sunkist Orange Cherry Shrimp', 'Pumpkin Shrimp', 'Pumpkin Neocaridina', 'Orange Sunkist', 'Pumpkin'] },
      { name: 'Black Rili Shrimp', aliases: ['Black Rili Neocaridina', 'Black Rili', 'Carbon Rili'] },
      { name: 'Black Cherry Shrimp', aliases: ['Black Cherry Neocaridina', 'Black Cherry'] },
      { name: 'Black Coco Cherry Shrimp', aliases: ['Black Coco Cherry'] },
      { name: 'Black Velvet Shrimp', aliases: ['Black Velvet Neocaridina', 'Black Velvet'] },
      { name: 'Blue Carbon Shrimp', aliases: ['Blue Carbon Neocaridina', 'Blue Carbon'] },
      { name: 'Blue Diamond Shrimp', aliases: ['Blue Diamond Neocaridina', 'Blue Diamond'] },

      { name: 'Yellow Neocaridina Shrimp', aliases: ['Yellow Neocaridina', 'Yellow Shrimp'] },
      { name: 'Rili Shrimp', aliases: ['Rili', 'Rili Pattern'] },
      { name: 'Blue Rili Shrimp', aliases: ['Blue Rili Neocaridina', 'Blue Rili'] },
      { name: 'Chocolate Cherry Shrimp', aliases: ['Chocolate Cherry Neocaridina', 'Chocolate Cherry'] },
      { name: 'Green Fire Shrimp', aliases: ['Green Fire Neocaridina', 'Green Fire'] },
      { name: 'Yellow Cherry Shrimp', aliases: ['Yellow Cherry Neocaridina', 'Lemon/Yellow Cherry Shrimp', 'Yellow Cherry'] },
      { name: 'Orange Fire Shrimp', aliases: ['Orange Fire Neocaridina', 'Orange Fire'] },
      { name: 'Orange Sakura Shrimp', aliases: ['Orange Sakura Neocaridina', 'Orange Sakura'] },
      { name: 'Dark Red Shrimp', aliases: ['Dark Red Neocaridina', 'Dark Red', 'Red Dimeri'] },
      { name: 'Yellow Rili Shrimp', aliases: ['Yellow Rili Neocaridina', 'Yellow Rili'] },
      { name: 'Yellow Sakura Shrimp', aliases: ['Yellow Sakura Neocaridina', 'Yellow Sakura'] },
      { name: 'Green Rili Shrimp', aliases: ['Green Rili Neocaridina', 'Green Rili'] },
      { name: 'Green Jade Shrimp', aliases: ['Green Jade Neocaridina', 'Green Jade'] },
      { name: 'Snow White Shrimp', aliases: ['Snowhite Neocaridina', 'Whitepearl Neocaridina', 'Snowhite / Whitepearl'] },
      { name: 'Aura Blue Shrimp', aliases: ['Aura Blue Neocaridina', 'Aura Blue'] },
      { name: 'Sushi Shrimp', aliases: ['Sushi Neocaridina', 'Sushi'] },
      { name: 'Orange Shrimp', aliases: ['Orange Neocaridina', 'Orange'] },
      { name: 'Dark Blue Shrimp', aliases: ['Dark Blue Neocaridina', 'Dark Blue'] },
      { name: 'Chocolate Shrimp', aliases: ['Chocolate Neocaridina', 'Chocolate'] },
      { name: 'Blue Sushi Shrimp', aliases: ['Blue Sushi Neocaridina', 'Blue Sushi'] },
    ],
    'neocaridina-snowball-shrimp': [
      { name: 'Blue Pearl Shrimp', aliases: ['Blue Pearl/Pol Shrimp', 'Pol Shrimp', 'Blue Pearl'] },
    ],
    'caridina-bee-shrimp': [
      { name: 'Crystal Red Shrimp', aliases: ['Red Bee Shrimp', 'Crystal Red Bee', 'Crystal Red', 'Red Bee Grade SSSS', 'Crystal Red Mosura', 'Mosura Crystal Red', 'Crystal Red Hinomaru', 'Hinomaru Crystal Red'] },
      { name: 'Crystal Black Shrimp', aliases: ['Black Bee Shrimp', 'Crystal Black Bee', 'Crystal Black'] },
      { name: 'Blue Bolt Shrimp', aliases: ['Blue Bolt Taiwan Bee', 'Extreme Blue Bolt', 'Deep Blue Bolt Shrimp', 'Blue Bolt'] },
      { name: 'Red Bolt Shrimp', aliases: ['Red Steel Shrimp', 'Red Bolt'] },
      { name: 'King Kong Shrimp', aliases: ['Black King Kong Shrimp', 'Black King Kong', 'BKK Shrimp', 'Extreme Black King Kong Shrimp', 'King Kong'] },
      { name: 'Red King Kong Shrimp', aliases: ['Extreme Red King Kong Shrimp', 'Red King Kong'] },
      { name: 'Panda Shrimp', aliases: ['Black Panda Shrimp', 'Panda Taiwan Bee', 'Panda', 'Black Panda'] },
      { name: 'Red Panda Shrimp', aliases: ['Wine Red Panda', 'Red Panda'] },
      { name: 'Wine Red Shrimp', aliases: ['Wine Red Taiwan Bee Shrimp', 'Red Wine Taiwan Bee', 'Wine Red', 'Red Wine Taiwan Bee'] },
      { name: 'Golden Bee Shrimp', aliases: ['Golden Bee'] },
      { name: 'Pure Red Line Shrimp', aliases: ['PRL Shrimp', 'Pure Red Line Crystal', 'Pure Red Line'] },
      { name: 'Pure Black Line Shrimp', aliases: ['PBL Shrimp', 'Pure Black Line'] },
      { name: 'Red Galaxy Pinto Shrimp', aliases: ['Red Galaxy Shrimp', 'Red Galaxy Fishbone Pinto', 'Red Galaxy Pinto', 'Red Galaxy'] },
      { name: 'Black Galaxy Pinto Shrimp', aliases: ['Black Pinto Shrimp', 'Black Galaxy Pinto', 'Black Galaxy Zebra Pinto', 'Black Fishbone Pinto'] },
      { name: 'Black Stardust Shrimp', aliases: ['Black Stardust'] },
      { name: 'Red Stardust Shrimp', aliases: ['Red Stardust BOA', 'Red Stardust'] },
      { name: 'White Bee Shrimp', aliases: ['White Taiwan Bee', 'White Bee'] },
      { name: 'Blue Shadow Mosura Shrimp', aliases: ['Blue Shadow Mosura'] },
      { name: 'Yellow King Kong Shrimp', aliases: ['Yellow King Kong'] },
      { name: 'Zebra Pinto Shrimp', aliases: ['Zebra Pinto'] },
    ],
    'caridina-tiger-trade-shrimp': [
      { name: 'Red Fancy Tiger Shrimp', aliases: ['Red Fancy Tiger'] },
      { name: 'Tangerine Tiger Shrimp', aliases: ['Tangerine Tiger'] },
      { name: 'Black Galaxy Tiger Shrimp', aliases: ['Black Galaxy Tiger'] },
    ],
  };
  const expanded: CatalogueResearchCandidate[] = [];
  for (const record of records) {
    const lines = variants[record.id];
    if (!lines) { expanded.push(record); continue; }
    const claimed = new Set(lines.flatMap(line => [line.name, ...line.aliases].map(value => value.toLowerCase())));
    const parent = {
      ...record,
      commonName: record.id === 'neocaridina-davidi' ? 'Cherry Shrimp (Neocaridina shrimp)' : record.commonName,
      aliases: (record.aliases || []).filter(alias => !claimed.has(alias.toLowerCase())),
    };
    expanded.push(parent);
    for (const line of lines) {
      const id = `${record.id}-${slug(line.name)}`;
      const profile = record.profile ? {
        ...record.profile,
        identification: `${line.name} is a supplier-listed trade name or colour/pattern line within the ${record.commonName} group. ${record.profile.identification || ''}`.trim(),
      } : record.profile;
      expanded.push({
        ...record,
        id,
        commonName: record.id === 'caridina-bee-shrimp' ? `${line.name} (Bee shrimp)` : record.id === 'caridina-tiger-trade-shrimp' ? `${line.name} (Tiger Caridina)` : `${line.name} (Neocaridina shrimp)`,
        aliases: [...new Set([record.commonName, record.scientificName || '', ...line.aliases].filter(Boolean))],
        summary: `${line.name} is a supplier-listed trade name or colour/pattern line within the ${record.commonName} group. It retains the group's taxonomic identification and care requirements; it is not a separate species.`,
        profile,
        imageUrl: undefined,
        imageSourceUrl: undefined,
        imageCredit: undefined,
        imageLicense: undefined,
        imageStatus: undefined,
        imageReviewedAt: undefined,
        imageNotes: `No variety-specific image assigned. Do not reuse a photograph of a different shrimp colour line as an exact image for this listing.`,
        researchNotes: [...(record.researchNotes || []), `Catalogue presentation: listed separately as ${line.name} for direct name search. This is a trade colour/pattern name or line, not a separate species; retain the parent taxonomic uncertainty and shared husbandry evidence.`],
      });
    }
  }
  return expanded;
}

const existingSpeciesIds = new Set(speciesRecords.map(record => record.id));
// Hold records out of the public aquarium catalogue when the stored evidence
// explicitly fails to establish aquarium suitability or requires a non-aquarium habitat.
const aquariumScopeExcludedResearchIds = new Set([
  'za-marine-diloma-tabularis',
  'za-marine-nassarius-arcularius-plicatus',
]);
const mergedResearchCandidates = mergeResearchCandidatesByIdentity([
  ...ALL_RESEARCH_CANDIDATES,
  ...FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101,
  ...FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102,
  ...FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104,
  ...FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_107,
]).map(record => ({
  ...record,
  profile: record.profile || CATALOGUE_SHRIMP_PROFILES[record.id],
}));
const researchRecords: CanonicalCatalogueRecord[] = expandShrimpTradeListings(mergedResearchCandidates)
  .filter(record => !existingSpeciesIds.has(record.id) && !aquariumScopeExcludedResearchIds.has(record.id))
  .map(record => {
    const inferredPrimaryWaterType = (['Freshwater', 'Brackish', 'Marine'] as const).find(waterType => record.waterTypes?.includes(waterType));
    const primaryWaterType = record.primaryWaterType && record.waterTypes?.includes(record.primaryWaterType)
      ? record.primaryWaterType
      : inferredPrimaryWaterType;
    const assignedWaterType = selectExclusiveWaterType(record.waterTypes || [], primaryWaterType);
    const assignedWaterTypes = assignedWaterType ? [assignedWaterType] : [];
    const placement = resolveOrganismPath(record.category, record.subcategory, assignedWaterTypes, assignedWaterType);
    const candidate = (researchImageCandidates as Record<string, {
      imageUrl?: string; imageSourceUrl?: string; imageCredit?: string; imageLicense?: string;
      imageStatus?: string; imageReviewedAt?: string; imageIdentityStatus?: string;
      imageIdentityConfirmedAt?: string; imageMatchType?: 'exact' | 'lookalike'; imageNotes?: string;
    }>)[record.id];
    // Apply a researched candidate image only where the canonical record has no image.
    // Keep the image source, attribution, licence and review metadata alongside the record.
    const displayableCandidateImageStatus = ['cleared', 'needs_review', 'lookalike_pending_authorisation', 'lookalike_authorised'].includes(candidate?.imageStatus || '');
    const resolvedRecord = !record.imageUrl && candidate?.imageUrl && candidate.imageSourceUrl
      && candidate.imageCredit && candidate.imageLicense && displayableCandidateImageStatus
      ? { ...record, ...candidate }
      : record;
    return {
      id: resolvedRecord.id,
      kind: 'research-candidate',
      domain: 'Organisms',
      categoryId: placement.categoryId,
      parentSubcategoryId: placement.parentSubcategoryId,
      parentSubcategory: placement.parentSubcategory,
      mainCategory: resolvedRecord.category,
      subcategory: placement.subcategory,
      subcategoryId: placement.subcategoryId,
      commonName: resolvedRecord.commonName,
      scientificName: resolvedRecord.scientificName,
      aliases: resolvedRecord.aliases || [],
      waterTypes: assignedWaterTypes,
      primaryWaterType: assignedWaterType,
      waterTypeAssignmentPending: resolvedRecord.category === 'Fish' && !(resolvedRecord.waterTypes?.length),
      summary: resolvedRecord.summary || '',
      imageUrl: resolvedRecord.imageUrl,
      imageSourceUrl: resolvedRecord.imageSourceUrl,
      imageCredit: resolvedRecord.imageCredit,
      imageLicense: resolvedRecord.imageLicense,
      imageStatus: resolvedRecord.imageStatus,
      imageMatchType: resolvedRecord.imageMatchType,
      imageNotes: resolvedRecord.imageNotes,
      evidenceUrl: resolvedRecord.sourceUrl,
      status: 'research-candidate',
      sourceRecord: { ...resolvedRecord, primaryWaterType: assignedWaterType },
    };
  });

const fishRegisterEntryPattern = /^- \*\*(.+?)\*\* — \*(.+?)\*(?: sensu lato)? · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · \`([^\`]+)\`$/;
const fishRegisterStart = fishRegisterMarkdown.indexOf('## Complete fish inventory');
const fishRegisterEnd = fishRegisterMarkdown.indexOf('## Verification status', fishRegisterStart);
if (fishRegisterStart < 0 || fishRegisterEnd < 0) {
  throw new Error('Fish register is missing its canonical inventory section boundaries.');
}
const canonicalFishRegister = fishRegisterMarkdown.slice(fishRegisterStart, fishRegisterEnd);
const fishRegisterEntries = canonicalFishRegister.split(/\r?\n/).flatMap(line => {
  const match = line.match(fishRegisterEntryPattern);
  if (!match) return [];
  const waterTypes = match[4] === 'Water type to confirm' ? [] : match[4].split(', ');
  return [{
    commonName: match[1],
    scientificName: match[2],
    subcategory: match[3],
    waterTypes,
    id: match[5],
  }];
});
// Historical batch notes and prior inventory snapshots elsewhere in the document
// are not part of the active catalogue and must never be parsed as live entries.
const fishRegisterUniqueIdCount = new Set(fishRegisterEntries.map(entry => entry.id)).size;
const fishRegisterUniqueNameCount = new Set(fishRegisterEntries.map(entry => entry.commonName)).size;
if (fishRegisterEntries.length === 0
  || fishRegisterUniqueIdCount !== fishRegisterEntries.length
  || fishRegisterUniqueNameCount !== fishRegisterEntries.length) {
  throw new Error(
    'Fish register inventory failed validation: expected a non-empty inventory with unique canonical fish IDs and common names; received '
    + fishRegisterEntries.length + ' entries, ' + fishRegisterUniqueIdCount
    + ' unique IDs and ' + fishRegisterUniqueNameCount + ' unique common names.'
  );
}

// The GitHub fish register is the authoritative publication inventory.
// Source records contribute only their already-recorded image/alias metadata;
// identity, group and water-type placement are taken from the register.
const northernCapeLiveFishPermitNotice = 'NORTHERN CAPE — LIVE FISH POSSESSION: Section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 says a permit is needed to possess live fish or spawn, and to import, export or transport live fish in the Province, unless the exact fish is listed in Schedule 6. Among the active AA fish records, only Common Carp (*Cyprinus carpio*) matches the Schedule 6 fish list; its separate invasive-species prohibition is shown on its own profile. On the wording of section 43, a permit is therefore required for other live fish. Schedule 5 separately calls domesticated ornamental koi and most exotic aquarium fish “pet species”, but section 43 does not expressly give those pets an exemption. The overlap needs written confirmation from the Northern Cape conservation authority; do not assume the pet listing cancels section 43. Section 41 separately requires a permit before releasing live fish into an aquatic system, except for immediate return of an indigenous fish to the same system. Section 44 adds buying/selling permit controls for live carp, bluegill, trout, black bass and banded tilapia.';
const northernCapeSchedule1FishIds = new Set(['galaxias-zebratus', 'sandelia-bainsii', 'sandelia-capensis']);
const northernCapeSchedule3FishIds = new Set(['clinus-superciliosus', 'pseudocrenilabrus-philander', 'tilapia-sparrmanii']);
const northernCapeCommonCarpNotice = 'NORTHERN CAPE — COMMON CARP: NO ordinary home possession for common carp. Cyprinus carpio is listed as an invasive species in Schedule 6. Section 43(2) only removes the section 43 permit rule for Schedule 6 fish; it does not make them lawful to keep. Section 55 separately prohibits possession, import, export, transport and trade in invasive species, and prohibits breeding or keeping invasive animal specimens. Schedule 5 lists domesticated ornamental koi as a pet species, but the Act does not expressly say that this pet listing overrides section 55. Koi home-keeping status is NOT YET CHECKED; obtain written Northern Cape guidance before possession, purchase or movement. Section 72(2) allows written exemptions only for research or nature conservators.';
const nationalVeterinaryImportNotice = 'INTERNATIONAL IMPORT INTO SOUTH AFRICA: Section 6 of the Animal Diseases Act requires a veterinary import permit from the Department of Agriculture before a live fish is imported into South Africa or moved in transit through the country. This is a border-import rule, not a provincial movement permit or a home-keeping permit.';
const freshwaterImportWhitelistNotice = 'FRESHWATER AQUARIUM IMPORT: DFFE identifies a freshwater aquarium-fish whitelist of species allowed to be imported. The current full list was not located publicly, so this species’ international import approval is NOT YET CHECKED. Do not assume that a fish is approved for import just because it is absent from the NEMBA invasive-species list. A 2024 study reported 77 species on the whitelist but could not obtain the prohibited-species blacklist; it does not provide a complete current list.';
const marineOrnamentalImportNotice = 'MARINE ORNAMENTAL IMPORT: DFFE says marine ornamental fish intended for aquarium display need an import permit and screening for CITES, invasive-species and threatened/protected-species rules. The accessible DFFE eFishing permit menu lists a separate “Permit to import marine ornamental fish”; the published application guide currently available is labelled for cultured or farmed marine aquaculture products only, so the exact route for wild-caught ornamental imports remains NOT YET CHECKED. Confirm the species and exporting-country route with DFFE before importing. The veterinary import permit is a separate requirement.';
const brackishImportClassificationNotice = 'BRACKISH-ONLY IMPORT: DFFE’s published guidance separates freshwater aquarium fish and marine ornamental imports. The correct import route for a brackish-only species has NOT YET BEEN CHECKED; obtain written DFFE/Department of Agriculture classification before importing.';
const easternCapeFishActivityNotice = 'EASTERN CAPE ONLY — FRESHWATER FISH ACTIVITIES: Section 101 requires a permit before any live fish or aquatic plant is placed or introduced into inland waters; the exception is only a fish returned immediately to the same waters where it was caught. Section 108(a) requires a permit to buy or sell a Schedule 1 endangered fish or its carcass or spawn. Section 108(b) requires a permit to buy, sell or transport live exotic freshwater fish, and separately covers live carp, bluegill sunfish, trout, black bass and banded tilapia. Section 109(a) requires a permit to import, transport or export live indigenous fish, and to move the spawn of any fish into, through or out of the Province. Section 109(b) requires a permit to import or export, or transport within the Province, any endangered or protected fish. The Act defines “exotic” as a species that occurs naturally outside South Africa, including species introduced and naturalised here; “indigenous” includes species that occur or historically occurred naturally anywhere within South Africa. A fish native to another South African province is not exotic merely because it is not native to the Eastern Cape; section 109(a) is the relevant movement rule for indigenous fish. The Act’s definition of “endangered wild animal” also includes certain fish designated as endangered, specially protected wild animals or specially protected game under corresponding laws in other South African provinces. Its definition of “protected wild animal” recognises certain protected wild animal, protected game or game designations from other provinces. Additional fish may therefore be covered by sections 103(a) or 109(b) once those provincial schedules are reconciled; the four Schedule 1 matches below are confirmed matches, not a complete cross-province clearance. These are separate activity controls; they do not create a general permit requirement for simply keeping every aquarium fish at home. Section 103(a) requires a permit to catch or possess a Schedule 1 endangered fish and may also apply to fish covered by the corresponding endangered designations.';
const easternCapeSchedule1Ids = new Set(['amatolacypris-trevelyani', 'galaxias-zebratus', 'sandelia-bainsii', 'sandelia-capensis']);
const easternCapeAquaticPlantIntroNotice = 'EASTERN CAPE ONLY — AQUATIC PLANTS: Section 101 requires a permit before placing or introducing any aquatic plant into inland waters. This is a release/placement rule; it does not by itself make ordinary home keeping of every aquarium plant permit-required. Schedule 6 noxious aquatic growths have separate section 110 permit requirements for cultivation, possession, transport, sale, donation, purchase, acquisition and import.';
const nationalCommonCarpNembaNotice = 'COMMON CARP — NATIONAL NEMBA LIST 7: Cyprinus carpio is listed, but its category depends on the waterbody and catchment: Category 1b in protected areas; Category 2 for release into a dam in a catchment where common carp does not already occur; Category 3 in rivers, wetlands, natural lakes and estuaries where it occurs. The Gazette says it is not listed for dams within catchments where it already occurs. The temporary two-year permit exemption for Category 2 common carp expired on 1 March 2023, so a permit is now required for those Category 2 restricted activities, with any required provincial permit as well. The special koi wording does not exempt release from permits. Release into rivers, wetlands, natural lakes and estuaries, and transfer between catchments or across barriers, are prohibited. This is not a blanket national ban on every home aquarium specimen; provincial laws can be stricter. The special ornamental-koi wording exempts koi from needing a permit for listed restricted activities except release, but does not clearly remove outright prohibitions or provincial restrictions. Do not treat it as blanket permission to buy, sell, move or keep koi in every province. Never release common carp or koi into natural waters.';
const nembaAlienAndInvasiveSpeciesListSource = {
  label: 'NEMBA Alien and Invasive Species Lists, 2020 — current national invasive-species schedules',
  url: 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf',
};
const sanbiAlienTaxaDatasetSource = {
  label: 'SANBI/CIB A list of alien taxa for South Africa, version v20260512',
  url: 'https://zenodo.org/records/20201087',
};
const nemba2016HistoricalListSource = {
  label: 'NEMBA Alien and Invasive Species Lists, 2016 — repealed by the 2020 lists',
  url: 'https://cisp.cachefly.net/assets/articles/attachments/62840_40166_gon864.pdf',
};
const nemba2018DraftListSource = {
  label: 'Proposed 2018 NEMBA list amendment, GN 115 — declared invalid by the High Court',
  url: 'https://www.gov.za/sites/default/files/gcis_document/201802/41445gon115.pdf',
};
const fosafJudgmentSource = {
  label: 'Federation of South African Fly Fisheries v Minister of Environmental Affairs [2021] ZAGPPHC 575',
  url: 'https://cer.org.za/virtual-library/judgments/high-courts/federation-of-south-african-fly-fisheries-v-minister-of-environmental-affairs-10-september-2021',
};
const northernCapeBandedTilapiaTradeNote = 'Additional Northern Cape trade rule — Section 44 requires a permit to buy or sell live Banded Tilapia (Tilapia sparrmanii), in addition to the section 43 possession, import, export and transport permit.';
const westernCapeNatureConservationOrdinanceSource = {
  label: 'Western Cape Nature and Environmental Conservation Ordinance 19 of 1974 — sections 50, 52, 57–58 and Schedule 1',
  url: 'https://d7.westerncape.gov.za/eadp/sites/eadp.westerncape.gov.za/files/atoms/files/Nature_and_Environmental_Conservation_Ordinance_And_Regulations%2C_1974.pdf',
};
const westernCapeGeneralFishImportNotice = 'WESTERN CAPE — IMPORT: Section 58(a) of the Nature and Environmental Conservation Ordinance 19 of 1974 requires a permit before any live fish or fish spawn is imported into the Province. This is an import rule; it does not by itself prohibit ordinary home keeping of a lawfully held fish within the Province.';
const westernCapeFreshwaterReleaseNotice = 'WESTERN CAPE — RELEASE: Section 50 requires a permit before placing or introducing live fish or aquatic growth into inland waters. Do not release aquarium fish or plants into rivers, dams, lakes, wetlands or other inland waters.';
const westernCapeSchedule1FishIds = new Set(['amatolacypris-trevelyani', 'sandelia-capensis']);
const westernCapeSchedule1Notice = 'WESTERN CAPE SCHEDULE 1 — ENDANGERED FISH: Section 52(a) requires a permit to catch or possess this fish. Sections 57(a) and 58(b) separately control buying, selling, importing, exporting or transporting it.';
const westernCapeTradeFishNotice = 'WESTERN CAPE — RESTRICTED FISH TRADE AND TRANSPORT: Section 57(b) requires a permit to sell, buy or transport live carp, bluegill sunfish, trout, black bass or banded tilapia. This is not, by itself, a general home-possession ban.';
const northernCapeNatureConservationActSource = {
  label: 'Northern Cape Nature Conservation Act 9 of 2009 — sections 41, 43–44, 55, 60, 72 and Schedules 5–6',
  url: 'https://media.lawlibrary.org.za/media/legislation/2656/source_file/ea991ff592566e7a/2009-9.pdf',
};
const freeStateFishRulesNotice = 'FREE STATE — Home keeping: NOT YET CHECKED against Regulation 12 of the Nature Conservation Regulations. If this exact fish is on the Department of Agriculture’s “Consolidated List for Freshwater Fish”, a permit is required to keep it in captivity, import it, sell it alive or release it. The original list was not located, and it has not been confirmed to be identical to current national NEMBA List 7. Section 28 separately requires a permit to import any live fish into the Province, sell live freshwater fish or release live fish into waters. Do not release aquarium fish.';
const freeStateNatureConservationOrdinanceSource = {
  label: 'Free State Nature Conservation Ordinance 8 of 1969 — section 28',
  url: 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Free-State-Nature-Conservation-Ordinance-8-of-1969.pdf',
};
const freeStateNatureConservationRegulationsSource = {
  label: 'Free State Nature Conservation Regulations — regulation 12',
  url: 'https://invasives.org.za/wp-content/uploads/Ordinance-Free-State_Nature-Conservation-Regulations-1983.pdf',
};
const ekurhuleniPublicHealthBylawSource = {
  label: 'City of Ekurhuleni Public Health By-laws — sections 95–96 and 117',
  url: 'https://www.ekurhuleni.gov.za/wp-content/uploads/2023/06/01_PublicHealth.pdf',
};
const ekurhuleniLivestockPolicySource = {
  label: 'City of Ekurhuleni Policy for the Keeping of Livestock — definition of wild animal',
  url: 'https://www.ekurhuleni.gov.za/wp-content/uploads/2023/07/0303C_KeepingLivestock.pdf',
};
const ekurhuleniBylawsDirectorySource = {
  label: 'City of Ekurhuleni official by-laws directory — current Public Health By-law listing',
  url: 'https://www.ekurhuleni.gov.za/my-council/by-laws-policies/by-laws/',
};
const gautengLiveFishRulesNotice = 'GAUTENG — Home keeping: sections 79–81 of the Nature Conservation Ordinance 12 of 1983 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 83 is a sourcing rule: do not receive or possess fish knowing, suspecting or lacking reasonable cause to believe it was caught lawfully; keep the seller receipt and source details, especially for wild-caught fish. Importing live fish into Gauteng requires a permit under section 81. Selling live freshwater fish requires a seller permit under section 80. Releasing live fish into waters requires a permit under section 79, except for returning a fish alive to the same waters where it was caught. No general within-Gauteng movement permit is stated in sections 79–83. Other species-specific and municipal rules may still apply.';
const dffeImportAuthorisationSource = {
  label: 'DFFE import and export authorisation requirements — Animal Diseases Act and ornamental fish imports',
  url: 'https://www.dffe.gov.za/fim_rightspermit_importsexports',
};
const dffeMarineOrnamentalImportGuideSource = {
  label: 'DFFE requirements for marine ornamental import permits',
  url: 'https://www.dffe.gov.za/sites/default/files/docs/forms/fisheries/permitrequirements_marineaquacultureimport.pdf',
};
const dffeMarineAquariumPermitGuideSource = {
  label: 'DFFE Recreational Permit User Guide — Marine Aquarium permit',
  url: 'https://www.dffe.gov.za/sites/default/files/docs/licensesandpermits/fishingpermit_e.guideline.pdf',
};
const ornamentalFishTradeStudySource = {
  label: 'Vezi, Downs and Zengeya (2024) — South African ornamental fish trade and import whitelist',
  url: 'https://doi.org/10.1007/s10530-024-03349-8',
};
const easternCapeEnvironmentalConservationActSource = {
  label: 'Eastern Cape Environmental Conservation Act 13 of 2003 — sections 101, 103, 108–110 and Schedule 1',
  url: 'https://docs.eclegislature.gov.za/documents/provincial_acts/Eastern_Cape_Environmental_Conservation_Act.pdf',
};
const kwaZuluNatalNatureConservationOrdinanceSource = {
  label: 'KwaZulu-Natal Nature Conservation Ordinance 15 of 1974 — sections 139, 151, 213C and Schedule 12A',
  url: 'https://invasives.org.za/wp-content/uploads/KwaZulu-Natal_Conservation_Ordinance_17_June_1994.pdf',
};
const mpumalangaNatureConservationActSource = {
  label: 'Mpumalanga Nature Conservation Act 10 of 1998 — sections 62–66',
  url: 'https://media.lawlibrary.org.za/media/legislation/2717/source_file/bb937bedfbf1d1a9/1998-10.pdf',
};
const northWestNatureConservationOrdinanceSource = {
  label: 'Gauteng and North West (excluding former Bophuthatswana) Nature Conservation Ordinance 12 of 1983 — sections 79–85',
  url: 'https://laws.ewt.org.za/wp-content/uploads/2023/10/North-West_Nature_Conservation_Ordinanance-12-of-1983.pdf',
};
const kwaZuluNatalFishRulesNotice = 'KWAZULU-NATAL — Home keeping: sections 139 and 151 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 139 requires prior Board approval before introducing fish into any waters. Section 151(1)(b) requires a permit to import live fish into or export live fish from the Province. Section 151(1)(c) separately requires a licence or permit to sell trout. These are stocking, border-movement and trade rules, not a blanket home-possession ban.';
const mpumalangaFishRulesNotice = 'MPUMALANGA — Home keeping: sections 62–64 of the Nature Conservation Act 10 of 1998 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 62 requires a permit before placing or releasing live fish into waters, except for returning a fish alive to the same waters where it was caught. Section 63 requires a permit to sell live freshwater fish. Section 64 requires a permit to import live fish into the Province. Section 66 is a sourcing rule: do not receive or possess fish knowing or reasonably suspecting it was caught unlawfully; keep the seller receipt and source details.';
const northWestFishRulesNotice = 'NORTH WEST (excluding former Bophuthatswana) — Home keeping: sections 79–81 of Nature Conservation Ordinance 12 of 1983 do not create a general permit requirement to keep a lawfully sourced aquarium fish at home. Section 79 requires a permit before placing or releasing live fish into waters, except for returning a fish alive to the same waters where it was caught. Section 80 requires a permit to sell live freshwater fish. Section 81 requires a permit to import live fish into the Province. Section 83 is a sourcing rule: keep proof that the fish was obtained lawfully.';
const gautengNatureConservationOrdinanceSource = {
  label: 'Gauteng Nature Conservation Ordinance 12 of 1983 — sections 79–83',
  url: 'https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf',
};
const limpopoLiveAquaticBiotaNotice = 'LIMPOPO — Home keeping: section 57(1)(c) does not list simple possession as a restricted activity. It applies to live aquatic biota, including freshwater and marine fish, invertebrates and aquatic plants: importing, conveying within the Province, buying, selling, donating or receiving as a gift requires a permit unless the exact species is on the MEC Gazette exemption list. That list has not been located, so transaction and movement status is NOT YET CHECKED; do not assume an aquarium species is exempt. Section 57(2) also controls carrying live aquatic biota through the Province. Section 57(1)(b) requires a permit to release live aquatic biota into an aquatic system, except for returning it alive to the same system where it was caught. Section 57(1)(d) separately controls possession, cultivation, sale, purchase, donation, receipt as a gift, import, conveyance and placement in water of aquatic growths listed in Schedule 9: Azolla species, Kariba weed (Salvinia molesta), Parrots feather (Myriophyllum aquaticum), Pond weed (Egeria densa), Water hyacinth (Eichhornia crassipes) and Water lettuce (Pistia stratiotes). The current 43 active AA plant and algae records contain no exact Schedule 9 match; the listed taxa are excluded from the active plant catalogue or are absent. Section 57(1)(a) requires a permit to establish or operate an aquaculture process; managed production or breeding may fall within the Acts broad definition, so obtain provincial guidance before breeding or producing aquatic biota.';
const limpopoEnvironmentalManagementActSource = {
  label: 'Limpopo Environmental Management Act 7 of 2003 — section 57',
  url: 'https://media.lawlibrary.org.za/media/legislation/3004/source_file/dd415d28d0aa360b/2003-7.pdf',
};
const marineAquariumLegalNotice = 'HOME KEEPING: NOT YET CHECKED — Regulation 24(1)(a) of the Marine Living Resources Regulations requires a permit for marine aquarium fishing or collecting and also says no person may keep in any aquarium any fish for any purpose without a permit. The DFFE recreational permit guide lists a “Marine Aquarium” permit under recreational fishing and states that no more than 10 aquarium fish may be collected per day in total. Regulation 22(18) separately limits collection to five fish per species or the lower Annexure 7 bag limit. The accessible eFishing permit menu (UAT copy) separately lists a “Permit to import marine ornamental fish”. Neither page explains whether the import permit also authorises keeping imported, retail-purchased or captive-bred fish under Regulation 24(1)(a). Do not collect this fish from marine waters for aquarium display without the relevant permit; written DFFE clarification is still needed before ordinary home keeping can be marked YES.';
const marineMinimumSizeNotes: Record<string, string> = {
  'rhabdosargus-holubi': 'Separate size rule — Regulation 25 and Annexure 10 set a 20 cm minimum length for Cape Stumpnose. A specimen below 20 cm may not be caught, kept, controlled or possessed without a permit.',
  'diplodus-capensis': 'Separate size rule — Regulation 25 and Annexure 10 set a 20 cm minimum length for Blacktail. The legal schedule uses the older name Diplodus sargus capensis, which is a synonym of the current accepted name Diplodus capensis. A specimen below 20 cm may not be caught, kept, controlled or possessed without a permit.',
  'pomadasys-commersonnii': 'Separate size rule — Regulation 25 and Annexure 10 set a 40 cm minimum length for Spotted Grunter. A specimen below 40 cm may not be caught, kept, controlled or possessed without a permit.',
  'acanthopagrus-berda': 'Separate size rule — Regulation 25 and Annexure 10 set a 25 cm minimum length for River Bream. A specimen below 25 cm may not be caught, kept, controlled or possessed without a permit.',
  'lutjanus-argentimaculatus': 'Separate size rule — Regulation 25 and Annexure 10 set a 40 cm minimum length for River Snapper (the same species listed in AA as Mangrove Red Snapper). A specimen below 40 cm may not be caught, kept, controlled or possessed without a permit.',
  'lithognathus-lithognathus': 'Separate size rule — Regulation 25 and Annexure 10 set a 60 cm minimum length for White Steenbras. A specimen below 60 cm may not be caught, kept, controlled or possessed without a permit. This is a size restriction, not a national TOPS home-keeping ban.',
  'ambassis-gymnocephalus': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-nalua': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-macracanthus': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-natalensis': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-ambassis': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-marianus': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-buruensis': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-urotaenia': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-miops': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
  'ambassis-interrupta': 'Separate size rule — Regulation 25 and Annexure 10 set a 2.5 cm minimum length for Glassies (Ambassis species). A specimen below 2.5 cm may not be caught, kept, controlled or possessed without a permit.',
};
const marineRegulationsSource = {
  label: 'DFFE — Marine Living Resources Regulations (consolidated text)',
  url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf',
};

const existingFishRecordById = new Map(
  [...speciesRecords, ...researchRecords]
    .filter(record => record.mainCategory === 'Fish')
    .map(record => [record.id, record] as const),
);
const registeredFishAliasOverrides: Record<string, string[]> = {
  'hoplisoma-habrosum': ['Habrosus Cory', 'Salt and Pepper Cory'],
  'brochis-splendens': ['Emerald Green Cory'],
  'osteogaster-sp-cw009': ['Green Laser Cory', 'Green Laser Cory CW009'],
  'botia-lohachata': ['Yoyo Loach'],
  'ambassis-ambassis': ['Longspine Glassy', 'Ambassis productus'],
  'giuris-margaritacea': ['Giuris margaritacea'],
  'catathyridium-jenynsii': ['Common Freshwater Sole', 'Bearded Paraná Sole', 'Lenguado de Río'],
  'cyclopsetta-sp-colombia': ['Toothed Flounder', 'Cyclopsetta sp. Colombia'],
  'datnioides-campbelli': ['New Guinea Datnoid', 'Irian Tigerfish', 'Papua Tigerfish'],
  'datnioides-microlepis': ['Finescale Tigerfish', 'Indonesian Tigerfish', 'Datnoid'],
  'datnioides-undecimradiatus': ['Mekong Tigerfish', 'Coius undecimradiatus'],
  'megalops-atlanticus': ['Tarpon', 'Grand-écaille'],
  'omobranchus-zebra': ['Zebra Oyster-blenny'],
  'platycephalus-indicus': ['Indian Flathead'],
  'gymnothorax-polyuranodon': ['Manytoothed Moray', 'Spotted Freshwater Moray', 'Moray eel', 'Freshwater moray eel', 'Freshwater eel', 'Murray eel'], 
  'mugilogobius-tigrinus': ['Tiger Goby', 'Tiger Dwarf Goby'],
  'mangarinus-waterousi': ['Chiseltooth Goby', 'Bia'],
  'butis-koilomatodon': ['Mud Gudgeon'],
  'pseudogobius-javanicus': ['Javanese Fat-nose Goby'],
  'ambassis-gymnocephalus': ['Bald Glassy Perchlet'],
  'ambassis-nalua': ['Scalloped Glassfish'],
  'ambassis-macracanthus': ['Estuarine Glassfish'],
  'acentrogobius-viridipunctatus': ['Palo'],
  'ambassis-natalensis': ['Natal Glassy'],
  'neovespicula-depressifrons': ['Freshwater Waspfish', 'Butterfly Goby', 'Freshwater Lionfish'],
  'tilapia-sparrmanii': ['Vlei kurper'],
  'andinoacara-pulcher': ['Aequidens pulcher', 'Cychlasoma pulchrum'],
  'paracyprichromis-nigripinnis': ['Blue neon'],
  'gymnogeophagus-caaguazuensis': ['Caaguazu eartheater'],
  'sandelia-capensis': ['Kaapse kurper'],
  'sandelia-bainsii': ['Rocky kurper', 'Eastern Province rocky', 'Oos-kaapse kurper'],
  'cincelichthys-bocourti': ['Theraps bocourti', 'Cichlasoma bocourti'],
  'guianacara-dacrya': ['Dacrya acara'],
  'aulonocranus-dewindti': ['Featherfin cichlid'],
  'pterophyllum-leopoldi': ['Roman Nose Angelfish', 'Plataxoides leopoldi'],
  'pterophyllum-scalare': ['Angelfish', 'Common angelfish', 'Freshwater angelfish'],
  'cyphotilapia-gibberosa': ['Blue Zaire Frontosa', 'Tanganyika humphead'],
  'aulonocara-stuartgranti': ["Grant's peacock", 'Malawi peacock'],
  'etroplus-suratensis': ['Pearlspot', 'Green chromide cichlid'],
  'cyphotilapia-frontosa': ['Frontosa', 'Tanganyika humphead'],
  'neolamprologus-buescheri': ['Striped Lamprologus', 'Buescheri Cichlid'],
  'eretmodus-cyanostictus': ['Goby Cichlid', 'Striped Goby Cichlid', 'Tanganyikan Clown'],
  'neolamprologus-brichardi': ['Brichardi Cichlid', 'Fairy Cichlid'],
  'neolamprologus-pulcher': ['Daffodil Cichlid'],
  'neolamprologus-leleupi': ['Lemon Cichlid'],
  'neolamprologus-tretocephalus': ['Five-bar Cichlid', 'Five-barred Lamprologus'],
  'altolamprologus-compressiceps': ['Compressiceps Cichlid'],
  'altolamprologus-calvus': ['Calvus Cichlid'],
  'callochromis-macrops': ['Big-eyed Mouthbrooder'],
  'gnathochromis-pfefferi': ["Pfeffer's Cichlid"],
  'cyathopharynx-furcifer': ['Featherfin Cichlid'],
  'neolamprologus-similis': ['Similis Cichlid', 'Similis Shell Dweller'],
  'lamprologus-ocellatus': ['Ocellatus Shell Dweller', 'Gold Ocellatus', 'Blue Ocellatus'],
  'lamprologus-brevis': ['Brevis Shell Dweller'],
  'neolamprologus-multifasciatus': ['Multies Shell Dweller', 'Multi Shell Dweller'],
  'rocio-octofasciata-trade-archocentrus': ['Jack Dempsey cichlid', 'Cichlasoma octofasciatum', 'Archocentrus octofasciatus'],
  'copadichromis-borleyi': ['Kadango', 'Red Kadango (trade name)'],
  'cyprichromis-leptosoma-kitumba': ['Brilliant Jumbo Kitumba', 'Kitumba Jumbo Sardine Cichlid', 'Jumbo Kitumba', 'Leptosoma Kitumba (trade name)'],
  'amphilophus-lyonsi': ["Lyons' cichlid"],
  'apistogramma-panduro-trade-pandurini': ['Panduro Dwarf Cichlid', 'Blue Panda Cichlid', 'Blue-Sky Dwarf Cichlid', 'Azure Dwarf Cichlid', 'Pandurini', 'A183'],
  'dimidiochromis-compressiceps': ['Malawi eye-biter', 'Malawi eyebiter'],
  'pleco-l009': ['Smoky Peckoltia', 'L009'],
  'pleco-l350': ['Coal Pleco', 'Imperial Pleco', 'Black Lyretail Pleco', 'L350', 'Peckoltia pankimpuju', 'Hemiancistrus pankimpuju'],
  'pleco-l011': ['Red-fin Thresher Pleco', 'Thresher Pleco', 'L011', 'L035', 'L108', 'L116', 'L131'],
  'pleco-l014': ['Goldie Pleco', 'Sunshine Pleco', 'L014'],
  'pleco-l015': ['Candy Stripe Peckoltia', 'Candy Stripe Pleco', 'L015'],
  'pleco-l016': ['Blue-spotted Pleco', 'Peppermint Pleco (L016)', 'L016', 'L030', 'L315'],
  'pleco-l017': ['Wolverine Pleco', 'L017'],
  'pleco-l019': ['Xingu Baryancistrus', 'L019'],
  'pleco-l020': ['Polka-dot Pleco', 'Brick Pleco', 'L020', 'L20', 'L354', 'Oligancistrus zuanoni'],
  'pleco-l024': ['Red-fin Cactus Pleco', 'Flame Pleco', 'L024', 'LDA118'],
  'pleco-l025': ['Scarlet Cactus Pleco', 'Scarlet Pleco', 'L025'],
  'pleco-l012': ['Gainsboro Pleco', 'Orange-fin Xingu Pleco', 'L012', 'L013'],
  'pleco-l071': ['Peppermint Bristlenose', 'Dotted Bristlenose', 'White-spotted Bristlenose', 'L071', 'L181', 'L249'],
  'pleco-l104': ['Clown Pleco', 'L104', 'L162', 'LDA22'],
  'panaqolus-albivermis': ['Flash Pleco', 'L204', 'L204a'],
  'pleco-l120': ['Gold-spot Giant Bristlenose', 'L120', 'L182'],
  'pleco-l141': ['Ghost Pleco', 'L141', 'L215'],
  'pleco-l151': ['Flathead Pleco', 'L151', 'L216'],
  'pleco-l140': ['White Tiger Peckoltia', 'L140', 'LDA61', 'LDA62'],
  'pleco-l206': ['Ucayali Tiger Panaque', 'L206', 'LDA26'],
  'pleco-l211': ['Rondônia Tiger Peckoltia', 'Tiger Rondonia', 'L211', 'L295'],
  'pleco-l218': ['Trombetas Rapids Peckoltia', 'L218', 'L247'],
  'pleco-l221': ['Paru Flathead Pleco', 'L221', 'L223'],
  'pleco-l233': ['Large-spotted Hypostomus', 'L233', 'LDA09'],
  'pleco-l290': ['Mega Cupu Pleco', 'L290', 'L291'],
  'pleco-l385': ['Green Flyer Pleco', 'Branquinho Green Flyer Pleco', 'L385', 'L492'],
  'pleco-l127': ["Lujan's Peckoltia", 'L127', 'L207'],
  'pleco-l136': ['Demini Angelicus Pleco', 'L136', 'L136a', 'L136b', 'L136c', 'LDA05', 'LDA06'],
  'pleco-l240': ['Orinoco Vampire Pleco', 'L240', 'L241'],
  'pleco-l219': ['Baryancistrus Hadrostomus', 'L219', 'L323', 'L324'],
  'pleco-l319': ['Small-spotted Snowball Pleco', 'L319'],
  'pleco-l407': ['L407', 'Acanthicus sp. aff. hystrix', 'Rio Branco Acanthicus'],
  'pleco-l408': ['L408', 'Patia Rubbernose Pleco', 'Chaetostoma sp. L408'],
  'pleco-l409': ['L409', 'Cauca Rubbernose', 'Chaetostoma sp. L409'],
  'pleco-l410': ['L410', 'Jari Hypancistrus (L410)', 'Hypancistrus sp. L410'],
  'pleco-l411': ['L411', 'Jari Hypancistrus', 'Jari Hypancistrus (L411)', 'Hypancistrus sp. Monte Dourado'],
  'pleco-l412': ['L412', 'Jauaru Rubbernose Pleco', 'Chaetostoma sp. L412'],
  'pleco-l414': ['L414', 'Curua Rubbernose Pleco', 'Chaetostoma sp. L414'],
  'pleco-l415': ['L415', 'Paru Mountain Pleco', 'Chaetostoma cf. orientale L415'],
  'pleco-l417': ['L417', 'Oligancistrus sp. L417', 'Oligancistrus cf. punctatissimus'],
  'pleco-l413': ['Oriental Rubbernose Pleco', 'Maicuru Rubbernose Pleco', 'Xingu Rubbernose Pleco', 'L413', 'L416'],
  'pleco-l265': ['Orange-fringed Tapajós Peckoltia', 'L265', 'LDA84'],
  'hypancistrus-zebra': ['Zebra Pleco', 'Imperial Pleco', 'L046', 'L098'],
  'pleco-l002': ['Tiger Pleco', 'Tiger Peckoltia', 'Tiger Panaque', 'L002', 'L074'],
  'hypancistrus-seideli-l333': ['King Tiger Pleco', 'L66', 'L066', 'L236', 'L287', 'L333', 'L399', 'L400'],
  'pleco-l102': ['Snowball Pleco', 'L102'],
  'pleco-l201': ['Colombian Snowball Pleco', 'Spotted Hypancistrus', 'L201'],
  'pleco-l471': ['Mini Snowball Pleco', 'Ventuari Contradens Hypancistrus', 'L471'],
  'pleco-l001': ['Gold Spot Pleco', 'L001', 'L022'],
  'pleco-l003': ['Kieser Pleco', 'Kaiser Pleco', 'L003'],
  'pleco-l004': ['Angelicus Pleco', 'Tocantins Angelicus Pleco', 'L004', 'L005'],
  'pleco-l028': ['Guamá Angelicus Pleco', 'L028'],
  'pleco-l073': ['Portel Angelicus Pleco', 'L073'],
  'pleco-l007': ['Galaxy Pleco', 'Galaxy Vampire Pleco', 'Tusken Pleco', 'L007', 'L029'],
  'pleco-l018': ['Gold Nugget Pleco', 'L018', 'L081', 'L085', 'L177', 'LDA060'],
  'pleco-l031': ['Peppermint Pleco', 'L031', 'L176', 'L300', 'LDA04', 'LDA48'],
  'pleco-l051': ['L051', 'L281'],
  'pleco-l075': ['Para Pleco', 'L075', 'L124', 'L301', 'LDA02'],
  'pleco-l088': ['Black Rio Negro Ancistrus', 'Ancistrus sp. Black Rio Negro', 'L088'],
  'pleco-l089': ['Honeycomb-patterned Ancistrus', 'Honeycomb Pattern Ancistrus', 'Honeycomb Ancistrus', 'Honeycomb Bristlenose', 'Ancistrus sp. Wabenmuster', 'L089'],
  'pleco-lda93': ['Purus Bristlenose', 'Purus Bristlenose Catfish', 'Purus Ancistrus', 'LDA93', 'LDA093'],
  'pleco-lda50': ['Unplaced Hypostominae', 'Hypostominae sp. LDA50', 'LDA50'],
  'pleco-l100': ['Powder-spot Bristlenose', 'Powder spot bristlenose', 'L100', 'LDA075', 'LDA 75'],
  'pleco-l057': ['Araguari Baryancistrus', 'L057'],
  'pleco-l084': ['Nova Marabá Baryancistrus', 'L084'],
  'pleco-l297': ['Aripuanã Hypancistrus', 'L297'],
  'pleco-l054': ['Araguari Hypostomus', 'L054'],
  'pleco-l060': ['Filament Pleco', 'Filament Hypostomus', 'L060'],
  'pleco-l052': ['Atabapo Butterfly Pleco', 'Butterfly Pleco', 'Flounder Pleco', 'L052'],
  'pleco-l168': ['Rio Negro Butterfly Pleco', 'Butterfly Plec', 'Chameleon Plec', 'L168'],
  'pleco-l154': ['Orinoco Sailfin Pleco', 'Orinoco Sailfin Catfish', 'Sailfin Pleco', 'L154'],
  'pleco-l152': ['Orinoco Pinecone Pleco', 'Pineapple Pleco', 'Orinoco Pinecone', 'L152'],
  'pleco-l197': ['Pineapple Pleco', 'Non-spot Pleco', 'L197'],
  'pleco-l269': ['Pineapple Pleco', 'Non-spot Pleco', 'L269'],
  'pleco-l078': ['Parnaíba Hypostomus', 'L078'],
  'pleco-l117': ['Guyana Hypostomus', 'L117'],
  'pleco-l118': ['Guyana Hypostomus', 'L118'],
  'pleco-l119': ['Guyana Hypostomus', 'L119'],
  'pleco-l130': ['Itaituba Pleco', 'Itaituba Hypostomus', 'L130'],
  'pleco-l132': ['Cupari Pleco', 'Cupari Hypostomus', 'L132'],
  'pleco-l139': ['Itaituba Cochliodon', 'L139'],
  'pleco-l192': ['Guárico Hypostomus', 'L192'],
  'pleco-l298': ['Aripuanã Hypostomus (L298)', 'Aripuanã Hypostomus', 'L298'],
  'pleco-l331': ['Magdalena Hypostomus', 'L331'],
  'pleco-l356': ['Marajó Hypostomus', 'L356'],
  'pleco-l358': ['Jamanxim Peckoltia', 'L358'],
  'pleco-l033': ['White-spotted Delta-tail Catfish', 'White-spotted Delta-tail Lasiancistrus', 'L033'],
  'pleco-l143': ['Altamira Pseudancistrus', 'L143'],
  'pleco-l337': ['Lajeado Lasiancistrus', 'L337'],
  'pleco-l105': ['Orinoco Clown Pleco', 'Orinoco Clown Panaqolus', 'L105'],
  'pleco-l296': ['Aripuanã Panaqolus', 'L296'],
  'pleco-l341': ['Tarapoto Panaqolus', 'L341'],
  'pleco-l332': ['White-rimmed Broadhead Pleco', 'Xingu Broadhead Pleco', 'L332'],
  'pleco-l055': ['Araguari Peckoltia', 'L055'],
  'pleco-l061': ['Pantanari Peckoltia', 'L061'],
  'pleco-l080': ['Tiger Dwarf Pleco', 'Tiger Peckoltia', 'L080'],
  'pleco-l099': ['Anapu Peckoltia', 'L099'],
  'pleco-l170': ['Abacaxis Peckoltia', 'L170'],
  'pleco-l205': ['Ucayali Peckoltia', 'L205'],
  'pleco-l079': ['Tocantins Cactus Pleco', 'L079'],
  'pleco-l179': ['Tocantins Cactus Pleco', 'L179'],
  'pleco-l175': ['Xingu Oligancistrus', 'L175'],
  'pleco-l110': ['Red-spotted Bristlenose', 'Red spot bristlenose', 'Ancistrus maximus', 'L110', 'L157'],
  'pleco-l121': ['Worm-line Dwarf Pleco', 'Worm-line Peckoltia', 'Wormline Dwarf Pleco', 'L121'],
  'pleco-l208': ['Orange-fin False Shield Pleco', 'Orange-fin Pleco', 'L208'],
  'pleco-l210': ['Rondônia False Shield Pleco', 'Rondonia False Shield Pleco', 'L210'],
  'pleco-l125': ['Silver-spot Bristlenose', 'Silver spot bristlenose', 'L125'],

  'pleco-l260': ['Queen Arabesque Pleco', 'Scribble Pleco', 'L260'],
  'pleco-l092': ['Woodeating Lasiancistrus', 'L092', 'L194'],
  'pleco-l093': ['Blue-fin Thresher Pleco', 'L093', 'L195'],
  'pleco-l094': ['Cute Pleco', 'L094', 'L123'],
  'pleco-l107': ['Brilliant Bristlenose', 'L107', 'L184', 'LDA003', 'Black-and-white Bristlenose'],
  'pleco-l514': ['Bolivian Frog-headed Bristlenose', 'Blanco Bristlenose', 'L514'],
  'pleco-l146': ['Bola Pleco', 'L146', 'L232', 'LDA30', 'Peckoltia ucayalensis'],
  'pleco-l292': ['Aripuaña White-spot Bristlenose', 'L292', 'Aripuana white spot bristlenose catfish'],
  'pleco-l293': ['Aripuanã Bristlenose', 'L293'],
  'pleco-l308': ['Aripuanã Hypostomus', 'L308'],
  'pleco-l311': ['Bahia Hypostomus', 'L311'],
  'pleco-l515': ['Bodoquero Tiger Panaqolus', 'L515'],
  'pleco-l461': ['El Fuerte Mountain Pleco', 'L461'],
  'pleco-l462': ['Las Cascadas Mountain Pleco', 'L462'],
  'pleco-l472': ['Bolivian Sailfin Pleco', 'L472'],
  'pleco-lda41': ['Mato Grosso Bulldog Pleco', 'Brazilian Chaetostoma', 'LDA41'],
  'pleco-lda78': ['Spotted Peckoltia', 'LDA78', 'LDA078'],
  'pleco-l238': ['Brook Pleco', 'L238', 'LDA040', 'LDA40'],
  'pleco-lda20': ['Caenosa Peckoltia', 'LDA20', 'LDA21'],
  'pleco-l523': ['Catalán Grande Pleco', 'L523', 'Catalan Grande Pleco'],
  'pleco-l486': ['Caura Spotted Bristlenose', 'L486', 'Caura spotted bristlenose catfish', 'Ancistrus sp. Rio Caura'],
  'pleco-l504': ['Chaquimayo Mountain Bristlenose', 'L504', 'Chaquiayo Bristlenose'],
  'pleco-l463': ['Chipiriri Bristlenose', 'L463'],
  'pleco-l270': ['Chocolate Zebra Pleco', 'L270', 'L307', 'LDA076', 'LDA76', 'Tapajos Zebra Pleco'],
  'pleco-l474': ['Cinaruco Debilittera Pleco', 'L474'],
  'pleco-l340': ['Mega Clown Pleco', 'Red Zebra Pleco', 'L340', 'LDA19'],
  'pleco-l142': ['Big White-spot Pleco', 'L142', 'LDA033', 'LDA33'],
  'pleco-lda72': ['Colombian Ancistrus', 'Three-ray Bristlenose', 'LDA72', 'LDA072', 'LDA94', 'LDA094'],
  'pleco-lda59': ['Colombian Lasiancistrus', 'LDA59', 'LDA059'],
  'pleco-l213': ['Ancistrus Pleco (L213)', 'Tapajós Ancistrus (L370)', 'L370'],
  'pleco-l289': ['Curuá-Una Bristlenose', 'L485'],
  'pleco-l306': ['Takutu Tiger Panaqolus', 'L306', 'LDA64', 'LDA064'],
  'pleco-l312': ['Colombian Lasiancistrus', 'L312', 'LDA71'],
  'pleco-l314': ['Curuá-Una Vampire Pleco', 'L314', 'LDA56'],
  'pleco-l224': ['Cuiabá Hypostomus', 'L224', 'L388', 'Hypostomus latirostris'],

  'pleco-l037': ['Hypostomus Honeycomb Pleco (L161)', 'L161', 'L037', 'L37'],
  'pleco-l187b': ['Formosa Rubbernose Pleco (L444)', 'L444', 'L187B'],
  'pleco-l455': ['Sacramento Rubbernose Pleco', 'L455', 'L456', 'L457', 'Tiger', 'Pisqui', 'Tingo Red', 'Cuzco', 'Zebra', 'Ornate Rubbernose Pleco', 'Chaetostoma sp. Tiger', 'Chaetostoma sp. Pisqui', 'Chaetostoma sp. Tingo Red'],
  'osteogaster-sp-cw010': ['Gold Laser Cory', 'Orange Laser Cory', 'Orange Laser Corydoras', 'Orange Laser', 'Peru Orange Stripe Cory', 'Peru Orange Stripe', 'CW010'],
  'pleco-l325': ['Jari Spotted Bristlenose', 'Ancistrus sp. Jari I', 'L325'],
  'pleco-l327': ['Brilliant Dwarf Bristlenose', 'Ancistrus sp. Jari II', 'L327'],
  'pleco-l328': ['Green-spotted Plane Pleco', 'Pseudolithoxus sp. L328', 'L328'],
  'pleco-l329': ['Peru Orange Longtail Pleco', 'Panaqolus cf. nocturnus', 'L329', 'LDA27', 'LDA28'],
  'pleco-l330': ['Watermelon Pleco', 'Watermelon Royal Pleco', 'Spotted Royal Pleco', 'L330'],
  'pleco-l357': ['Marajó Bristlenose', 'Ancistrus sp. L357', 'L357'],
  'pleco-l373': ['Anapu Oligancistrus', 'Oligancistrus sp. L373', 'Spectracanthicus sp. L373', 'L373'],
  'pleco-l374': ['Anapu Tiger Pleco', 'Panaqolus sp. L374', 'L374'],

  'pleco-l375': ['Anapu Cactus Pleco', 'Pseudacanthicus sp. L375', 'L375'],
  'pleco-l376': ['Mazaruni Stream Pleco', 'Hypostominae sp. L376', 'L376'],
  'pleco-l377': ['Prince Tiger Pleco', 'Peckoltia sp. L377', 'L377', 'LDA18'],
  'pleco-l378': ['Gurupi Ancistrus', 'Gurupi Bristlenose', 'Piriá Bristlenose', 'Ancistrus sp. L378', 'L378', 'LDA44', 'LDA044'],
  'pleco-l379': ['Gurupi Hypostomus', 'Hypostomus sp. L379', 'L379'],
  'pleco-l380': ['Gurupi Cactus Pleco', 'Pseudacanthicus sp. L380', 'L380'],
  'pleco-l381': ['Gurupi Cochliodon', 'Cochliodon sp. L381', 'Hypostomus sp. L381', 'L381'],
  'pleco-l382': ['Gurupi Peckoltia', 'Peckoltia sp. L382', 'L382'],
  'pleco-l383': ['Trombetas Stream Pleco', 'Pseudancistrus sp. L383', 'Pseudacanthicus sp. L383', 'L383'],
  'pleco-l384': ['Trombetas Baryancistrus', 'Baryancistrus quilombola', 'Baryancistrus sp. L384', 'L384'],

  'pleco-l386': ['Magdalena Lasiancistrus', 'Lasiancistrus sp. L386', 'L386'],
  'pleco-l387': ['Tangerine Tiger Pleco', 'Ancistomus sp. L387', 'Peckoltia sp. L387', 'L387'],
  'pleco-l389': ['Cuiabá Hypostomus L389', 'Hypostomus sp. L389', 'L389'],
  'pleco-l390': ['Peckoltoides Hypostomus', 'Hypostomus peckoltoides', 'L390'],
  'pleco-l391': ['Curuá Starry-sky Pleco', 'Oligancistrus sp. L391', 'Spectracanthicus sp. L391', 'L391'],
  'pleco-l392': ['Gold Star Bristlenose', 'Gold Star Pleco', 'Las Piedras Bristlenose', 'Ancistrus sp. L392', 'Ancistrus sp. L513', 'L392', 'L513'],
  'pleco-l393': ['Cheese Creek Bristlenose', 'Ancistrus sp. Cheese Creek', 'L393'],
  'pleco-l394': ['Madre de Dios Hypostominae', 'Cochliodon sp. L394', 'Hypostomus sp. L394', 'L394'],
  'pleco-l401': ['Hypancistrus Pleco (L401)', 'Yellow Zebra', 'L401'],
  'pleco-l406': ['Hystrix Cactus Pleco', 'L406'],
  'trichopsis-pumila': ["Pygmy Gourami","Sparkling Gourami","Dwarf Croaking Gourami"],
  'trichogaster-chuna': ["Honey Gourami","Red Robin Gourami"],
  'trichogaster-lalius': ["Dwarf Gourami","Neon Dwarf Gourami","Powder Blue Gourami","Fire Gourami","Rainbow Dwarf Gourami"],
  'trichogaster-labiosa': ["Thick-lipped Gourami","Sunset Gourami"],
  'trichogaster-fasciata': ["Banded Gourami"],
  'trichopodus-leerii': ["Pearl Gourami"],
  'trichopodus-trichopterus': ["Three-spot Gourami","Blue Gourami","Gold Gourami","Opaline Gourami","Platinum Gourami","Lavender Gourami"],
  'trichopodus-pectoralis': ["Snakeskin Gourami"],
  'trichopodus-microlepis': ["Moonlight Gourami","Silver Gourami"],
  'helostoma-temminckii': ["Kissing Gourami"],
  'macropodus-opercularis': ["Paradise Fish","Blue Paradise Fish"],
  'sphaerichthys-osphromenoides': ["Chocolate Gourami"],
  'trichopsis-vittata': ["Croaking Gourami"],
  'anabas-testudineus': ["Climbing Perch","Asian Climbing Perch","Climbing Gourami"],
  'osphronemus-goramy': ["Giant Gourami"],
  'scleropages-formosus': ["Asian Arowana","Dragon Fish","Red Arowana","Green Arowana","Gold Crossback Arowana","Red Tail Golden Arowana"],
  'osteoglossum-ferreirai': ["Black Arowana","Rio Negro Arowana"],
  'scleropages-jardinii': ["Jardini Arowana","Australian Arowana","Gulf Saratoga"],
  'osteoglossum-bicirrhosum': ["Silver Arowana","Amazon Arowana"],
  'pygocentrus-nattereri': ["Red-bellied Piranha"],
  'pygocentrus-cariba': ["Caribe Piranha"],
  'serrasalmus-rhombeus': ["Black Piranha"],
  'serrasalmus-gibbus': ["Golden Piranha"],
  'serrasalmus-elongatus': ["Pike Piranha"],
  'piaractus-brachypomus': ["Pacu","Red Pacu"],
  'colomesus-asellus': ["Amazon Puffer","South American Puffer"],
  'tetraodon-schoutedeni': ["Leopard Puffer","Leopard Pufferfish"],
  'tetraodon-miurus': ["Congo Puffer","Potato Puffer"],
  'tetraodon-lineatus': ["Fahaka Puffer","Nile Puffer"],
  'tetraodon-mbu': ["Mbu Puffer","Giant Freshwater Puffer"],
  'balantiocheilos-melanopterus': ["Bala Shark","Silver Shark","Tricolor Shark"],
  'myxocyprinus-asiaticus': ["Chinese High-fin Banded Shark","Chinese High Fin Banded Shark"],
  'carassius-auratus': ["Common Goldfish","Comet Goldfish","Wakin Goldfish","Shubunkin Goldfish","Tamasaba Goldfish","Fantail Goldfish","Ryukin Goldfish","Oranda Goldfish","Lionhead Goldfish","Ranchu Goldfish","Pearlscale Goldfish","Veiltail Goldfish","Black Moor Goldfish","Telescope Eye Goldfish","Butterfly Tail Goldfish","Celestial Eye Goldfish","Bubble Eye Goldfish"],
  'dario-dario': ["Scarlet Badis","Red Badis"],
  'parambassis-ranga': ["Indian Glassfish","Glassfish"],
  'tateurndina-ocellicauda': ["Peacock Gudgeon"],
  'polypterus-senegalus': ["Senegal Bichir","Dinosaur Bichir"],
  'datnioides-pulcher': ["Siamese Tiger Fish","Tiger Datnoid"],
  'mastacembelus-erythrotaenia': ["Fire Eel","Red-striped Spiny Eel"],
  'mastacembelus-armatus': ["Tire Track Eel","Zigzag Eel"],
  'chitala-ornata': ["Clown Knifefish","Clown Featherback"],
  'lepomis-gibbosus': ["Pumpkinseed Sunfish","Pumpkinseed"],
  'trinectes-maculatus': ["Freshwater Flounder","Hogchoker"],
  'pseudetroplus-maculatus': ["Orange Chromide","Spotted Chromide","Red Chromide","Etroplus maculatus","Chaetodon maculatus"],
  'astronotus-ocellatus': ["Oscar","Tiger Oscar","Red Oscar","Velvet Cichlid","Marble Cichlid"],
  'labroides-dimidiatus': ["Bluestreak Cleaner Wrasse","Cleaner Wrasse"],
  'calloplesiops-altivelis': ["Marine Betta","Comet"],
  'acanthurus-leucosternon': ["Powder Blue Tang"],
  'naso-lituratus': ["Naso Tang"],
  'rhinecanthus-aculeatus': ["Picasso Triggerfish"],
  'balistoides-conspicillum': ["Clown Triggerfish"],
  'pterois-volitans': ["Red Lionfish","Volitans Lionfish"],
  'coris-gaimard': ["Red Coris Wrasse"],
  'holacanthus-tricolor': ["Rock Beauty Angelfish"],
  'pygoplites-diacanthus': ["Regal Angelfish","Royal Angelfish"],
  'holacanthus-ciliaris': ["Queen Angelfish"],
  'pomacanthus-paru': ["French Angelfish"],
};

// Secondary habitat compatibility is retained on sourceRecord for profile notes only;
// the published catalogue waterTypes array remains strictly single-category.
const REGISTERED_FISH_BRACKISH_COMPATIBILITY = new Set([
  'atherinosoma-microstoma',
  'pseudomugil-signifer',
  'leiopotherapon-unicolor',
  'pseudaphritis-urvillii',
  'percalates-novemaculeatus',
  'notesthes-robusta',
  'philypnodon-grandiceps',
  'dermogenys-pusilla',
  'jordanella-floridae',
  'betta-mahachaiensis',
]);

const registeredFishRecords: CanonicalCatalogueRecord[] = fishRegisterEntries.map(entry => {
  const existing = existingFishRecordById.get(entry.id);
  const waterTypeAssignmentPending = entry.waterTypes.length === 0 || REGISTERED_FISH_WATER_TYPE_PENDING.has(entry.id);
  const primaryWaterType = REGISTERED_FISH_PRIMARY_WATER_OVERRIDES[entry.id] || selectExclusiveWaterType(entry.waterTypes);
  const assignedWaterTypes = primaryWaterType ? [primaryWaterType] : [];
  const cichlidChecklistGroup = entry.subcategory === 'Cichlids'
    ? entry.id.startsWith('pterophyllum-') ? 'Angelfish'
      : entry.id.startsWith('symphysodon-') ? 'Discus'
        : /^(apistogramma-|mikrogeophagus-|laetacara-)/.test(entry.id) ? 'Dwarf cichlids'
          : /^(geophagus-|satanoperca-|gymnogeophagus-|heros-|astronotus-|uaru-|mesonauta-|crenicichla-|andinoacara-|cleithracara-)/.test(entry.id) ? 'South American cichlids'
            : 'Other cichlids'
    : entry.subcategory;
  const placement = resolveOrganismPath('Fish', cichlidChecklistGroup, assignedWaterTypes, primaryWaterType);
  const source = existing?.sourceRecord && typeof existing.sourceRecord === 'object'
    ? existing.sourceRecord as Record<string, unknown>
    : {};
  const imageCandidate = (researchImageCandidates as Record<string, Partial<CatalogueResearchCandidate>>)[entry.id];
  // Apply fully attributed candidates to the fish catalogue, including candidates
  // whose visual species identity is not yet certain. These remain visibly provisional;
  // only user-confirmed exact matches are marked cleared. The user can query or reject
  // a questionable photo, so uncertainty alone is not a reason to leave the entry blank.
  const imageCandidateHasAttribution = Boolean(
    imageCandidate?.imageUrl && imageCandidate.imageSourceUrl &&
    imageCandidate.imageCredit && imageCandidate.imageLicense
  );
  const exactTaxonMatch = Boolean(
    imageCandidate?.imageNotes?.includes(`Exact returned observation taxon: ${entry.scientificName}.`) ||
    (imageCandidate?.imageMatchType === 'exact' && imageCandidate.imageTargetScientificName === entry.scientificName)
  );
  const imageCandidateConfirmed = Boolean(
    imageCandidateHasAttribution &&
    imageCandidate?.imageStatus === 'cleared' &&
    imageCandidate.imageIdentityStatus === 'confirmed_by_user' &&
    exactTaxonMatch
  );
  const imageCandidateReviewable = Boolean(
    imageCandidateHasAttribution &&
    imageCandidate?.imageStatus === 'needs_review'
  );
  const imageCandidateLookalike = Boolean(
    imageCandidateHasAttribution &&
    (imageCandidate?.imageStatus === 'lookalike_pending_authorisation' || imageCandidate?.imageStatus === 'lookalike_authorised') &&
    imageCandidate.imageMatchType === 'lookalike' &&
    imageCandidate.imageTargetId === entry.id
  );
  const selectedImage = (imageCandidateConfirmed || imageCandidateReviewable || imageCandidateLookalike)
    && (!existing?.imageUrl || existing.imageStatus !== 'cleared')
    ? imageCandidate
    : existing;
  const aliases = [...new Set([...(existing?.aliases || (Array.isArray(source.formerNames) ? source.formerNames as string[] : [])), ...(registeredFishAliasOverrides[entry.id] || [])])];
  const sourceRecord = {
    ...source,
    ...(selectedImage && selectedImage !== existing ? {
      imageUrl: selectedImage.imageUrl,
      imageSourceUrl: selectedImage.imageSourceUrl,
      imageCredit: selectedImage.imageCredit,
      imageLicense: selectedImage.imageLicense,
      imageStatus: selectedImage.imageStatus,
      imageReviewedAt: imageCandidate?.imageReviewedAt,
      imageNotes: imageCandidate?.imageNotes,
    } : {}),
    id: entry.id,
    commonName: entry.commonName,
    scientificName: entry.scientificName,
    category: 'Fish',
    group: typeof source.group === 'string' ? source.group : placement.parentSubcategory || entry.subcategory,
    subcategory: placement.subcategory,
    // Preserve researched secondary habitat compatibility for profile notes without
    // exposing it as another browse category.
    waterTypes: [...new Set([
      ...(Array.isArray(source.waterTypes) ? source.waterTypes as string[] : assignedWaterTypes),
      ...(REGISTERED_FISH_BRACKISH_COMPATIBILITY.has(entry.id) ? ['Brackish'] : []),
    ])],
    primaryWaterType,
    summary: '',
    caution: '',
    sourceUrl: '',
  };
  const baseResearchProfile = FISH_RESEARCH_PROFILES[entry.id]
    || (placement.subcategory === 'Corydoras & Aspidoras' && !entry.scientificName?.startsWith('Aspidoras')
      ? createCorydoradinaeResearchProfile(entry.id)
      : createPendingFishResearchProfile(entry.id));
  const marineScopeNote = entry.waterTypes.includes('Marine') ? marineAquariumLegalNotice : '';
  const hasFreshwaterImportRoute = entry.waterTypes.includes('Freshwater');
  const hasMarineImportRoute = entry.waterTypes.includes('Marine');
  const isBrackishOnlyImportRoute = entry.waterTypes.includes('Brackish') && !hasFreshwaterImportRoute && !hasMarineImportRoute;
  const freshwaterImportWhitelistNote = hasFreshwaterImportRoute ? freshwaterImportWhitelistNotice : '';
  const marineOrnamentalImportNote = hasMarineImportRoute ? marineOrnamentalImportNotice : '';
  const brackishImportClassificationNote = isBrackishOnlyImportRoute ? brackishImportClassificationNotice : '';
  const northernCapeNote = entry.id === 'cyprinus-carpio'
    ? northernCapeCommonCarpNotice
    : [northernCapeLiveFishPermitNotice, northernCapeSchedule1FishIds.has(entry.id) ? 'NORTHERN CAPE SCHEDULE 1 — SPECIALLY PROTECTED FISH: Section 32 separately requires a permit to keep, possess, import, export, transport, breed or trade in this fish.' : '', northernCapeSchedule3FishIds.has(entry.id) ? 'NORTHERN CAPE SCHEDULE 3 — PROTECTED FISH: Section 33 separately requires a permit to keep, import, export, transport, breed or trade in this fish.' : '', entry.scientificName === 'Tilapia sparrmanii' ? northernCapeBandedTilapiaTradeNote : ''].filter(Boolean).join(' ');
  const minimumSizeNote = marineMinimumSizeNotes[entry.id] || '';
  const nationalCommonCarpNote = entry.id === 'cyprinus-carpio' ? nationalCommonCarpNembaNotice : '';
  const easternCapeFishActivityNote = entry.waterTypes.includes('Freshwater') ? easternCapeFishActivityNotice : '';
  const westernCapeGeneralNote = westernCapeGeneralFishImportNotice;
  const westernCapeReleaseNote = entry.waterTypes.includes('Freshwater') ? westernCapeFreshwaterReleaseNotice : '';
  const westernCapeSchedule1Note = westernCapeSchedule1FishIds.has(entry.id) ? westernCapeSchedule1Notice : '';
  const westernCapeTradeNote = /^(Cyprinus carpio|Lepomis macrochirus|Oncorhynchus mykiss|Salmo trutta|Salvelinus fontinalis|Micropterus(?:\s|$)|Tilapia sparrmanii)$/i.test(entry.scientificName || '') ? westernCapeTradeFishNotice : '';
  const easternCapeSchedule1Note = easternCapeSchedule1Ids.has(entry.id) ? 'EASTERN CAPE SCHEDULE 1: This species is listed as an endangered wild animal. Section 103(a) requires a permit to catch or possess it; section 109(b) also requires a permit to import, export or transport it within the Province.' : '';
  const isHistoricalHypostomus = /^Hypostomus\b/i.test(entry.scientificName || '');
  const isHistoricalPseudorinelepis = /^Pseudorinelepis\b/i.test(entry.scientificName || '');
  const isHistoricalJordanella = entry.id === 'jordanella-floridae';
  const historicalNembaNote = isHistoricalHypostomus
    ? 'HISTORICAL NEMBA NOTE — HYPOSTOMUS: The SANBI alien-taxa dataset carries a “not listed: was listed” flag for this genus. The 2018 proposal to add Hypostomus species to the national invasive-fish list was declared invalid and of no force by the High Court in 2021. The operative 2020 NEMBA lists replaced earlier lists and do not include Hypostomus. This is not a current national NEMBA listing. This catalogue record is genus-level; confirm the exact species before applying any other legal rule.'
    : isHistoricalPseudorinelepis
      ? 'HISTORICAL NEMBA NOTE — PSEUDORINELEPIS: This genus appeared in the 2016 prohibited freshwater-fish list. The 2020 NEMBA lists replaced and repealed the 2016 lists and do not include Pseudorinelepis. Do not apply the old prohibition as a current national NEMBA rule. This catalogue record is genus-level; provincial rules still need checking.'
      : isHistoricalJordanella
        ? 'HISTORICAL NEMBA NOTE — FLAGFISH: Jordanella floridae appeared in the 2016 prohibited freshwater-fish list. The 2020 NEMBA lists replaced and repealed the 2016 lists and do not include this species. Do not apply the old prohibition as a current national NEMBA rule; provincial rules still need checking.'
        : '';
  const provincialFreshwaterRulesNote = entry.waterTypes.includes('Freshwater') ? [kwaZuluNatalFishRulesNotice, mpumalangaFishRulesNotice, northWestFishRulesNotice].join(' ') : '';
  const isMarineOnlyFish = entry.waterTypes.includes('Marine') && !entry.waterTypes.includes('Freshwater') && !entry.waterTypes.includes('Brackish');
  const marineProvincialImportNotice = 'PROVINCIAL IMPORT OF LIVE MARINE FISH — A provincial permit is required when importing live fish into these provinces: Gauteng (Nature Conservation Ordinance 12 of 1983, section 81); Free State (Nature Conservation Ordinance 8 of 1969, section 28); KwaZulu-Natal (Nature Conservation Ordinance 15 of 1974, section 151(1)(b)); Mpumalanga (Nature Conservation Act 10 of 1998, section 64); North West outside the former Bophuthatswana area (Nature Conservation Ordinance 12 of 1983, section 81); Northern Cape (Nature Conservation Act 9 of 2009, section 43(1)); and Western Cape (Nature and Environmental Conservation Ordinance 19 of 1974, section 58(a)). These provisions say live fish and do not expressly limit the import rule to freshwater fish. Limpopo has a separate live-aquatic-biota rule under section 57, explained above. These are provincial entry permits, separate from the national import and veterinary permits. They do not, by themselves, create a general home-keeping permit rule in those provinces; Northern Cape section 43 also separately controls possession.';
  const easternCapeMarineImportNotice = 'EASTERN CAPE — CONDITIONAL IMPORT RULE: Section 109(a) of the Eastern Cape Environmental Conservation Act 13 of 2003 requires a permit to import, transport or export live indigenous fish, and section 109(b) covers fish that are endangered or protected wild animals. This may apply to marine fish native to South Africa or to a marine fish with a protected/endangered designation. It is not a blanket import permit rule for every exotic marine fish; the exact species and its legal status must be checked.';
  const legalNoteText = (isMarineOnlyFish
    ? [baseResearchProfile.southAfricaLegal, limpopoLiveAquaticBiotaNotice, marineProvincialImportNotice, easternCapeMarineImportNotice, northernCapeNote, nationalVeterinaryImportNotice, marineOrnamentalImportNote, marineScopeNote, 'MUNICIPAL AND SPECIES-SPECIFIC RULES — NOT YET CHECKED. The provincial live-fish import provisions above are identified, but local bylaws and exact protected/invasive schedule matches still need a separate check.']
    : [baseResearchProfile.southAfricaLegal, gautengLiveFishRulesNotice, freeStateFishRulesNotice, limpopoLiveAquaticBiotaNotice, provincialFreshwaterRulesNote, northernCapeNote, nationalCommonCarpNote, historicalNembaNote, easternCapeFishActivityNote, easternCapeSchedule1Note, westernCapeGeneralNote, westernCapeReleaseNote, westernCapeSchedule1Note, westernCapeTradeNote, nationalVeterinaryImportNotice, freshwaterImportWhitelistNote, marineOrnamentalImportNote, brackishImportClassificationNote, marineScopeNote, minimumSizeNote]).filter(Boolean).join(' ');
  const legalSources = isMarineOnlyFish
    ? [...baseResearchProfile.sources, dffeImportAuthorisationSource, gautengNatureConservationOrdinanceSource, freeStateNatureConservationOrdinanceSource, kwaZuluNatalNatureConservationOrdinanceSource, mpumalangaNatureConservationActSource, northWestNatureConservationOrdinanceSource, northernCapeNatureConservationActSource, westernCapeNatureConservationOrdinanceSource, easternCapeEnvironmentalConservationActSource, limpopoEnvironmentalManagementActSource, ...(marineOrnamentalImportNote ? [dffeMarineOrnamentalImportGuideSource] : []), ...(marineScopeNote ? [marineRegulationsSource, dffeMarineAquariumPermitGuideSource] : [])]
    : [
    ...baseResearchProfile.sources,
    ...(!baseResearchProfile.sources.some(source => source.url === dffeImportAuthorisationSource.url) ? [dffeImportAuthorisationSource] : []),
    ...(freshwaterImportWhitelistNote && !baseResearchProfile.sources.some(source => source.url === ornamentalFishTradeStudySource.url) ? [ornamentalFishTradeStudySource] : []),
    ...(marineOrnamentalImportNote && !baseResearchProfile.sources.some(source => source.url === dffeMarineOrnamentalImportGuideSource.url) ? [dffeMarineOrnamentalImportGuideSource] : []),
    ...((easternCapeFishActivityNote || easternCapeSchedule1Note) && !baseResearchProfile.sources.some(source => source.url === easternCapeEnvironmentalConservationActSource.url) ? [easternCapeEnvironmentalConservationActSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === gautengNatureConservationOrdinanceSource.url) ? [gautengNatureConservationOrdinanceSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kwaZuluNatalNatureConservationOrdinanceSource.url) ? [kwaZuluNatalNatureConservationOrdinanceSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mpumalangaNatureConservationActSource.url) ? [mpumalangaNatureConservationActSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === northWestNatureConservationOrdinanceSource.url) ? [northWestNatureConservationOrdinanceSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === freeStateNatureConservationOrdinanceSource.url) ? [freeStateNatureConservationOrdinanceSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === freeStateNatureConservationRegulationsSource.url) ? [freeStateNatureConservationRegulationsSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === limpopoEnvironmentalManagementActSource.url) ? [limpopoEnvironmentalManagementActSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === northernCapeNatureConservationActSource.url) ? [northernCapeNatureConservationActSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === westernCapeNatureConservationOrdinanceSource.url) ? [westernCapeNatureConservationOrdinanceSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ekurhuleniPublicHealthBylawSource.url) ? [ekurhuleniPublicHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ekurhuleniLivestockPolicySource.url) ? [ekurhuleniLivestockPolicySource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ekurhuleniBylawsDirectorySource.url) ? [ekurhuleniBylawsDirectorySource] : []),
    ...(entry.id === 'cyprinus-carpio' && !baseResearchProfile.sources.some(source => source.url === nembaAlienAndInvasiveSpeciesListSource.url) ? [nembaAlienAndInvasiveSpeciesListSource] : []),
    ...(historicalNembaNote && !baseResearchProfile.sources.some(source => source.url === nembaAlienAndInvasiveSpeciesListSource.url) ? [nembaAlienAndInvasiveSpeciesListSource] : []),
    ...(historicalNembaNote && !baseResearchProfile.sources.some(source => source.url === sanbiAlienTaxaDatasetSource.url) ? [sanbiAlienTaxaDatasetSource] : []),
    ...(isHistoricalHypostomus ? [nemba2018DraftListSource, fosafJudgmentSource] : []),
    ...((isHistoricalPseudorinelepis || isHistoricalJordanella) ? [nemba2016HistoricalListSource] : []),
    ...((marineScopeNote || minimumSizeNote) && !baseResearchProfile.sources.some(source => source.url === marineRegulationsSource.url) ? [marineRegulationsSource] : []),
  ];
  return {
    id: entry.id,
    kind: existing?.kind || 'research-candidate',
    domain: 'Organisms',
    categoryId: placement.categoryId,
    parentSubcategoryId: placement.parentSubcategoryId,
    parentSubcategory: placement.parentSubcategory,
    mainCategory: 'Fish',
    subcategory: placement.subcategory,
    subcategoryId: placement.subcategoryId,
    commonName: entry.commonName,
    scientificName: entry.scientificName,
    aliases,
    waterTypes: assignedWaterTypes,
    // Exactly one browse category is assigned; secondary habitat compatibility belongs in profile notes.
    primaryWaterType,
    waterTypeAssignmentPending,
    summary: '',
    imageUrl: selectedImage?.imageUrl,
    imageSourceUrl: selectedImage?.imageSourceUrl,
    imageCredit: selectedImage?.imageCredit,
    imageLicense: selectedImage?.imageLicense,
    imageStatus: selectedImage?.imageStatus,
    imageMatchType: selectedImage?.imageMatchType,
    status: existing?.status || 'research-candidate',
    sourceRecord,
    researchProfile: {
      ...baseResearchProfile,
      ...((limpopoLiveAquaticBiotaNotice || northernCapeNote || marineScopeNote || minimumSizeNote) ? { southAfricaLegal: legalNoteText, sources: legalSources } : {}),
      researchChecklist: FISH_RESEARCH_CHECKLIST.map(section => ({ section: section.section, items: [...section.items] })),
    },
  };
});

const northernCapeAquaticPlantNotice = 'NORTHERN CAPE ONLY — AQUATIC PLANTS AND ALGAE: Section 48 of the Northern Cape Nature Conservation Act 9 of 2009 prohibits importing, exporting, transporting within the Province, possessing, placing in an aquatic system, cultivating, propagating, trading in or acquiring a noxious aquatic growth. The Act defines this by reference to Schedule 6 and the applicable CARA weed schedules. Section 55 separately prohibits importing, exporting, transporting, possessing or trading in any Schedule 6 invasive species and cultivating an invasive plant specimen. Schedule 6 includes Oxycaryum cubense, Spartina anglica and Undaria pinnatifida, and the algae taxa Acanthophora spicifera, Codium fragile species, Gracilaria salicornia, Hypnea musciformis and Kappaphycus species. A direct scientific-name screen found no exact match among the current 43 active AA plant and algae entries. This is not legal clearance: the CARA weed-list crosswalk, synonym review and protected-plant schedule checks remain outstanding. The Act defines aquatic systems as inland waters and tidal rivers, so do not automatically apply section 48 to sea-only marine algae; section 55 still applies to any exact Schedule 6 invasive-species match. Northern Cape status for this plant remains NOT YET CHECKED.';

const plantRecords: CanonicalCatalogueRecord[] = [...FRESHWATER_PLANT_BATCH_01, ...FRESHWATER_PLANT_BATCH_02, ...FRESHWATER_PLANT_BATCH_03, ...FRESHWATER_PLANT_BATCH_04, ...FRESHWATER_PLANT_BATCH_05, ...FRESHWATER_PLANT_BATCH_06, ...FRESHWATER_PLANT_BATCH_07, ...FRESHWATER_PLANT_BATCH_08, ...FRESHWATER_PLANT_BATCH_09, ...FRESHWATER_PLANT_BATCH_10, ...FRESHWATER_PLANT_BATCH_11, ...FRESHWATER_PLANT_BATCH_12, ...FRESHWATER_PLANT_BATCH_13, ...FRESHWATER_PLANT_BATCH_14, ...FRESHWATER_PLANT_BATCH_15, ...FRESHWATER_PLANT_BATCH_16, ...FRESHWATER_PLANT_BATCH_17, ...FRESHWATER_PLANT_BATCH_18, ...MARINE_PLANT_BATCH_18]
  // Waterblommetjie and Brookweed are currently documented for pond/marginal
  // or emersed growth, not reliable permanent submerged aquarium culture.
  .filter(record => ![
    // Pond, wetland-margin or emergent-only plants without established aquarium use.
    'aponogeton-distachyos',
    'samolus-valerandi',
    'cyperus-papyrus',
    'crinum-campanulatum',
    'berula-repanda',
    'pauridia-aquatica',
    'limosella-longiflora',
    'monochoria-africana',
    'bolboschoenus-maritimus',
    'cyperus-prolifer',
    'typha-capensis',
    'phragmites-australis',
    'gunnera-perpensa',
    'elegia-capensis',
    'nymphaea-nouchali-var-caerulea',
  ].includes(record.id))
  .filter(record => ![
    // Confirmed NEMBA-listed invasive aquatic plants and synonym-mapped records.
    // Possession exemptions do not authorise growing or propagating them in an aquarium.
    'azolla-filiculoides',
    'salvinia-minima',
    'cabomba-caroliniana',
    'egeria-densa',
    'eichhornia-crassipes',
    'elodea-canadensis',
    'helanthium-tenellum',
    'hydrilla-verticillata',
    'myriophyllum-aquaticum',
    'myriophyllum-spicatum',
    'nuphar-lutea',
    'nymphaea-mexicana',
    'nymphoides-peltata',
    'pistia-stratiotes',
    'pontederia-cordata',
    'sagittaria-platyphylla',
    // Conservative national taxonomic/legal holds: the Gazette's listed Azolla
    // subspecies and Salvinia wording do not resolve these catalogue identities precisely.
    'azolla-caroliniana',
    'azolla-mexicana',
    'azolla-pinnata',
    'salvinia-cucullata-var',
    // Taxonomic synonym merged into salvinia-auriculata and retained as a searchable alias.
    'salvinia-rotundifolia',
  ].includes(record.id))
.map(record => {
  const permitOnlyPlant = /PERMIT REQUIRED|Regional permit warning/i.test(`${record.southAfricaRegulatoryReview || ''} ${record.regulatoryFlag || ''}`);
  const hasProhibition = /PROHIBITED/i.test(`${record.southAfricaRegulatoryReview || ''} ${record.regulatoryFlag || ''}`);
  const hasExplicitLegalHold = /HIGH-PRIORITY|PRECAUTIONARY|CONSERVATION HOLD/i.test(record.southAfricaRegulatoryReview || '');
  const legalHold = hasProhibition || hasExplicitLegalHold || (Boolean(record.regulatoryFlag) && !permitOnlyPlant);
  // A prohibition or explicit legal hold always outranks a permit-only research preview.
  const hasLimpopoAquaticBiotaTransactionNote = /section 57\(1\)\(c\)|live aquatic biota/i.test(record.southAfricaRegulatoryReview || '');
  const hasEasternCapePlantPlacementNote = /section 101/i.test(record.southAfricaRegulatoryReview || '');
  const plantSourceRecord = {
    ...record,
    southAfricaRegulatoryReview: [record.southAfricaRegulatoryReview, hasLimpopoAquaticBiotaTransactionNote ? '' : limpopoLiveAquaticBiotaNotice, hasEasternCapePlantPlacementNote ? '' : easternCapeAquaticPlantIntroNotice, northernCapeAquaticPlantNotice].filter(Boolean).join(' '),
  };
  return {
  id: record.id,
  kind: 'plant',
  domain: 'Organisms',
  categoryId: record.waterTypes.includes('Marine') && !record.waterTypes.includes('Freshwater') ? 'plants-algae' : 'plants',
  mainCategory: record.waterTypes.includes('Marine') && !record.waterTypes.includes('Freshwater') ? 'Marine plants and algae' : record.waterTypes.includes('Brackish') && !record.waterTypes.includes('Freshwater') ? 'Suitable plants' : 'Aquatic plants',
  subcategory: record.subcategory,
  subcategoryId: slug(record.subcategory),
  commonName: record.commonName,
  scientificName: record.scientificName,
  aliases: record.aliases,
  waterTypes: [...record.waterTypes],
  summary: record.summary,
  imageUrl: record.imageUrl,
  imageSourceUrl: record.imageSourceUrl,
  imageCredit: record.imageCredit,
  imageLicense: record.imageLicense,
  imageStatus: record.imageStatus,
  evidenceUrl: record.evidenceUrl,
  additionalSources: record.id === 'salvinia-molesta' ? [mpumalangaNatureConservationActSource, northWestNatureConservationOrdinanceSource] : [],
  status: legalHold ? 'legal-review' : permitOnlyPlant ? 'research-preview' : 'research-preview',
  sourceRecord: plantSourceRecord,
  };
});

const foodRecords: CanonicalCatalogueRecord[] = SOURCE_FOOD_PRODUCTS.map(record => {
  const placement = foodSubcategoryById[record.id];
  return {
    id: record.id,
    kind: 'food-product',
    domain: 'Food',
    categoryId: 'food',
    mainCategory: 'Food',
    subcategory: placement?.label || 'Unclassified food — review required',
    subcategoryId: placement?.id || 'unclassified',
    commonName: record.name,
    aliases: [record.brand],
    waterTypes: [],
    summary: record.purpose,
    imageUrl: record.imageUrl,
    imageSourceUrl: record.imageSourceUrl,
    evidenceUrl: record.evidenceUrl,
    status: 'product-reference',
    sourceRecord: record,
  };
});

const medicalRecords: CanonicalCatalogueRecord[] = SOURCE_AQUARIUM_PRODUCTS.filter(record => record.category === 'Medical Care').map(record => ({
  id: record.id,
  kind: 'medical-product',
  domain: 'Medical Care',
  categoryId: 'medical-care',
  parentSubcategoryId: 'fish-medications',
  parentSubcategory: 'Fish medications',
  mainCategory: 'Medical Care',
  subcategory: 'Fish medications',
  subcategoryId: 'fish-medications',
  commonName: record.name,
  aliases: [record.brand],
  waterTypes: [],
  summary: record.purpose,
  imageUrl: record.imageUrl,
  imageSourceUrl: record.imageSourceUrl,
  evidenceUrl: record.evidenceUrl,
  status: 'product-reference',
  sourceRecord: record,
}));

const chemistryRecords: CanonicalCatalogueRecord[] = SOURCE_AQUARIUM_PRODUCTS.filter(record => record.category === 'Chemistry').map(record => {
  const placement = chemistrySubcategoryById[record.id];
  return {
    id: record.id,
    kind: 'chemistry-product',
    domain: 'Chemistry',
    categoryId: 'chemistry',
    parentSubcategoryId: placement?.parent || 'unclassified',
    parentSubcategory: placement?.parentLabel,
    mainCategory: 'Chemistry',
    subcategory: placement?.label || 'Unclassified chemistry item — review required',
    subcategoryId: placement?.id || 'unclassified',
    commonName: record.name,
    aliases: [record.brand],
    waterTypes: [],
    summary: record.purpose,
    imageUrl: record.imageUrl,
    imageSourceUrl: record.imageSourceUrl,
    evidenceUrl: record.evidenceUrl,
    status: 'product-reference',
    sourceRecord: record,
  };
});

const foodGuideRecords: CanonicalCatalogueRecord[] = SOURCE_FOOD_GUIDES.map(record => ({
  id: `food-guide-${record.id}`,
  kind: 'food-guide',
  domain: 'Food',
  categoryId: 'food',
  mainCategory: 'Food',
  subcategory: record.title,
  subcategoryId: record.id,
  commonName: record.title,
  aliases: [],
  waterTypes: [],
  summary: record.description,
  status: 'educational-guide',
  sourceRecord: record,
}));

const treatmentPlacementById: Record<string, { parent: string; parentLabel: string; subcategory: string; subcategoryId: string }> = {
  'high-ph': { parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment', subcategory: 'pH and KH buffers', subcategoryId: 'buffers' },
  'cloudy-water': { parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment', subcategory: 'Water clarifiers', subcategoryId: 'clarifiers' },
  'high-tds': { parent: 'water-parameters', parentLabel: 'Water Parameters and Testing', subcategory: 'Other water readings', subcategoryId: 'other-readings' },
  'ammonia': { parent: 'water-parameters', parentLabel: 'Water Parameters and Testing', subcategory: 'Nitrogen compounds', subcategoryId: 'nitrogen' },
};

const treatmentGuideRecords: CanonicalCatalogueRecord[] = SOURCE_TREATMENT_GUIDES.filter(record => record.id !== 'white-spots').map(record => {
  const placement = treatmentPlacementById[record.id];
  return {
    id: `treatment-${record.id}`,
    kind: 'treatment-guide',
    domain: 'Chemistry',
    categoryId: 'chemistry',
    parentSubcategoryId: placement?.parent || 'unclassified',
    parentSubcategory: placement?.parentLabel,
    mainCategory: 'Chemistry',
    subcategory: placement?.subcategory || record.title,
    subcategoryId: placement?.subcategoryId || 'unclassified',
    commonName: record.title,
    aliases: [],
    waterTypes: [],
    summary: record.whatItMeans,
    status: 'educational-guide',
    sourceRecord: record,
  };
});
const chemistryTopicPlacement: Record<string, { label: string; id: string }> = {
  'pH': { label: 'pH and buffering', id: 'ph-buffering' },
  'Ammonia': { label: 'Nitrogen compounds', id: 'nitrogen' },
  'Nitrite': { label: 'Nitrogen compounds', id: 'nitrogen' },
  'Nitrate': { label: 'Nitrogen compounds', id: 'nitrogen' },
  'GH': { label: 'Hardness and minerals', id: 'hardness-minerals' },
  'KH / Alkalinity': { label: 'pH and buffering', id: 'ph-buffering' },
  'Chlorine and chloramine': { label: 'Chlorine and chloramine', id: 'disinfectants' },
  'Temperature': { label: 'Other water readings', id: 'other-readings' },
  'Dissolved oxygen': { label: 'Oxygen and dissolved gases', id: 'oxygen-gases' },
  'Salinity / specific gravity': { label: 'Salinity and specific gravity', id: 'salinity' },
  'TDS / conductivity': { label: 'Other water readings', id: 'other-readings' },
  'Phosphate': { label: 'Other water readings', id: 'other-readings' },
  'Calcium and magnesium': { label: 'Hardness and minerals', id: 'hardness-minerals' },
  'CO₂': { label: 'Oxygen and dissolved gases', id: 'oxygen-gases' },
};
const chemistryTopicRecords: CanonicalCatalogueRecord[] = SOURCE_CHEMISTRY_TOPICS.map(topic => {
  const placement = chemistryTopicPlacement[topic] || { label: 'Other water readings', id: 'other-readings' };
  return {
    id: `chemistry-topic-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
    kind: 'chemistry-topic',
    domain: 'Chemistry',
    categoryId: 'chemistry',
    parentSubcategoryId: 'water-parameters',
    parentSubcategory: 'Water Parameters and Testing',
    mainCategory: 'Chemistry',
    subcategory: placement.label,
    subcategoryId: placement.id,
    commonName: topic,
    aliases: [],
    waterTypes: ['Freshwater', 'Brackish', 'Marine'],
    summary: `Water chemistry reference topic: ${topic}`,
    status: 'educational-guide',
    sourceRecord: { topic },
  };
});

const publicLearningSources = SOURCE_LEARNING_SOURCES.filter(source => !/birdshaven\.co\.za|brackenfellpets\.co\.za/i.test(source.url));
const feedingGuildRecords: CanonicalCatalogueRecord[] = SOURCE_FEEDING_GUILDS.map(guild => ({
  id: `feeding-guild-${guild.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
  kind: 'feeding-guild',
  domain: 'Food',
  categoryId: 'food',
  mainCategory: 'Food',
  subcategory: 'Feeding guilds',
  subcategoryId: 'feeding-guilds',
  commonName: guild.name,
  aliases: [],
  waterTypes: [],
  summary: guild.description,
  status: 'educational-guide',
  sourceRecord: guild,
}));

const learningSourceRecords: CanonicalCatalogueRecord[] = publicLearningSources.map(source => ({
  id: `source-${source.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
  kind: 'educational-source',
  domain: 'Reference',
  categoryId: 'learning-sources',
  mainCategory: 'Learning resources',
  subcategory: 'Educational sources',
  subcategoryId: 'educational-sources',
  commonName: source.label,
  aliases: [],
  waterTypes: [],
  summary: source.label,
  evidenceUrl: source.url,
  status: 'educational-guide',
  sourceRecord: source,
}));


/** Unified, deduplicated read model used by the app. */
export const AQUARIUM_CATALOG: CanonicalCatalogueRecord[] = [
  ...registeredFishRecords,
  ...researchRecords.filter(record => record.mainCategory !== 'Fish'),
  ...plantRecords,
  ...foodRecords,
  ...chemistryRecords,
  ...medicalRecords,
  ...foodGuideRecords,
  ...treatmentGuideRecords,
  ...chemistryTopicRecords,
  ...feedingGuildRecords,
  ...learningSourceRecords,
].map(record => {
  if (record.domain !== 'Organisms' || !record.waterTypes.length) return record;
  const waterType = selectExclusiveWaterType(record.waterTypes, record.primaryWaterType);
  if (!waterType) return record;
  const waterTypes = [waterType];
  const sourceRecord = record.sourceRecord && typeof record.sourceRecord === 'object'
    ? { ...(record.sourceRecord as Record<string, unknown>), primaryWaterType: waterType }
    : record.sourceRecord;
  return { ...record, waterTypes, primaryWaterType: waterType, sourceRecord };
});


/** Public read collections are derived from the canonical catalogue, never read independently from seed modules. */
export const FISH_PREVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'species').map(record => record.sourceRecord as FishPreviewRecord);
export const CATALOGUE_RESEARCH_CANDIDATES = AQUARIUM_CATALOG.filter(record => record.kind === 'research-candidate').map(record => record.sourceRecord as CatalogueResearchCandidate);
export const PLANT_PREVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'plant').map(record => record.sourceRecord as PlantCatalogueRecord);
export const PLANT_LEGAL_REVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'plant' && record.status === 'legal-review').map(record => record.sourceRecord as PlantCatalogueRecord);
export const FOOD_PRODUCT_PREVIEW = AQUARIUM_CATALOG.filter(record => record.kind === 'food-product').map(record => record.sourceRecord as AquariumProductPreview);
export const CHEMISTRY_PRODUCT_PREVIEW = AQUARIUM_CATALOG.filter(record => record.kind === 'chemistry-product').map(record => record.sourceRecord as AquariumProductPreview);
export const MEDICAL_PRODUCT_PREVIEW = AQUARIUM_CATALOG.filter(record => record.kind === 'medical-product').map(record => record.sourceRecord as AquariumProductPreview);
export const FOOD_GUIDES = AQUARIUM_CATALOG.filter(record => record.kind === 'food-guide').map(record => record.sourceRecord as FoodGuide);
export const TREATMENT_GUIDES = AQUARIUM_CATALOG.filter(record => record.kind === 'treatment-guide').map(record => record.sourceRecord as TreatmentGuide);
export const FEEDING_GUILDS = AQUARIUM_CATALOG.filter(record => record.kind === 'feeding-guild').map(record => record.sourceRecord as typeof SOURCE_FEEDING_GUILDS[number]);
export const LEARNING_SOURCES = AQUARIUM_CATALOG.filter(record => record.kind === 'educational-source').map(record => record.sourceRecord as typeof publicLearningSources[number]);
export const CHEMISTRY_TOPICS = AQUARIUM_CATALOG.filter(record => record.kind === 'chemistry-topic').map(record => record.commonName);

export const FISH_CATALOGUE_RECORDS: CanonicalCatalogueRecord[] = registeredFishRecords;
export { FISH_RESEARCH_PROFILES, FISH_RESEARCH_BATCH_001_IDS } from './fish-research-profiles';

const isSubstantiveResearchText = (value: unknown): boolean => {
  if (typeof value !== 'string') return false;
  const text = value.trim();
  if (!text) return false;
  return !/^(?:not yet (?:reviewed|researched|verified)|not assessed|unknown|pending|n\/?a|not applicable|no recommendation(?: (?:yet|found|recorded))?|research pending|compatibility has not yet been researched(?:; do not treat this listing as stocking approval)?)[.! ]*$/i.test(text);
};

const fishResearchContentFields = (profile: FishResearchProfile) => [
  profile.identification, profile.adultSizeAndFootprint, profile.originAndHabitat,
  profile.waterAndStability, profile.flowOxygenSubstrate, profile.socialBehaviour,
  profile.dietAndHealth, profile.lifespanGrowthSourcing, profile.breeding,
];
const fishProfilesWithAnyResearch = FISH_CATALOGUE_RECORDS.filter(record => {
  const profile = record.researchProfile;
  if (!profile) return false;
  return fishResearchContentFields(profile).some(isSubstantiveResearchText)
    || isSubstantiveResearchText(profile.communitySuitability?.reason)
    || (profile.appliedResearchNotes || []).some(section => Array.isArray(section.notes) && section.notes.some(isSubstantiveResearchText));
});

// Export the exact queue from the fully assembled canonical read model.
// This deliberately runs after every imported research batch and supplementary
// note has been merged, so batch selection cannot mistake an enriched profile
// for an untouched fish.
const fishProfilesWithAnyResearchIds = new Set(fishProfilesWithAnyResearch.map(record => record.id));
export const FISH_RESEARCH_OUTSTANDING_RECORDS = FISH_CATALOGUE_RECORDS
  .filter(record => !fishProfilesWithAnyResearchIds.has(record.id))
  .map(record => ({ id: record.id, commonName: record.commonName, scientificName: record.scientificName, subcategory: record.subcategory, waterType: record.primaryWaterType || record.waterTypes[0] || '' }));
export const FISH_RESEARCH_OUTSTANDING_IDS = FISH_RESEARCH_OUTSTANDING_RECORDS.map(record => record.id);
const fishProfilesFullyCompleted = FISH_CATALOGUE_RECORDS.filter(record => {
  const profile = record.researchProfile;
  if (!profile) return false;
  return fishResearchContentFields(profile).every(isSubstantiveResearchText)
    && isSubstantiveResearchText(profile.communitySuitability?.reason)
    && (profile.sources || []).length > 0
    && (profile.unresolved || []).length === 0;
});
const fishResearchOutstanding = FISH_CATALOGUE_RECORDS.length - fishProfilesWithAnyResearch.length;
if (fishProfilesWithAnyResearch.length + fishResearchOutstanding !== FISH_CATALOGUE_RECORDS.length) {
  throw new Error('Fish research started and outstanding totals do not balance against the active fish catalogue.');
}

export const CATALOGUE_COUNTS = {
  speciesPreviews: registeredFishRecords.filter(record => record.kind === 'species').length,
  fishResearchStarted: fishProfilesWithAnyResearch.length,
  fishResearchOutstanding,
  fishResearchPartiallyFilled: fishProfilesWithAnyResearch.length - fishProfilesFullyCompleted.length,
  fishResearchDraftProfiles: FISH_CATALOGUE_RECORDS.filter(record => record.researchProfile?.status === 'researched-draft').length,
  fishFreshwater: FISH_CATALOGUE_RECORDS.filter(record => record.waterTypes.includes('Freshwater')).length,
  fishBrackish: FISH_CATALOGUE_RECORDS.filter(record => record.waterTypes.includes('Brackish')).length,
  fishMarine: FISH_CATALOGUE_RECORDS.filter(record => record.waterTypes.includes('Marine')).length,
  fishMultiWater: FISH_CATALOGUE_RECORDS.filter(record => record.waterTypes.length > 1).length,
  fishWaterTypeUnassigned: FISH_CATALOGUE_RECORDS.filter(record => record.waterTypes.length === 0).length,
  completedProfiles: fishProfilesFullyCompleted.length,
  researchedDraftFishProfiles: FISH_CATALOGUE_RECORDS.filter(record => record.researchProfile?.status === 'researched-draft').length,
  incompleteFishResearchProfiles: FISH_CATALOGUE_RECORDS.filter(record => record.researchProfile?.status === 'research-incomplete').length,
  fishListings: FISH_CATALOGUE_RECORDS.length,
  fishResearchCandidates: registeredFishRecords.filter(record => record.kind === 'research-candidate').length,
  researchCandidates: registeredFishRecords.filter(record => record.kind === 'research-candidate').length + researchRecords.filter(record => record.mainCategory !== 'Fish').length,
  plantPreviews: plantRecords.filter(record => record.status === 'research-preview').length,
  plantLegalReview: plantRecords.filter(record => record.status === 'legal-review').length,
  completedPlantProfiles: 0,
  foodProducts: foodRecords.length,
  chemistryProducts: chemistryRecords.length,
  medicalProducts: medicalRecords.length,
  foodGuides: foodGuideRecords.length,
  treatmentGuides: treatmentGuideRecords.length,
  chemistryTopics: chemistryTopicRecords.length,
  feedingGuilds: feedingGuildRecords.length,
  educationalSources: learningSourceRecords.length,
  total: registeredFishRecords.length + researchRecords.filter(record => record.mainCategory !== 'Fish').length + plantRecords.length + foodRecords.length + chemistryRecords.length + medicalRecords.length + foodGuideRecords.length + treatmentGuideRecords.length + chemistryTopicRecords.length + feedingGuildRecords.length + learningSourceRecords.length,
};

export function findCatalogueRecord(query: string): CanonicalCatalogueRecord[] {
  const normalise = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const needle = normalise(query);
  if (!needle) return [];
  return AQUARIUM_CATALOG.filter(record =>
    [record.commonName, record.scientificName || '', ...record.aliases, record.mainCategory, record.subcategory]
      .some(value => normalise(value).includes(needle)),
  );
}

export function getCatalogueRecords(category: string, subcategoryId?: string): CanonicalCatalogueRecord[] {
  return AQUARIUM_CATALOG.filter(record =>
    record.mainCategory.toLowerCase() === category.toLowerCase() &&
    (!subcategoryId || record.subcategoryId === subcategoryId || record.parentSubcategoryId === subcategoryId),
  );
}

/** Navigation metadata and records are intentionally separate: empty groups stay visible. */
export const CATALOGUE_NAVIGATION = {
  waterTypes: WATER_TYPE_CATEGORIES,
  chemistry: CHEMISTRY_DIRECTORY,
  foodSubcategories: FOOD_GUIDES.map(guide => ({ id: guide.id, label: guide.title })),
};
