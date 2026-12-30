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
import { FOOD_PRODUCT_PREVIEW as SOURCE_FOOD_PRODUCTS, CHEMISTRY_PRODUCT_PREVIEW as SOURCE_CHEMISTRY_PRODUCTS, type AquariumProductPreview } from './aquarium-products';
import { TREATMENT_GUIDES as SOURCE_TREATMENT_GUIDES, FOOD_GUIDES as SOURCE_FOOD_GUIDES, FEEDING_GUILDS as SOURCE_FEEDING_GUILDS, LEARNING_SOURCES as SOURCE_LEARNING_SOURCES, type TreatmentGuide, type FoodGuide } from './learning-guides';
import researchImageCandidates from './research-image-candidates.json';
import { FRESHWATER_PLANT_BATCH_01, FRESHWATER_PLANT_BATCH_02, FRESHWATER_PLANT_BATCH_03, FRESHWATER_PLANT_BATCH_04, FRESHWATER_PLANT_BATCH_05, FRESHWATER_PLANT_BATCH_06, FRESHWATER_PLANT_BATCH_07, FRESHWATER_PLANT_BATCH_08, FRESHWATER_PLANT_BATCH_09, FRESHWATER_PLANT_BATCH_10, FRESHWATER_PLANT_BATCH_11, FRESHWATER_PLANT_BATCH_12, FRESHWATER_PLANT_BATCH_13, FRESHWATER_PLANT_BATCH_14, FRESHWATER_PLANT_BATCH_15, FRESHWATER_PLANT_BATCH_16, FRESHWATER_PLANT_BATCH_17, type PlantCatalogueRecord } from './plant-catalogue';
import { MARINE_PLANT_BATCH_18 } from './marine-plant-catalogue';
import fishRegisterMarkdown from '../../docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md?raw';
import { FISH_RESEARCH_PROFILES, createPendingFishResearchProfile, createCorydoradinaeResearchProfile, FISH_RESEARCH_CHECKLIST, type FishResearchProfile } from './fish-research-profiles';
import { BRACKISH_FISH_RESEARCH_BATCH_15 } from './brackish-fish-research-batch-15';
import { BRACKISH_FISH_RESEARCH_BATCH_17 } from './brackish-fish-research-batch-17';
import { BRACKISH_FISH_RESEARCH_BATCH_18 } from './brackish-fish-research-batch-18';
import { MARINE_FISH_RESEARCH_BATCH_01 } from './marine-fish-research-batch-01';
import { MARINE_FISH_RESEARCH_BATCH_02 } from './marine-fish-research-batch-02';

// Batch 15 enriches existing rows; Batches 17 and 18 add new canonical fish profiles.
// Marine fish Batches 01 and 02 add 30 research-incomplete profiles; legal holds remain active.
Object.assign(FISH_RESEARCH_PROFILES, BRACKISH_FISH_RESEARCH_BATCH_15, BRACKISH_FISH_RESEARCH_BATCH_17, BRACKISH_FISH_RESEARCH_BATCH_18, MARINE_FISH_RESEARCH_BATCH_01, MARINE_FISH_RESEARCH_BATCH_02);

export { WATER_TYPE_CATEGORIES, WATER_TYPES, WATER_TYPE_LABELS, CHEMISTRY_DIRECTORY };
export type { WaterType } from '../domain/taxonomy';
export type { FishPreviewRecord, CatalogueResearchCandidate, AquariumProductPreview, TreatmentGuide, FoodGuide, PlantCatalogueRecord };

export type CatalogueRecordKind = 'species' | 'research-candidate' | 'imported-entry' | 'plant' | 'food-product' | 'chemistry-product' | 'food-guide' | 'treatment-guide' | 'chemistry-topic' | 'feeding-guild' | 'educational-source';
export type CatalogueReviewStatus = 'research-preview' | 'research-candidate' | 'published' | 'educational-guide' | 'product-reference' | 'legal-review';

