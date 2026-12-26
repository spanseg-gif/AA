import sourceExport from './base44-source-export.json';
import type { PlantCatalogueRecord } from './plant-catalogue';
import researchImageCandidates from './research-image-candidates.json';
import { WATER_TYPE_CATEGORIES } from '../domain/taxonomy';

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

// Mixed supplier groups and unresolved group-level fragments remain in the source
// register, not as separate public organism profiles. Their source rows are retained.
export const BASE44_SOURCE_ONLY_REVIEW_REASONS: Record<string, string> = {
  '6b229f637a3bf58651461bab': 'Mixed fish OCR fragment containing several unrelated labels; not one identifiable organism.',
  '6b229f637a3bf58651461baf': 'Part 5 OCR names Black Thorn Nerite, Horn Nerite, Sulawesi King Snail, Antenna Snail and Zebra Sun Snail. Only the exact Horn Nerite label is crosswalked to the existing Clithon diadema research candidate; the other labels remain unresolved.',
  '6b229f637a3bf58651461bae': 'Part 5 OCR rabbit-snail labels include Poso, Golden Spotted, Orange Poso, Triangle Sulawesi, Yellow Poso and Yellow Spotted forms. They are retained as one Tylomelania-group source row; colour/locality labels are not separate species.',
  '6b229f637a3bf58651461bb1': 'Part 5 OCR reads Atya Singapore Bamboo Shrimp. Linked to the existing Bamboo Shrimp candidate; supplier spelling is not used to create a second species.',
  '6b229f637a3bf58651461bb2': 'Part 5 OCR mixes Blue Dwarf Crayfish with Orange Mexican and Green Mexican Dwarf Crayfish. Blue Dwarf and Mexican Orange/Green dwarf forms remain unresolved; do not map them to Cambarellus diminutus or C. patzcuarensis without specimen evidence.',
  '6b229f637a3bf58651461bad': 'Assorted rainbowfish and shortbody colour forms; multiple identities need separation.',
  '6b229f637a3bf58651461bac': 'Combines halfbeaks and Cuvier’s bichir; these require separate organism records.',
  '6b229f637a3bf58651461ba4': 'Five named Parosphromenus species are crosswalked to research candidates; the damaged Cherry Spotted Pygmy Licorice Gourami and remaining fragments still need identification.',
  
  '6b229f637a3bf58651461bb0': 'Combines several shrimp colour forms that may represent more than one species.',
  '6b229eaae1f555314a562a0c': 'Tropheus supplier group combines multiple forms and possible species; no single taxon.',
  '6b229eaae1f555314a5629f9': 'Angelfish supplier group combines multiple Pterophyllum species and strains.',
  '6b229e6db036b8ede7aa59ce': 'Discus supplier group combines multiple strains and potentially different species.',
  '6b229ef6a0323e013649c58a': 'The explicit Spotted Borneo Sucker fragment is crosswalked to Gastromyzon punctulatus; the separate generic Borneo Hillstream label remains ambiguous.',
  '6b229ef6a0323e013649c57f': 'Unresolved Corydoras supplier group; not a separate species and must not reappear as a catalogue item.',
  '6b229ef6a0323e013649c574': 'Pencilfish supplier group does not identify a single species.',
  '6b229ef6a0323e013649c56f': 'Hatchetfish supplier group does not identify a single species.',
  '6b22afe4e64ed8e9a6fdda0c': 'Sea Hare is identified only at family level; a species-specific aquarium profile is not established.',
};
export const BASE44_SOURCE_ONLY_REVIEW_IDS = Object.keys(BASE44_SOURCE_ONLY_REVIEW_REASONS);

