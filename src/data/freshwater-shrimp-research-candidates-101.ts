import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = "South African home keeping, import, collection, possession, provincial movement, purchase, sale and lawful specimen provenance are NOT YET CHECKED. These are non-domestic alien freshwater crustaceans. NEMBA section 65 controls restricted activities involving alien species unless a valid section 66 exemption applies. The 2020 Notice 2 exemption is conditional on lawful pre-commencement presence or a later risk-assessed, authorised import entered in SANBI’s register. Absence from NEMBA List 9 is not legal clearance. Never release shrimp, offspring or aquarium water into natural waters.";

export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_101: CatalogueResearchCandidate[] = [
  {
    id: 'caridina-multidentata',
    commonName: 'Amano Shrimp',
    scientificName: 'Caridina multidentata Stimpson, 1860',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Yamato Shrimp', 'Japanese Shrimp', 'Algae Shrimp', 'Caridina japonica'],
    summary: 'A freshwater East Asian atyid shrimp known for grazing algae and biofilm. Caridina japonica is an older synonym of the accepted name.',
    caution: 'Adults live in freshwater rivers, but the planktonic larval phase requires brackish or marine conditions, so a self-sustaining freshwater aquarium colony should not be promised. It is a grazer and omnivore, not a guaranteed cure for algae. Wild-caught sourcing is common in the trade; request lawful-source information. ' + legal,
    sourceUrl: 'https://www.fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Amano-Shrimp_EN.pdf',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.marinespecies.org/aphia.php?id=586329&p=taxdetails','https://www.gbif.org/taxon/8VKC6','https://www.practicalfishkeeping.co.uk/features/articles/amano-shrimp-spineless-heroes','https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Clean-shrimp.pdf#page=2','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'WoRMS and GBIF accept Caridina multidentata Stimpson, 1860. Caridina japonica De Man, 1892 is a synonym and is retained as a searchable alias, not a separate species record.',
      'Native range includes Japan and Taiwan; adult habitat is freshwater rivers. Do not confuse adult freshwater habitat with the larval life cycle.',
      'Fluval gives a broad captive reference range of 20–27°C, pH 6.5–7.5 and 3–18 dH, and a maximum length around 5 cm. Treat these as a source-specific starting range, not a final multi-source consensus profile.',
      'It grazes algae and biofilm and accepts small prepared, frozen and vegetable foods. Avoid claiming that it will eliminate hair algae in every aquarium.',
      'Larvae require brackish/marine rearing conditions; routine freshwater-only breeding is not expected.',
      'Pre-add screen: no exact match for the accepted name or recorded synonym in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'South African alien-species controls under NEMBA section 65 and the conditional section 66 / 2020 Notice 2 exemptions require a separate specimen-provenance and permit check. Home-keeping status is not verified; leave the legal-status field blank.'
    ]
  },
  {
    id: 'atyopsis-moluccensis',
    commonName: 'Bamboo Shrimp',
    scientificName: 'Atyopsis moluccensis (De Haan, 1849)',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Fan Shrimp', 'Flower Shrimp', 'Wood Shrimp', 'Asian Fan Shrimp', 'Asian Filter Shrimp'],
    summary: 'A Southeast Asian freshwater filter-feeding shrimp that uses fan-like appendages to capture fine suspended food in flowing water.',
    caution: 'This is a specialised filter feeder, not a bottom-feeding scavenger or algae cleaner. It needs suitable current, a stable perch and regular access to fine suspended food; starvation can occur in clean tanks without targeted feeding. Adults use freshwater streams, while larval development involves brackish/marine conditions. ' + legal,
    sourceUrl: 'https://www.practicalfishkeeping.co.uk/features/fans-of-flow-keeping-bamboo-shrimp/',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/8VK2R','https://www.practicalfishkeeping.co.uk/features/fans-of-flow-keeping-bamboo-shrimp/','https://www.tropicalaquarium.co.za/threads/caresheet-bamboo-shrimp-atyopsis-moluccensis.28595/','https://www.aqueon.com/resources/care-guides/shrimp-freshwater','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'GBIF accepts Atyopsis moluccensis (De Haan, 1849); Atya moluccensis is the original combination. Fan, flower and wood shrimp are common names used for this species.',
      'Native to Southeast Asia and associated with flowing streams and rivers; adults cling to rocks, wood or other stable surfaces in current.',
      'Practical Fishkeeping reports adults usually up to about 8 cm, 23–29°C, pH 6.5–7.5 and hardness around 6–15°H. A South African hobby care sheet reports larger maxima and a cooler range; size and temperature need reconciliation before a complete profile is published.',
      'Filter-feeding fans capture fine suspended particles. Target-feed powdered foods or fine suspended foods into the current; do not rely on ordinary sinking pellets or algae grazing.',
      'Do not transfer a generic filter-shrimp care sheet to Atya gabonensis; they are separate genera and species.',
      'Pre-add screen: no exact match for the accepted name or recorded synonyms in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'NEMBA section 65 / section 66 Notice 2 provenance and permit checks remain outstanding. South African home-keeping status is not verified; leave the legal-status field blank.'
    ]
  },
  {
    id: 'atya-gabonensis',
    commonName: 'Vampire Shrimp',
    scientificName: 'Atya gabonensis Giebel, 1875',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['African Fan Shrimp', 'African Filter Shrimp', 'African Giant Filter Shrimp', 'Viper Shrimp', 'Blue Rhino Shrimp', 'Gabon Shrimp', 'Cameroon Fan Shrimp'],
    summary: 'A large West African freshwater filter-feeding shrimp that catches suspended food with fan-like appendages.',
    caution: 'Requires a well-oxygenated, flowing freshwater aquarium with a secure shelter and deliberate feeding of fine suspended foods. It does not graze algae like Amano or Neocaridina shrimp; starvation is a recognised husbandry risk. Larval development requires brackish or marine conditions, so easy freshwater breeding must not be implied. ' + legal,
    sourceUrl: 'https://www.fws.gov/species/african-fan-shrimp-atya-gabonensis',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.marinespecies.org/aphia.php?id=240816&p=taxdetails','https://www.gbif.org/taxon/8V6XS','https://www.fws.gov/species/african-fan-shrimp-atya-gabonensis','https://www.tropicalaquarium.co.za/threads/care-sheet-vampire-shrimp-atya-gabonensis.34080/','https://wetwebmedia.com/FWSubWebIndex/Atya%20and%20rel.ShrimpF.htm','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'WoRMS accepts Atya gabonensis Giebel, 1875 as a recent freshwater species. Atya sculptata and Euatya sculptilis are listed synonyms; do not create separate records for them.',
      'African fan shrimp, African filter shrimp and vampire shrimp are documented common names for this species.',
      'Native to West/Central African freshwater systems. Species-specific aquarium evidence is thinner than for Amano and bamboo shrimp; no final minimum tank dimensions or parameter consensus is approved in this candidate.',
      'It is a filter feeder. Provide a current-facing perch and supplemental fine food; do not assume tank detritus or algae will provide enough nutrition.',
      'Captive reproduction is difficult because larval development uses brackish or marine water before juveniles return to freshwater.',
      'Pre-add screen: no exact match for the accepted name or recorded synonyms in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'NEMBA section 65 / section 66 Notice 2 provenance and permit checks remain outstanding. South African home-keeping status is not verified; leave the legal-status field blank.'
    ]
  },
  {
    id: 'palaemon-paludosus',
    commonName: 'Eastern Grass Shrimp',
    scientificName: 'Palaemon paludosus (Gibbes, 1850)',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Florida Ghost Shrimp', 'Ghost Shrimp', 'Glass Shrimp', 'Glass Prawn', 'Eastern Grass Shrimp', 'Palaemonetes paludosus', 'Hippolyte paludosa'],
    summary: 'A small translucent North American freshwater shrimp. The exact species identity matters because “ghost shrimp” is a broad trade name used for several similar shrimp.',
    caution: 'Do not treat every shop-labelled “ghost shrimp” as this species. Palaemon paludosus is a current combination; Palaemonetes paludosus is a former combination/synonym. It tolerates some brackish water and can complete its life cycle there, but its normal habitat is freshwater. ' + legal,
    sourceUrl: 'https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=1207',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=338208','https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=1207','https://www.aqueon.com/resources/care-guides/shrimp-freshwater','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'NCBI Taxonomy recognises Palaemon paludosus (Gibbes, 1850) as the current name and Palaemonetes paludosus as a homotypic synonym. The synonym is retained for search only.',
      'USGS identifies Florida Ghost Shrimp and Eastern Grass Shrimp among the common names, but “ghost shrimp” is also applied to other Palaemonidae in trade. Verify diagnostic characters before assigning this profile to a specimen.',
      'USGS reports primarily freshwater low-gradient habitats and tolerance of brackish salinity from 0–10 ppt; laboratory survival at higher salinity does not establish a normal marine water type.',
      'Omnivorous nocturnal feeder consuming algae, aquatic insects and plant/animal detritus. Exact captive feeding frequency and long-term aquarium lifespan need further species-specific evidence.',
      'The USGS account documents a free-swimming larval stage and a short annual life cycle in some populations; do not assume it behaves like Neocaridina.',
      'Pre-add screen: no exact match for the accepted name or recorded combinations in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'NEMBA section 65 / section 66 Notice 2 provenance and permit checks remain outstanding. South African home-keeping status is not verified; leave the legal-status field blank.'
    ]
  },
  {
    id: 'caridina-babaulti',
    commonName: 'Green Babaulti Shrimp',
    scientificName: 'Caridina cf. babaulti Bouvier, 1918 (aquarium stock identity to verify)',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Babaulti Shrimp', 'Green Dwarf Shrimp', 'Green Babaulti'],
    summary: 'A green-patterned Indian freshwater Caridina trade shrimp. The “cf.” designation is retained because commercial stock identification and colour-line naming are not always consistent.',
    caution: 'Do not confuse Green Babaulti with green Neocaridina colour lines or assume every shrimp sold as “Babaulti” is the same species. Retail sources disagree about adding aquarium salt or maintaining low brackish conditions; natural water type remains Freshwater, and no brackish classification is assigned from that hobby advice. ' + legal,
    sourceUrl: 'https://www.aqua-imports.com/product/green-babaulti-shrimp/',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.marinespecies.org/aphia.php?p=taxlist&tName=Caridina','https://www.azaqua.nl/en/shrimps/caridina-cf-babaulti-green','https://www.aqua-imports.com/product/green-babaulti-shrimp/','https://www.tfhmagazine.com/articles/freshwater/dwarf-freshwater-shrimps','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'WoRMS lists Caridina babaulti Bouvier, 1918 as an accepted species. Aquarium sellers commonly use Caridina cf. babaulti for the green trade form; retain the provisional “cf.” until specimen-level identity is established.',
      'Trade references describe the green form as originating in freshwater habitats in India. The green colour is not evidence of a separate species.',
      'Sources give different captive ranges: one specialist retailer reports pH 6.5–8, GH 4–14 and 24–28°C; another suggests aquarium salt or light brackish conditions. This conflict is unresolved and must not be converted into a published consensus range.',
      'Like other dwarf shrimp it grazes microscopic food and biofilm; exact captive diet, adult size, lifespan and breeding protocol require more reliable species-specific sources.',
      'Pre-add screen: no exact match for the accepted name or recorded trade synonym in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'NEMBA section 65 / section 66 Notice 2 provenance and permit checks remain outstanding. South African home-keeping status is not verified; leave the legal-status field blank.'
    ]
  },
  {
    id: 'caridina-dennerli',
    commonName: 'Sulawesi Cardinal Shrimp',
    scientificName: 'Caridina dennerli von Rintelen & Cai, 2009',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Cardinal Shrimp', 'White Glove Shrimp', 'Matano Blue Dot Shrimp', 'White Socks Shrimp'],
    summary: 'A freshwater shrimp endemic to Lake Matano, Sulawesi, Indonesia. It is a critically endangered specialist with a narrow natural habitat and unusually warm, alkaline lake conditions.',
    caution: 'Conservation warning: IUCN assessed this species as Critically Endangered and possibly extinct in the wild in 2018, but later field surveys reported surviving wild populations in 2024–2026. Do not call it extinct. Wild collection should not be encouraged; any captive stock would need independently verifiable captive-bred provenance. It is highly specialised and not a beginner shrimp. ' + legal,
    sourceUrl: 'https://www.gbif.org/taxon/8VK6F',
    batch: 101, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/8VK6F','https://www.stiftung-artenschutz.de/en_US/projects/small-grants-programme/2023/atyids-shrimps/','https://sulawesikeepers.org/wp-content/uploads/2025/12/Sulawesi-Keepers-Annual-Report-2024.pdf#page=13','https://tarsiusindonesia.com/artikel-5/','https://www.practicalfishkeeping.co.uk/features/the-jewels-of-sulawesi','https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf#page=73'],
    researchNotes: [
      'GBIF accepts Caridina dennerli von Rintelen & Cai, 2009. It is a valid extant species, not an extinct taxon.',
      'The 2018 IUCN assessment classified it as Critically Endangered and Possibly Extinct in the Wild because surveys in 2017–2018 failed to find it at several formerly abundant sites.',
      'Subsequent evidence changes the extinction question: Sulawesi Keepers reported surviving individuals in 2024, and a 2025–2026 field survey by TARSIUS reported detections in 12 of 24 Lake Matano localities. The species remains critically threatened.',
      'Native only to Lake Matano, Sulawesi. Lake water is unusually warm and alkaline; Practical Fishkeeping reports temperatures above 27°C and pH around 8.5. Do not copy ordinary bee-shrimp soft-acidic parameters.',
      'Keep this as a conservation-sensitive research candidate only. Do not recommend wild-caught stock. Captive-bred origin, captive breeding success and any South African captive availability have not been verified.',
      'Pre-add screen: no exact match for the accepted name or recorded synonyms in NEMBA 2020 List 9 or the AA exclusion register. A negative List 9 match is not blanket permission.',
      'NEMBA section 65 / section 66 Notice 2 provenance and permit checks remain outstanding. South African home-keeping status is not verified; leave the legal-status field blank.'
    ]
  }
];
