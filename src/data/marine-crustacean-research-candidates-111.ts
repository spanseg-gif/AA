import type { CatalogueResearchCandidate } from './catalogue-research';

/**
 * TF&A marine-invertebrate comparison follow-up.
 * This is a research candidate, not a blanket reef-safe or stocking recommendation.
 */
export const MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_111: CatalogueResearchCandidate[] = [
  {
    id: 'percnon-gibbesi',
    commonName: 'Sally Lightfoot Crab',
    scientificName: 'Percnon gibbesi (H. Milne Edwards, 1853)',
    category: 'Crustaceans',
    subcategory: 'Marine crabs',
    waterTypes: ['Marine'],
    primaryWaterType: 'Marine',
    aliases: ['Nimble Spray Crab', 'Spray Crab'],
    summary: 'A fast-moving, flat-bodied rocky-reef crab that grazes algae and also scavenges animal material. It is a marine invertebrate, not a harmless universal clean-up animal.',
    caution: 'Reef compatibility is conditional. Evidence differs between sources: some describe predominantly algivorous behaviour, while aquarium references warn that larger individuals may take shrimp, snails, worms, small fish or other invertebrates. Do not label it universally reef-safe; monitor tankmates and provide varied food.',
    sourceUrl: 'https://tropicalfishandaquariums.com/saltwater/saltwater-crabs/',
    references: [
      'https://iucn-medmis.org/en/species/percnon-gibbesi',
      'https://ciesm.org/atlas_preview/Percnongibbesi.php',
      'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2718',
      'https://pubmed.ncbi.nlm.nih.gov/34763316/',
      'https://tropicalfishandaquariums.com/saltwater/saltwater-crabs/'
    ],
    researchNotes: [
      'TF&A includes Sally Lightfoot Crab in its marine-crab comparison and places it in the caution group rather than the reef-safe group. It warns that larger individuals may catch small fish, shrimp or snails.',
      'IUCN-MedMIS describes a flattened crab up to about 3 cm carapace width on shallow rocky shores and reports an algal diet in its ecological account. This is a natural-history observation, not proof that every aquarium individual remains herbivorous.',
      'CIEM Atlas describes the species as algivorous and associated with subtidal rocky habitat. A peer-reviewed trophic-ecology study documents seasonal dietary variation, so the diet should not be simplified to algae-only.',
      'Saltcorner specifically warns that mature individuals may prey on small fish, crustaceans and other invertebrates and does not recommend it for reef tanks. Keep this conflict visible rather than presenting a universal compatibility verdict.',
      'Provide stable full-strength marine water, rock crevices and a secure lid. Offer algae-based foods plus suitable meaty foods; do not rely on nuisance algae as its only food source.',
      'No species-specific captive breeding protocol or reliable home-aquarium breeding schedule was established in this review.',
      'Image coverage remains outstanding; do not attach an unverified lookalike as an exact-species image.'
    ],
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice'
  }
];
