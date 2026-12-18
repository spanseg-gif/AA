/** Canonical directory taxonomy constants for the first AA release.
 * Group membership is navigation metadata, not proof that every species in a
 * group is suitable for every water environment. Species suitability is stored
 * and reviewed at canonical-record level.
 */
export type WaterType = 'Freshwater' | 'Brackish' | 'Marine';

export const WATER_TYPES: WaterType[] = ['Freshwater', 'Brackish', 'Marine'];
export const WATER_TYPE_LABELS: Record<WaterType, string> = {
  Freshwater: 'Freshwater',
  Brackish: 'Brackish',
  Marine: 'Marine / Saltwater',
};

export const PRIMARY_DIRECTORIES = [
  { id: 'fish', label: 'Fish' },
  { id: 'shrimp', label: 'Shrimp' },
  { id: 'plants', label: 'Plants' },
  { id: 'snails', label: 'Snails' },
  { id: 'chemistry', label: 'Chemistry' },
] as const;

export const FISH_GROUPS: Record<WaterType, string[]> = {
  Freshwater: [
    'Catfish', 'Cichlids', 'Livebearers', 'Tetras', 'Barbs', 'Gouramis',
    'Bettas', 'Rasboras', 'Loaches', 'Puffers', 'Goldfish', 'Other freshwater fish',
  ],
  Brackish: ['Livebearers', 'Gobies', 'Puffers', 'Archerfish', 'Other brackish fish'],
  Marine: [
    'Reef fish', 'Damselfish', 'Clownfish', 'Tangs and surgeonfish',
    'Wrasses', 'Gobies', 'Other marine fish',
  ],
};

export const CRUSTACEAN_GROUPS = ['Shrimp', 'Crayfish', 'Crabs', 'Other crustaceans'];

export const PLANT_GROUPS_BY_WATER: Record<WaterType, string[]> = {
  Freshwater: [
    'Rhizome plants', 'Rosette plants', 'Stem plants', 'Floating plants',
    'Mosses', 'Carpeting plants', 'Bulb and tuber plants', 'Other validated freshwater plants',
  ],
  Brackish: ['Species-specific brackish-tolerant plants and marginal plants (verify individually)'],
  Marine: ['Macroalgae', 'Seagrasses', 'Other validated marine photosynthetic organisms'],
};

export const SNAIL_GROUPS_BY_WATER: Record<WaterType, string[]> = {
  Freshwater: [
    'Nerite-type snails', 'Mystery / apple snails', 'Rabbit snails',
    'Ramshorn snails', 'Bladder and pond snails', 'Malaysian trumpet snails',
    'Other validated freshwater snails',
  ],
  Brackish: ['Brackish-tolerant nerites and other verified brackish gastropods'],
  Marine: ['Marine gastropods', 'Reef-associated snails', 'Other validated marine snails and molluscs'],
};

export const MARINE_ORGANISMS = [
  'Marine fish',
  'Shrimp and other crustaceans',
  'Snails and other molluscs',
  'Soft corals',
  'LPS corals',
  'SPS corals',
  'Other validated coral groups',
  'Anemones (separate from corals)',
  'Marine algae and plants',
  'Other marine invertebrates',
];

export const CHEMISTRY_TOPICS = [
  'pH', 'Ammonia', 'Nitrite', 'Nitrate', 'GH', 'KH / Alkalinity',
  'Chlorine and chloramine', 'Temperature', 'Dissolved oxygen',
  'Salinity / specific gravity', 'TDS / conductivity', 'Phosphate',
  'Calcium and magnesium', 'CO₂',
];

export const WATER_TYPE_ORGANISM_GROUPS: Record<WaterType, string[]> = {
  Freshwater: [
    'Freshwater fish',
    'Freshwater shrimp',
    'Crayfish and other freshwater crustaceans',
    'Freshwater crabs where validated',
    'Freshwater snails and molluscs',
    'Freshwater aquatic plants',
    'Other freshwater invertebrates',
  ],
  Brackish: [
    'Brackish fish',
    'Brackish-tolerant shrimp and crustaceans',
    'Brackish-tolerant snails and molluscs',
    'Species-specific brackish-tolerant plants',
    'Other verified brackish organisms',
  ],
  Marine: MARINE_ORGANISMS,
};
