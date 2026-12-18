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
    { id: 'fish', label: 'Fish', description: 'Freshwater fish groups', subcategories: ['Catfish', 'Cichlids', 'Livebearers', 'Tetras', 'Danios', 'Barbs', 'Gouramis', 'Bettas', 'Rasboras', 'Loaches', 'Puffers', 'Goldfish', 'Other freshwater fish'], nestedSubcategories: { 'Catfish': ['Corydoras & Aspidoras', 'Plecos & suckermouth catfish', 'Whiptails & twig catfish', 'Synodontis & upside-down catfish', 'Raphael & talking catfish', 'Banjo catfish', 'Glass catfish', 'Bumblebee catfish', 'Hoplo & other armoured catfish', 'Bagrid & Mystus catfish', 'African air-breathing catfish', 'Shovelnose & large river catfish', 'Other freshwater catfish'] } },
    { id: 'shrimp', label: 'Shrimp', description: 'Freshwater shrimp groups', subcategories: ['Neocaridina shrimp', 'Caridina shrimp', 'Amano shrimp', 'Ghost and glass shrimp', 'Other freshwater shrimp'] },
    { id: 'crustaceans', label: 'Crayfish and other crustaceans', description: 'Freshwater crustaceans beyond shrimp', subcategories: ['Crayfish', 'Freshwater crabs', 'Other freshwater crustaceans'] },
    { id: 'snails-molluscs', label: 'Snails and molluscs', description: 'Freshwater snails and other molluscs', subcategories: ['Nerite-type snails', 'Mystery and apple snails', 'Rabbit snails', 'Ramshorn snails', 'Bladder and pond snails', 'Malaysian trumpet snails', 'Other freshwater molluscs'] },
    { id: 'plants', label: 'Aquatic plants', description: 'Freshwater aquatic plants', subcategories: ['Rhizome plants', 'Rosette plants', 'Stem plants', 'Floating plants', 'Mosses', 'Carpeting plants', 'Bulb and tuber plants', 'Other freshwater plants'] },
    { id: 'invertebrates', label: 'Other freshwater invertebrates', description: 'Other verified freshwater invertebrates', subcategories: ['Freshwater clams', 'Freshwater mussels', 'Other freshwater invertebrates'] },
  ],
  Brackish: [
    { id: 'fish', label: 'Fish', description: 'Fish with verified brackish suitability', subcategories: ['Livebearers', 'Gobies', 'Puffers', 'Archerfish', 'Other brackish fish'] },
    { id: 'shrimp-crustaceans', label: 'Shrimp and other crustaceans', description: 'Crustaceans with verified brackish tolerance', subcategories: ['Brackish shrimp', 'Crabs', 'Other brackish crustaceans'] },
    { id: 'snails-molluscs', label: 'Snails and molluscs', description: 'Molluscs with verified brackish tolerance', subcategories: ['Brackish nerites', 'Other brackish gastropods', 'Other brackish molluscs'] },
    { id: 'plants', label: 'Suitable plants', description: 'Plants verified for specific brackish conditions', subcategories: ['Brackish-tolerant plants', 'Mangroves and marginal plants', 'Other verified brackish plants'] },
    { id: 'invertebrates', label: 'Other verified brackish organisms', description: 'Other organisms with evidence-supported brackish suitability', subcategories: ['Brackish invertebrates', 'Other verified brackish organisms'] },
  ],
  Marine: [
    { id: 'fish', label: 'Fish', description: 'Marine fish groups', subcategories: ['Reef fish', 'Damselfish', 'Clownfish', 'Tangs and surgeonfish', 'Wrasses', 'Gobies', 'Other marine fish'] },
    { id: 'crustaceans', label: 'Shrimp and other crustaceans', description: 'Marine shrimp, crabs and other crustaceans', subcategories: ['Cleaner shrimp', 'Peppermint shrimp', 'Other marine shrimp', 'Marine crabs', 'Hermit crabs', 'Other marine crustaceans'] },
    { id: 'molluscs', label: 'Snails and molluscs', description: 'Marine gastropods and other molluscs', subcategories: ['Reef-associated snails', 'Other marine gastropods', 'Bivalves', 'Other marine molluscs'] },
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