// Explicit aquarium-scope exclusions remain accounted for in the source audit but
// are never imported or attached to public aquarium organism records.
export const BASE44_SOURCE_EXCLUDED_REASONS: Record<string, string> = {
  '6b229f637a3bf58651461bb5': 'Butterfly, Sanke and Showa are ornamental koi varieties of Cyprinus carpio. Koi require pond-scale long-term housing and are excluded from the aquarium-only AA organism catalogue; retain the supplier source row for provenance.',
  '6b229cb5cfdb53cbafb26204': 'Soldier croaker (Nibea soldado) is a large coastal/estuarine fish, reported to reach about 60 cm standard length. It is not an appropriate home-aquarium organism and is excluded from the aquarium-only AA catalogue; retain the supplier label and source provenance.',
  '6b229ef6a0323e013649c589': 'Venezuela Orange Corydoras is a trade-form label associated with the Bronze Cory species complex, not a separate catalogue species. Per user instruction, retain this historical supplier row only as source provenance and do not publish a Venezuela Cory entry.',
  '6b267c13716430330d69780f': 'The legacy display name Green corydoras conflicts with its scientific identity Hoplisoma splendens and its Emerald Cory common-name synonym. The canonical Emerald Cory (Brochis splendens) is already represented; do not publish a separate Green Cory listing.',
};
export const BASE44_SOURCE_EXCLUDED_IDS = Object.keys(BASE44_SOURCE_EXCLUDED_REASONS);

export const BASE44_SOURCE_GROUP_TARGETS: Record<string, string[]> = {
  // These are source-group crosswalks, not new catalogue records. Partial groups
  // remain in source-only review while their known organism identities are linked.
  '6b229f637a3bf58651461bab': ['brachygobius-sp', 'eigenmannia-virescens'],
  // Only the explicit Horn Nerite label supports Clithon diadema; the
  // Black Thorn, Sulawesi King, Antenna and Zebra Sun labels remain unresolved.
  '6b229f637a3bf58651461baf': ['clithon-diadema'],
  '6b229f637a3bf58651461bae': ['base44-6b2528c7c27270b1e0ecb5a7'],
  '6b229f637a3bf58651461bb1': ['base44-6b229c3581c5757406cde868'],
  '6b229f637a3bf58651461bac': ['base44-6b267c9b2162b5882c90d306'],
  // All six wild Betta identities in this group are already represented in the
  // canonical read model; the Brunei beauty is an existing Base44 import, not a new candidate.
  '6b229f637a3bf58651461ba2': ['base44-6b2528a8d2451b7f9439a858', 'betta-dimidiata', 'betta-foerschi', 'betta-rubra', 'betta-rutilans', 'betta-uberis'],
  '6b229f637a3bf58651461ba4': ['parosphromenus-filamentosus', 'parosphromenus-gunawani', 'parosphromenus-linkei', 'parosphromenus-ornaticauda', 'parosphromenus-parvulus'],
  '6b229f637a3bf58651461bb0': ['base44-6b229c3581c5757406cde862'],
  '6b229eaae1f555314a562a0c': ['base44-6b2671f716ddc45e36c5adf0'],
  '6b229eaae1f555314a5629f9': ['pterophyllum-altum', 'pterophyllum-scalare'],
  '6b229e6db036b8ede7aa59ce': ['base44-6b2671a719d46622c9672504'],
  '6b229ef6a0323e013649c593': ['ancistrus-sp'],
  '6b229ef6a0323e013649c58a': ['gastromyzon-punctulatus'],
  '6b229ef6a0323e013649c57f': ['hoplisoma-sterbai', 'gastrodermus-pygmaeus', 'hoplisoma-paleatum', 'hoplisoma-metae', 'hoplisoma-oiapoquense', 'base44-6b229ef6a0323e013649c588', 'base44-6b229ef6a0323e013649c587', 'base44-6b229ef6a0323e013649c589'],
};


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

  const freshwater = /fresh ?water|river|stream|tributar|creek|lake|pond|peat swamp|swamp|oxbow|floodplain|flooded forest|waterfall pool|headwater|blackwater|inland water|grassland pool|riffle|aquatic stem plant/i.test(habitat);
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
  const scientificIdentity = normalise(row.scientific_name);
  if (row.category === 'aquatic_plant' && /^(taxiphyllum|vesicularia|vallisneria|cryptocoryne)\b/.test(scientificIdentity)) return ['Freshwater'];
  if (row.category === 'snail' && /\btarebia\b/.test(normalise(row.display_name))) return ['Freshwater'];
  const freshwaterShrimpTaxa = new Set([
    'atyoida serrata', 'palaemon capensis', 'caridina spp sulawesi endemics species to be separated',
    'caridina babaulti', 'caridina mariae', 'caridina logemanni', 'neocaridina davidi',
  ]);
  if (freshwaterShrimpTaxa.has(scientificIdentity)) return ['Freshwater'];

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
  if (CORYDORADINAE_GENERA.has(scientificGenus)) return 'Corydoras & Aspidoras';

  // Corydoras and Aspidoras remain together under the Catfish directory's
  // Corydoras & Aspidoras subgroup. Species-level identity stays in the profile itself.
  const identity = normalise([row.display_name, row.subgroup, row.scientific_name].filter(Boolean).join(' '));
  if (/\bsterbai\b|\bpanda cory\b|\bpeppered cory\b|\baspidoras\b|\bemerald brochis\b|\bemerald cory\b|\bcory\b|\bcorydoras\b|\bbrochis\b/.test(identity)) return 'Corydoras & Aspidoras';
  return undefined;
}

