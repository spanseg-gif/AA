import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'South African home keeping, import, collection, possession, provincial movement, purchase, sale and lawful specimen provenance are NOT YET CHECKED. These are non-domestic alien freshwater crustaceans. NEMBA section 65 controls restricted activities involving alien species unless a valid section 66 exemption applies. The 2020 Notice 2 exemption is conditional on lawful pre-commencement presence or a later risk-assessed, authorised import entered in SANBI’s register. Absence from NEMBA List 9 is not legal clearance. Never release shrimp, offspring or aquarium water into natural waters.';

export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_102: CatalogueResearchCandidate[] = [
  {
    id: 'caridina-caerulea',
    commonName: 'Blue Leg Poso Shrimp',
    scientificName: 'Caridina caerulea von Rintelen & Cai, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Blue Morph Shrimp', 'Blue Poso Shrimp', 'Blue Leg Shrimp'],
    summary: 'A freshwater shrimp endemic to Lake Poso, Sulawesi, recognised by blue appendages and blue markings on the tail fan.',
    caution: 'A lake-endemic Sulawesi species with specialised, stable, warm and alkaline-water requirements. Do not treat the older trade label “Caridina ensifera blue” as a separate species or use colour alone to authenticate a specimen. Conservation status and legal specimen provenance require careful checking. ' + legal,
    sourceUrl: 'https://www.practicalfishkeeping.co.uk/fishkeeping-news/eight-new-shrimps-described-from-sulawesi/',
    batch: 102, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/6455124','https://www.azaqua.wordpress.com/caridina_caerulea/','https://www.practicalfishkeeping.co.uk/fishkeeping-news/eight-new-shrimps-described-from-sulawesi/','https://aquapiter.com/sites/default/files/57rbz343-452.pdf','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf'],
    researchNotes: [
      'The 2009 revision describes Caridina caerulea as a distinct Lake Poso endemic. Older aquarium labels used Caridina ensifera blue; do not create a second entry for that trade combination.',
      'It lives in Lake Poso among wood and rocks. Blue appendages, snout and tail-fan patches are useful recognition clues but do not authenticate captive stock by colour alone.',
      'Lake Poso species are not interchangeable with the Malili lake shrimp species. Keep the precise source lake in provenance notes.',
      'Lake Sulawesi shrimp are specialist animals; source-specific water conditions and ionic balance matter. Do not publish generic bee-shrimp parameters or beginner suitability from genus-level advice.',
      'The available material identifies this as a distinct freshwater lake species; captive breeding and South African captive-bred availability are not verified.',
      'Pre-add screen: no exact match for this accepted name or recorded trade synonym was identified in the AA exclusion register or NEMBA 2020 List 9. This is not legal clearance.',
      'GBIF and the current accessible sources did not provide a confirmed current IUCN category in this review; leave conservation category blank pending authoritative verification.'
    ]
  },
  {
    id: 'caridina-woltereckae',
    commonName: 'Sulawesi Harlequin Shrimp',
    scientificName: 'Caridina woltereckae Cai, Wowor & Choy, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Harlequin Shrimp', 'Towuti Harlequin Shrimp', 'Sulawesi Harlequin'],
    summary: 'A freshwater shrimp endemic to Lake Towuti, Sulawesi, with red-and-white striping and a hard-substrate habitat.',
    caution: 'Critically Endangered in the accessible GBIF/IUCN-linked record. Do not encourage wild collection. It resembles the sponge-associated Caridina spongicola, but the two are not interchangeable: C. woltereckae lives on hard substrate, while C. spongicola is an obligate freshwater-sponge associate and should not be merged into this entry. Captive-bred provenance must be independently documented. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/8VKH4',
    batch: 102, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/8VKH4','https://www.marinespecies.org/aphia.php?p=taxlist&tName=Caridina','https://www.practicalfishkeeping.co.uk/features/the-jewels-of-sulawesi','https://pmc.ncbi.nlm.nih.gov/articles/PMC2464681/','https://www.stiftung-artenschutz.de/en_US/projects/small-grants-programme/2023/atyids-shrimps/','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf'],
    researchNotes: [
      'GBIF accepts Caridina woltereckae Cai, Wowor & Choy, 2009 and identifies it as a Lake Towuti endemic; its accessible record displays Critically Endangered.',
      'The original description and field accounts distinguish it as a hard-substrate/rock dweller. Its red-and-white pattern can resemble C. spongicola.',
      'Caridina spongicola is a different, highly specialised species that lives exclusively in and on a freshwater sponge in a restricted part of Lake Towuti. Do not merge it with the Harlequin shrimp or imply it is a normal aquarium candidate.',
      'Practical Fishkeeping reports that Sulawesi harlequin shrimp are difficult to breed in captivity and produce relatively few offspring. Aquarium availability does not establish lawful or sustainable provenance.',
      'Keep as conservation-sensitive research only. No final tank size, complete parameter range or routine South African captive-bred availability is approved in this candidate.',
      'Pre-add screen: no exact match for the accepted name or recorded trade synonyms was identified in the AA exclusion register or NEMBA 2020 List 9. This is not legal clearance.',
      'Do not encourage wild collection. Legal home keeping and specimen provenance remain unchecked.'
    ]
  },
  {
    id: 'caridina-spinata',
    commonName: 'Red Goldflake Shrimp',
    scientificName: 'Caridina spinata von Rintelen & Cai, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Goldflake Shrimp', 'Yellow-cheek Shrimp', 'Yellow Cheek Sulawesi Shrimp'],
    summary: 'A freshwater shrimp endemic to Lake Towuti, Sulawesi, with variable red, orange and yellow markings and a hard-substrate habitat.',
    caution: 'This is a specialised lake-endemic shrimp, not a general-purpose freshwater community shrimp. Its natural habitat includes deeper rocky and woody substrates; maintain a stable, clean, warm and alkaline system only after species-specific water research. Do not encourage wild collection or assume a shop trade name proves identity. ' + legal,
    sourceUrl: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Red-Goldflake-Shrimp.pdf',
    batch: 102, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Red-Goldflake-Shrimp.pdf','https://www.practicalfishkeeping.co.uk/features/treasures-of-pirate-island','https://www.marinespecies.org/aphia.php?p=taxlist&tName=Caridina','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf'],
    researchNotes: [
      'The US Fish and Wildlife Service ecological risk screening identifies Caridina spinata as an accepted species.',
      'The species is endemic to Lake Towuti. The original revision records adults on hard substrate, commonly rocks, with adults preferring deeper water around 3–5 m.',
      'Lake temperatures in the Malili system are reported around 27–31°C. This is habitat context, not a complete aquarium care range; do not publish an invented pH, GH, KH or tank-size recommendation.',
      'Practical Fishkeeping describes variable deep-red, orange and yellow cross-stripe/dot colouration and notes its hard-substrate/wood-dwelling habits.',
      'Some trade references use Yellow-cheek or Goldflake for this species. Keep those as aliases only where the source explicitly identifies C. spinata; do not treat colour as definitive specimen identification.',
      'Pre-add screen: no exact match for the accepted name or recorded aliases was identified in the AA exclusion register or NEMBA 2020 List 9. This is not legal clearance.',
      'Captive breeding, current conservation category and South African captive-bred provenance were not confirmed in this review; keep legal and conservation status fields blank pending verification.'
    ]
  },
  {
    id: 'caridina-striata',
    commonName: 'Sulawesi Red Line Shrimp',
    scientificName: 'Caridina striata von Rintelen & Cai, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Red Line Shrimp', 'Red Stripe Shrimp', 'Matano Red-line Shrimp', 'Red Line Bee Shrimp'],
    summary: 'A freshwater shrimp from the Malili lake system of Sulawesi, recognised by red-and-white striping and pale feeding appendages.',
    caution: 'The accessible GBIF record lists this species as Critically Endangered. Do not encourage wild collection. It is a specialist lake shrimp, and trade specimens should not be assumed to be exact species matches from a red-striped appearance alone. Captive-bred provenance must be documented. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/8VKFT',
    batch: 102, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/8VKFT','https://www.practicalfishkeeping.co.uk/fishkeeping-news/eight-new-shrimps-described-from-sulawesi/','https://www.practicalfishkeeping.co.uk/features/treasures-of-pirate-island','https://www.stiftung-artenschutz.de/en_US/projects/small-grants-programme/2023/atyids-shrimps/','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf'],
    researchNotes: [
      'GBIF accepts Caridina striata von Rintelen & Cai, 2009 and its accessible record identifies it as Critically Endangered.',
      'The 2009 revision and Practical Fishkeeping describe it from Lake Towuti and Lake Mahalona in the Malili system, living among rocks and hard substrates.',
      'Its red body, white stripes/spots and pale feeding appendages distinguish the described appearance, but pattern similarity with C. spongicola means photographs or trade labels alone are not sufficient for exact identification.',
      'The species is reported to reproduce entirely in freshwater, with offspring immediately benthic. This differs from the brackish larval development of some other shrimp species.',
      'Sulawesi lake shrimp are conservation-sensitive. Do not recommend wild-caught animals; captive-bred provenance and successful sustainable captive breeding need verification.',
      'Pre-add screen: no exact match for the accepted name or recorded aliases was identified in the AA exclusion register or NEMBA 2020 List 9. This is not legal clearance.',
      'No final aquarium temperature, pH, GH, KH, minimum tank size or compatibility recommendation is approved in this candidate.'
    ]
  },
  {
    id: 'caridina-parvula',
    commonName: 'Sulawesi Dwarf Shrimp',
    scientificName: 'Caridina parvula von Rintelen & Cai, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Parvula Shrimp'],
    summary: 'A very small freshwater shrimp described from the Malili lake system of Sulawesi, found among rocks in Lake Towuti and Lake Matano.',
    caution: 'Conservation-sensitive Sulawesi lake endemic. A Key Biodiversity Areas assessment reports Endangered status for the Matano population. Do not encourage wild collection or assume that a small shrimp is suitable for a nano community tank; its specialised habitat and conservation status take priority over size. Captive-bred provenance must be verified. ' + legal,
    sourceUrl: 'https://www.keybiodiversityareas.org/en/site/factsheet/16384/assessment',
    batch: 102, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.keybiodiversityareas.org/en/site/factsheet/16384/assessment','https://www.stiftung-artenschutz.de/en_US/projects/small-grants-programme/2023/atyids-shrimps/','https://www.practicalfishkeeping.co.uk/fishkeeping-news/eight-new-shrimps-described-from-sulawesi/','https://aquapiter.com/sites/default/files/57rbz343-452.pdf','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf'],
    researchNotes: [
      'Caridina parvula was described in the 2009 systematic revision of Sulawesi lake Caridina.',
      'The type locality is Lake Towuti; the original revision also records it in Lake Matano and associated waterways, on rocks.',
      'Practical Fishkeeping describes a light red body that may appear blue under stress, with faint pale transverse bands. Stress colour change is not a separate colour morph.',
      'The Key Biodiversity Areas assessment lists C. parvula as Endangered (2019) for the Matano KBA. Preserve the year and assessment context; do not claim a newly verified global IUCN assessment.',
      'A conservation project lists C. parvula among threatened Malili lake shrimps affected by invasive fish, altered water levels, algal blooms and sedimentation.',
      'Pre-add screen: no exact match for the accepted name or recorded aliases was identified in the AA exclusion register or NEMBA 2020 List 9. This is not legal clearance.',
      'No species-specific complete aquarium care range or South African captive-bred availability is established; keep as research-only.'
    ]
  }
];
