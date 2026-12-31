import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'Pre-add screen: the AA legal-exclusion register and NEMBA 2020 List 9 were checked for the accepted name and recorded synonyms; no exact match was identified. These narrow checks do not establish legal permission. These are South African indigenous freshwater candidates, so alien-species exemptions are not being used as a legal basis. Province-specific rules for possession, collection, transport, sale and sourcing have not been fully verified. Home keeping: NOT YET CHECKED. Do not collect wild specimens or treat a research listing as permission to acquire or move them. Never release aquarium livestock or water into natural waters.';

export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_01: CatalogueResearchCandidate[] = [
  {
    id: 'caridina-nilotica',
    commonName: 'Common Caridina Shrimp',
    scientificName: 'Caridina nilotica',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Common Caridina'],
    summary: 'A widespread African freshwater atyid recorded in South African rivers, lakes and standing waters. It grazes on plant surfaces and detritus and can scavenge animal remains.',
    caution: 'Research candidate only; not verified for aquarium stocking advice or ordinary home keeping. South African records include freshwater habitats and slightly saline upper-estuary reaches, so it remains under Freshwater with brackish tolerance noted rather than being duplicated in Brackish. A species-specific aquarium temperature, pH, hardness range, minimum tank size, captive lifespan and routine aquarium-trade presence have not been established. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/8V757',
    batch: 96,
    references: [
      'https://www.gbif.org/taxon/8V757',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-141-01.pdf',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Caridina+nilotica'
    ],
    researchNotes: [
      'Taxonomy: GBIF Checklist Bank and WoRMS recognise Caridina nilotica (P. Roux, 1833) as an accepted species. The original combination is Pelias niloticus. Do not create separate entries for historical varieties or combinations that current taxonomic sources place under other accepted Caridina species.',
      'South African range: the Water Research Commission guide records the species from rivers and standing waters in eastern and northern South Africa, south to the Gamtoos River and west to the lower Orange River. It is also recorded in Mozambique.',
      'Habitat and salinity: chiefly a shallow-water littoral shrimp among marginal aquatic vegetation, with benthic records in Lake Sibaya. The guide reports occurrence at 2–3‰ in upper estuarine reaches; this is limited salinity tolerance, not evidence for a brackish aquarium category.',
      'Feeding: the WRC guide describes grazing periphyton from aquatic plants and consuming plant detritus, with opportunistic scavenging of dead fish, insects and other shrimp.',
      'Reproduction: females may carry up to about 100 eggs. The WRC guide reports hatching after approximately 12 days at 30°C or 40 days at 18°C and maturity after about three months. Planktonic larval or juvenile stages are reported in some central African lakes, but not in Lake Sibaya; do not assume one universal larval pattern across populations.',
      'Environmental limits: the cited southern African study reports intolerance to sustained temperatures below 10°C and above 30°C. Oxygen tolerances were not established in the guide. These ecological observations are not a complete aquarium care range.',
      'Aquarium suitability: no reliable evidence of routine ornamental trade, species-specific captive husbandry, minimum aquarium dimensions or long-term home-aquarium outcomes was found in this review. Retain as a research candidate only, not a stocking recommendation.',
      'Legal screen: no exact accepted-name match was found in the AA exclusion register or NEMBA List 9. This does not establish permission to collect, possess, transport or trade a native wild invertebrate. Province-specific rules and lawful sourcing remain unchecked.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-africana',
    commonName: 'African Caridina Shrimp',
    scientificName: 'Caridina africana',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    summary: 'A South African freshwater atyid whose modern taxonomic treatment restricts its confirmed range more narrowly than older regional guides suggested.',
    caution: 'Research candidate only; not verified for aquarium stocking advice or ordinary home keeping. A 2001 regional guide describes a broader eastern South African range and suggests it may be a form of C. nilotica, but a later specialist revision redescribes C. africana as a distinct species and restricts its distribution to Zululand and adjacent areas. No species-specific aquarium care range, captive-breeding method or routine ornamental-trade evidence has been established. ' + legal,
    sourceUrl: 'https://www.mapress.com/zt/article/view/zootaxa.1995.1.1',
    batch: 96,
    references: [
      'https://www.mapress.com/zt/article/view/zootaxa.1995.1.1',
      'https://www.biotaxa.org/Zootaxa/article/view/zootaxa.2372.1.24',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-141-01.pdf'
    ],
    researchNotes: [
      'Taxonomy: Richard and Clark (2009) redescribed Caridina africana Kingsley, 1882 as a distinct species. Their revision restricts its distribution to Zululand, its type locality and adjacent area. The paper also describes 14 new African Caridina species from specimens previously assigned to C. africana, C. nilotica or near-nilotica forms, demonstrating the identification risk in this group.',
      'Source conflict: the older 2001 WRC guide describes C. africana as endemic and apparently occurring in eastern coastal rivers to the central Transkei and inland into the Vaal, while suggesting it may be a variety of C. nilotica. The 2009 specialist revision is later and based on redescription of the taxon; use the narrower Zululand range provisionally and preserve the older account as historical conflicting evidence.',
      'Habitat: the WRC guide describes it as apparently exclusively lotic, meaning associated with flowing water. No dependable species-specific captive water parameters, adult size range, lifespan or tank footprint were established in the sources reviewed.',
      'Feeding and breeding: the WRC guide gives only genus-level context for most local Caridina species and says detailed ecology is virtually unknown. Do not copy C. nilotica feeding or reproductive figures onto C. africana.',
      'Aquarium suitability: no reliable routine aquarium-trade or species-specific captive husbandry evidence was found. Do not recommend collecting a range-restricted indigenous shrimp from the wild.',
      'Legal screen: no exact accepted-name match was found in the AA exclusion register or NEMBA List 9. This is not a provincial collection, possession, movement, sale or sourcing clearance.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'caridina-typus',
    commonName: 'Type Caridina Shrimp',
    scientificName: 'Caridina typus',
    category: 'Crustaceans',
    subcategory: 'Caridina shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Type shrimp'],
    summary: 'An accepted freshwater atyid recorded in eastern South African rivers. Regional descriptions distinguish it from smaller local Caridina by its more robust build.',
    caution: 'Research candidate only; not verified for aquarium stocking advice or ordinary home keeping. The South African distribution account is based on regional freshwater literature, while species-specific aquarium care, adult dimensions, captive lifespan, breeding and ornamental-trade evidence remain unverified. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/8VKGK',
    batch: 96,
    references: [
      'https://www.gbif.org/taxon/8VKGK',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-141-01.pdf',
      'https://www.mapress.com/zt/article/view/zootaxa.1995.1.1'
    ],
    researchNotes: [
      'Taxonomy: GBIF Checklist Bank recognises Caridina typus H. Milne-Edwards, 1837 as an accepted species. Several historical combinations and varieties are recorded in its synonym list; aliases should be added only when verified against the current taxonomic record.',
      'South African range: the WRC guide reports C. typus from east-coast rivers as far south as the Keiskamma River. It describes this species as considerably larger and more robust than other Caridina species known in the region, but does not provide a dependable species-specific aquarium adult-size figure.',
      'Identification: the regional key separates C. typus by a smooth upper rostral margin and a deeply excavated carpus on the first pereiopod. This is specialist diagnostic information; common-name-only trade identification would be unreliable.',
      'Aquarium suitability: no species-specific ornamental trade, captive husbandry, minimum aquarium dimensions, feeding schedule or captive-breeding evidence was established. Keep as a research candidate only.',
      'Legal screen: no exact accepted-name match was found in the AA exclusion register or NEMBA List 9. Province-specific requirements for native invertebrate possession, collection, transport and trade remain unchecked.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  },
  {
    id: 'palaemon-capensis',
    commonName: 'Cape River Prawn',
    scientificName: 'Palaemon capensis',
    category: 'Crustaceans',
    subcategory: 'Other freshwater shrimp',
    waterTypes: ['Freshwater'],
    aliases: ['Cape Blackwater Shrimp'],
    summary: 'An endemic South African prawn found in coastal rivers of the southern Cape. Adults use freshwater, but larval development requires brackish water.',
    caution: 'Research candidate only; not verified for aquarium stocking advice or ordinary home keeping. Keep under Freshwater for its adult river habitat, with the brackish larval requirement stated separately. Females migrate to estuarine water during the breeding season; a freshwater-only home aquarium should not be assumed to support completion of the life cycle. No dependable species-specific aquarium tank size, adult captive lifespan, routine trade presence or complete captive-breeding protocol was established. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/9GQZM',
    batch: 96,
    references: [
      'https://www.gbif.org/taxon/9GQZM',
      'https://copepedia.org/?id=T4013701',
      'https://www.wrc.org.za/wp-content/uploads/mdocs/TT-141-01.pdf'
    ],
    researchNotes: [
      'Taxonomy: GBIF Catalogue of Life recognises Palaemon capensis (De Man in Weber, 1897) as an accepted species. Leander capensis is the original combination. GBIF lists Cape Blackwater Shrimp as an English vernacular name; the WRC guide uses Cape River Prawn.',
      'Range: the WRC guide describes this endemic species in coastal rivers of the southern Cape, from the Palmiet River near Hermanus eastwards to the Keiskamma River.',
      'Water type and life cycle: adults inhabit freshwater, but the WRC guide reports that larval growth and development require brackish water. Females, particularly, migrate to estuarine waters in spring. The species therefore belongs in Freshwater for adult aquarium placement, with the brackish life-stage requirement made explicit; do not duplicate it under Brackish.',
      'Feeding: the WRC guide describes Palaemon capensis as an opportunistic omnivore. Do not assign a fixed aquarium feeding frequency without species-specific captive evidence.',
      'Sex differences: records cited by the WRC guide indicate females attain larger sizes than males. No reliable numerical sex-specific size range was established in this review.',
      'Aquarium suitability: the brackish larval stage complicates closed freshwater breeding. No reliable routine aquarium-trade presence, minimum tank dimensions or long-term captive husbandry protocol was found. Do not present it as a beginner shrimp or an easy freshwater breeding species.',
      'Legal screen: no exact accepted-name match was found in the AA exclusion register or NEMBA List 9. This does not establish permission to collect or keep a native wild specimen; provincial protection, collection, transport, sale and lawful sourcing remain unchecked.'
    ],
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice'
  }
];