function fishSubcategory(row: Row, waterTypes: string[]): string {
  const raw = String(row.subgroup ?? '').trim();
  const identity = normalise([row.display_name, row.subgroup, row.scientific_name].filter(Boolean).join(' '));
  const family = String(row.family ?? '').toLowerCase();
  const scientificName = normalise(row.scientific_name);
  const marine = waterTypes.includes('Marine') && !waterTypes.includes('Freshwater');
  const brackish = waterTypes.includes('Brackish') && !waterTypes.includes('Freshwater');

  const marineLabels = new Set(WATER_TYPE_CATEGORIES.Marine.find(item => item.id === 'fish')?.subcategories || []);
  const brackishLabels = new Set(WATER_TYPE_CATEGORIES.Brackish.find(item => item.id === 'fish')?.subcategories || []);
  const freshwaterFish = WATER_TYPE_CATEGORIES.Freshwater.find(item => item.id === 'fish');
  const freshwaterLabels = new Set([
    ...(freshwaterFish?.subcategories || []),
    ...Object.values(freshwaterFish?.nestedSubcategories || {}).flat(),
  ]);

  if (marine) {
    if (/damselfish/.test(identity)) return 'Damselfish';
    if (/clownfish|anemonefish/.test(identity)) return 'Clownfish';
    if (/tang|surgeonfish/.test(identity)) return 'Tangs and surgeonfish';
    if (/wrasse/.test(identity)) return 'Wrasses';
    if (/goby|gobies/.test(identity)) return 'Gobies';
    if (/reef/.test(identity) && marineLabels.has('Reef fish')) return 'Reef fish';
    return marineLabels.has(raw) ? raw : 'Other marine fish';
  }
  if (brackish) {
    if (/livebearer|molly|guppy|platy|swordtail/.test(identity)) return 'Livebearers';
    if (/goby|gobies/.test(identity)) return 'Gobies';
    if (/puffer/.test(identity)) return 'Puffers';
    if (/archerfish/.test(identity)) return 'Archerfish';
    if (/scat|mono/.test(identity)) return 'Scats and monos';
    if (/moray/.test(identity)) return 'Moray eels';
    return brackishLabels.has(raw) ? raw : 'Other brackish fish';
  }

  const corydoradinae = corydoradinaeSubcategory(row);
  if (corydoradinae) return corydoradinae;

  const isGuppy = /\bguppy\b|poecilia reticulata|poecilia wingei/.test(identity);
  const isEndlerHybrid = isGuppy && /hybrid|cross|endler.?s?\s*[-×x/]\s*guppy|guppy\s*[-×x/]\s*endler/i.test(identity);
  const fancyGuppyTraits = /\b(cobra|snakeskin|mosaic|leopard|grass|tuxedo|half.?black|moscow|koi|platinum|albino|full red|delta tail|deltatail|roundtail|round tail|fantail|lyretail|lyre tail|swordtail|sword tail|pintail|needle tail|spear tail|spade tail|cofer|scarf tail|flag tail|swallow|dumbo|big ear)\b/i.test(identity);
  if (isEndlerHybrid) return 'Guppy–Endler hybrids — identity to confirm';
  if (scientificName === 'poecilia reticulata') return fancyGuppyTraits ? 'Fancy Guppy varieties' : 'Common Guppy';
  if (scientificName === 'poecilia wingei' || (/\bendler\b/.test(identity) && !isEndlerHybrid)) return 'Endler’s Livebearer';
  if (isGuppy) return 'Guppy identity — species to confirm';

  if (/angelfish|discus|cichlid/.test(identity) || family.includes('cichlidae')) return 'Cichlids';
  if (/molly|platy|swordtail|livebearer/.test(identity) || family.includes('poeciliidae')) return 'Other livebearers';
  if (/bristlenose|ancistrus|pleco|loricariidae/.test(identity) || family.includes('loricariidae')) return 'Plecos & suckermouth catfish';
  if (/whiptail|twig|sturisoma|sturisomatichthys|farlowella|rineloricaria/.test(identity)) return 'Whiptails & twig catfish';
  if (/synodontis|upside.?down catfish/.test(identity) || family.includes('mochokidae')) return 'Synodontis & upside-down catfish';
  if (/hoplo|armoured catfish/.test(identity) || family.includes('callichthyidae')) return 'Hoplo & other armoured catfish';
  if (/danio|white cloud|minnow/.test(identity) || family.includes('danionidae')) return 'Danios';
  if (/tetra/.test(identity) || /characidae|alestidae/.test(family)) return 'Tetras';
  if (/barb/.test(identity) || family.includes('cyprinidae')) return 'Barbs';
  if (/gourami/.test(identity) || family.includes('osphronemidae')) return 'Gouramis';
  if (/betta/.test(identity)) return 'Bettas';
  if (/goldfish/.test(identity)) return 'Goldfish';
  if (/rasbora/.test(identity)) return 'Rasboras';
  if (/loach/.test(identity) || /botiidae|cobitidae/.test(family)) return 'Loaches';
  if (/puffer/.test(identity) || family.includes('tetraodontidae')) return 'Puffers';
  if (/killifish/.test(identity) || family.includes('aplocheilidae')) return 'Killifish';
  if (/rainbowfish/.test(identity) || family.includes('melanotaeniidae')) return 'Rainbowfish';
  if (/goby|gobies/.test(identity) || family.includes('gobiidae')) return 'Gobies';
  if (/hatchetfish/.test(identity)) return 'Hatchetfish';
  if (/knifefish/.test(identity)) return 'Knifefish';
  if (/archerfish/.test(identity)) return 'Archerfish';

  const rawAliases: Record<string, string> = {
    'plecos': 'Plecos & suckermouth catfish',
    'bristlenose': 'Plecos & suckermouth catfish',
    'mollies': 'Other livebearers',
    'molly varieties': 'Other livebearers',
    'platies': 'Other livebearers',
    'platy varieties': 'Other livebearers',
    'swordtails': 'Other livebearers',
    'swordtail varieties': 'Other livebearers',
    'guppy varieties': 'Guppy identity — species to confirm',
    'endler varieties': 'Endler’s Livebearer',
    'danios and minnows': 'Danios',
    'hoplo catfish': 'Hoplo & other armoured catfish',
    'synodontis': 'Synodontis & upside-down catfish',
    'south american cichlids': 'Cichlids',
    'african cichlids': 'Cichlids',
    'peacock cichlids': 'Cichlids',
    'angelfish': 'Cichlids',
    'discus': 'Cichlids',
  };
  const mapped = rawAliases[normalise(raw)] || raw;
  return freshwaterLabels.has(mapped) ? mapped : 'Other freshwater fish';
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

  if (category === 'aquatic_plant') {
    const marinePlant = waterTypes.includes('Marine') && !waterTypes.includes('Freshwater');
    const brackishPlant = waterTypes.includes('Brackish') && !waterTypes.includes('Freshwater');
    return {
      mainCategory: marinePlant ? 'Marine plants and algae' : brackishPlant ? 'Suitable plants' : 'Aquatic plants',
      categoryId: marinePlant ? 'plants-algae' : 'plants',
      subcategory: plantSubcategoryFor(row, waterTypes),
    };
  }
  if (category === 'other_invertebrate' || category === 'freshwater_invertebrate') {
    return { mainCategory: marine ? 'Other marine invertebrates' : 'Other freshwater invertebrates', categoryId: 'invertebrates', subcategory: marine ? 'Other marine invertebrates' : 'Other freshwater invertebrates' };
  }
  if (category === 'snail') {
    return { mainCategory: 'Snails and molluscs', categoryId: marine ? 'molluscs' : 'snails-molluscs', subcategory: marine ? 'Other marine gastropods' : brackish ? 'Other brackish gastropods' : 'Other freshwater molluscs' };
  }
  if (category.includes('fish')) return { mainCategory: 'Fish', categoryId: 'fish', subcategory: fishSubcategory(row, waterTypes) };
  return { mainCategory: 'Other aquatic life', categoryId: 'other-aquatic-life', subcategory: 'Unresolved identities' };
}

