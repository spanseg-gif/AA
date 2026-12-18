export type CatalogueResearchCandidate = {
  id: string;
  commonName: string;
  scientificName: string;
  category: 'Fish' | 'Snails and molluscs';
  subcategory: string;
  summary: string;
  caution: string;
  sourceUrl: string;
  batch: 4;
  status: 'Research candidate — not verified for stocking advice';
};

/** Supplier discoveries surfaced in the preview as research candidates.
 * These are deliberately separate from complete species profiles.
 * Never use these records for compatibility verdicts or stocking advice.
 */
export const CATALOGUE_RESEARCH_CANDIDATES: CatalogueResearchCandidate[] = [
  { id: 'apteronotus-albifrons', commonName: 'Black ghost knifefish', scientificName: 'Apteronotus albifrons', category: 'Fish', subcategory: 'Other freshwater fish', summary: 'Large South American nocturnal knifefish with weak electric-sense abilities; requires specialist long-term planning.', caution: 'Adult size, tank footprint, water range, diet and compatibility still need species-specific source verification.', sourceUrl: 'https://www.fishbase.se/summary/Apteronotus-albifrons.html', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'astronotus-ocellatus', commonName: 'Oscar', scientificName: 'Astronotus ocellatus', category: 'Fish', subcategory: 'Cichlids', summary: 'Large South American cichlid; colour forms such as tiger and albino are varieties of this species.', caution: 'Predation, adult size, aquarium footprint and filtration make this unsuitable for small community tanks.', sourceUrl: 'https://www.seriouslyfish.com/species/astronotus-ocellatus/', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'aulonocara-stuartgranti', commonName: "Grant's peacock", scientificName: 'Aulonocara stuartgranti', category: 'Fish', subcategory: 'Cichlids', summary: 'Lake Malawi peacock cichlid with locality-linked colour forms and potential hybridisation concerns.', caution: 'Confirm locality, group structure and tankmates; avoid mixing with similar Aulonocara forms without a deliberate breeding plan.', sourceUrl: 'https://www.seriouslyfish.com/species/aulonocara-stuartgranti/', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'botia-lohachata', commonName: 'Reticulated hillstream loach', scientificName: 'Botia lohachata', category: 'Fish', subcategory: 'Loaches', summary: 'South Asian Botia loach sold under inconsistent trade names, including “yoyo loach”.', caution: 'Trade identity may be confused with Botia almorhae; confirm taxonomy and adult requirements before publishing care data.', sourceUrl: 'https://www.fishbase.se/summary/Botia-lohachata.html', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'epalzeorhynchos-bicolor', commonName: 'Red-tail black shark', scientificName: 'Epalzeorhynchos bicolor', category: 'Fish', subcategory: 'Other freshwater fish', summary: 'Territorial Thai cyprinid; captive-bred aquarium fish are common despite severe historical pressure on wild populations.', caution: 'Current conservation status and adult footprint need checking; do not assume peaceful community compatibility.', sourceUrl: 'https://www.fishbase.se/summary/Epalzeorhynchos-bicolor.html', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'clithon-corona', commonName: 'Crown nerite', scientificName: 'Clithon corona', category: 'Snails and molluscs', subcategory: 'Nerite-type snails', summary: 'Neritid snail with taxonomic and life-cycle details requiring species-specific confirmation.', caution: 'Do not assume freshwater-only suitability or freshwater breeding; salinity and larval development remain unresolved.', sourceUrl: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=537759', batch: 4, status: 'Research candidate — not verified for stocking advice' },
  { id: 'faunus-ater', commonName: 'Black devil / lava snail', scientificName: 'Faunus ater', category: 'Snails and molluscs', subcategory: 'Other freshwater molluscs', summary: 'Tropical coastal and estuarine snail sold in the aquarium trade as a black lava or devil snail.', caution: 'Freshwater/brackish placement, salinity tolerance, adult size and reproduction need malacological source verification.', sourceUrl: 'https://www.marinespecies.org/', batch: 4, status: 'Research candidate — not verified for stocking advice' }
];
