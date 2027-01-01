/** Canonical navigation taxonomy for Aquarium Adventures.
 * Categories are navigation metadata only. They do not prove species suitability.
 * Species are canonical records cross-linked to each evidenced applicable water type.
 */
export type WaterType = 'Freshwater' | 'Brackish' | 'Marine';

export const WATER_TYPES: WaterType[] = ['Freshwater', 'Marine', 'Brackish'];
export const WATER_TYPE_LABELS: Record<WaterType, string> = {
  Freshwater: 'Fresh Water',
  Brackish: 'Brackish Water',
  Marine: 'Marine Water / Saltwater',
};

export interface OrganismCategory {
  id: string;
  label: string;
  description: string;
  subcategories: string[];
  nestedSubcategories?: Record<string, string[]>;
}

export const WATER_TYPE_CATEGORIES: Record<WaterType, OrganismCategory[]> = {
  Freshwater: [
    { id: 'fish', label: 'Fish', description: 'Freshwater fish groups', subcategories: ['Catfish', 'Cichlids', 'Livebearers', 'Tetras', 'Danios', 'Barbs', 'Gouramis', 'Bettas', 'Rasboras', 'Loaches', 'Puffers', 'Goldfish', 'Knifefish', 'Killifish', 'Hatchetfish', 'Rainbowfish', 'Gobies', 'Gudgeons', 'Halfbeaks', 'Pipefish and seahorses', 'Hardyheads and silversides', 'Scats and monos', 'Archerfish', 'Moray eels', 'Pencilfish', 'Ricefish', 'Glassfish and perchlets', 'Flatheads and flounders', 'Mullets', 'Grunters', 'Tigerfish & datnoids', 'Badis', 'Bichirs', 'Spiny eels', 'Sunfish', 'Other freshwater fish'], nestedSubcategories: { 'Catfish': ['Corydoras & Aspidoras', 'Plecos & suckermouth catfish', 'Whiptails & twig catfish', 'Synodontis & upside-down catfish', 'Raphael & talking catfish', 'Banjo catfish', 'Glass catfish', 'Bumblebee catfish', 'Hoplo & other armoured catfish', 'Bagrid & Mystus catfish', 'African air-breathing catfish', 'Shovelnose & large river catfish', 'Other freshwater catfish'], 'Cichlids': ['African cichlids', 'Central American cichlids'], 'Loaches': ['Hillstream and river loaches'], 'Livebearers': ['Common Guppy', 'Fancy Guppy varieties', 'Endler Guppy', 'Guppy–Endler hybrids — identity to confirm', 'Guppy identity — species to confirm', 'Other livebearers'] } },
    { id: 'crustaceans', label: 'Crustaceans', description: 'Freshwater shrimp, crayfish and crabs', subcategories: ['Neocaridina shrimp', 'Caridina shrimp', 'Amano shrimp', 'Ghost and glass shrimp', 'Filter-feeding shrimp', 'Other freshwater shrimp', 'Crayfish', 'Freshwater crabs', 'Other freshwater crustaceans'], nestedSubcategories: { 'Neocaridina shrimp': ['Cherry shrimp'], 'Caridina shrimp': ['Sulawesi Caridina'] } },
    { id: 'snails-molluscs', label: 'Snails and molluscs', description: 'Freshwater snails and other molluscs', subcategories: ['Nerite-type snails', 'Mystery and apple snails', 'Rabbit snails', 'Ramshorn snails', 'Bladder and pond snails', 'Malaysian trumpet snails', 'Bivalves', 'Other freshwater molluscs'] },
    { id: 'plants', label: 'Aquatic plants', description: 'Freshwater aquatic plants', subcategories: ['Rhizome plants', 'Rosette plants', 'Stem plants', 'Floating plants', 'Mosses', 'Carpeting plants', 'Bulb and tuber plants', 'Other freshwater plants', 'Sword and rosette plants', 'Aquatic grasses and quillworts', 'Additional stem plants', 'Aquatic ferns and fern allies', 'Other submerged and marginal plants'] },
    { id: 'invertebrates', label: 'Other freshwater invertebrates', description: 'Other verified freshwater invertebrates', subcategories: ['Other freshwater invertebrates'] },
  ],
  Brackish: [
    { id: 'fish', label: 'Fish', description: 'Fish with verified brackish suitability', subcategories: ['Gobies', 'Archerfish', 'Scats and monos', 'Pipefish and seahorses', 'Blennies and klipfish', 'Killifish', 'Halfbeaks', 'Mullets', 'Catfish', 'Toadfish', 'Flatheads and flounders', 'Groupers', 'Grunters', 'Seabreams', 'Waspfish', 'Rainbowfish', 'Ricefish', 'Glassfish and perchlets', 'Hardyheads and silversides', 'Other brackish fish'] },
    { id: 'shrimp-crustaceans', label: 'Shrimp and other crustaceans', description: 'Crustaceans with verified brackish tolerance', subcategories: ['Brackish shrimp', 'Crabs', 'Other brackish crustaceans'] },
    { id: 'snails-molluscs', label: 'Snails and molluscs', description: 'Molluscs with verified brackish tolerance', subcategories: ['Brackish nerites', 'Other brackish gastropods', 'Bivalves', 'Other brackish molluscs'] },
    { id: 'plants', label: 'Suitable plants', description: 'Plants verified for specific brackish conditions', subcategories: ['Brackish-tolerant plants', 'Mangroves and marginal plants', 'Other verified brackish plants'] },
    { id: 'invertebrates', label: 'Other verified brackish organisms', description: 'Other organisms with evidence-supported brackish suitability', subcategories: ['Brackish invertebrates', 'Other verified brackish organisms'] },
  ],
  Marine: [
    { id: 'fish', label: 'Fish', description: 'Marine fish groups', subcategories: ['Reef fish', 'Damselfish', 'Clownfish', 'Tangs and surgeonfish', 'Wrasses', 'Gobies', 'Scats and monos', 'Grunters', 'Glassfish and perchlets', 'Other marine fish'] },
    { id: 'crustaceans', label: 'Shrimp and other crustaceans', description: 'Marine shrimp, crabs and other crustaceans', subcategories: ['Cleaner shrimp', 'Peppermint shrimp', 'Pistol shrimp', 'Boxer shrimp', 'Other marine shrimp', 'Marine crabs', 'Porcelain crabs', 'Hermit crabs', 'Reef lobsters', 'Mantis shrimp', 'Other marine crustaceans'] },
    { id: 'molluscs', label: 'Snails and molluscs', description: 'Marine gastropods and other molluscs', subcategories: ['Reef-associated snails', 'Grazing snails', 'Sand and detritus snails', 'Small scavenging snails', 'Sea slugs and sea hares', 'Other marine gastropods', 'Bivalves', 'Other marine molluscs'] },
    { id: 'corals', label: 'Corals', description: 'Coral groups; care varies by species', subcategories: ['Soft corals', 'Large Polyp Stony (LPS) corals', 'Small Polyp Stony (SPS) corals', 'Other recognised coral groups'] },
    { id: 'anemones', label: 'Anemones', description: 'Anemones are separate from corals', subcategories: ['Clownfish-hosting anemones', 'Other sea anemones'] },
    { id: 'plants-algae', label: 'Marine plants and algae', description: 'Marine macroalgae and seagrasses', subcategories: ['Macroalgae', 'Seagrasses', 'Other marine photosynthetic organisms'] },
    { id: 'invertebrates', label: 'Other marine invertebrates', description: 'Other verified marine invertebrates', subcategories: ['Echinoderms', 'Marine worms', 'Sponges', 'Tunicates', 'Other marine invertebrates'] },
  ],
};

