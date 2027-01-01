import type { CatalogueResearchCandidate } from './catalogue-research';

/** Species-level marine crustacean addition from the TF&A saltwater-crab comparison. */
export const MARINE_CRUSTACEAN_RESEARCH_CANDIDATES_110: CatalogueResearchCandidate[] = [
  {
    id: 'percnon-gibbesi',
    commonName: 'Sally Lightfoot Crab',
    scientificName: 'Percnon gibbesi',
    category: 'Crustaceans',
    subcategory: 'Marine crabs',
    waterTypes: ['Marine'],
    primaryWaterType: 'Marine',
    summary: 'A fast, active intertidal reef crab that grazes algae and scavenges across rock surfaces. It needs a mature marine aquarium with plenty of rockwork and secure cover.',
    caution: 'Research candidate, not a stocking approval. It is an opportunistic omnivore, not a guaranteed algae-only cleaner; it may take small invertebrates, compete with other crabs and escape through openings. Provide a mature system, secure lid and suitable foods rather than relying on film algae alone.',
    references: [
      'https://tropicalfishandaquariums.com/saltwater-crabs/',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Percnon%20gibbesi'
    ],
    researchNotes: [
      'TF&A includes Sally Lightfoot Crab in its saltwater-crab comparison. It is an active rocky-shore crab and needs a mature marine system with extensive rockwork.',
      'Do not assume it is completely reef safe or algae-only. Provide a varied omnivorous diet and monitor small invertebrates and other crabs.',
      'Use a tight lid and secure rockwork; it is agile and can climb above the waterline.'
    ],
    reviewedOn: '2027-01-01',
    status: 'Researched profile — care guidance available'
  }
];
