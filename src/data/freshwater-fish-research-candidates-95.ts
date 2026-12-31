import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'South African pre-add screen: the AA aquarium legal-exclusion register, NEMBA 2020 List 7 (National List of Invasive Fresh-water Fish Species), and the operative freshwater TOPS list (GN R.151 of 2007, as amended by GN R.1187 of 14 December 2007; the 2023 replacement was withdrawn) were checked by scientific name and relevant genus; no match was identified. This is not full legal clearance. Home keeping in Gauteng and other provinces, provincial movement/possession rules, lawful specimen provenance, the current freshwater aquarium import whitelist, veterinary import permits and source-country requirements remain separate checks and are NOT YET CHECKED. Never release aquarium fish or aquarium water.';

export const FRESHWATER_FISH_RESEARCH_CANDIDATES_95: CatalogueResearchCandidate[] = [
  {
    id: 'mikrogeophagus-ramirezi',
    commonName: 'Black Ram Cichlid',
    scientificName: 'Mikrogeophagus ramirezi',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Black Ram', 'Ram Cichlid', 'Ram', 'Butterfly Cichlid', 'Ramirezi'],
    batch: 95,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A warm-water South American dwarf cichlid; the black ram is a selectively bred colour form of the ram cichlid, not a separate species.',
    caution: 'Research candidate only. Seriously Fish reports about 40 mm standard length, 27–30°C, pH 4.0–7.0 and 1–10 dGH. It needs a mature, biologically stable aquarium, consistently clean water and gentle flow; it is a poor competitor in a general community and may become territorial when breeding. Do not add it to a new or unstable tank, and do not assume it suits hard-water community setups. Glass & Gill listed Black Ram Cichlids as in stock during this review. Home keeping: NOT YET CHECKED; the national schedule screen is not permission to possess, buy, move or import. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/',
    references: [
      'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/',
      'https://www.glassandgill.co.za/collections/cichlids',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislation/2023-09/nemba_topsregulationsfreshwaterspecieslist_g47984gon3012.pdf'
    ],
    researchNotes: [
      'The black ram is a colour form of Mikrogeophagus ramirezi; it must not be entered as a separate species from other ram colour forms.',
      'Seriously Fish gives a narrow warm-water range and says the species needs a well-established aquarium; it is not a robust beginner community fish.',
      'Glass & Gill displayed Black Ram Cichlid in its current South African American-cichlid range as in stock on 31 December 2026.',
      'The Commons photograph is of M. ramirezi but not the black colour form. It is therefore a lookalike/provisional image candidate, not an exact black-morph image.'
    ],
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mikrogeophagus_ramirezi%2C_2017.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Mikrogeophagus_ramirezi,_2017.jpg',
    imageCredit: 'Eric Mengel',
    imageLicense: 'Public Domain Mark 1.0',
    imageStatus: 'needs_review',
    imageMatchType: 'lookalike',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Wikimedia Commons identifies the pictured fish as Mikrogeophagus ramirezi; the photograph is not the black colour morph. Retained only as a clearly marked same-species lookalike pending an exact black-morph photograph.'
  },
  {
    id: 'polypterus-ornatipinnis',
    commonName: 'Ornate Bichir',
    scientificName: 'Polypterus ornatipinnis',
    category: 'Fish',
    subcategory: 'Other freshwater fish',
    waterTypes: ['Freshwater'],
    aliases: ['Ornate Bichir', 'Ornate Polypterus'],
    batch: 95,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A large, nocturnal African predatory oddball fish for a purpose-built, very large freshwater aquarium.',
    caution: 'Research candidate only; not suitable for ordinary community aquariums. Seriously Fish reports that it can reach about 60 cm standard length and recommends an adult aquarium base of at least 180 × 60 cm (about 648 L). It needs a tight-fitting lid, open access to the surface, soft substrate and hiding places. It will eat fish and invertebrates small enough to swallow, so do not keep it with small fish or shrimp. Glass & Gill lists the species locally but its Bichir collection marked the Ornate Bichir sold out during this review. Home keeping: NOT YET CHECKED; the national schedule screen is not permission to possess, buy, move or import. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/polypterus-ornatipinnis/',
    references: [
      'https://www.seriouslyfish.com/species/polypterus-ornatipinnis/',
      'https://www.glassandgill.co.za/collections/bichir',
      'https://commons.wikimedia.org/wiki/File:Polypteridae_Polypterus_ornatipinnis_2.jpg',
      'https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf',
      'https://www.dffe.gov.za/sites/default/files/legislation/2023-09/nemba_topsregulationsfreshwaterspecieslist_g47984gon3012.pdf'
    ],
    researchNotes: [
      'Species-specific care source gives an adult size up to 60 cm SL and a recommended adult footprint of 180 × 60 cm; do not use the smaller juvenile tank sizes sometimes quoted by retailers.',
      'Predatory feeding risk includes fish and invertebrates that fit in its mouth. A secure lid is essential because it is an escape artist.',
      'Glass & Gill has a South African product/collection listing for Ornate Bichir, but the collection showed this species as sold out on 31 December 2026.',
      'The Commons file page identifies the photograph as Polypterus ornatipinnis and records author NasserHalaweh and CC BY-SA 4.0.'
    ],
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Polypteridae_Polypterus_ornatipinnis_2.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Polypteridae_Polypterus_ornatipinnis_2.jpg',
    imageCredit: 'NasserHalaweh',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'needs_review',
    imageMatchType: 'exact',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Wikimedia Commons file description identifies Polypterus ornatipinnis; author NasserHalaweh; CC BY-SA 4.0. Species identity and licence are recorded; final in-app visual review remains pending.'
  }
];
