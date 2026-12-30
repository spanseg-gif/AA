import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'National screen: the AA fish exclusion register and NEMBA 2020 List 7 were checked by accepted name, recorded synonyms and genus; no match was found for Paracheirodon simulans, its former combination Hyphessobrycon simulans, or genus Paracheirodon. The operative freshwater TOPS list (Government Notice R.151 of 2007, as amended by R.1187 in December 2007) was checked by accepted name, former combination and genus; no Paracheirodon listing was found. The 2023 replacement list was withdrawn before taking effect. This is not full legal clearance. For alien freshwater fish already within South Africa when NEMBA Notice 2 took effect, paragraph 1(e) provides a limited section 65(1) exemption, except release into rivers, wetlands, natural lakes and estuaries. Later imports require risk assessment, import authorisation and entry in SANBI’s register of alien species legally imported into the Republic. This species is reported as wild-caught in the aquarium trade and not commercially bred; specimen provenance, lawful source, current freshwater aquarium import whitelist, veterinary import permit and provincial requirements remain NOT YET CHECKED. Never release aquarium fish or aquarium water.';

export const FRESHWATER_FISH_RESEARCH_CANDIDATES_92: CatalogueResearchCandidate[] = [
  {
    id: 'paracheirodon-simulans',
    commonName: 'Green Neon Tetra',
    scientificName: 'Paracheirodon simulans',
    category: 'Fish',
    subcategory: 'Tetras',
    waterTypes: ['Freshwater'],
    aliases: ['Green Cardinal', 'Cheirodon simulans', 'Hyphessobrycon simulans'],
    batch: 92,
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A very small blackwater tetra from the upper Rio Negro and Orinoco drainages of northern South America.',
    caution: 'Research candidate only, not a stocking recommendation. Seriously Fish reports about 25 mm standard length, a minimum base footprint of 45 × 30 cm (about 41 L), 24–27°C, pH 3.0–6.5 and hardness 1–8 dGH. Keep a group of at least 8–10. It needs a mature, biologically stable aquarium and is sensitive to fluctuating or deteriorating water quality, especially after import. It is peaceful but too small for large or boisterous tankmates. A fine prepared-food staple should be supplemented with small frozen or live foods such as Daphnia and suitable insect larvae. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/paracheirodon-simulans',
    references: [
      'https://www.seriouslyfish.com/species/paracheirodon-simulans',
      'https://www.gbif.org/taxon/4CPDZ',
      'https://www.fishbase.org/summary/Paracheirodon-simulans.html',
      'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=24609'
    ],
    researchNotes: [
      'GBIF / Catalogue of Life and the California Academy of Sciences Catalog of Fishes recognise Paracheirodon simulans (Géry, 1963) as the accepted name.',
      'Former combinations Cheirodon simulans and Hyphessobrycon simulans are searchable aliases, not separate species.',
      'It is an exclusive blackwater inhabitant in the upper Rio Negro and Orinoco drainages; it should not be treated as interchangeable with P. innesi or P. axelrodi.',
      'The green lateral stripe extends to the caudal-fin base and the red flank area is duller than in the neon and cardinal tetras.',
      'Seriously Fish reports that aquarium-trade specimens are wild-caught and that the species is not commercially bred; source traceability is important.'
    ]
  }
];
