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
    aliases: ['White Pearl Shrimp', 'Neocaridina palmata', 'Neocaridina cf. palmata', 'Neocaridina zhangjiajiensis', 'Snowball Cherry Shrimp'],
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
    , 'https://tropicalfishandaquariums.com/shrimp/', 'AquaMarindo Freshwater March List'],
    researchNotes: [
      'The Shrimp Farm identifies Snowball and Blue Pearl shrimp as Neocaridina palmata, while WoRMS and ITIS list both N. palmata and N. zhangjiajiensis as valid species. Another specialist shrimp retailer retains N. zhangjiajiensis for Blue Pearl because it says the proposed reassignment was unofficial. The aquarium trade-line identity is therefore unresolved; do not present the names as settled synonyms.',
      'AZAqua identifies White Pearl/Snowball shrimp as N. palmata and lists N. zhangjiajiensis as a synonym; this is a specialist aquarium interpretation, not universal taxonomic consensus. GBIF currently accepts N. zhangjiajiensis as a taxon record, demonstrating that taxonomic databases and aquarium-specialist usage are not fully aligned; preserve the discrepancy rather than silently deleting the historical name.',
      'Aquamarindo supplier list labels Snowball Shrimp as N. zhangjiajiensis. This is consistent with legacy aquarium trade usage and is not evidence of a second Snowball species. The same supplier list calls Blue Pearl/Pol Shrimp N. heteropoda; current specialist shrimp references place Blue Pearl with the palmata/zhangjiajiensis trade group, so it is listed separately from Cherry/Neocaridina davidi. The supplier label alone does not resolve its exact species.',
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
    , 'https://tropicalfishandaquariums.com/shrimp/'],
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
    commonName: 'Tiger Shrimp (Caridina mariae)',
    scientificName: 'Caridina mariae Klotz & von Rintelen, 2014',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Tiger Dwarf Shrimp', 'Orange Eye Red Tiger Shrimp', 'Orange Eye Blonde Tiger', 'Orange Eye Blue Tiger'],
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
    , 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'ECAAC lists Red Fancy Tiger, Tangerine Tiger and Black Galaxy Tiger as Caridina cf. cantonensis trade lines. Do not automatically assign these to Caridina mariae: the 2014 taxonomic revision distinguishes C. mariae from C. cantonensis, and trade lines may have mixed or uncertain ancestry.',
      'Klotz and von Rintelen described Caridina mariae as a distinct species in 2014. The type material came from small freshwater streams and swampy areas in Guangdong, southern China; the paper also examined tiger shrimp from the aquarium trade.',
      'Seriously Fish summarises the 2014 revision: the traditional hobby assumption that Bee and Tiger shrimp were colour variants of one C. cantonensis species is not supported by the new species descriptions. The study associated C. mariae with Tiger shrimp and C. logemanni with the wild Bee shrimp form.',
      'The Wirbellose species account reports female size around 35 mm and male size around 25 mm, life expectancy around two years, temperature up to 27°C, GH around 10 and pH 6–7.5. These are source-specific care-sheet values, not a multi-source consensus.',
      'South African retailers list Orange Eye Red Tiger and Orange Eye Blonde Tiger as Caridina mariae colour forms. These listings support local trade names but do not prove the genetic purity of every individual.',
      'A specialist account reports freshwater direct development and warns that crosses with related Bee/Tiger lines can obscure line identity. Keep breeder-line names as aliases, not separate species, unless independent evidence establishes another taxon.',
      'Do not apply Crystal Red/Taiwan Bee parameter ranges automatically. Tiger shrimp may be somewhat more tolerant, but the numeric aquarium range remains provisional and requires further independent corroboration.'
    ]
  },
  {
    id: 'caridina-tiger-trade-shrimp',
    commonName: 'Tiger-pattern Shrimp (Caridina trade group)',
    scientificName: 'Caridina cf. cantonensis (trade identification; exact lineage unresolved)',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Caridina Tiger Shrimp', 'Caridina cf. cantonensis Tiger', 'Red Fancy Tiger', 'Tangerine Tiger', 'Black Galaxy Tiger'],
    summary: 'A commercial group of tiger-pattern Caridina lines listed by the Eastern Cape Aquarium & Aquascaping Club under Caridina cf. cantonensis. These trade forms are distinct from the species-level Caridina mariae record; exact ancestry and species identity are not established for every line.',
    caution: 'Do not merge this trade group with Tiger Shrimp (Caridina mariae). ECAAC uses Caridina cf. cantonensis for Red Fancy Tiger, Tangerine Tiger and Black Galaxy Tiger, but “cf.” signals comparison rather than confirmed identification. Trade lines may have hybrid ancestry; retain their names as commercial forms until breeder provenance or diagnostic evidence resolves the identity.',
    sourceUrl: 'https://www.ecaac.co.za/freshwater-shrimp-keeping',
    batch: 105,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://www.ecaac.co.za/freshwater-shrimp-keeping',
      'https://doi.org/10.11646/zootaxa.3889.2.1',
      'https://www.seriouslyfish.com/articles/new-shrimp-from-hong-kong-and-southern-china/',
      'https://www.tropicalfishandaquariums.com/shrimp/'
    , 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'ECAAC identifies Red Fancy Tiger as a red-base Tiger line with irregular fancy markings, Tangerine Tiger as an orange/tangerine-base striped Tiger line, and Black Galaxy Tiger as a black-based Tiger line with scattered galaxy-style white speckling.',
      'ECAAC labels all three Caridina cf. cantonensis. The “cf.” is important: this is a provisional trade identification, not proof that every line is a pure C. cantonensis population.',
      'The 2014 taxonomic revision describes Caridina mariae as a distinct species associated with Tiger shrimp in the hobby, while other trade sources continue to use C. cf. cantonensis for Tiger-pattern lines. Preserve the disagreement and keep these commercial forms separate from the confirmed C. mariae species record.',
      'ECAAC gives a broad Caridina guide range of 22–26°C, pH 6.0–7.0, GH 4–8 dGH and KH 0–3 dKH. These are broad local hobby targets, not validated species-specific optima for every Tiger line.',
      'As dwarf Caridina, these trade forms are expected to graze biofilm and accept fine shrimp foods, but line-specific breeding behaviour and compatibility need breeder evidence. Do not apply Neocaridina tap-water care.',
      'No verified South African captive-bred provenance or lawful import clearance is established for any individual Tiger line.'
    ]
  },
  {
    id: 'caridina-snow-zebra-trade',
    commonName: 'Snow Zebra Shrimp',
    scientificName: 'Caridina sp. (Sulawesi trade identity unresolved)',
    category: 'Crustaceans',
    subcategory: 'Sulawesi Caridina',
    waterTypes: ['Freshwater'],
    aliases: ['Sulawesi Snow Zebra', 'Snow Zebra Sulawesi Shrimp', 'Black and White Sulawesi Shrimp'],
    summary: 'A black-and-white banded Sulawesi freshwater shrimp sold under the trade name Snow Zebra. The exact species behind this name is not settled, so this is a trade listing rather than a formal species identification.',
    caution: 'Do not assign this shrimp to Caridina dennerli, C. woltereckae or another named species from appearance alone. The trade name is not a taxon. Use the general Sulawesi habitat guidance only as a provisional starting point; obtain the breeder’s exact identification and locality before treating species-specific care or conservation status as established.',
    sourceUrl: 'https://tropicalfishandaquariums.com/shrimp/sulawesi-shrimp/',
    batch: 105,
    reviewedOn: '2027-01-02',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://tropicalfishandaquariums.com/shrimp/sulawesi-shrimp/',
      'https://www.practicalfishkeeping.co.uk/features/the-jewels-of-sulawesi',
      'https://www.keybiodiversityareas.org/en/site/factsheet/16384/assessment'
    , 'https://tropicalfishandaquariums.com/shrimp/'],
    researchNotes: [
      'The trade guide describes Snow Zebra as black-and-white banded and states that the exact species behind the name is not settled.',
      'Do not create a scientific species name from the trade label. Retain Caridina sp. only as a provisional genus-level placement.',
      'The guide places Snow Zebra among Sulawesi lake shrimp and says the group shares warm, soft-to-moderately mineralised alkaline lake water. Apply only as a cautious provisional group range, not as a verified species optimum.',
      'No verified breeder provenance, exact lake locality, captive-bred status or species-level conservation assessment is available for this trade name.'
    ]
  },
];
