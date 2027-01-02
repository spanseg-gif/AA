import type { CatalogueResearchCandidate } from './catalogue-research';

/**
 * Shrimp audit additions: separate species-level identities found in supplier
 * and specialist references. Trade names are retained as aliases only.
 */
export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_105: CatalogueResearchCandidate[] = [
  {
    id: 'neocaridina-snowball-shrimp',
    commonName: 'Snowball Shrimp (Neocaridina shrimp)',
    scientificName: 'Neocaridina cf. palmata / Neocaridina zhangjiajiensis (trade identity unresolved)',
    category: 'Crustaceans',
    subcategory: 'Neocaridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Blue Pearl Shrimp', 'White Pearl Shrimp', 'Neocaridina palmata', 'Neocaridina cf. palmata', 'Neocaridina zhangjiajiensis', 'Snowball Cherry Shrimp'],
    summary: 'A white or translucent ornamental dwarf shrimp commonly sold as Snowball or Blue Pearl. Some specialist aquarium sources identify this trade form as Neocaridina palmata, while supplier labels and major taxonomic databases also recognise N. zhangjiajiensis; the identity of an individual trade line remains unresolved.',
    caution: 'Do not merge this trade entry into Cherry Shrimp (Neocaridina davidi). WoRMS and ITIS list N. palmata and N. zhangjiajiensis as separate valid names, while some aquarium specialists apply N. palmata to Snowball/Blue Pearl shrimp and the supplier list uses N. zhangjiajiensis. Do not claim these names are confirmed synonyms or assume every Snowball shrimp is the same taxon; confirm the actual stock identity from the breeder.',
    sourceUrl: 'https://www.theshrimpfarm.com/posts/dwarf-shrimp-scientific-names/',
    batch: 105,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://www.theshrimpfarm.com/posts/dwarf-shrimp-scientific-names/',
      'https://www.azaqua.nl/en/shrimps/white-pearl-shrimp',
      'https://www.gbif.org/taxon/8VKXV',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Neocaridina',
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?categories=All&search_credRating=all&search_kingdom=every&search_span=containing&search_topic=Scientific_Name&search_value=Neocaridina&source=html',
      'https://aquaatlantis.co.za/snowball-shrimp/',
      'https://www.abyssaquatics.co.uk/product/snowball-shrimp/',
      'https://www.aquaholicsonline.com.au/snowball-cherry-shrimp-neocaridina-palmata',
      'https://www.tropicalfishandaquariums.com/shrimp/'
    ],
    researchNotes: [
      'The Shrimp Farm identifies Snowball and Blue Pearl shrimp as Neocaridina palmata, while WoRMS and ITIS list both N. palmata and N. zhangjiajiensis as valid species. Another specialist shrimp retailer retains N. zhangjiajiensis for Blue Pearl because it says the proposed reassignment was unofficial. The aquarium trade-line identity is therefore unresolved; do not present the names as settled synonyms.',
      'AZAqua identifies White Pearl/Snowball shrimp as N. palmata and lists N. zhangjiajiensis as a synonym; this is a specialist aquarium interpretation, not universal taxonomic consensus. GBIF currently accepts N. zhangjiajiensis as a taxon record, demonstrating that taxonomic databases and aquarium-specialist usage are not fully aligned; preserve the discrepancy rather than silently deleting the historical name.',
      'Aquamarindo supplier list labels Snowball Shrimp as N. zhangjiajiensis. This is consistent with legacy aquarium trade usage and is not evidence of a second Snowball species.',
      'AZAqua reports a broad pH tolerance of 6.0–8.0, ideal pH 6.8–7.5 and ideal temperature 20–23°C; other specialist shrimp sources report 20–26°C and pH 6.5–8.0. Use the overlapping practical range provisionally and do not present extreme tolerance as an optimum.',
      'Specialist retailers report freshwater direct development, with females carrying eggs and releasing miniature benthic shrimp. Exact clutch size and incubation period vary by source.',
      'Do not copy a generic N. davidi photo onto this entry. A variety-specific Snowball/Blue Pearl image needs its own exact identity and reuse-rights check.'
    ]
  },
  {
    id: 'caridina-breviata',
    commonName: 'Bumblebee Shrimp',
    scientificName: 'Caridina breviata N.K. Ng & Cai, 2000',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Freshwater Bumblebee Shrimp', 'Caridina cf. breviata'],
    summary: 'A small freshwater Caridina with dark brown to black body colour and contrasting pale transverse bands. It is a distinct species, not a colour grade of Crystal Red or Taiwan Bee shrimp.',
    caution: 'Do not confuse it with marine bumblebee shrimp. The TFA guide uses both C. breviata and C. cf. breviata; retain the accepted species identity for the guide while recognising that unidentified shop stock may need a cf. qualifier. Its care values are secondary aquarium guidance, not a universal biological tolerance range.',
    sourceUrl: 'https://tropicalfishandaquariums.com/shrimp/bumblebee-shrimp/',
    batch: 105,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://tropicalfishandaquariums.com/shrimp/bumblebee-shrimp/',
      'https://www.gbif.org/species/6454940',
      'https://www.itis.gov/servlet/SingleRpt/SingleRpt?print_version=PRT&search_topic=TSN&search_value=1173904&source=to_print',
      'https://www.mendeley.com/catalogue/011603316-2/',
      'https://www.tropicalfishandaquariums.com/shrimp/',
      'https://www.ecaac.co.za/freshwater-shrimp-keeping'
    ],
    researchNotes: [
      'Tropical Fish & Aquariums lists the freshwater Bumblebee Shrimp as Caridina breviata and provides an adult size of 2.3–2.8 cm, 20–24°C, pH 6.2–7.2, GH 4–7 dGH, KH 0–3 dKH, group size 10+ and 5 US gallons as an editorial minimum.',
      'The TFA care sheet recommends a mature planted tank, sponge filtration, moss, dried leaves, low feeding quantities and copper avoidance. Its feeding guide says small daily portions should be consumed within about two hours.',
      'The TFA article describes dark brown to black bodies with contrasting white bands. This distinguishes the freshwater species from marine bumblebee shrimp, which are unrelated saltwater animals.',
      'TFA suggests freshwater breeding for this dwarf shrimp group; species-specific breeding numbers and independent replication should be confirmed before publishing exact clutch or incubation figures.',
      'Do not group this species under the ornamental Bee/Taiwan Bee trade-complex profile merely because the common name contains “Bee”. It has its own scientific identity and care profile.'
    ]
  },
  {
    id: 'caridina-mariae',
    commonName: 'Tiger Shrimp',
    scientificName: 'Caridina mariae Klotz & von Rintelen, 2014',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Tiger Dwarf Shrimp', 'Orange Eye Red Tiger Shrimp', 'Orange Eye Blonde Tiger', 'Orange Eye Blue Tiger', 'Caridina cf. cantonensis Tiger'],
    summary: 'A distinct freshwater Caridina species with natural tiger-like transverse markings. Commercial blue, orange-eye and red-striped forms are trade morphs; names alone do not prove pure species lineage.',
    caution: 'Older hobby literature often grouped Tiger and Bee shrimp under C. cantonensis or C. cf. cantonensis. The 2014 taxonomic revision described C. mariae as distinct. Do not merge Tiger Shrimp into the Bee colour-line catalogue; keep Tangerine Tiger and hybrid Tibee names provisional unless breeder provenance establishes the lineage.',
    sourceUrl: 'https://doi.org/10.11646/zootaxa.3889.2.1',
    batch: 105,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://doi.org/10.11646/zootaxa.3889.2.1',
      'https://publication.plazi.org/GgServer/html/03E3879BBD2DE231FF49FB6CFE85FBE7/2',
      'https://www.seriouslyfish.com/articles/new-shrimp-from-hong-kong-and-southern-china/',
      'https://www.wirbellose.de/artendatenbank/caridina-mariae-tiger-zwerggarnele/',
      'https://www.blackwaterbotanicalaquariums.co.uk/knowledge/tiger-shrimp-caridina-mariae-habitat-and-care/',
      'https://mcmerwe.co.za/shop/orange-eye-red-tiger-shrimp/',
      'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-blonde-tiger/'
    ],
    researchNotes: [
      'Klotz and von Rintelen described Caridina mariae as a distinct species in 2014. The type material came from small freshwater streams and swampy areas in Guangdong, southern China; the paper also examined tiger shrimp from the aquarium trade.',
      'Seriously Fish summarises the 2014 revision: the traditional hobby assumption that Bee and Tiger shrimp were colour variants of one C. cantonensis species is not supported by the new species descriptions. The study associated C. mariae with Tiger shrimp and C. logemanni with the wild Bee shrimp form.',
      'The Wirbellose species account reports female size around 35 mm and male size around 25 mm, life expectancy around two years, temperature up to 27°C, GH around 10 and pH 6–7.5. These are source-specific care-sheet values, not a multi-source consensus.',
      'South African retailers list Orange Eye Red Tiger and Orange Eye Blonde Tiger as Caridina mariae colour forms. These listings support local trade names but do not prove the genetic purity of every individual.',
      'A specialist account reports freshwater direct development and warns that crosses with related Bee/Tiger lines can obscure line identity. Keep breeder-line names as aliases, not separate species, unless independent evidence establishes another taxon.',
      'Do not apply Crystal Red/Taiwan Bee parameter ranges automatically. Tiger shrimp may be somewhat more tolerant, but the numeric aquarium range remains provisional and requires further independent corroboration.'
    ]
  }
];