export interface CanonicalCatalogueRecord {
  id: string;
  kind: CatalogueRecordKind;
  domain: 'Organisms' | 'Food' | 'Chemistry' | 'Reference';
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
  /** Preferred browsing location; secondary habitat records remain in waterTypes. */
  primaryWaterType?: string;
  summary: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: string;
  imageMatchType?: 'exact' | 'lookalike';
  waterTypeAssignmentPending?: boolean;
  evidenceUrl?: string;
  status: CatalogueReviewStatus;
  sourceRecord: unknown;
  researchProfile?: FishResearchProfile;
  additionalSources?: unknown[];
}

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const sameLabel = (left: string, right: string) => slug(left) === slug(right);
function resolveOrganismPath(category: string, rawSubcategory: string) {
  const categoryId = category === 'Fish' ? 'fish' : category === 'Crustaceans' || category === 'Shrimp' ? 'crustaceans' : category === 'Snails and molluscs' ? 'snails-molluscs' : slug(category);
  const subcategory = category === 'Fish' && sameLabel(rawSubcategory, 'Corydoras') ? 'Corydoras & Aspidoras' : rawSubcategory;
  const taxonomy = WATER_TYPE_CATEGORIES.Freshwater.find(item => item.id === categoryId);
  if (taxonomy) {
    const nested = Object.entries(taxonomy.nestedSubcategories || {}).find(([, children]) => children.some(child => sameLabel(child, subcategory)));
    if (nested) return { categoryId, parentSubcategoryId: slug(nested[0]), parentSubcategory: nested[0], subcategory, subcategoryId: slug(subcategory) };
    const direct = taxonomy.subcategories.find(item => sameLabel(item, subcategory));
    if (direct) return { categoryId, subcategory: direct, subcategoryId: slug(direct) };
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
  'sera-costapur': { label: 'Parasite treatments', id: 'parasites', parent: 'fish-health', parentLabel: 'Fish Health Treatments' },
  'tetra-contraick': { label: 'Parasite treatments', id: 'parasites', parent: 'fish-health', parentLabel: 'Fish Health Treatments' },
};

const speciesRecords: CanonicalCatalogueRecord[] = SOURCE_FISH_PREVIEW_RECORDS.map(record => {
  const placement = resolveOrganismPath('Fish', record.subcategory || record.group);
  // A matching research-candidate record can carry a confirmed user-supplied
  // photograph even when the detailed preview record predates that image.
  // Preserve an image already assigned directly to the preview record.
  const researchMatch = SOURCE_RESEARCH_CANDIDATES.find(candidate => candidate.id === record.id);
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

const existingSpeciesIds = new Set(speciesRecords.map(record => record.id));
// Hold records out of the public aquarium catalogue when the stored evidence
// explicitly fails to establish aquarium suitability or requires a non-aquarium habitat.
const aquariumScopeExcludedResearchIds = new Set([
  'za-marine-diloma-tabularis',
  'za-marine-nassarius-arcularius-plicatus',
]);
const researchRecords: CanonicalCatalogueRecord[] = mergeResearchCandidatesByIdentity(SOURCE_RESEARCH_CANDIDATES)
  .filter(record => !existingSpeciesIds.has(record.id) && !aquariumScopeExcludedResearchIds.has(record.id))
  .map(record => {
    const placement = resolveOrganismPath(record.category, record.subcategory);
    const candidate = (researchImageCandidates as Record<string, {
      imageUrl?: string; imageSourceUrl?: string; imageCredit?: string; imageLicense?: string;
      imageStatus?: string; imageReviewedAt?: string; imageIdentityStatus?: string;
      imageIdentityConfirmedAt?: string; imageNotes?: string;
    }>)[record.id];
    // Apply a researched candidate image only where the canonical record has no image.
    // Keep the image source, attribution, licence and review metadata alongside the record.
    const resolvedRecord = !record.imageUrl && candidate?.imageUrl && candidate.imageSourceUrl
      && candidate.imageCredit && candidate.imageLicense && candidate.imageStatus === 'cleared'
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
      waterTypes: resolvedRecord.waterTypes || [],
      waterTypeAssignmentPending: resolvedRecord.category === 'Fish' && !(resolvedRecord.waterTypes?.length),
      summary: resolvedRecord.summary || '',
      imageUrl: resolvedRecord.imageUrl,
      imageSourceUrl: resolvedRecord.imageSourceUrl,
      imageCredit: resolvedRecord.imageCredit,
      imageLicense: resolvedRecord.imageLicense,
      imageStatus: resolvedRecord.imageStatus,
      evidenceUrl: resolvedRecord.sourceUrl,
      status: 'research-candidate',
      sourceRecord: resolvedRecord,
    };
  });

const fishRegisterEntryPattern = /^- \*\*(.+?)\*\* — \*(.+?)\* · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · \`([^\`]+)\`$/;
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
if (fishRegisterEntries.length !== 886
  || fishRegisterUniqueIdCount !== 886
  || fishRegisterUniqueNameCount !== 886) {
  throw new Error(
    'Fish register inventory failed validation: expected 886 unique canonical fish listings and common names; received '
    + fishRegisterEntries.length + ' entries, ' + fishRegisterUniqueIdCount
    + ' unique IDs and ' + fishRegisterUniqueNameCount + ' unique common names.'
  );
}

// The GitHub fish register is the authoritative publication inventory.
// Source records contribute only their already-recorded image/alias metadata;
// identity, group and water-type placement are taken from the register.
const northernCapeLiveFishPermitNotice = 'NORTHERN CAPE — LIVE FISH POSSESSION: Section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 says a permit is needed to possess live fish or spawn, and to import, export or transport live fish in the Province, unless the exact fish is listed in Schedule 6. Of the 886 active AA fish records, only Common Carp (*Cyprinus carpio*) matches the Schedule 6 fish list; its separate invasive-species prohibition is shown on its own profile. On the wording of section 43, a permit is therefore required for other live fish. Schedule 5 separately calls domesticated ornamental koi and most exotic aquarium fish “pet species”, but section 43 does not expressly give those pets an exemption. The overlap needs written confirmation from the Northern Cape conservation authority; do not assume the pet listing cancels section 43. Section 41 separately requires a permit before releasing live fish into an aquatic system, except for immediate return of an indigenous fish to the same system. Section 44 adds buying/selling permit controls for live carp, bluegill, trout, black bass and banded tilapia.';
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
const ekurhuleniMunicipalFishNote = 'EKURHULENI (INCLUDING GERMISTON) — HOME KEEPING: NOT CHECKED YET for aquarium fish kept on an erf in a proclaimed township. Public Health By-law sections 95 and 96(3) create an interpretation question: the “pet” definition lists domestic animals, reptiles, insects, birds and poultry but does not expressly name fish; “wild animal” is defined broadly, and section 96(3) restricts animals other than approved pets. The by-law does not say whether ordinary aquarium fish count as approved pets or provide a specific aquarium exemption. The City’s separate Policy for the Keeping of Livestock expressly excludes fish from its own “wild animal” definition, but that policy does not amend the Public Health By-law. Section 117 may add premises approval and enclosure requirements if a fish is treated as a wild animal. This is not proof of a blanket ban or permission. Obtain written City confirmation before assuming ordinary aquarium fish may be kept there.';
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
const ekurhuleniMunicipalCode2026Source = {
  label: 'City of Ekurhuleni 2026 Municipal Code (August 2026) — confirms Public Health By-law remains listed',
  url: 'https://www.ekurhuleni.gov.za/document/municipal-code-august-2026/',
};
const buffaloCityMunicipalFishNote = 'BUFFALO CITY — GREATER EAST LONDON: HOME AQUARIUM FISH NOT CHECKED YET. The Municipality’s official by-law index lists the dedicated By-Law Relating to Aquarium, Provincial Notice 93 of 2000, dated 3 April 2000, for Greater East London. Its symbol is a plain tick meaning “Copy available”; it does not carry the separate dot used to flag older by-laws awaiting review. The current Municipal Health Services By-law, 2017, was promulgated on 10 July 2023 and applies across the municipal area. Chapter 15 defines “animal” to include cattle, sheep, goats, horses, mules, donkeys, pigs, rabbits, reptiles, insects and wild animals; “pet” includes a domestic animal, reptile, insect, bird or poultry kept in a household, but fish are not expressly named. Section 115(3) restricts keeping an animal other than an approved pet on an erf in a proclaimed township. Section 136 requires approval from the relevant nature conservation authorities to keep wild animals and sets enclosure conditions. The wording does not settle whether aquarium fish are domestic pets, wild animals or outside these definitions. The 2023 by-law also repeals other by-laws insofar as they conflict; the 2010 Environmental Health By-law contains a further broad repeal clause for earlier by-laws pertaining to matters it regulates. Without the text of PN 93/2000 and a determination of how these repeal clauses apply, do not infer that the aquarium by-law remains fully operative or has been wholly repealed. Home keeping remains NOT CHECKED YET pending the full PN 93/2000 text and written municipal interpretation. National and provincial species restrictions still apply.';
const buffaloIndexSource = {
  label: 'Buffalo City official by-law index — Aquarium By-law PN 93/2000, 3 April 2000, Greater East London',
  url: 'https://www.buffalocity.gov.za/CM/uploads/documents/8953223440797.pdf#page=2',
};
const buffaloHealthServicesBylawSource = {
  label: 'Buffalo City Municipal Health Services By-law, 2017 — Proclamation Notice 11 of 2023, Provincial Gazette 4949, 10 July 2023',
  url: 'https://greatkeilm.gov.za/web/wp-content/uploads/2024/08/GKM-BY-LAWS-TARIFFS-AND-SEC-49-2.pdf',
};
const buffaloEnvironmentalHealthBylawSource = {
  label: 'Buffalo City Environmental Health By-law, 2010 — Chapter 3 and section 86 repeal clause',
  url: 'https://www.buffalocity.gov.za/CM/uploads/documents/5465517663397.pdf',
};
const solPlaatjeMunicipalFishNote = 'SOL PLAATJE — HOME AQUARIUM FISH: NOT CHECKED YET. The 2006 Keeping of Animals, Poultry and Bees Control By-law defines “pets” as dogs, cats, guinea pigs, hamsters, rabbits, chinchillas, snakes and birds; fish are not named. “Animals” includes listed livestock, indigenous mammals and other wild animals. Section 2 requires written municipal permission for animals other than pets. The by-law does not expressly classify aquarium fish, so it is not safe to say whether ornamental fish fall under “other wild animals” or are outside this control. Do not assume either a blanket permit requirement or exemption; obtain municipal confirmation. National and provincial species restrictions still apply.';
const solPlaatjeAnimalBylawSource = {
  label: 'Sol Plaatje Municipality Keeping of Animals, Poultry and Bees Control By-law, 2006 — definitions and section 2',
  url: 'https://www.solplaatje.org.za/wordpress/wp-content/uploads/2023/09/Animals-poultry-and-bees-control.pdf',
};
const polokwaneMunicipalFishNote = 'POLOKWANE — HOME AQUARIUM FISH: NOT CHECKED YET. The Municipality’s March 2023 Municipal Code index lists the Standard By-law Relating to the Keeping of Animals, Birds and Poultry and Businesses Keeping Animals, Birds, Poultry or Pets (Notice 2208 of 9 October 1985) among existing by-laws in operation. The full current text and any amendments have not yet been checked for fish-specific wording. Do not infer a home-aquarium ban or exemption from the title alone. Obtain the operative text and municipal interpretation before assigning a status. National and provincial species restrictions still apply.';
const polokwaneMunicipalCodeSource = {
  label: 'Polokwane Municipality Municipal Code — index updated March 2023, existing animal-keeping by-law',
  url: 'https://www.polokwane.gov.za/wp-content/uploads/2023/11/MUNICIPAL-CODE-2023-INDEX-OF-BY-LAWS-OF-POLOKWANE-MUNICIPALITY-March-2023.pdf',
};
const mbombelaMunicipalFishNote = 'CITY OF MBOMBELA — HOME AQUARIUM FISH: NOT CHECKED YET. The City’s official by-law directory lists a Health by-law titled “Keeping of animals, birds and poultry”. A separate 2020 Parks and Public Open Spaces By-law contains a written-permission rule for animals excluding pets, but that by-law expressly applies to parks and public open spaces, not private homes. Its definitions do not name fish. Do not apply the public-park permit rule to a home aquarium. The separate private-premises animal-keeping by-law and its fish coverage still need to be checked. National and provincial species restrictions still apply.';
const mbombelaBylawsDirectorySource = {
  label: 'City of Mbombela official Acts and By-laws directory — Health, Keeping of animals, birds and poultry',
  url: 'https://www.mbombela.gov.za/acts-and-by-laws/',
};
const mbombelaParksBylawSource = {
  label: 'City of Mbombela Parks and Public Open Spaces By-laws, Provincial Gazette 3220, 18 December 2020 — scope and sections 25.1–25.7',
  url: 'https://www.mbombela.gov.za/wp-content/uploads/2024/11/3220_18-12_mpumalanga.pdf-parks-and-cemetery-by-laws.pdf',
};
const msunduziMunicipalFishNote = 'MSUNDUZI — HOME AQUARIUM FISH: NOT CHECKED YET. The Municipality’s consolidated 2022 by-law collection includes Public Health By-laws and General By-laws, but the provisions reviewed do not establish a fish-specific household aquarium permit or exemption. The General By-laws include controls on dangerous or wild animals in public places; those provisions must not be turned into a blanket ban on private aquariums. The City’s online by-law register lists a separate current-by-laws collection, and a full check of all applicable animal-keeping and public-health instruments is still required. Obtain municipal confirmation before treating home aquarium keeping as cleared. National and provincial species restrictions still apply.';
const msunduziBylawsSource = {
  label: 'Msunduzi Municipality consolidated By-laws (2022) — Public Health and General By-laws',
  url: 'https://www.msunduzi.gov.za/site/search/downloadencode/Msunduzi%20Municipality_Bylaws%202022.pdf',
};
const msunduziBylawsRegisterSource = {
  label: 'Msunduzi Municipality official by-laws register',
  url: 'https://www.msunduzi.gov.za/site/bylaws/',
};
const georgeMunicipalFishNote = 'GEORGE MUNICIPALITY — HOME AQUARIUM FISH: NOT CHECKED YET. The Western Cape Provincial Gazette Extraordinary 8794 of 14 July 2023 promulgated the By-law Relating to the Regulating of the Keeping of Dogs, Cats and Other Animals. Its section 1.1 definition of “animal” includes other domestic animals, indigenous animals and other wild or exotic animals, but does not expressly name fish. Section 7.1 says no person may keep an animal or poultry as defined on residential premises without municipal permission; section 7.2 allows the Municipality to determine which kinds require permits. Whether ornamental fish fall within the broad animal definition is not settled by the wording reviewed. A separate 2025 combined nuisance/animal by-law is available on the Municipality’s website and defines “pet” as a tame animal kept in a household, but the PDF says it commences on publication in the Provincial Gazette and that Gazette publication has not been verified. Do not treat the 2025 web copy as operative or assume it has replaced the 2023 gazetted rules. Obtain written municipal interpretation of fish classification and verify the 2025 promulgation before assigning a home-keeping status. National and provincial species restrictions still apply.';
const georgeAnimalBylawGazetteSource = {
  label: 'George Municipality By-law Relating to the Regulating of the Keeping of Dogs, Cats and Other Animals, Provincial Gazette Extraordinary 8794, 14 July 2023 — sections 1.1 and 7.1–7.2',
  url: 'https://www.george.gov.za/wp-content/uploads/2023/07/GM_Community-Safety-Provincial-gazette-Extra-2023-GJ_8794-Extra-George-Notices.pdf',
};
const george2025AnimalBylawSource = {
  label: 'George Municipality official website copy of Prevention of Public Nuisances and Nuisances Arising from Keeping Animals By-law — published 10 July 2025; Gazette commencement not verified',
  url: 'https://www.george.gov.za/wp-content/uploads/2025/07/GM-Bylaw-Prevention-Public-Nuisances-and-Nuisance-from-Keeping-Animals.pdf',
};
const tshwaneMunicipalFishNote = 'CITY OF TSHWANE — HOME AQUARIUM FISH: NOT CHECKED YET. The 2017 Health By-laws define “animal” as a closed list of livestock, rabbits, cats and dogs; fish are not named. “Pet” includes any domestic or other animal that may lawfully be kept, but that wording does not independently establish that every aquarium fish is lawful or explain whether fish are covered by the by-law. Section 5 regulates the defined animals, poultry and birds, not fish. The 2018 correction changed section 3(3) and the poultry/rabbit/bird and dog/cat limits in section 5; it did not add fish to the definition. No fish-specific household aquarium permit or ban was identified in the provisions reviewed. Because the by-law’s coverage is not explicit, do not show blanket YES, permit required or prohibited. Obtain written City confirmation before treating the municipal status as cleared. This does not affect national or provincial species restrictions.';
const tshwaneAnimalKeepingBylawSource = {
  label: 'City of Tshwane Health By-laws Relating to Keeping of Animals, Birds and Poultry, LAN 1539 of 2017, as corrected by LAN 1457 of 2018',
  url: 'https://www.tshwane.gov.za/wp-admin/admin-ajax.php?wpfd_category_id=66&wpfd_file_id=40973',
};
const tshwaneCorrectionNoticeSource = {
  label: 'Gauteng Provincial Gazette Extraordinary 251, 31 August 2018, LAN 1457 — Tshwane correction notice',
  url: 'https://www.saflii.org/za/gaz/ZAGPPrGaz/2018/251.pdf',
};
const tshwanePromulgatedBylawsRegisterSource = {
  label: 'City of Tshwane official Promulgated By-Laws register',
  url: 'https://www.tshwane.gov.za/?page_id=7469',
};
const johannesburgMunicipalFishNote = 'CITY OF JOHANNESBURG — HOME AQUARIUM FISH: NOT CHECKED YET. The current municipal Public Health By-law text available from the City (2004, amended in 2007, 2008 and 2011) defines “animal” to include wild animals; “wild animal” means a species not generally domesticated and includes indigenous animals. “Pet” is defined as a domestic animal, bird or poultry kept for companionship; fish are not named. Section 118(3) restricts keeping an animal other than an approved pet on an erf in a proclaimed township. Sections 139 and 144 add wild-animal premises and dangerous-wild-animal controls. The text does not expressly settle whether aquarium fish are covered or may be treated as approved pets. Do not claim a blanket ban or automatic permission; obtain written City interpretation. This does not replace national or provincial species restrictions.';
const johannesburgPublicHealthBylawSource = {
  label: 'City of Johannesburg Public Health By-law, 2003, current consolidated text with amendments through 2011',
  url: 'https://joburg.org.za/wpfd_file/prom-health-by-laws-as-amended-2007-2008-2011/',
};
const johannesburgBylawsInterpretationSource = {
  label: 'City of Johannesburg Public Health By-laws — sections 117–118, 139 and 144',
  url: 'https://joburg.org.za/documents_/Documents/By-Laws/prom%20health%20by-laws.pdf',
};
const ethekwiniMunicipalFishNote = 'ETHEKWINI — HOME AQUARIUM FISH: NOT CHECKED YET. The Municipality’s official by-law register lists the Animals By-law 2022 under Draft By-laws, not approved by-laws; do not treat that draft as current law. The Public Health By-law PDF located on the municipal site is marked “for public participation”, so it has not been treated as enacted law. The current approved animal-keeping rules and their application to home aquariums have not been confirmed. Obtain the current gazetted by-laws and written municipal interpretation before assigning a home-keeping status. National and provincial species restrictions still apply.';
const ethekwiniBylawsRegisterSource = {
  label: 'eThekwini Municipality official by-law register — approved and draft by-laws',
  url: 'https://durban.gov.za/public_html/index.php/page/by-laws',
};
const ethekwiniPublicHealthBylawSource = {
  label: 'eThekwini Municipal Public Health By-law PDF — file marked for public participation; not treated as enacted law',
  url: 'https://www.durban.gov.za/uploads/0000/6/2025/08/08/public-health-by-law-final-april-2022-for-pp.pdf',
};
const inxubaYethembaMunicipalFishNote = 'INXUBA YETHEMBA — HOME AQUARIUM FISH: NOT CHECKED YET. The Prevention of Public Nuisances and Public Nuisances Arising from the Keeping of Animals By-law was promulgated in Eastern Cape Provincial Gazette 5503 on 22 September 2025. Its section 1 defines “animal” to include other domestic animals or birds, wild animals or reptiles in captivity or under a person’s control, and certain insects, but excludes pets. “Pet” means a tame animal kept in a household. Fish are not expressly named, and the wording does not settle whether ornamental fish are treated as tame household pets or as animals requiring permission. Section 4(1) requires written municipal permission to keep animals excluding pets on any premises. Section 31 repeals earlier municipal by-laws insofar as they relate to matters provided for in this by-law, so the 2013 animal-keeping by-law should not be relied on as the current rule without considering that clause. Obtain written municipal interpretation of the fish classification before assigning a home-keeping status. National and provincial species restrictions still apply.';
const inxubaYethembaAnimalBylawSource = {
  label: 'Inxuba Yethemba Local Municipality Prevention of Public Nuisances and Public Nuisances Arising from Keeping of Animals By-law, Provincial Gazette 5503, 22 September 2025 — sections 1, 4 and 31',
  url: 'https://www.saflii.org/za/gaz/ZAECPrGaz/2025/167.pdf#page=81',
};
const inxubaYethembaEarlierAnimalBylawSource = {
  label: 'Inxuba Yethemba 2013 By-laws Relating to Keeping of Animals, Birds and Poultry — earlier instrument affected by 2025 repeal clause',
  url: 'https://www.saflii.org/za/gaz/ZAECPrGaz/2013/55.pdf#page=43',
};
const ditsobotlaMunicipalFishNote = 'DITSOBOTLA — HOME AQUARIUM FISH: NOT CHECKED YET. Ditsobotla’s official 2023/2024 public notice invited comments on draft by-laws covering property rates, credit control/debt management and tariffs; it did not list an animal-keeping by-law in that notice. The Municipality’s financial recovery plan states that most of its by-laws were still at draft stage and that enforcement was weak, but this does not establish whether an older animal-keeping by-law remains in force. The full current by-law register and any operative animal/pet rules have not been confirmed. Obtain the current gazetted by-laws and written confirmation from the Municipality before assigning a home-aquarium status. National and provincial species restrictions still apply.';
const ratlouMunicipalFishNote = 'RATLOU — HOME AQUARIUM FISH: NOT CHECKED YET. Ratlou’s 2023/2024 Annual Report states that animal licensing and control and control of public nuisances are not local-municipality functions under the Municipal Structures Act; it identifies the provincial Department of Rural, Environment and Agricultural Development as responsible for animal licensing and control, and the Ngaka Modiri Molema District Municipality as responsible for district services. This does not establish whether a separate local animal-keeping by-law remains in force or whether any district/provincial rules apply to private aquariums. The District Municipality’s 2024 Municipal Health Services instrument is listed as a draft only, not enacted law. Obtain written confirmation of the current authority and operative rules. National and provincial species restrictions still apply.';
const tswaingMunicipalFishNote = 'TSWAING — HOME AQUARIUM FISH: NOT CHECKED YET. Tswaing’s official 2025/2026 IDP describes local community-services, public-safety/licensing and environmental-service functions, but the material reviewed does not identify an enacted animal-keeping by-law or settle whether fish are treated as pets or animals for household purposes. The Ngaka Modiri Molema District Municipality’s 2024 Municipal Health Services instrument is listed as a draft only and is not treated as enacted law. Obtain Tswaing’s current gazetted by-law register and written confirmation of the applicable local, district and provincial rules before assigning a home-aquarium status. National and provincial species restrictions still apply.';
const ditsobotlaDraftBylawsNoticeSource = {
  label: 'Ditsobotla Local Municipality official public notice calling for comments on draft by-laws, 2023/2024',
  url: 'https://ditsobotla.gov.za/index.php/notices/public-notices?download=35%3Acall-for-comments-on-draft-by-laws-and-draft-policies-2023-2024',
};
const ditsobotlaFinancialRecoveryPlanSource = {
  label: 'Ditsobotla Local Municipality Financial Recovery Plan — notes most by-laws were at draft stage and enforcement was weak',
  url: 'https://www.ditsobotla.gov.za/index.php/mfma-documents/59-institutional-strategies-and-planning/60-financial-recovery-plan?download=9%3Adraft-frp-report',
};
const ratlouAnnualReportSource = {
  label: 'Ratlou Local Municipality Annual Report 2023/2024 — municipal functions table for animal licensing/control and public nuisances',
  url: 'https://www.ratlou.gov.za/uploads/2025/02/Ratlou%20Annual%20Report%202023-2024.pdf',
};
const ratlouMunicipalWebsiteSource = {
  label: 'Ratlou Local Municipality official website',
  url: 'https://ratlou.gov.za/',
};
const tswaingIDP2025Source = {
  label: 'Tswaing Local Municipality Adopted Integrated Development Plan 2025/2026',
  url: 'https://lg.treasury.gov.za/supportingdocs/NW382/NW382_IDP%20Final_2025_Y_20250619T112603Z_spelele2506.pdf',
};
const tswaingCommunityServicesSource = {
  label: 'Tswaing Local Municipality official Community Services and sectoral departments pages',
  url: 'https://tswaing.gov.za/index.php/departments/community-services',
};
const ramotshereMunicipalFishNote = 'RAMOTSHERE MOILOA — HOME AQUARIUM FISH: NOT CHECKED YET. Ramotshere Moiloa Local Municipality promulgated a By-law Relating to the Keeping of Animals as Local Authority Notice 107 of 2015 in North West Provincial Gazette 7511 on 3 August 2015. The Gazette index and legislative bulletins confirm the by-law was published, but the full operative text has not yet been obtained for review. The Municipality’s current online by-law page lists only its Credit Control By-law and Spatial Planning By-law; that incomplete web list does not prove the 2015 animal-keeping by-law was repealed. The Municipality’s 2014/2015 annual report stated that animal licensing and control and public-nuisance control were local responsibilities, while later competency information requires reconciliation. Until the 2015 text, amendments and current responsibility are confirmed, the definition of fish/pets and any household permit requirement remain unresolved. Obtain the gazetted by-law and written municipal confirmation. National and provincial species restrictions still apply.';
const ramotshereAnimalKeepingBylawGazetteSource = {
  label: 'Ramotshere Moiloa Local Municipality By-law Relating to the Keeping of Animals, Local Authority Notice 107 of 2015, North West Provincial Gazette 7511, 3 August 2015',
  url: 'https://archive.opengazettes.org.za/archive/ZA-NW/2015/provincial-gazette-ZA-NW-vol-258-no-7511-dated-2015-08-03.pdf',
};
const ramotshereCurrentBylawsPageSource = {
  label: 'Ramotshere Moiloa Local Municipality official by-laws page — current published list',
  url: 'https://ramotshere.gov.za/documents/laws',
};
const ramotshereIDP2025Source = {
  label: 'Ramotshere Moiloa Local Municipality 2025 IDP — municipal competency information relevant to animal accommodation/care/burial and dog licensing',
  url: 'https://www.ramotshere.gov.za/sites/default/files/2025-05/IDP%202025.docx%202.pdf',
};
const ngakaModiriMolemaDistrictFishNote = 'NGAKA MODIRI MOLEMA DISTRICT (MAHIKENG, DITSOBOTLA, RAMOTSHERE MOILOA, RATLOU AND TSWAING) — DISTRICT HOME-AQUARIUM RULES: NOT CHECKED YET. The District Municipality’s official by-law register currently lists Municipal Health Services Draft By-Laws dated 28 August 2024, last updated 3 September 2024; the document is expressly labelled “Draft” and must not be treated as enacted law. The official register does not identify a promulgated district Municipal Health Services By-law in the material reviewed. The District Municipality does provide municipal health services across its area, but the current operative district rules specifically covering aquarium fish have not been confirmed. Keep the district-level fish status NOT CHECKED YET until the enacted by-law or a written municipal confirmation is obtained. Separate local municipal by-laws may also apply; Mahikeng’s 2008 animal-keeping by-law is recorded separately. National and provincial species restrictions still apply.';
const ngakaModiriMolemaDistrictBylawsPageSource = {
  label: 'Ngaka Modiri Molema District Municipality official by-law register — currently lists Municipal Health Services Draft By-Laws',
  url: 'https://www.nmmdm.gov.za/bylaws/',
};
const ngakaModiriMolemaDraftHealthBylawSource = {
  label: 'Ngaka Modiri Molema District Municipality Municipal Health Services Draft By-Laws, published 28 August 2024 and updated 3 September 2024 — draft only',
  url: 'https://www.nmmdm.gov.za/download/municipal-health-services-draft-by-laws/',
};
const ngakaModiriMolemaLocalMunicipalitiesSource = {
  label: 'Ngaka Modiri Molema District Municipality official website — lists Mahikeng, Ramotshere Moiloa, Ditsobotla, Tswaing and Ratlou as local municipalities',
  url: 'https://www.nmmdm.gov.za/',
};
const drKennethKaundaDistrictFishNote = 'DR KENNETH KAUNDA DISTRICT (JB MARKS, CITY OF MATLOSANA AND MAQUASSI HILLS) — FISH HOME KEEPING: NO FISH-SPECIFIC PERMIT IDENTIFIED IN THE DISTRICT MUNICIPAL HEALTH BY-LAW, BUT HEALTH RULES APPLY. The current Municipal Health By-law was published in North West Provincial Gazette 8858 on 1 July 2025 and replaced the 2012 district Municipal Health By-law. Section 3(1)(r) specifically names domesticated fish generally regarded as pets when describing a health nuisance caused by the way they are kept. Sections 16(1) and 18(1) apply the animal-health nuisance chapter to fish kept for any purpose and prohibit keeping fish in a manner that creates a municipal health nuisance. Section 19 requires dead fish to be disposed of as set out in that section and prohibits transport of carcasses in a way that creates a nuisance. These provisions do not create a general permit requirement for an ordinary home aquarium. This district-level finding does not override any separate local-municipality rule, provincial or national species restriction, import requirement, or rules for sale and transport.';
const drKennethKaundaMunicipalHealthBylawSource = {
  label: 'Dr Kenneth Kaunda District Municipality Municipal Health By-law, North West Provincial Gazette 8858, 1 July 2025 — sections 3(1)(r), 16, 18, 19 and repeal of 2012 by-law',
  url: 'https://www.saflii.org/za/gaz/ZANWPrGaz/2025/80.pdf#page=39',
};
const drKennethKaundaDistrictCompositionSource = {
  label: 'Dr Kenneth Kaunda District Municipality 2025/26 Integrated Development Plan Review — confirms district comprises JB Marks, City of Matlosana and Maquassi Hills',
  url: 'https://www.kaundadistrict.gov.za/documents/idp/2025-26%20IDP%20Review%20Document%20-%20May%202025.pdf',
};
const mahikengMunicipalFishNote = 'MAHIKENG (FORMERLY MAFIKENG) — HOME AQUARIUM FISH: NOT CHECKED YET. Mafikeng Local Municipality promulgated a By-law Relating to the Keeping of Animals in North West Provincial Gazette 6548, Local Authority Notice 464, on 4 November 2008. The definition of “animals” includes listed livestock and pets plus “other domestic animals or birds” and captive or controlled wild animals, wild birds or reptiles; fish are not expressly named. The separate “pets” definition lists dogs, cats, small mammals and birds, but not fish. Section 2 requires written municipal permission to keep animals excluding pets on premises or property, except land zoned for agriculture. It is not settled by the wording reviewed whether ornamental fish fall within “other domestic animals” and are therefore subject to that permission rule, or whether the by-law applies to aquarium fish at all. The by-law repeals earlier animal-keeping by-laws, but the current Mahikeng Municipality’s website also lists a separate Animal Pound By-law and does not establish whether the 2008 instrument remains unchanged or has been replaced. Obtain current municipal confirmation and written interpretation before assigning a home-keeping status. National and provincial species restrictions still apply.';
const mahikengAnimalKeepingBylawSource = {
  label: 'Mafikeng Local Municipality By-law Relating to the Keeping of Animals, North West Provincial Gazette 6548, Local Authority Notice 464, 4 November 2008 — sections 1, 2 and 14',
  url: 'https://www.saflii.org/za/gaz/ZANWPrGaz/2008/95.pdf#page=16',
};
const mahikengCurrentBylawsPageSource = {
  label: 'Mahikeng Local Municipality official By-laws and Tariffs page — current posted by-law documents, including Animal Pound By-law',
  url: 'https://www.mahikeng.gov.za/documents/bylawsandtariffs/',
};
const mahikengAnimalPoundBylawSource = {
  label: 'Mahikeng Local Municipality Animal Pound By-law — posted 17 May 2021; distinct from the household animal-keeping by-law',
  url: 'https://www.mahikeng.gov.za/download/animal-pound-bylaw/',
};
const nelsonMandelaBayMunicipalFishNote = 'NELSON MANDELA BAY — HOME AQUARIUM FISH: NOT CHECKED YET. The Municipality’s Prevention of Public Nuisances and Public Nuisances Arising from Keeping of Animals By-law was promulgated in Eastern Cape Provincial Gazette 2322, Local Authority Notice 38, on 24 March 2010. Its section 1 defines “animal” broadly to include other domestic animals and captive or controlled wild animals, but excludes “pets”; “pet” means a tame animal kept in a household. Fish are not expressly named in either definition. Section 4(1) requires written municipal permission for animals excluding pets. The wording does not conclusively classify ornamental aquarium fish as pets or other animals, so do not assume a permit exemption or requirement. The Municipality’s approved 2025/26 IDP still lists this animal-keeping by-law as gazetted in 2010. The Municipal Health By-law fine schedule separately refers to fish and crustaceans kept in a manner constituting a municipal health nuisance; this is a nuisance-control provision, not a clear household aquarium permit rule. Obtain written municipal confirmation of fish classification and any current registration or permit practice. National and provincial species restrictions still apply.';
const nelsonMandelaBayAnimalBylawSource = {
  label: 'Nelson Mandela Bay Metropolitan Municipality By-law Relating to Prevention of Public Nuisances and Public Nuisances Arising from Keeping of Animals, Provincial Gazette Extraordinary 2322, Local Authority Notice 38, 24 March 2010 — sections 1 and 4',
  url: 'https://www.nelsonmandelabay.gov.za/datarepository/documents/qzRgT_Prevention%20of%20public%20nuisances%20and%20public%20nuisances%20arising%20from%20keeping%20animals%20Bay-Law%20-%20Public%20Health.pdf',
};
const nelsonMandelaBayApprovedIdpSource = {
  label: 'Nelson Mandela Bay Municipality approved 2025/26 Integrated Development Plan, Edition IV — table 3.4 lists the animal-keeping by-law as gazetted in 2010',
  url: 'https://nmbm.co.za/DataRepository/Documents/approved-2025-26-idp-edition-4-with-annexures_p6UdK.pdf',
};
const nelsonMandelaBayMunicipalHealthFineScheduleSource = {
  label: 'Nelson Mandela Bay Municipality Municipal Health By-law schedule of offences — section 7(1) refers to fish and crustaceans kept in a manner constituting a municipal health nuisance',
  url: 'https://www.nelsonmandelabay.gov.za/datarepository/documents/kha3H_Municipal%20Health%20By-Law%20part%20A%20FINE%20SCHEDULES.pdf',
};
const kougaMunicipalFishNote = 'KOUGA — HOME AQUARIUM FISH: NOT CHECKED YET. Kouga’s official by-law register identifies the Prevention of Public Nuisances and Keeping of Animals By-law, gazetted on 28 February 2007 in Eastern Cape Provincial Gazette 1678. The full operative 2007 text and any amendments have not yet been reviewed for fish classification. A revised by-law was considered by Council in 2024; the Council report says it would only become effective on publication in the Provincial Gazette. The Municipality’s 2025/26 action sheet still records the revision as with the Legal Department and proceeding to public participation, and the current document-library copy is explicitly labelled DRAFT with no Gazette number/date or Council approval recorded. Do not treat that draft as enacted or as repealing the 2007 by-law. The draft defines “animal” broadly but does not expressly name fish; its “pet” definition is internally inconsistent in the copy reviewed, so it cannot safely resolve whether ornamental fish are exempt from the draft section 4 permission rule. Obtain the current gazetted 2007 text and written municipal confirmation of any later promulgation and fish classification before assigning a home-keeping status. National and provincial species restrictions still apply.';
const kougaGazettedBylawRegisterSource = {
  label: 'Kouga Local Municipality official Integrated Development Plan register — lists Prevention of Public Nuisances and Keeping of Animals By-law gazetted 28 February 2007, Gazette 1678',
  url: 'https://www.kouga.co.za/download/6107',
};
const kougaCouncilBylawReportSource = {
  label: 'Kouga Local Municipality Ordinary Council meeting report, 28 June 2024, item 24/06/CSS1 — says revised by-law required Council approval and Provincial Gazette publication to commence',
  url: 'https://www.kouga.gov.za/download/5806',
};
const kouga2025CouncilActionSheetSource = {
  label: 'Kouga Local Municipality Ordinary Council agenda, 30 April 2025 — action sheet says revised animal by-law remained with Legal Department and was proceeding to public participation',
  url: 'https://www.kouga.gov.za/download/6249',
};
const kouga2025DraftAnimalBylawSource = {
  label: 'Kouga Local Municipality Keeping of Animals By-law, 2025 — official website copy expressly marked DRAFT; no Gazette number/date or Council approval recorded',
  url: 'https://www.kouga.gov.za/download/6410',
};
const kougaPublicNotice140Source = {
  label: 'Kouga Local Municipality Keeping of Animals By-law Notice 140/2025 — public participation notice, 1–31 July 2025',
  url: 'https://www.kouga.gov.za/notice/keeping-of-animals-by-law-notice-140-2025',
};

const ndlambeMunicipalFishNote = 'NDLAMBE — HOME AQUARIUM FISH: NOT CHECKED YET. Ndlambe Municipality currently lists its Public Nuisance and Keeping Animals By-law on its official by-law page. The by-law definition of “animal” includes other domestic animals and captive or controlled wild animals or reptiles, but excludes pets. “Pet” means a tame animal kept in a household for companionship or amusement. Fish are not expressly named in either definition. Section 4(1) requires written municipal permission to keep animals excluding pets on premises. The Eastern Cape High Court in Agri Eastern Cape and Others v Ndlambe Municipality and Others [2021] ZAECGHC 116 discussed the by-law and explained that the permission requirement applies to animals other than pets on premises, distinct from commonage controls. The judgment does not decide whether ornamental fish qualify as pets. Do not infer a permit exemption or requirement without written municipal confirmation of fish classification. National and provincial species restrictions still apply.';
const ndlambeAnimalBylawSource = {
  label: 'Ndlambe Local Municipality Public Nuisance and Keeping Animals By-law — sections 1, 2 and 4; current copy listed on municipal by-law page',
  url: 'https://www.ndlambe.gov.za/wp-content/uploads/2025/06/Public_Nuisance-and-Keeping-Animals.pdf',
};
const ndlambeBylawsRegisterSource = {
  label: 'Ndlambe Local Municipality official by-laws page — lists Public Nuisance and Keeping Animals under Environmental by-laws',
  url: 'https://www.ndlambe.gov.za/bylaws/',
};
const ndlambeHighCourtJudgmentSource = {
  label: 'Agri Eastern Cape and Others v Ndlambe Municipality and Others [2021] ZAECGHC 116 — explains scope of animal-permission rule and distinction from commonage by-law',
  url: 'https://www3.saflii.org/za/cases/ZAECGHC/2021/116.html',
};
const rustenburgMunicipalFishNote = 'RUSTENBURG — HOME AQUARIUM FISH: NOT CHECKED YET. Rustenburg Municipality’s 2024/2025 annual report lists a By-law Relating to the Keeping of Animals and Poultry, promulgated on 6 September 2005 in North West Gazette 6205. Earlier municipal annual reports also list it among by-laws in force. The full operative by-law text and any later amendments or repeal notices have not yet been obtained, so its definitions, permit rules and application to aquarium fish cannot be confirmed. A separate Bojanala Platinum District Municipal Health Services Public Health By-law, 2022 (North West Gazette 8416, LAN 261) defines “animal” as specified livestock, dogs, cats, other domestic animals, and captive or controlled wild animals or reptiles; fish are not expressly named. Its section 20.1(2) restricts keeping an animal other than an approved pet on an erf in a proclaimed township, but the district by-law’s animal definition does not expressly include fish. This does not settle the separate Rustenburg 2005 by-law. Do not infer a home-aquarium ban or exemption from either title alone. Obtain the 2005 gazetted text and written municipal interpretation before assigning a status. National and provincial species restrictions still apply.';
const rustenburgAnnualReportSource = {
  label: 'Rustenburg Local Municipality Annual Report 2024/2025 — by-law register listing the Keeping of Animals and Poultry By-law, Gazette 6205, 6 September 2005',
  url: 'https://www.rustenburg.gov.za/Documents/RLM%20ANNUAL%20REPORT%20-%202024-25%20%28FINAL%29.pdf',
};
const rustenburgBylawStatusSource = {
  label: 'Rustenburg Local Municipality Annual Report 2022/2023 — identifies promulgated by-laws still in force',
  url: 'https://www.rustenburg.gov.za/Documents/RLM-Annual-Report-2022-2023-Final.pdf',
};
const bojanalaPublicHealthBylawSource = {
  label: 'Bojanala Platinum District Municipality Municipal Health Services Public Health By-law, 2022, North West Provincial Gazette 8416, Local Authority Notice 261, 20 September 2022 — sections 1 and 20',
  url: 'https://gpwonline.sharepoint.com/sites/gpw-web/Shared%20Documents/Provincial/2021-2024/8416%2020-9%20NWest.pdf',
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
const limpopoLiveAquaticBiotaNotice = 'LIMPOPO — Home keeping: section 57(1)(c) does not list simple possession as a restricted activity. It applies to live aquatic biota, including fish, invertebrates and aquatic plants: importing, conveying within the Province, buying, selling, donating or receiving as a gift requires a permit unless the exact species is on the MEC Gazette exemption list. That list has not been located, so transaction and movement status is NOT YET CHECKED; do not assume an aquarium species is exempt. Section 57(2) also controls carrying live aquatic biota through the Province. Section 57(1)(b) requires a permit to release live aquatic biota into an aquatic system, except for returning it alive to the same system where it was caught. Section 57(1)(d) separately controls possession, cultivation, sale, purchase, donation, receipt as a gift, import, conveyance and placement in water of aquatic growths listed in Schedule 9. Section 57(1)(a) requires a permit to establish or operate an aquaculture process; managed breeding or production may fall within the Act’s broad definition, so obtain provincial guidance before breeding or producing aquatic biota.';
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
  'rocio-octofasciata-trade-archocentrus': ['Jack Dempsey cichlid', 'Cichlasoma octofasciatum', 'Archocentrus octofasciatus'],
  'copadichromis-borleyi': ['Kadango', 'Red Kadango (trade name)'],
  'cyprichromis-leptosoma-kitumba': ['Kitumba sardine cichlid', 'Sardine cichlid (Kitumba)'],
  'amphilophus-lyonsi': ["Lyons' cichlid"],
  'dimidiochromis-compressiceps': ['Malawi eye-biter', 'Malawi eyebiter'],
  'pleco-l009': ['Smoky Peckoltia', 'L009'],
  'pleco-l011': ['Red-fin Thresher Pleco', 'Thresher Pleco', 'L011', 'L035', 'L108', 'L116'],
  'pleco-l014': ['Goldie Pleco', 'Sunshine Pleco', 'L014'],
  'pleco-l015': ['Candy Stripe Peckoltia', 'Candy Stripe Pleco', 'L015'],
  'pleco-l016': ['Blue-spotted Pleco', 'Peppermint Pleco (L016)', 'L016', 'L030', 'L315'],
  'pleco-l017': ['Wolverine Pleco', 'L017'],
  'pleco-l019': ['Xingu Baryancistrus', 'L019'],
  'pleco-l020': ['Polka-dot Pleco', 'L020', 'L354'],
  'pleco-l024': ['Red-fin Cactus Pleco', 'Flame Pleco', 'L024', 'LDA118'],
  'pleco-l025': ['Scarlet Cactus Pleco', 'Scarlet Pleco', 'L025'],
  'pleco-l012': ['Gainsboro Pleco', 'Orange-fin Xingu Pleco', 'L012', 'L013'],
  'pleco-l071': ['Peppermint Bristlenose', 'Dotted Bristlenose', 'White-spotted Bristlenose', 'L071', 'L181', 'L249'],
  'pleco-l104': ['Clown Pleco', 'L104', 'L162', 'LDA22'],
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
  'pleco-l018': ['Gold Nugget Pleco', 'L018', 'L085', 'L177', 'LDA060'],
  'pleco-l031': ['Peppermint Pleco', 'L031', 'L176', 'L300', 'LDA04', 'LDA48'],
  'pleco-l051': ['L051', 'L281'],
  'pleco-l075': ['Para Pleco', 'L075', 'L124', 'L301', 'LDA02'],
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
  'pleco-l354': ['Brick Pleco', 'L354', 'L20', 'Spectracanthicus zuanoni', 'Oligancistrus zuanoni'],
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
  'pleco-l213': ['Ancistrus Pleco (L213)', 'Tapajós Ancistrus (L370)', 'L370'],
  'pleco-l289': ['Curuá-Una Bristlenose', 'L485'],
  'pleco-l306': ['Takutu Tiger Panaqolus', 'L306', 'LDA64', 'LDA064'],
  'pleco-l312': ['Colombian Lasiancistrus', 'L312', 'LDA71'],
  'pleco-l314': ['Curuá-Una Vampire Pleco', 'L314', 'LDA56'],
  'pleco-l224': ['Cuiabá Hypostomus', 'L224'],

  'pleco-l037': ['Hypostomus Honeycomb Pleco (L161)', 'L161', 'L037', 'L37'],
  'pleco-l187b': ['Formosa Rubbernose Pleco (L444)', 'L444', 'L187B'],
  'pleco-l455': ['Sacramento Rubbernose Pleco', 'L455', 'L456', 'L457', 'Tiger', 'Pisqui', 'Tingo Red', 'Cuzco', 'Zebra', 'Ornate Rubbernose Pleco', 'Chaetostoma sp. Tiger', 'Chaetostoma sp. Pisqui', 'Chaetostoma sp. Tingo Red'],
  'osteogaster-sp-cw010': ['Gold Laser Cory', 'Orange Laser Cory', 'Orange Laser Corydoras', 'Orange Laser', 'Peru Orange Stripe Cory', 'Peru Orange Stripe', 'CW010'],
  'pleco-l325': ['Jari Spotted Bristlenose', 'Ancistrus sp. Jari I', 'L325'],
  'pleco-l327': ['Brilliant Dwarf Bristlenose', 'Ancistrus sp. Jari II', 'L327'],
  'pleco-l328': ['Green-spotted Plane Pleco', 'Pseudolithoxus sp. L328', 'L328'],
  'pleco-l329': ['Peru Orange Longtail Pleco', 'Panaqolus cf. nocturnus', 'L329', 'LDA27', 'LDA28'],
  'pleco-l330': ['Watermelon Pleco', 'Watermelon Royal Pleco', 'Spotted Royal Pleco', 'L330'],
  'pleco-l331': ['Hypostomus sp. L331', 'L331'],
  'pleco-l332': ['Parancistrus sp. L332', 'L332'],
  'pleco-l357': ['Marajó Bristlenose', 'Ancistrus sp. L357', 'L357'],
  'pleco-l373': ['Anapu Oligancistrus', 'Oligancistrus sp. L373', 'Spectracanthicus sp. L373', 'L373'],
  'pleco-l374': ['Anapu Tiger Pleco', 'Panaqolus sp. L374', 'L374'],

  'pleco-l375': ['Anapu Cactus Pleco', 'Pseudacanthicus sp. L375', 'L375'],
  'pleco-l376': ['Mazaruni Stream Pleco', 'Hypostominae sp. L376', 'L376'],
  'pleco-l377': ['Prince Tiger Pleco', 'Peckoltia sp. L377', 'L377', 'LDA18'],
  'pleco-l378': ['Gurupi Ancistrus', 'Gurupi Bristlenose', 'Piriá Bristlenose', 'Ancistrus sp. L378', 'L378', 'LDA44', 'LDA044'],
  'pleco-l379': ['Gurupi Hypostomus', 'Hypostomus sp. L379', 'L379'],
  'pleco-l380': ['Gurupi Cactus Pleco', 'Pseudacanthicus sp. L380', 'L380'],
  'pleco-l381': ['Gurupi Cochliodon', 'Gurupi Hypostomus', 'Cochliodon sp. L381', 'Hypostomus sp. L381', 'L381'],
  'pleco-l382': ['Gurupi Peckoltia', 'Peckoltia sp. L382', 'L382'],
  'pleco-l383': ['Trombetas Stream Pleco', 'Pseudancistrus sp. L383', 'Pseudacanthicus sp. L383', 'L383'],
  'pleco-l384': ['Trombetas Baryancistrus', 'Baryancistrus quilombola', 'Baryancistrus sp. L384', 'L384'],

  'pleco-l386': ['Magdalena Lasiancistrus', 'Lasiancistrus sp. L386', 'L386'],
  'pleco-l387': ['Tangerine Tiger Pleco', 'Ancistomus sp. L387', 'Peckoltia sp. L387', 'L387'],
  'pleco-l388': ['Cuiabá Hypostomus L388', 'Hypostomus sp. L388', 'L388'],
  'pleco-l389': ['Cuiabá Hypostomus L389', 'Hypostomus sp. L389', 'L389'],
  'pleco-l390': ['Peckoltoides Hypostomus', 'Hypostomus peckoltoides', 'L390'],
  'pleco-l391': ['Curuá Starry-sky Pleco', 'Oligancistrus sp. L391', 'Spectracanthicus sp. L391', 'L391'],
  'pleco-l392': ['Gold Star Bristlenose', 'Gold Star Pleco', 'Las Piedras Bristlenose', 'Ancistrus sp. L392', 'Ancistrus sp. L513', 'L392', 'L513'],
  'pleco-l393': ['Cheese Creek Bristlenose', 'Ancistrus sp. Cheese Creek', 'L393'],
  'pleco-l394': ['Madre de Dios Hypostominae', 'Cochliodon sp. L394', 'Hypostomus sp. L394', 'L394'],
  'pleco-l401': ['Hypancistrus Pleco (L401)', 'Yellow Zebra', 'L401'],
  'pleco-l406': ['Hystrix Cactus Pleco', 'L406'],
};

const registeredFishRecords: CanonicalCatalogueRecord[] = fishRegisterEntries.map(entry => {
  const existing = existingFishRecordById.get(entry.id);
  const placement = resolveOrganismPath('Fish', entry.subcategory);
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
    waterTypes: entry.waterTypes,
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
  const legalNoteText = (isMarineOnlyFish
    ? [baseResearchProfile.southAfricaLegal, buffaloCityMunicipalFishNote, solPlaatjeMunicipalFishNote, polokwaneMunicipalFishNote, mbombelaMunicipalFishNote, msunduziMunicipalFishNote, georgeMunicipalFishNote, tshwaneMunicipalFishNote, johannesburgMunicipalFishNote, ethekwiniMunicipalFishNote, inxubaYethembaMunicipalFishNote, rustenburgMunicipalFishNote, mahikengMunicipalFishNote, nelsonMandelaBayMunicipalFishNote, kougaMunicipalFishNote, ndlambeMunicipalFishNote, drKennethKaundaDistrictFishNote, ngakaModiriMolemaDistrictFishNote, ramotshereMunicipalFishNote, ditsobotlaMunicipalFishNote, ratlouMunicipalFishNote, tswaingMunicipalFishNote, nationalVeterinaryImportNotice, marineOrnamentalImportNote, marineScopeNote, 'PROVINCIAL AND MUNICIPAL RULES — NOT YET CHECKED for this marine-only fish. Do not assume freshwater-specific provincial controls apply; confirm local home-keeping, movement and trade requirements separately.']
    : [baseResearchProfile.southAfricaLegal, gautengLiveFishRulesNotice, freeStateFishRulesNotice, limpopoLiveAquaticBiotaNotice, provincialFreshwaterRulesNote, northernCapeNote, nationalCommonCarpNote, historicalNembaNote, easternCapeFishActivityNote, easternCapeSchedule1Note, westernCapeGeneralNote, westernCapeReleaseNote, westernCapeSchedule1Note, westernCapeTradeNote, ekurhuleniMunicipalFishNote, buffaloCityMunicipalFishNote, solPlaatjeMunicipalFishNote, polokwaneMunicipalFishNote, mbombelaMunicipalFishNote, msunduziMunicipalFishNote, georgeMunicipalFishNote, tshwaneMunicipalFishNote, johannesburgMunicipalFishNote, ethekwiniMunicipalFishNote, inxubaYethembaMunicipalFishNote, rustenburgMunicipalFishNote, mahikengMunicipalFishNote, nelsonMandelaBayMunicipalFishNote, kougaMunicipalFishNote, ndlambeMunicipalFishNote, drKennethKaundaDistrictFishNote, ngakaModiriMolemaDistrictFishNote, ramotshereMunicipalFishNote, ditsobotlaMunicipalFishNote, ratlouMunicipalFishNote, tswaingMunicipalFishNote, nationalVeterinaryImportNotice, freshwaterImportWhitelistNote, marineOrnamentalImportNote, brackishImportClassificationNote, marineScopeNote, minimumSizeNote]).filter(Boolean).join(' ');
  const legalSources = isMarineOnlyFish
    ? [...baseResearchProfile.sources, buffaloIndexSource, buffaloHealthServicesBylawSource, buffaloEnvironmentalHealthBylawSource, solPlaatjeAnimalBylawSource, polokwaneMunicipalCodeSource, mbombelaBylawsDirectorySource, mbombelaParksBylawSource, msunduziBylawsSource, msunduziBylawsRegisterSource, georgeAnimalBylawGazetteSource, george2025AnimalBylawSource, tshwaneAnimalKeepingBylawSource, tshwaneCorrectionNoticeSource, tshwanePromulgatedBylawsRegisterSource, johannesburgPublicHealthBylawSource, johannesburgBylawsInterpretationSource, ethekwiniBylawsRegisterSource, ethekwiniPublicHealthBylawSource, ekurhuleniMunicipalCode2026Source, inxubaYethembaAnimalBylawSource, inxubaYethembaEarlierAnimalBylawSource, rustenburgAnnualReportSource, rustenburgBylawStatusSource, bojanalaPublicHealthBylawSource, mahikengAnimalKeepingBylawSource, mahikengCurrentBylawsPageSource, mahikengAnimalPoundBylawSource, nelsonMandelaBayAnimalBylawSource, nelsonMandelaBayApprovedIdpSource, nelsonMandelaBayMunicipalHealthFineScheduleSource, kougaGazettedBylawRegisterSource, kougaCouncilBylawReportSource, kouga2025CouncilActionSheetSource, kouga2025DraftAnimalBylawSource, kougaPublicNotice140Source, ndlambeAnimalBylawSource, ndlambeBylawsRegisterSource, ndlambeHighCourtJudgmentSource, drKennethKaundaMunicipalHealthBylawSource, drKennethKaundaDistrictCompositionSource, ngakaModiriMolemaDistrictBylawsPageSource, ngakaModiriMolemaDraftHealthBylawSource, ngakaModiriMolemaLocalMunicipalitiesSource, ramotshereAnimalKeepingBylawGazetteSource, ramotshereCurrentBylawsPageSource, ramotshereIDP2025Source, ditsobotlaDraftBylawsNoticeSource, ditsobotlaFinancialRecoveryPlanSource, ratlouAnnualReportSource, ratlouMunicipalWebsiteSource, tswaingIDP2025Source, tswaingCommunityServicesSource, dffeImportAuthorisationSource, ...(marineOrnamentalImportNote ? [dffeMarineOrnamentalImportGuideSource] : []), ...(marineScopeNote ? [marineRegulationsSource, dffeMarineAquariumPermitGuideSource] : [])]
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
    ...(!baseResearchProfile.sources.some(source => source.url === ekurhuleniMunicipalCode2026Source.url) ? [ekurhuleniMunicipalCode2026Source] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === buffaloIndexSource.url) ? [buffaloIndexSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === buffaloHealthServicesBylawSource.url) ? [buffaloHealthServicesBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === buffaloEnvironmentalHealthBylawSource.url) ? [buffaloEnvironmentalHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === solPlaatjeAnimalBylawSource.url) ? [solPlaatjeAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === polokwaneMunicipalCodeSource.url) ? [polokwaneMunicipalCodeSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mbombelaBylawsDirectorySource.url) ? [mbombelaBylawsDirectorySource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mbombelaParksBylawSource.url) ? [mbombelaParksBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === msunduziBylawsSource.url) ? [msunduziBylawsSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === msunduziBylawsRegisterSource.url) ? [msunduziBylawsRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === georgeAnimalBylawGazetteSource.url) ? [georgeAnimalBylawGazetteSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === george2025AnimalBylawSource.url) ? [george2025AnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === tshwaneAnimalKeepingBylawSource.url) ? [tshwaneAnimalKeepingBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === tshwaneCorrectionNoticeSource.url) ? [tshwaneCorrectionNoticeSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === tshwanePromulgatedBylawsRegisterSource.url) ? [tshwanePromulgatedBylawsRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === johannesburgPublicHealthBylawSource.url) ? [johannesburgPublicHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === johannesburgBylawsInterpretationSource.url) ? [johannesburgBylawsInterpretationSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ethekwiniBylawsRegisterSource.url) ? [ethekwiniBylawsRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ethekwiniPublicHealthBylawSource.url) ? [ethekwiniPublicHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === inxubaYethembaAnimalBylawSource.url) ? [inxubaYethembaAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === inxubaYethembaEarlierAnimalBylawSource.url) ? [inxubaYethembaEarlierAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === rustenburgAnnualReportSource.url) ? [rustenburgAnnualReportSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === rustenburgBylawStatusSource.url) ? [rustenburgBylawStatusSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === bojanalaPublicHealthBylawSource.url) ? [bojanalaPublicHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mahikengAnimalKeepingBylawSource.url) ? [mahikengAnimalKeepingBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mahikengCurrentBylawsPageSource.url) ? [mahikengCurrentBylawsPageSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === mahikengAnimalPoundBylawSource.url) ? [mahikengAnimalPoundBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayAnimalBylawSource.url) ? [nelsonMandelaBayAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayApprovedIdpSource.url) ? [nelsonMandelaBayApprovedIdpSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayMunicipalHealthFineScheduleSource.url) ? [nelsonMandelaBayMunicipalHealthFineScheduleSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaGazettedBylawRegisterSource.url) ? [kougaGazettedBylawRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaCouncilBylawReportSource.url) ? [kougaCouncilBylawReportSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kouga2025CouncilActionSheetSource.url) ? [kouga2025CouncilActionSheetSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kouga2025DraftAnimalBylawSource.url) ? [kouga2025DraftAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaPublicNotice140Source.url) ? [kougaPublicNotice140Source] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ndlambeAnimalBylawSource.url) ? [ndlambeAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ndlambeBylawsRegisterSource.url) ? [ndlambeBylawsRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ndlambeHighCourtJudgmentSource.url) ? [ndlambeHighCourtJudgmentSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaGazettedBylawRegisterSource.url) ? [kougaGazettedBylawRegisterSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaCouncilBylawReportSource.url) ? [kougaCouncilBylawReportSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kouga2025CouncilActionSheetSource.url) ? [kouga2025CouncilActionSheetSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kouga2025DraftAnimalBylawSource.url) ? [kouga2025DraftAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === kougaPublicNotice140Source.url) ? [kougaPublicNotice140Source] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayAnimalBylawSource.url) ? [nelsonMandelaBayAnimalBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayApprovedIdpSource.url) ? [nelsonMandelaBayApprovedIdpSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === nelsonMandelaBayMunicipalHealthFineScheduleSource.url) ? [nelsonMandelaBayMunicipalHealthFineScheduleSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === drKennethKaundaMunicipalHealthBylawSource.url) ? [drKennethKaundaMunicipalHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === drKennethKaundaDistrictCompositionSource.url) ? [drKennethKaundaDistrictCompositionSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ngakaModiriMolemaDistrictBylawsPageSource.url) ? [ngakaModiriMolemaDistrictBylawsPageSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ngakaModiriMolemaDraftHealthBylawSource.url) ? [ngakaModiriMolemaDraftHealthBylawSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ngakaModiriMolemaLocalMunicipalitiesSource.url) ? [ngakaModiriMolemaLocalMunicipalitiesSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ramotshereAnimalKeepingBylawGazetteSource.url) ? [ramotshereAnimalKeepingBylawGazetteSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ramotshereCurrentBylawsPageSource.url) ? [ramotshereCurrentBylawsPageSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ramotshereIDP2025Source.url) ? [ramotshereIDP2025Source] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ditsobotlaDraftBylawsNoticeSource.url) ? [ditsobotlaDraftBylawsNoticeSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ditsobotlaFinancialRecoveryPlanSource.url) ? [ditsobotlaFinancialRecoveryPlanSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ratlouAnnualReportSource.url) ? [ratlouAnnualReportSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === ratlouMunicipalWebsiteSource.url) ? [ratlouMunicipalWebsiteSource] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === tswaingIDP2025Source.url) ? [tswaingIDP2025Source] : []),
    ...(!baseResearchProfile.sources.some(source => source.url === tswaingCommunityServicesSource.url) ? [tswaingCommunityServicesSource] : []),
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
    waterTypes: entry.waterTypes,
    // Freshwater is the default browsing home whenever the authoritative register
    // supports freshwater suitability. Retain all secondary habitats in waterTypes.
    primaryWaterType: entry.waterTypes.includes('Freshwater') ? 'Freshwater' : undefined,
    waterTypeAssignmentPending: entry.waterTypes.length === 0,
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

const plantRecords: CanonicalCatalogueRecord[] = [...FRESHWATER_PLANT_BATCH_01, ...FRESHWATER_PLANT_BATCH_02, ...FRESHWATER_PLANT_BATCH_03, ...FRESHWATER_PLANT_BATCH_04, ...FRESHWATER_PLANT_BATCH_05, ...FRESHWATER_PLANT_BATCH_06, ...FRESHWATER_PLANT_BATCH_07, ...FRESHWATER_PLANT_BATCH_08, ...FRESHWATER_PLANT_BATCH_09, ...FRESHWATER_PLANT_BATCH_10, ...FRESHWATER_PLANT_BATCH_11, ...FRESHWATER_PLANT_BATCH_12, ...FRESHWATER_PLANT_BATCH_13, ...FRESHWATER_PLANT_BATCH_14, ...FRESHWATER_PLANT_BATCH_15, ...FRESHWATER_PLANT_BATCH_16, ...FRESHWATER_PLANT_BATCH_17, ...MARINE_PLANT_BATCH_18]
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
    southAfricaRegulatoryReview: [record.southAfricaRegulatoryReview, hasLimpopoAquaticBiotaTransactionNote ? '' : limpopoLiveAquaticBiotaNotice, hasEasternCapePlantPlacementNote ? '' : easternCapeAquaticPlantIntroNotice].filter(Boolean).join(' '),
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

const chemistryRecords: CanonicalCatalogueRecord[] = SOURCE_CHEMISTRY_PRODUCTS.map(record => {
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
  'white-spots': { parent: 'fish-health', parentLabel: 'Fish Health Treatments', subcategory: 'Parasite treatments', subcategoryId: 'parasites' },
  'high-ph': { parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment', subcategory: 'pH and KH buffers', subcategoryId: 'buffers' },
  'cloudy-water': { parent: 'water-preparation', parentLabel: 'Water Preparation and Treatment', subcategory: 'Water clarifiers', subcategoryId: 'clarifiers' },
  'high-tds': { parent: 'water-parameters', parentLabel: 'Water Parameters and Testing', subcategory: 'Other water readings', subcategoryId: 'other-readings' },
  'ammonia': { parent: 'water-parameters', parentLabel: 'Water Parameters and Testing', subcategory: 'Nitrogen compounds', subcategoryId: 'nitrogen' },
};

const treatmentGuideRecords: CanonicalCatalogueRecord[] = SOURCE_TREATMENT_GUIDES.map(record => {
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
  ...foodGuideRecords,
  ...treatmentGuideRecords,
  ...chemistryTopicRecords,
  ...feedingGuildRecords,
  ...learningSourceRecords,
];


/** Public read collections are derived from the canonical catalogue, never read independently from seed modules. */
export const FISH_PREVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'species').map(record => record.sourceRecord as FishPreviewRecord);
export const CATALOGUE_RESEARCH_CANDIDATES = AQUARIUM_CATALOG.filter(record => record.kind === 'research-candidate').map(record => record.sourceRecord as CatalogueResearchCandidate);
export const PLANT_PREVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'plant').map(record => record.sourceRecord as PlantCatalogueRecord);
export const PLANT_LEGAL_REVIEW_RECORDS = AQUARIUM_CATALOG.filter(record => record.kind === 'plant' && record.status === 'legal-review').map(record => record.sourceRecord as PlantCatalogueRecord);
export const FOOD_PRODUCT_PREVIEW = AQUARIUM_CATALOG.filter(record => record.kind === 'food-product').map(record => record.sourceRecord as AquariumProductPreview);
export const CHEMISTRY_PRODUCT_PREVIEW = AQUARIUM_CATALOG.filter(record => record.kind === 'chemistry-product').map(record => record.sourceRecord as AquariumProductPreview);
export const FOOD_GUIDES = AQUARIUM_CATALOG.filter(record => record.kind === 'food-guide').map(record => record.sourceRecord as FoodGuide);
export const TREATMENT_GUIDES = AQUARIUM_CATALOG.filter(record => record.kind === 'treatment-guide').map(record => record.sourceRecord as TreatmentGuide);
export const FEEDING_GUILDS = AQUARIUM_CATALOG.filter(record => record.kind === 'feeding-guild').map(record => record.sourceRecord as typeof SOURCE_FEEDING_GUILDS[number]);
export const LEARNING_SOURCES = AQUARIUM_CATALOG.filter(record => record.kind === 'educational-source').map(record => record.sourceRecord as typeof publicLearningSources[number]);
export const CHEMISTRY_TOPICS = AQUARIUM_CATALOG.filter(record => record.kind === 'chemistry-topic').map(record => record.commonName);

export const FISH_CATALOGUE_RECORDS: CanonicalCatalogueRecord[] = registeredFishRecords;
export { FISH_RESEARCH_PROFILES, FISH_RESEARCH_BATCH_001_IDS } from './fish-research-profiles';

export const CATALOGUE_COUNTS = {
  speciesPreviews: registeredFishRecords.filter(record => record.kind === 'species').length,
  completedProfiles: 0,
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
  foodGuides: foodGuideRecords.length,
  treatmentGuides: treatmentGuideRecords.length,
  chemistryTopics: chemistryTopicRecords.length,
  feedingGuilds: feedingGuildRecords.length,
  educationalSources: learningSourceRecords.length,
  total: registeredFishRecords.length + researchRecords.filter(record => record.mainCategory !== 'Fish').length + plantRecords.length + foodRecords.length + chemistryRecords.length + foodGuideRecords.length + treatmentGuideRecords.length + chemistryTopicRecords.length + feedingGuildRecords.length + learningSourceRecords.length,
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