export const CHEMISTRY_TOPICS = [
  'pH', 'Ammonia', 'Nitrite', 'Nitrate', 'GH', 'KH / Alkalinity',
  'Chlorine and chloramine', 'Temperature', 'Dissolved oxygen',
  'Salinity / specific gravity', 'TDS / conductivity', 'Phosphate',
  'Calcium and magnesium', 'CO₂',
];

export interface ChemistryDirectoryCategory {
  id: string;
  label: string;
  description: string;
  subcategories: { id: string; label: string; description: string }[];
}

export const CHEMISTRY_DIRECTORY: ChemistryDirectoryCategory[] = [
  {
    id: 'water-parameters',
    label: 'Water Parameters and Testing',
    description: 'Understand readings, test methods and how water conditions affect aquatic life.',
    subcategories: [
      { id: 'nitrogen', label: 'Nitrogen compounds', description: 'Ammonia, nitrite and nitrate; how to interpret results and investigate unexpected readings.' },
      { id: 'ph-buffering', label: 'pH and buffering', description: 'pH, KH, alkalinity, stability and the relationship between them.' },
      { id: 'hardness-minerals', label: 'Hardness and minerals', description: 'GH, calcium, magnesium and species-specific mineral requirements.' },
      { id: 'oxygen-gases', label: 'Oxygen and dissolved gases', description: 'Dissolved oxygen, carbon dioxide and gas exchange.' },
      { id: 'other-readings', label: 'Other water readings', description: 'Temperature, TDS, conductivity and phosphate.' },
      { id: 'salinity', label: 'Salinity and specific gravity', description: 'Marine and brackish salinity measurement and interpretation.' },
      { id: 'disinfectants', label: 'Chlorine and chloramine', description: 'Understand disinfectants in tap water and why preparation is needed.' },
    ],
  },
  {
    id: 'water-quality-maintenance',
    label: 'Water Quality and Maintenance',
    description: 'Understand biological filtration, testing, water changes, cloudy water, algae and oxygenation.',
    subcategories: [
      { id: 'nitrogen-cycle', label: 'Nitrogen cycle and biological filtration', description: 'How ammonia, nitrite and nitrate change, how filter bacteria work, and how to recognise a completed cycle.' },
      { id: 'water-testing', label: 'Water testing and reading trends', description: 'Test methods, units, source water, repeat readings and interpreting parameters together.' },
      { id: 'water-changes', label: 'Water changes and maintenance', description: 'Prepare replacement water, maintain filters and set a routine based on the aquarium.' },
      { id: 'cloudy-algae', label: 'Cloudy water and algae', description: 'Identify water appearance changes and correct likely causes before using clarifiers or algaecides.' },
      { id: 'oxygenation', label: 'Oxygen and surface movement', description: 'Recognise gasping and check aeration, circulation, temperature and water quality.' },
    ],
  },
  {
    id: 'water-preparation',
    label: 'Water Preparation and Treatment',
    description: 'Prepare source water and choose products according to the actual problem and label.',
    subcategories: [
      { id: 'conditioners', label: 'Water conditioners', description: 'Chlorine, chloramine, verified metal-treatment claims and protective additives.' },
      { id: 'bacteria-starters', label: 'Biological bacteria starters', description: 'Products marketed to seed or support biological filtration; not proof that a tank is cycled.' },
      { id: 'remineralisers', label: 'Remineralising products', description: 'GH/KH and mineral blends, including preparation of RO/DI water.' },
      { id: 'buffers', label: 'pH and KH buffers', description: 'Products that change acidity or alkalinity; use only with testing and a clear reason.' },
      { id: 'marine-salts', label: 'Marine and brackish salt mixes', description: 'Salt mixes for the intended water type; not interchangeable with table salt or each other.' },
      { id: 'clarifiers', label: 'Water clarifiers', description: 'Products for suspended particles; distinguish cloudiness from ammonia, bacterial blooms or dissolved substances.' },
    ],
  },
  {
    id: 'fish-health',
    label: 'Fish Health Treatments',
    description: 'Identify likely causes before selecting medication; water quality problems can mimic disease.',
    subcategories: [
      { id: 'parasites', label: 'Parasite treatments', description: 'Treatments labelled for specific external or internal parasites.' },
      { id: 'bacterial', label: 'Bacterial-condition treatments', description: 'Products labelled for particular bacterial conditions and their limitations.' },
      { id: 'fungal', label: 'Fungal-condition treatments', description: 'Treatments for confirmed or strongly suspected fungal conditions.' },
      { id: 'supportive', label: 'Supportive care', description: 'Quarantine, oxygenation, stable water and supportive husbandry.' },
    ],
  },
  {
    id: 'plant-care',
    label: 'Plant Nutrition and Treatments',
    description: 'Plant fertilisers and treatments, with attention to dose and animal safety.',
    subcategories: [
      { id: 'liquid-fertilisers', label: 'Liquid fertilisers', description: 'Macro- and micronutrients for water-column feeding plants.' },
      { id: 'root-tabs', label: 'Root tabs and substrate nutrition', description: 'Root-zone nutrition for rooted aquatic plants.' },
      { id: 'deficiencies', label: 'Nutrient deficiencies', description: 'Recognising possible deficiencies without guessing from one symptom.' },
      { id: 'algae-control', label: 'Algae management', description: 'Identify algae and correct contributing conditions before considering algaecides.' },
    ],
  },
  {
    id: 'invertebrate-safety',
    label: 'Shrimp, Snail and Invertebrate Safety',
    description: 'Check exact species and active ingredients before using any additive or treatment.',
    subcategories: [
      { id: 'medication-safety', label: 'Medication compatibility', description: 'Risks from fish medicines and other treatments in mixed tanks.' },
      { id: 'copper-pesticides', label: 'Copper and pesticide risks', description: 'Ingredient-specific risks to shrimp, snails and other invertebrates.' },
      { id: 'invertebrate-minerals', label: 'Minerals and moulting support', description: 'GH, KH, TDS and mineral needs; avoid unnecessary supplementation.' },
    ],
  },
];