function plantSubcategoryFor(row: Row, waterTypes: string[]): string {
  const raw = normalise(row.subgroup || row.planting_position || '');
  const marine = waterTypes.includes('Marine') && !waterTypes.includes('Freshwater');
  const brackish = waterTypes.includes('Brackish') && !waterTypes.includes('Freshwater');
  if (marine) {
    if (/seagrass/.test(raw)) return 'Seagrasses';
    if (/algae|macroalgae/.test(raw)) return 'Macroalgae';
    return 'Other marine photosynthetic organisms';
  }
  if (brackish) {
    if (/mangrove|marginal/.test(raw)) return 'Mangroves and marginal plants';
    return 'Brackish-tolerant plants';
  }
  const aliases: Record<string, string> = {
    'aquatic mosses': 'Mosses',
    'mosses': 'Mosses',
    'freshwater epiphytes': 'Rhizome plants',
    'epiphytes': 'Rhizome plants',
    'rosette plants': 'Rosette plants',
    'cryptocoryne': 'Rosette plants',
    'bulb plants': 'Bulb and tuber plants',
    'stem and rosette plants': 'Stem plants',
    'stem plants': 'Stem plants',
    'freshwater stem plant': 'Stem plants',
    'aquatic stem plant': 'Stem plants',
    'floating freshwater plant': 'Floating plants',
    'floating plants': 'Floating plants',
    'aquatic grasses and quillworts': 'Aquatic grasses and quillworts',
    'other freshwater plants': 'Other freshwater plants',
    'other submerged and marginal plants': 'Other submerged and marginal plants',
  };
  const mapped = aliases[raw] || '';
  const freshwaterPlantLabels = new Set(WATER_TYPE_CATEGORIES.Freshwater.find(item => item.id === 'plants')?.subcategories || []);
  return freshwaterPlantLabels.has(mapped) ? mapped : 'Other freshwater plants';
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
  const subcategory = plantSubcategoryFor(row, getWaterTypes(row, legacy));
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

function makeCanonical(row: Row, legacy?: Row, commonNameOverride?: string): CanonicalLike {
  const waterTypes = getWaterTypes(row, legacy);
  const category = categoryFor(row, waterTypes);
  const profile = profileFrom(row, legacy);
  const curatedAliasesByScientificName: Record<string, string[]> = {
    'caridina multidentata': ['Yamato Shrimp', 'Algae-Eating Shrimp', 'Japonica Shrimp'],
  };
  const names = unique([String(row.display_name || legacy?.display_name || ''), ...(row.common_names || []), ...(row.synonyms || []), ...(row.trade_names || []), ...(curatedAliasesByScientificName[normalise(row.scientific_name)] || []), ...(legacy?.common_names || []), ...(legacy?.synonyms || []), ...(legacy?.trade_names || []), ...(legacy?.lnumbers || [])]);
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
    kind: row.category === 'aquatic_plant' ? 'plant' : 'imported-entry',
    domain: 'Organisms',
    categoryId: category.categoryId,
    mainCategory: category.mainCategory,
    subcategory: category.subcategory,
    subcategoryId: normalise(category.subcategory).replace(/ /g, '-'),
    commonName: commonNameOverride || String(row.display_name || legacy?.display_name || 'Unresolved entry'),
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
    sourceRecord: row.category === 'aquatic_plant'
      ? { ...toPlantRecord(row, legacy), base44SourceData: { catalogueEntry: row, legacyFishProfile: legacy || undefined }, base44SourceRecords: [row], legacyFishProfile: legacy || undefined }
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
      base44SourceRecords: [],
      legacyFishProfile: legacy,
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
    // Collection-level records that describe one parent organism.
    '6b229f637a3bf58651461bae': 'tylomelania spp',
    '6b229f637a3bf58651461bb4': 'carassius auratus',
    '6b229f637a3bf58651461ba9': 'trichogaster lalius',
    '6b229f637a3bf58651461b94': 'poecilia reticulata',
    '6b229f637a3bf58651461b95': 'poecilia wingei',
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
  const resolveDisplayName = (row: Row, legacy?: Row) => {
    const sourceName = String(row.display_name || legacy?.display_name || 'Unresolved entry');
    const sourceScientific = normaliseScientificIdentity(row.scientific_name || legacy?.scientific_name);
    // The canonical Neocaridina davidi record was stored under its scientific
    // display name, hiding the familiar Cherry Shrimp identity in the directory.
    // Keep one species record and expose its established aquarium common name.
    if (sourceScientific === 'neocaridina davidi') return 'Cherry Shrimp';
    const existing = byName.get(normalise(sourceName));
    const existingScientific = normaliseScientificIdentity(existing?.scientificName);
    if (!existing || !sourceScientific || !existingScientific || sourceScientific === existingScientific) return sourceName;
    const alternatives = unique([...(row.common_names || []), ...(legacy?.common_names || [])])
      .filter(name => normalise(name) !== normalise(sourceName) && !byName.has(normalise(name)));
    return alternatives.find(name => /panama/i.test(name))
      || alternatives.find(name => /suckermouth/i.test(name))
      || alternatives[0]
      || sourceName;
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
  const nonSpeciesSourceIds = new Set<string>([...BASE44_SOURCE_ONLY_REVIEW_IDS, ...BASE44_SOURCE_EXCLUDED_IDS, ...Object.keys(BASE44_SOURCE_GROUP_TARGETS)]);

  const importPriority: Record<string, number> = {
    species: 0,
    variety: 1,
    genus_group: 2,
    species_group: 3,
    variety_group: 4,
    trade_name: 5,
    hybrid: 6,
  };
  const orderedEntries = [...entries].sort((a, b) =>
    (importPriority[String(a.entry_type || '')] ?? 7) - (importPriority[String(b.entry_type || '')] ?? 7)
  );

  for (const row of orderedEntries) {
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
      if (sci === 'neocaridina davidi') { match.commonName = 'Cherry Shrimp'; match.subcategory = 'Cherry shrimp'; }
      continue;
    }
    const record = makeCanonical(row, legacy, resolveDisplayName(row, legacy));
    if (sci === 'neocaridina davidi') record.subcategory = 'Cherry shrimp';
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

  // Attach each grouped supplier row as provenance to the already-existing
  // organism records it describes. This avoids importing the group as a duplicate
  // public organism while retaining its original Base44 source ID.
  const recordsById = new Map<string, CanonicalLike>([...allKnown, ...imported].map(record => [record.id, record] as const));
  for (const [sourceId, targetIds] of Object.entries(BASE44_SOURCE_GROUP_TARGETS)) {
    const sourceRow = entries.find(row => String(row.id || '') === sourceId);
    if (!sourceRow) continue;
    for (const targetId of targetIds) {
      const target = recordsById.get(targetId);
      if (!target) continue;
      const current = target.sourceRecord && typeof target.sourceRecord === 'object' ? target.sourceRecord as Row : {};
      const currentGroups = Array.isArray(current.base44SourceGroupRecords) ? current.base44SourceGroupRecords as Row[] : [];
      if (currentGroups.some(group => String(group.id || '') === sourceId)) continue;
      target.sourceRecord = { ...current, base44SourceGroupRecords: [...currentGroups, sourceRow] };
    }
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
  const mergedSourceGroupTargets = new Map<string, string[]>();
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
    const base44SourceData = sourceRecord.base44SourceData && typeof sourceRecord.base44SourceData === 'object' ? sourceRecord.base44SourceData as Row : {};
    if (base44SourceData.catalogueEntry?.id) mergedEntryTargets.set(String(base44SourceData.catalogueEntry.id), record.id);
    if (base44SourceData.legacyFishProfile?.id) mergedLegacyTargets.set(String(base44SourceData.legacyFishProfile.id), record.id);
    for (const source of Array.isArray(sourceRecord.base44SourceRecords) ? sourceRecord.base44SourceRecords as Row[] : []) {
      if (source.id) mergedEntryTargets.set(String(source.id), record.id);
    }
    for (const source of Array.isArray(sourceRecord.base44SourceGroupRecords) ? sourceRecord.base44SourceGroupRecords as Row[] : []) {
      if (!source.id) continue;
      const targets = mergedSourceGroupTargets.get(String(source.id)) || [];
      if (!targets.includes(record.id)) targets.push(record.id);
      mergedSourceGroupTargets.set(String(source.id), targets);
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
  const sourceExcluded = new Set<string>(BASE44_SOURCE_EXCLUDED_IDS);
  const catalogueEntries = entries.map(row => {
    const id = String(row.id || '');
    const addedTarget = addedEntryTargets.get(id);
    const mergedTarget = mergedEntryTargets.get(id);
    const groupTargets = mergedSourceGroupTargets.get(id) || [];
    const configuredGroupTargets = BASE44_SOURCE_GROUP_TARGETS[id] || [];
    const disposition = addedTarget ? 'added' : mergedTarget ? 'merged' : sourceExcluded.has(id) ? 'excluded-scope' : sourceOnly.has(id) ? 'source-only-review' : (groupTargets.length || configuredGroupTargets.length) ? 'merged' : 'unaccounted';
    return {
      sourceId: id,
      commonName: String(row.display_name || ''),
      scientificName: String(row.scientific_name || ''),
      entryType: String(row.entry_type || ''),
      sourceStatus: String(row.catalogue_status || ''),
      duplicateOfId: String(row.duplicate_of_id || ''),
      disposition,
      reviewReason: BASE44_SOURCE_ONLY_REVIEW_REASONS[id] || '',
      exclusionReason: BASE44_SOURCE_EXCLUDED_REASONS[id] || '',
      targetRecordId: addedTarget || mergedTarget || configuredGroupTargets[0] || groupTargets[0] || '',
      targetRecordIds: unique([...(addedTarget ? [addedTarget] : []), ...(mergedTarget ? [mergedTarget] : []), ...configuredGroupTargets, ...groupTargets]),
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
    excludedScope: items.filter(item => item.disposition === 'excluded-scope').length,
    unaccounted: items.filter(item => item.disposition === 'unaccounted').length,
  });
  const catalogueEntryCounts = summarize(catalogueEntries);
  const legacyProfileCounts = summarize(legacyFishProfiles);
  return {
    catalogueEntries: {
      sourceCount: entries.length,
      counts: catalogueEntryCounts,
      accountedFor: catalogueEntryCounts.unaccounted === 0 && entries.length === catalogueEntries.length,
      complete: catalogueEntryCounts.unaccounted === 0 && entries.length === catalogueEntries.length,
      fullyResolved: catalogueEntryCounts.unaccounted === 0 && catalogueEntryCounts.sourceOnlyReview === 0,
      records: catalogueEntries,
    },
    legacyFishProfiles: {
      sourceCount: legacyProfiles.length,
      counts: legacyProfileCounts,
      accountedFor: legacyProfileCounts.unaccounted === 0 && legacyProfiles.length === legacyFishProfiles.length,
      complete: legacyProfileCounts.unaccounted === 0 && legacyProfiles.length === legacyFishProfiles.length,
      fullyResolved: legacyProfileCounts.unaccounted === 0,
      records: legacyFishProfiles,
    },
  };
}
