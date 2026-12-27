import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, collection, transport and invasive-species requirements have not been verified for this species. Confirm official requirements before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; one or two small measured feedings daily is a cautious starting point only.',
  'Juvenile feeding frequency: No verified juvenile schedule; offer appropriately sized small meals daily during growth and monitor condition.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol unless stated in the breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration established; offer modest portions consumed promptly.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten foods promptly and maintain stable water quality.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'research-incomplete', ...data });
const applied = (identity: string, size: string, habitat: string, water: string, setup: string, diet: string, behaviour: string, compatibility: string, breeding: string, feed: string[]) => [
  { section: '1. Fish identification', notes: [identity, habitat] },
  { section: '2. Physical characteristics', notes: [size, 'No sex-specific adult size difference is shown because a reliable species-specific difference has not been established.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'No unsupported minimum volume or footprint is invented.'] },
  { section: '4. Water parameters', notes: [water, 'Natural salinity records are not a captive salinity schedule; do not change salinity abruptly.'] },
  { section: '5. Substrate and aquarium layout', notes: [setup] },
  { section: '6. Feeding and nutrition', notes: [diet, ...feed] },
  { section: '7. Behaviour and temperament', notes: [behaviour] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breeding] },
  { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not established; maintain clean, stable, well-oxygenated water.'] },
  { section: '11. Special considerations', notes: [legalPending, 'No exact-identity image with a verified AA reuse licence has been cleared.'] },
  { section: '12. Overall care assessment', notes: ['Research-incomplete educational record. It is not a completed care profile or stocking approval.', compatibility] }
];

export const BRACKISH_FISH_RESEARCH_BATCH_09: Record<string, Draft> = {
  'gilchristella-aestuaria': profile('gilchristella-aestuaria', {
    reviewedOn: '2026-12-28',
    identification: 'Estuarine Roundherring — Gilchristella aestuaria (Gilchrist, 1913), family Ehiravidae. Also called Gilchrist’s Round Herring, Whitebait and Witaas. Southern African endemic; do not confuse with unrelated marine herrings.',
    adultSizeAndFootprint: 'Maximum recorded size is about 9–10 cm standard/total length depending on source and measurement basis. It is a shoaling midwater fish; any aquarium needs an elongated swimming footprint and a group-sized water volume. A validated home-aquarium minimum has not been found.',
    originAndHabitat: 'Southern African endemic from southern Mozambique through South African estuaries to the Orange Estuary. A strongly estuarine-dependent resident, abundant in many estuary types; also recorded in some isolated coastal freshwater lakes and lagoons. Marine captures do not mean it lives permanently at sea.',
    waterAndStability: 'Wild records span fresh to hypersaline conditions, including approximately 0–53 ppt in coastal waters; eggs and larvae also tolerate a broad range in field studies. These are ecological records, not an aquarium target. No reliable captive temperature, pH, GH, KH or long-term salinity schedule was verified.',
    flowOxygenSubstrate: 'Midwater shoaler associated with estuarine water columns. Provide a long, open swimming area, stable filtration and high oxygenation; avoid sharp décor and sudden salinity or temperature changes. Captive flow and substrate preferences remain unverified.',
    socialBehaviour: 'A shoaling species that occurs abundantly in estuaries. A dependable aquarium group number and captive conspecific behaviour have not been established; do not invent a minimum shoal size.',
    dietAndHealth: 'A planktonic feeder. Field studies record copepods, ostracods, mysids, amphipods, larval crustaceans, chironomid larvae and diatoms. Captive acceptance of prepared microfoods and a complete long-term diet need confirmation.',
    lifespanGrowthSourcing: 'Maturity can occur within roughly seven months at about 28 mm SL; maximum recorded size is around 9–10 cm. Captive lifespan, growth curve, ornamental trade availability and collection source remain unverified.',
    breeding: 'Breeding occurs in estuarine and some coastal fresh waters, often year-round with spring/summer peaks. Eggs are released into the water column in upper and middle estuary reaches; larval abundance peaks seasonally. A captive spawning and larval-rearing protocol was not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural ecology is well documented, but there is insufficient evidence for long-term captive maintenance, group size, food acceptance and aquarium footprint. It is a schooling estuarine research candidate, not approved community stock.' },
    southAfricaLegal: 'Native southern African distribution does not establish permission to collect, possess, transport or trade wild fish. Current provincial and national requirements remain unverified.',
    unresolved: ['Verify long-term captive salinity and temperature targets.', 'Establish a defensible aquarium footprint and group size.', 'Confirm captive acceptance of micro-pellets and frozen foods.', 'Research captive spawning, egg development and larval first foods.', 'Verify South African collection and possession permissions.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025) — Biology and ecology of the ubiquitous estuarine clupeid Gilchristella aestuaria, Journal of Fish Biology', url: 'https://pubmed.ncbi.nlm.nih.gov/40420494/' },
      { label: 'South African Institute for Aquatic Biodiversity — Smithiana Monograph No. 4, Estuarine Guild species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=256' },
      { label: 'FishBase — Gilchristella aestuaria', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=1556&lang=English' }
    ],
    appliedResearchNotes: applied('Gilchristella aestuaria', 'Maximum about 9–10 cm; source measurement basis varies.', 'Southern African estuarine-dependent shoaler; some isolated coastal freshwater lakes and lagoons also support populations.', 'Wild salinity records are broad; no captive numeric target or temperature/pH/hardness profile verified.', 'Long open midwater swimming area, stable filtration and strong oxygenation; aquarium footprint unresolved.', 'Wild plankton diet includes copepods, ostracods, mysids, amphipods, larval crustaceans, chironomid larvae and diatoms.', 'Shoaling in the wild; aquarium group size and captive social behaviour unverified.', 'Not assessed; long-term captive care and feeding evidence is insufficient.', 'Wild spawning in estuarine and some coastal fresh waters; eggs in water column; seasonal larval peaks. Captive protocol unknown.', feeding('appropriately sized planktonic foods and small invertebrates; prepared microfood acceptance needs confirmation', 'Midwater feeder; distribute small foods through the water column and observe intake.', 'Use a species-focused group; do not mix with larger predatory fish or rely on competitive feeding access.'))
  }),
  'atherina-breviceps': profile('atherina-breviceps', {
    reviewedOn: '2026-12-28',
    identification: 'Cape Silverside — Atherina breviceps Valenciennes, 1835, family Atherinidae. Also called Kaapse Spierinkie. Southern African endemic; a small translucent schooling silverside.',
    adultSizeAndFootprint: 'Maximum recorded size is about 11 cm standard length. It is an active shoaler; plan for a long, open swimming footprint rather than a deep, cluttered aquarium. A validated captive minimum volume is not established.',
    originAndHabitat: 'Southern African coast from Namibia to northern KwaZulu-Natal. Primary habitat is estuaries, especially lower and middle reaches, but populations also occur in sheltered marine bays and some coastal freshwater lakes. Breeding populations occur in all three environments.',
    waterAndStability: 'Wild coastal records span approximately 0–42 ppt. This broad range reflects natural populations and does not define a universal aquarium SG. No reliable captive temperature, pH, GH, KH or TDS target was verified.',
    flowOxygenSubstrate: 'Pelagic shoaler associated with submerged aquatic plants in estuaries and sheltered coastal water. Provide a long open swimming area, high oxygenation, secure cover and stable water; avoid abrupt salinity shifts.',
    socialBehaviour: 'Forms schools along the coast and in estuaries, especially during spring. Aquarium group size and conspecific behaviour under confinement have not been quantified.',
    dietAndHealth: 'Small individuals consume phytoplankton and rotifers; larger fish feed mainly on crustaceans, especially amphipods, from the water column and bottom. Captive food acceptance and full nutritional balance remain unverified.',
    lifespanGrowthSourcing: 'Maximum recorded size is approximately 11 cm SL. Maturity is reported at about eight months and 40 mm SL. Captive lifespan and ornamental trade suitability are not established.',
    breeding: 'Breeds mainly in spring and summer, with a September–January peak in southern African populations. Eggs attach to submerged plants and objects by chorionic filaments. Captive incubation and fry-rearing schedules remain unverified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Its estuarine and schooling ecology is well supported, but aquarium husbandry, group size, food acceptance and long-term salinity needs are not sufficiently established.' },
    southAfricaLegal: 'South African native range does not grant collection permission. Current collection, possession, transport and trade requirements must be checked with the relevant authorities.',
    unresolved: ['Verify captive salinity and temperature targets by collection locality.', 'Establish aquarium footprint and group size.', 'Confirm acceptance of frozen and prepared foods.', 'Research captive egg incubation and fry feeding.', 'Verify South African collection permissions.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Smithiana Monograph No. 4 (2025) — Atherina breviceps species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=257' },
      { label: 'Whitfield et al. — Life cycles and challenges for fish species that breed in South African estuaries', url: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jfb.15618' },
      { label: 'FishBase — Atherina breviceps', url: 'https://fishbase.org/summary/1301' },
      { label: 'South African estuary study — River flow, zooplankton and dominant zooplanktivorous fish dynamics', url: 'https://pubmed.ncbi.nlm.nih.gov/29696653/' }
    ],
    appliedResearchNotes: applied('Atherina breviceps', 'Maximum about 11 cm SL.', 'Estuary-associated southern African endemic; also has marine-bay and coastal freshwater-lake populations.', 'Wild salinity range 0–42 ppt; no captive SG, temperature, pH or hardness target verified.', 'Long open swimming area, submerged plant margins, strong oxygenation and secure cover.', 'Small fish take phytoplankton/rotifers; larger fish consume amphipods and other crustaceans.', 'Active schooling fish; captive shoal number unknown.', 'Not assessed; captive care and feeding evidence remains incomplete.', 'Wild eggs attach to submerged plants/objects; spring-summer breeding peak. Captive fry protocol unknown.', feeding('small planktonic foods for juveniles and appropriately sized crustaceans for larger fish; prepared-food acceptance unverified', 'Feed small foods in the water column and observe whether fish also take food from the bottom.', 'Keep with similarly sized, non-predatory species only if water needs and feeding access are proven; no community list is approved.'))
  }),
  'ambassis-ambassis': profile('ambassis-ambassis', {
    reviewedOn: '2026-12-28',
    identification: 'Commerson’s Glassy — Ambassis ambassis (Lacepède, 1802), family Ambassidae. Also called Longspine Glassy. Use the scientific name to distinguish it from other glassies and perchlets.',
    adultSizeAndFootprint: 'Maximum published size is about 15 cm standard length. It is a midwater/demersal estuarine glassfish; no verified aquarium minimum footprint or captive growth curve was found.',
    originAndHabitat: 'Western Indian Ocean, including subtropical eastern South Africa north to Kenya and western Indian Ocean islands. A resident estuarine species, commonly recorded in low-salinity estuary reaches; broad records include freshwater, brackish and marine environments.',
    waterAndStability: 'Field literature reports a broad temperature tolerance around 17–32°C and salinity records around 2–35 ppt, while distribution in some estuaries is concentrated below 10. These are field observations, not a captive target. No validated aquarium pH, GH, KH or TDS range found.',
    flowOxygenSubstrate: 'Provide open swimming space, stable filtration, oxygenation and sheltered margins. Species-specific current, substrate and minimum aquarium dimensions remain unresolved.',
    socialBehaviour: 'Field studies describe an estuarine resident; dependable aquarium schooling, territoriality and group-size requirements are not established.',
    dietAndHealth: 'Field studies report planktonic crustaceans, insects, fish fry and larvae; it can be piscivorous. Feed size and captive prepared-food acceptance are unknown. Small tankmates may be prey.',
    lifespanGrowthSourcing: 'Maximum about 15 cm SL. Captive lifespan, growth and ornamental trade availability remain unverified.',
    breeding: 'Described as a resident estuarine species breeding under estuarine conditions. Species-specific captive spawning, eggs, larvae and parental care have not been established.',
    communitySuitability: { verdict: 'No', reason: 'A relatively large glassfish with documented fish-fry predation and poorly established captive husbandry. Do not recommend for small community aquariums or with small fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive water parameters and salinity needs.', 'Establish minimum footprint and group behaviour.', 'Confirm prepared-food acceptance and feeding schedule.', 'Research captive spawning and larval development.', 'Verify South African trade/import status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase — Ambassis ambassis', url: 'https://www.fishbase.org/summary/Ambassis-ambassis.html' },
      { label: 'Temporal and spatial dietary dynamics of Ambassis ambassis in the St Lucia estuarine system', url: 'https://www.scielo.org.za/scielo.php?pid=S1816-79502015000100006&script=sci_arttext' },
      { label: 'Martin & Blaber (1983) — The feeding ecology of Ambassidae in Natal estuaries', url: 'https://journals.co.za/doi/10.10520/AJA00445096_2219' }
    ],
    appliedResearchNotes: applied('Ambassis ambassis', 'Maximum about 15 cm SL.', 'Resident estuarine fish, especially low-salinity estuary reaches; broad freshwater/brackish/marine records.', 'Field values around 17–32°C and 2–35 ppt are not captive targets; pH/hardness unknown.', 'Open swimming area, oxygenated filtration and sheltered margins; footprint unknown.', 'Wild diet includes planktonic crustaceans, insects, fish fry and larvae; piscivory is documented.', 'Captive social and group behaviour not established.', 'No for routine community aquariums; small fish may be prey.', 'Wild estuarine breeding is reported; captive eggs, larvae and parental care unknown.', feeding('small crustaceans and other suitably sized meaty foods; captive prepared-food acceptance unknown', 'Offer appropriately sized foods in the water column and observe feeding response.', 'Small fish and fry are at risk; do not treat as a safe community glassfish.'))
  }),
  'lucania-parva': profile('lucania-parva', {
    reviewedOn: '2026-12-28',
    identification: 'Rainwater Killifish — Lucania parva (Baird & Girard, 1855), family Fundulidae. A small North American killifish; do not confuse with the freshwater Bluefin Killifish Lucania goodei.',
    adultSizeAndFootprint: 'Maximum reported size is about 7 cm total length; many populations are smaller. A specialist source notes that a pair or small group can be maintained in a 60 × 30 cm base, but aquarium difficulty is reported and this is not a universal minimum.',
    originAndHabitat: 'Western Atlantic coast from Massachusetts and the northern Gulf of Mexico to Florida and northeastern Mexico. Common in salt marshes, bays, lagoons, mangroves and brackish coastal streams; also enters freshwater and may move into fresh water to breed.',
    waterAndStability: 'Naturally euryhaline, with freshwater, brackish and marine records. It generally prefers brackish conditions, but no universal captive SG schedule or reliable species-specific temperature/pH/hardness set was established.',
    flowOxygenSubstrate: 'Quiet, shallow, vegetated water near marsh edges and mangroves. Provide dense fine-leaved vegetation, calm margins, secure cover and a tight lid; exact filtration and current requirements remain unknown.',
    socialBehaviour: 'Usually swims just below the surface in vegetated quiet water. Aquarium group behaviour and sex ratio need confirmation; the species is reported as difficult to maintain in aquariums.',
    dietAndHealth: 'Wild diet includes larval crustaceans, copepods, mosquito larvae, small worms and molluscs. A small live/frozen invertebrate diet is a cautious trial; prepared-food acceptance must be confirmed.',
    lifespanGrowthSourcing: 'Maximum about 7 cm TL. Captive lifespan and growth curve remain uncertain. It is not a seasonal killifish; do not infer care from annual killifish.',
    breeding: 'May normally spawn in freshwater, with eggs laid near aquatic plants or algae. One ecological account reports hatching in about six days at 75°F; this is not a verified universal captive incubation schedule.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small but reportedly difficult-to-maintain killifish with a specialist brackish/vegetated habitat. Consider only a species-focused setup after confirming local stock identity and captive water needs.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify current captive temperature, pH, hardness and SG guidance.', 'Confirm group size, sex ratio and aggression.', 'Verify first foods and prepared-food acceptance.', 'Confirm egg incubation and fry rearing under captive conditions.', 'Verify South African import and possession status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Lucania parva', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Lucania&SpeciesName=parva&print=&sps=' },
      { label: 'NatureServe Explorer — Lucania parva', url: 'https://explorer.natureserve.org/Taxon/ELEMENT_GLOBAL.2.105897/Lucania_parva' },
      { label: 'Outdoor Alabama — Rainwater Killifish', url: 'https://outdooralabama.com/topminnow/rainwater-killifish' },
      { label: 'Seriously Fish — Lucania parva', url: 'https://www.seriouslyfish.com/species/lucania-parva' }
    ],
    appliedResearchNotes: applied('Lucania parva', 'Maximum about 7 cm TL.', 'Coastal salt marshes, bays, lagoons and mangroves; enters freshwater and may move there to breed.', 'Euryhaline; prefers brackish in many locations but no captive SG target verified.', 'Quiet shallow margins with dense fine-leaved vegetation and secure lid.', 'Wild invertivore: copepods, larval crustaceans, mosquito larvae, worms and molluscs.', 'Surface-oriented; captive group and sex-ratio requirements unresolved.', 'Conditional only for a species-focused setup; reported difficult in aquariums.', 'Eggs near aquatic plants/algae; freshwater spawning reported; one source gives about six days at 75°F, not a universal captive protocol.', feeding('small live/frozen crustaceans, insect larvae and other small invertebrates; dry-food acceptance unverified', 'Offer small foods near the surface and observe whether individuals feed.', 'Do not combine with larger predators or fast competitors; confirm feeding access before any mixed setup.'))
  }),
  'fundulus-heteroclitus': profile('fundulus-heteroclitus', {
    reviewedOn: '2026-12-28',
    identification: 'Mummichog — Fundulus heteroclitus (Linnaeus, 1766), family Fundulidae. Also called Mud Minnow or Banded Killifish in some regional usage; preserve the accepted scientific name to avoid confusion with other Fundulus species.',
    adultSizeAndFootprint: 'Maximum reported size is about 13–15 cm total length. It is an active marsh fish; no verified aquarium minimum footprint was established. A long, secure aquarium with shallow vegetated margins is more appropriate than a small community tank.',
    originAndHabitat: 'Western North Atlantic, from eastern Canada through the Atlantic coast of the United States to Florida. Resident in salt marshes, tidal creeks and estuaries, occasionally entering nearby freshwater.',
    waterAndStability: 'Naturally occupies fresh, brackish and marine waters, particularly salt marshes. Do not infer a captive salinity schedule from broad tolerance. Species-specific home-aquarium temperature, pH, GH, KH and TDS targets need confirmation.',
    flowOxygenSubstrate: 'Shallow marsh flats and tidal creeks with abundant submerged/emergent vegetation and muddy margins. Provide a long planted setup, shallow refuges and a secure cover; adults can leave water briefly and may breathe air when exposed.',
    socialBehaviour: 'Resident intertidal fish with homing behaviour. Captive aggression, group size and sex ratio need species-specific verification; it is not a default peaceful community fish.',
    dietAndHealth: 'Wild invertivore/omnivore feeding at surface, midwater and bottom. Diet includes small crustaceans, polychaetes, insect larvae, algae and detritus. Captive food acceptance and nutritional balance remain unverified.',
    lifespanGrowthSourcing: 'Maximum reported size about 13–15 cm TL; a maximum age around four years is reported in some records. Captive lifespan and aquarium growth remain uncertain.',
    breeding: 'Spawns repeatedly through spring and summer or early autumn. Eggs may be deposited in high-tide vegetation or shells and can undergo aerial incubation before tidal inundation; details vary among populations. A captive breeding setup must not be copied from generic killifish guidance.',
    communitySuitability: { verdict: 'No', reason: 'A larger, active salt-marsh resident with unusual intertidal and egg-incubation biology; aquarium difficulty is reported and it is not supported as routine community stock.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive water targets and long-term salinity.', 'Establish tank footprint and group/sex ratio.', 'Confirm captive diet and feeding schedule.', 'Research population-specific spawning and aerial egg incubation.', 'Verify South African import and possession status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Fundulus heteroclitus', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=124&genusname=Fundulus&speciesname=heteroclitus' },
      { label: 'NatureServe Explorer — Fundulus heteroclitus', url: 'https://explorer.natureserve.org/Taxon/ELEMENT_GLOBAL.2.102998/Fundulus_heteroclitus' },
      { label: 'US Fish and Wildlife Service — Ecological Risk Screening Summary: Mummichog', url: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Mummichog.pdf' }
    ],
    appliedResearchNotes: applied('Fundulus heteroclitus', 'Maximum about 13–15 cm TL.', 'Resident of salt marshes, tidal creeks and estuaries; sometimes enters nearby freshwater.', 'Natural fresh/brackish/marine records; no captive salinity or numeric water targets verified.', 'Long, secure, vegetated marsh-style aquarium with shallow margins and cover.', 'Wild invertivore/omnivore: crustaceans, polychaetes, insect larvae, algae and detritus.', 'Resident intertidal fish; captive group and sex behaviour need verification.', 'No for routine community stocking; specialised intertidal biology and reported aquarium difficulty.', 'Repeated seasonal spawning; eggs may incubate aerially in high-tide vegetation or shells before inundation.', feeding('small crustaceans, insect larvae, worms and suitable vegetable matter; prepared food acceptance needs confirmation', 'Offer foods at surface, midwater and near bottom while observing natural feeding level.', 'Not approved for community use; avoid small tankmates and ensure individual access to food.'))
  }),
  'trinectes-maculatus': profile('trinectes-maculatus', {
    reviewedOn: '2026-12-28',
    identification: 'Hogchoker — Trinectes maculatus (Bloch & Schneider, 1801), family Achiridae. A small right-eyed flatfish/sole, sometimes incorrectly marketed as a freshwater flounder.',
    adultSizeAndFootprint: 'Maximum published size is about 20 cm total length; many individuals are reported around 6–15 cm. It is a benthic fish needing a broad soft-bottom footprint; no validated captive minimum volume is available.',
    originAndHabitat: 'Western Central Atlantic from Massachusetts to Florida, throughout the Gulf of Mexico and to Panama. Adults occur in coastal waters and estuaries, enter freshwater far upstream, and migrate downstream to spawn.',
    waterAndStability: 'Natural records include freshwater, brackish and marine environments. Broad euryhalinity does not define a universal captive salinity. No reliable species-specific captive temperature, pH, GH, KH or TDS target was verified.',
    flowOxygenSubstrate: 'Demersal over sand, silt and mud in bays and estuaries. Provide a soft, smooth substrate with open floor area and stable, well-filtered water; avoid sharp gravel that can damage the underside.',
    socialBehaviour: 'A bottom-dwelling flatfish; captive social behaviour and group requirements are not established. Do not assume it is suitable for a mixed community because it is sometimes sold as a freshwater flounder.',
    dietAndHealth: 'Wild diet includes amphipods, clam siphons and nereid worms. It is a benthic invertebrate feeder; prepared-food acceptance and a complete captive diet remain unverified.',
    lifespanGrowthSourcing: 'Maximum about 20 cm TL; maximum reported age about seven years. Captive lifespan and growth rate remain unknown.',
    breeding: 'Spawning occurs in estuaries during spring in some populations; one study reports spawning at 10–16 ppt and about 20°C. Larvae move upstream after hatching. These are study conditions, not a captive breeding recipe.',
    communitySuitability: { verdict: 'No', reason: 'A benthic coastal/estuarine flatfish with poorly established captive husbandry and a specialised soft-substrate feeding niche. Do not list as a routine freshwater community fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify long-term captive salinity and temperature.', 'Establish minimum bottom footprint and substrate depth.', 'Confirm live/frozen food acceptance and feeding schedule.', 'Research captive spawning and larval migration needs.', 'Verify import/possession status and sourcing.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Trinectes maculatus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=528&genusname=Trinectes&speciesname=maculatus' },
      { label: 'Texas A&M University — Hogchoker species account', url: 'https://txmarspecies.tamug.edu/fishdetails.cfm?scinameID=Trinectes+maculatus' },
      { label: 'Hudson River Park — Fishes of the Hudson River Estuary, Hogchoker', url: 'https://hudsonriverpark.org/app/uploads/2021/01/Bain-M.B.-Meixler-M.S.-and-Eckerlin-G.E.-2006.pdf#page=58' }
    ],
    appliedResearchNotes: applied('Trinectes maculatus', 'Maximum about 20 cm TL; commonly 6–15 cm in some records.', 'Coastal bays and estuaries; adults enter freshwater and migrate downstream to spawn.', 'Freshwater, brackish and marine records; no captive SG or parameter range verified.', 'Soft sand/silt bottom and broad floor area; stable filtration and no sharp substrate.', 'Wild benthic diet includes amphipods, clam siphons and nereid worms.', 'Captive group behaviour and social needs unknown.', 'No for routine community stocking; specialised benthic feeding and substrate needs.', 'Estuarine spring spawning documented; one study reports 10–16 ppt and about 20°C; larvae move upstream.', feeding('benthic invertebrates such as amphipods, worms and suitable meaty foods; captive acceptance unverified', 'Target-feed near the substrate and confirm food is actually consumed.', 'Avoid predatory tankmates and fast bottom feeders; no community combination is approved.'))
  }),
  'syngnathus-scovelli': profile('syngnathus-scovelli', {
    reviewedOn: '2026-12-28',
    identification: 'Gulf Pipefish — Syngnathus scovelli (Evermann & Kendall, 1896), family Syngnathidae. A pipefish, not a seahorse; males brood embryos in a ventral tail pouch.',
    adultSizeAndFootprint: 'Maximum published size is about 18.3 cm standard length. A long, calm, well-vegetated aquarium is needed; a validated captive minimum footprint was not located.',
    originAndHabitat: 'Western Atlantic, from northeastern Florida and the northern Gulf of Mexico through the Caribbean coast of Central and South America. Common in bays and estuaries, usually among submerged vegetation; also enters freshwater.',
    waterAndStability: 'Natural environment records include freshwater, brackish and marine waters. No dependable captive temperature, pH, hardness or salinity targets were verified. Match the source population and avoid sudden changes.',
    flowOxygenSubstrate: 'Demersal among seagrass and other aquatic vegetation in shallow bays and estuaries. Provide dense fine-leaved plants or artificial holdfasts, gentle circulation, excellent water quality and a secure lid.',
    socialBehaviour: 'Species-specific captive group size, pair bonding and conspecific interactions remain insufficiently documented. Avoid mixing with aggressive or fast-feeding fish.',
    dietAndHealth: 'Pipefish are specialised suction feeders; the species-specific captive prey spectrum and prepared-food acceptance are not established in the reviewed sources. A reliable supply of suitably small live prey may be necessary; do not promise acceptance of frozen foods.',
    lifespanGrowthSourcing: 'Maximum about 18.3 cm SL; a maximum reported age of around three years appears in some records. Captive longevity and routine ornamental availability remain uncertain.',
    breeding: 'Ovoviviparous. The male carries developing embryos in a brood pouch beneath the tail and releases developed young. Captive gestation duration, brood size and fry first-food protocol remain unresolved.',
    communitySuitability: { verdict: 'No', reason: 'A specialised pipefish with demanding feeding ecology and poor evidence for routine captive husbandry. It should not be recommended for ordinary community aquariums.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify species-specific captive water parameters and salinity.', 'Confirm live prey requirements and whether frozen foods can be trained.', 'Establish aquarium dimensions, social system and compatible tankmates.', 'Research brood size, gestation and fry rearing.', 'Verify South African import and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Syngnathus scovelli', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=084&genusname=Syngnathus&speciesname=scovelli' },
      { label: 'FishBase — Syngnathus scovelli', url: 'https://www.fishbase.org/summary/3306' },
      { label: 'Robins & Ray (1986) — A Field Guide to Atlantic Coast Fishes of North America', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=084&genusname=Syngnathus&speciesname=scovelli' }
    ],
    appliedResearchNotes: applied('Syngnathus scovelli', 'Maximum about 18.3 cm SL.', 'Common in western Atlantic bays and estuaries among vegetation; enters freshwater.', 'Freshwater, brackish and marine records; captive numeric targets unknown.', 'Dense fine-leaved vegetation/holdfasts, gentle circulation and excellent water quality.', 'Specialised suction feeder; suitably small live prey may be required; frozen acceptance unknown.', 'Captive social and pair requirements not established.', 'No for ordinary community aquariums; specialised feeding and care needs.', 'Male carries embryos in a brood pouch beneath the tail; fry-rearing protocol unknown.', feeding('suitably small live zooplankton and crustacean prey as a cautious starting point; exact captive prey range unresolved', 'Feed small prey close to vegetation and verify active capture; do not assume flakes or pellets are accepted.', 'Do not combine with fast or aggressive feeders; competition can prevent adequate intake.'))
  }),
  'cyprinodon-variegatus': profile('cyprinodon-variegatus', {
    reviewedOn: '2026-12-28',
    identification: 'Sheepshead Minnow — Cyprinodon variegatus Lacepède, 1803, family Cyprinodontidae. A coastal pupfish, not a true minnow.',
    adultSizeAndFootprint: 'Maximum published size is about 9 cm total length; specialist aquarium sources report approximately 5 cm SL for typical specimens. A specialist reference suggests a 60 × 30 cm base as a starting footprint, not a universal minimum.',
    originAndHabitat: 'Western Atlantic from Massachusetts to northeastern Mexico, the Bahamas and Caribbean. Common in very shallow coastal estuaries, salt marshes, lagoons, hypersaline pools and connecting channels; adults also occur in freshwater.',
    waterAndStability: 'Naturally occurs in fresh, brackish, marine and hypersaline waters. It is highly euryhaline, but no universal captive SG target is appropriate. Species-specific aquarium temperature and hardness targets remain unresolved.',
    flowOxygenSubstrate: 'Shallow, often turbid coastal pools and marsh margins near vegetation and muddy bottoms. Provide a secure, covered aquarium with open swimming space, vegetation and stable filtration.',
    socialBehaviour: 'Shoaling is reported; breeding males can be territorial. Provide visual barriers and refuges so subordinate fish and females can avoid persistent male attention.',
    dietAndHealth: 'Omnivorous; wild foods include organic detritus, algae, microcrustaceans and dipteran larvae. Captive diet should be varied; exact feeding schedule and prepared-food balance need confirmation.',
    lifespanGrowthSourcing: 'Maximum around 9 cm TL; smaller adult lengths are common in some populations. Captive lifespan and growth curve remain unverified.',
    breeding: 'Captive reproduction is reported as readily achievable. In the wild, spawning occurs in shallow vegetated estuarine habitats, often during spring and summer. Species-specific incubation and fry schedules vary by conditions and need verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'A hardy euryhaline coastal pupfish with documented aquarium maintenance and breeding, but males may be territorial and it is not a generic peaceful community fish. Use a species-focused group with visual barriers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a stable captive salinity target for the source population.', 'Confirm temperature, pH, hardness and seasonal changes.', 'Establish group composition and aggression management.', 'Verify captive egg incubation and fry feeding schedule.', 'Verify South African import and possession status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Cyprinodon variegatus', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Cyprinodon&SpeciesName=variegatus&pda=1&sps=' },
      { label: 'Seriously Fish — Cyprinodon variegatus', url: 'https://www.seriouslyfish.com/species/cyprinodon-variegatus' },
      { label: 'North American Native Fishes Association — Breeding Southern Sheepshead Minnow', url: 'https://www.nanfa.org/ac/breeding-southern-sheepshead-minnow.pdf' }
    ],
    appliedResearchNotes: applied('Cyprinodon variegatus', 'Maximum about 9 cm TL; typical specimens may be smaller.', 'Shallow coastal estuaries, salt marshes, lagoons and hypersaline pools; freshwater records also exist.', 'Highly euryhaline; no universal aquarium SG target; numeric temperature and hardness need verification.', 'Secure covered aquarium with vegetation, visual barriers and open swimming space.', 'Omnivore: detritus, algae, microcrustaceans and dipteran larvae.', 'Shoaling reported; breeding males can be territorial.', 'Conditional for species-focused housing with visual barriers; not a default community fish.', 'Captive breeding reported; wild spawning in shallow vegetated estuaries during spring/summer.', feeding('algae/vegetable matter and small invertebrates such as microcrustaceans and insect larvae', 'Offer a varied diet across surface and water column; observe individual access.', 'Provide multiple feeding points and avoid aggressive or much larger tankmates.'))
  }),
  'adinia-xenica': profile('adinia-xenica', {
    reviewedOn: '2026-12-28',
    identification: 'Diamond Killifish — Adinia xenica (Jordan & Gilbert, 1882), family Fundulidae. The genus is Adinia; some hobby pages use the incorrect heading Fundulus xenicus. Keep the accepted species identity and retain the former combination only as a search synonym.',
    adultSizeAndFootprint: 'About 5 cm standard length is reported. Specialist guidance suggests a 60 × 30 cm base for a pair or small group, with larger groups needing more space. No validated volume minimum is available.',
    originAndHabitat: 'Western Atlantic coastal waters of the Gulf of Mexico and adjacent northwestern Caribbean. Inhabits very shallow coastal lagoons, salt marshes, isolated pools and first-order streams, usually with dense submerged vegetation or filamentous algae.',
    waterAndStability: 'Normally associated with brackish water and can thrive in hypersaline conditions; prolonged freshwater exposure may cause physiological problems. No exact universal captive SG, temperature, pH or hardness target was verified.',
    flowOxygenSubstrate: 'Shallow vegetated water, often less than 30 cm deep. Provide dense plants/algae-like spawning media, calm margins, secure cover and stable water; protect subordinate fish with broken sightlines.',
    socialBehaviour: 'Breeding males can be aggressive toward females and subordinate males. Provide several visual barriers and spawning media; group composition should be adjusted to observed behaviour.',
    dietAndHealth: 'Species-specific detailed wild diet and captive food acceptance remain insufficiently documented. Offer appropriately sized small invertebrate foods and a varied killifish diet only as a cautious trial, not as a verified complete menu.',
    lifespanGrowthSourcing: 'About 5 cm SL. Captive lifespan, growth rate and routine aquarium availability remain uncertain.',
    breeding: 'Egg-layer; specialist husbandry notes recommend fine spawning media such as mops or dense fine-leaved plants. Exact fecundity, incubation duration and fry first-food protocol remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small brackish specialist that may be harmed by prolonged freshwater maintenance and can show breeding-season aggression. Consider only a species-focused brackish setup with visual barriers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify numeric captive SG and temperature ranges.', 'Confirm adult diet and prepared-food acceptance.', 'Establish group size and sex ratio.', 'Verify egg incubation and fry first-food schedule.', 'Verify South African import/possession status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Seriously Fish — Adinia xenica (Diamond Killifish)', url: 'https://www.seriouslyfish.com/species/adinia-xenica' },
      { label: 'FishBase — Adinia xenica', url: 'https://www.fishbase.org/summary/Adinia-xenica' }
    ],
    appliedResearchNotes: applied('Adinia xenica', 'About 5 cm SL.', 'Very shallow brackish coastal lagoons, salt marshes, isolated pools and vegetated first-order streams.', 'Brackish to hypersaline habitat; prolonged freshwater exposure may be harmful. Exact captive SG unknown.', 'Shallow vegetated margins, fine spawning media and visual barriers.', 'Captive and detailed natural diet need further verification; trial small invertebrate foods cautiously.', 'Males may be aggressive during breeding; protect females and subordinate males.', 'Conditional for species-focused brackish housing only.', 'Egg-layer; fine mops or dense fine-leaved plants used as spawning media; incubation and fry details unknown.', feeding('small invertebrate foods as a cautious starting point; full species-specific diet is unresolved', 'Offer small foods near vegetated areas and monitor individual feeding.', 'Separate or reconfigure if dominant males prevent others from feeding.'))
  }),
  'ambassis-marianus': profile('ambassis-marianus', {
    reviewedOn: '2026-12-28',
    identification: 'Estuary Glassfish — Ambassis marianus Günther, 1880, family Ambassidae. Endemic to eastern Australia; do not confuse with South African Ambassis species.',
    adultSizeAndFootprint: 'Maximum published size is about 10 cm standard length. It forms schools in natural habitat; no validated home-aquarium minimum footprint was found.',
    originAndHabitat: 'Eastern Australian endemic. Inhabits brackish mangrove estuaries, tidal creeks and lower freshwater streams; aggregations occur among mangrove roots, submerged timber and aquatic vegetation. It also occurs in freshwater habitats.',
    waterAndStability: 'Natural records include freshwater and brackish environments. No species-specific captive SG, temperature, pH, GH, KH or TDS target was verified; do not copy values from other Ambassis species.',
    flowOxygenSubstrate: 'Provide open swimming water with sheltered vegetated margins, root-like structure and stable oxygenated filtration. Species-specific flow and substrate requirements remain unresolved.',
    socialBehaviour: 'Forms schools and aggregations in natural habitat. Captive minimum group size and conspecific interactions need confirmation.',
    dietAndHealth: 'Species-specific diet detail and captive food acceptance were not established in the sources reviewed. As a small glassfish, offer appropriately sized small foods and verify actual intake; do not assume it accepts flakes.',
    lifespanGrowthSourcing: 'Maximum about 10 cm SL. Captive lifespan, growth and ornamental trade availability remain unverified.',
    breeding: 'Species-specific breeding, egg development, parental care and fry-rearing protocol were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuarine habitat and schooling are documented, but captive water targets, diet, breeding and compatibility remain insufficiently researched.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify species-specific captive water targets and salinity.', 'Confirm aquarium footprint and group size.', 'Research diet and prepared-food acceptance.', 'Find breeding, egg and larval development evidence.', 'Verify South African import and possession status.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Ambassis marianus', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=marianus&print=&sps=' },
      { label: 'FishBase — Ambassis marianus', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Ambassis&pda=1&print=&speciesname=marianus' }
    ],
    appliedResearchNotes: applied('Ambassis marianus', 'Maximum about 10 cm SL.', 'Eastern Australian endemic; brackish mangrove estuaries, tidal creeks and lower freshwater streams.', 'Freshwater/brackish natural records; captive SG and other numeric targets unknown.', 'Open swimming water with sheltered vegetated margins and root-like structure.', 'Species-specific diet and captive food acceptance not verified.', 'Natural aggregations/schools reported; aquarium group size unknown.', 'Not assessed due to inadequate captive husbandry and compatibility evidence.', 'Captive breeding and egg/larval development not verified.', feeding('appropriately sized small invertebrates as a cautious trial; natural diet and prepared foods need confirmation', 'Offer small foods in the water column and observe acceptance.', 'Avoid large predatory fish and ensure the group can feed without competition.'))
  })
};
