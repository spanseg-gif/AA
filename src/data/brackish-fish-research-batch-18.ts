import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'>;

const legal = 'Current South African import, possession, collection, transport and trade requirements have not been checked against current official schedules. Verify before acquisition or movement; never release aquarium fish.';
const unknowns = [
  'Species-specific captive temperature, pH, GH, KH, TDS and salinity targets are not fully established; field habitat values are not aquarium prescriptions.',
  'Confirm realistic long-term aquarium footprint, group size, social behaviour and adult growth under captive conditions.',
  'Confirm prepared-food acceptance, a complete captive diet, feeding frequency and long-term body-condition indicators.',
  'Confirm captive lifespan, disease patterns and medication sensitivities.',
  'Verify species-specific captive breeding, egg or young care and fry first-food requirements.',
  'Confirm current South African import, possession, transport and invasive-species requirements; no local availability is implied.'
];

const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No validated species-specific captive schedule was located; begin with small observed meals and adjust to body condition.',
  'Juvenile feeding frequency: No validated juvenile schedule was located; provide appropriately sized meals while monitoring growth and water quality.',
  'Fry feeding frequency: No species-specific captive first-food schedule was verified; do not assume a generic protocol is suitable.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured captive ration is established; offer only what is consumed promptly and monitor body condition.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly and prevent waste accumulating in substrate or filter intakes.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food; also assess illness and competition.',
  'Signs of overfeeding: Persistent leftovers, bloating where relevant, excess waste or deteriorating water quality.'
];

const profile = (p: Draft, foods: string, method: string, access: string): FishResearchProfile => {
  const feed = feeding(foods, method, access);
  return {
    ...p,
    status: 'research-incomplete',
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
      { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint] },
      { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate] },
      { section: '4. Water parameters', notes: [p.waterAndStability, 'Natural salinity records describe habitat use and are not a captive salinity target.'] },
      { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
      { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feed] },
      { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
      { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
      { section: '9. Breeding and reproduction', notes: [p.breeding] },
      { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities remain insufficiently documented. Quarantine responsibly sourced fish and maintain stable, well-filtered water.'] },
      { section: '11. Special considerations', notes: [p.southAfricaLegal, ...p.unresolved] },
      { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', p.communitySuitability.reason] }
    ]
  };
};

export const BRACKISH_FISH_RESEARCH_BATCH_18: Record<string, FishResearchProfile> = {
  'psammogobius-biocellatus': profile({
    id: 'psammogobius-biocellatus', reviewedOn: '2026-12-30',
    identification: 'Sleepy Goby — Psammogobius biocellatus (Valenciennes, 1837), family Gobiidae. Also called Estuary Goby, Mangrove Goby and Crocodile Flathead Goby. Dark lateral spotting and dorsal saddles help distinguish it from Glossogobius species.',
    adultSizeAndFootprint: 'FishBase reports up to 19.8 cm total length. It is a substantial benthic goby; no validated minimum aquarium dimensions were found. Provide a broad soft-substrate footprint rather than treating it as a nano goby.',
    originAndHabitat: 'Indo-West-Central Pacific, including northern Australia and records extending to South Africa. Inhabits intertidal estuaries, lagoons, coastal rivers and mangroves, burrowing in silty sand; it may also enter lower freshwater streams.',
    waterAndStability: 'Field records span freshwater, brackish and marine environments and the species is described as amphidromous. No species-specific captive SG, pH, GH, KH or TDS target was verified. Aquarium water-type assignment remains pending; natural freshwater river records alone do not establish a long-term freshwater aquarium recommendation.',
    flowOxygenSubstrate: 'Provide a deep, stable fine-sand or silty-sand area for burrowing, sheltered margins and clean oxygenated water. Avoid sharp gravel and strong flow across all resting areas.',
    socialBehaviour: 'A benthic, burrowing goby. Reliable aquarium group size, territorial range and conspecific tolerance were not established; provide multiple retreats and observe interactions.',
    dietAndHealth: 'Wild diet and a complete captive ration were not sufficiently documented in the sources reviewed. Small benthic invertebrates are cautious trial foods only; prepared-food acceptance remains unresolved.',
    lifespanGrowthSourcing: 'Maximum reported length is 19.8 cm TL. Captive lifespan, growth rate and dependable ornamental trade supply were not verified.',
    breeding: 'Amphidromous life history is reported, but species-specific captive spawning, egg care and larval-rearing protocols were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Adult size, burrowing needs and unresolved captive diet and compatibility prevent a responsible general community recommendation.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm whether aquarium populations can be maintained long-term in freshwater or require a controlled brackish regime.'],
    sources: [
      { label: 'Fishes of Australia — Sleepy Goby', url: 'https://fishesofaustralia.net.au/home/species/150' },
      { label: 'FishBase Field Guide — Psammogobius biocellatus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Psammogobius&speciesname=biocellatus' }
    ]
  }, 'Appropriately sized benthic invertebrates are cautious trial foods; confirm acceptance and nutritional completeness.', 'Offer food close to the substrate and observe whether each fish captures and swallows it.', 'Avoid small tankmates and fast bottom-feeding competitors until predation and feeding access are established.'),
  'aplocheilichthys-spilauchen': profile({
    id: 'aplocheilichthys-spilauchen', reviewedOn: '2026-12-30',
    identification: 'Banded Lampeye — Aplocheilichthys spilauchen (Duméril, 1861), family Procatopodidae. Males are more deeply coloured with dark body bars and coloured unpaired fins; females are plainer and smaller.',
    adultSizeAndFootprint: 'FishBase reports males/unsexed fish to 8 cm TL and females to 5.5 cm TL. No reliable aquarium minimum or footprint was verified.',
    originAndHabitat: 'West African coastal drainages from Senegal to Angola. Found in coastal swamps, river mouths, lagoons, estuaries and mangrove swamps near beaches.',
    waterAndStability: 'FishBase describes it as primarily brackish and only rarely entering freshwater or marine water; a reported pH range is 7.5–8.5 and hardness around 12 dH, but these are database habitat summaries, not a validated captive recipe. No SG target was verified.',
    flowOxygenSubstrate: 'Use a covered aquarium with calm margins, open swimming space and dense plant or root cover. Maintain stable, clean, well-oxygenated water; avoid sudden salinity changes.',
    socialBehaviour: 'A small non-seasonal lampeye. Species-specific aquarium group size and sex ratio were not established; monitor male display and competition.',
    dietAndHealth: 'Small invertebrate foods are a cautious starting point. FishBase notes that the species is difficult to maintain in aquaria; prepared-food acceptance and long-term nutrition need specialist confirmation.',
    lifespanGrowthSourcing: 'Captive lifespan and growth rate are not established. Aquarium trade use is recorded, but current South African availability and captive-bred supply are unknown.',
    breeding: 'No reliable species-specific captive spawning, egg incubation or fry-rearing protocol was located.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only consider a specialist brackish setup with stable water, a secure cover and small non-predatory tankmates; published aquarium maintenance is described as difficult.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Find and review the underlying specialist aquarium husbandry source cited by FishBase before publishing detailed care targets.'],
    sources: [
      { label: 'FishBase — Banded Lampeye', url: 'https://www.fishbase.se/summary/2465' },
      { label: 'FishBase Field Guide — Aplocheilichthys spilauchen', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=178&genusname=Aplocheilichthys&speciesname=spilauchen' }
    ]
  }, 'Small live or frozen invertebrates are cautious trial foods; establish whether prepared micro-foods are accepted.', 'Feed small portions in open water and near plant cover, checking that subordinate fish also eat.', 'Do not house with larger predatory fish; keep feeding competition low.'),
  'atherinosoma-microstoma': profile({
    id: 'atherinosoma-microstoma', reviewedOn: '2026-12-30',
    identification: 'Smallmouth Hardyhead — Atherinosoma microstoma (Günther, 1861), family Atherinidae. A small silvery schooling fish with two widely separated dorsal fins, a tiny mouth and a distinct mid-lateral stripe; breeding males develop orange lateral colour.',
    adultSizeAndFootprint: 'FishBase reports up to 10.7 cm standard length. It is an active schooling fish; no validated home-aquarium minimum was found.',
    originAndHabitat: 'Endemic to south-eastern Australia. Occupies lower coastal drainages, brackish lakes, lagoons, estuaries, seagrass beds and adjacent marine waters; it can enter lower freshwater reaches and tolerates a very wide salinity range.',
    waterAndStability: 'Records span pure freshwater through hypersaline estuarine conditions and adjacent marine waters. Freshwater is the preferred browse home under the AA default-water rule; retain brackish and marine habitat compatibility without inferring a captive salinity target.',
    flowOxygenSubstrate: 'Requires open swimming room, clean oxygenated water and vegetated margins resembling shallow seagrass habitat. Avoid cramped tanks and abrupt salinity changes.',
    socialBehaviour: 'Forms schools and is an active midwater fish. Exact captive group size and long-term aquarium behaviour were not established.',
    dietAndHealth: 'Feeds on tiny crustaceans and insects in the wild. A complete captive diet and long-term prepared-food acceptance were not verified.',
    lifespanGrowthSourcing: 'An annual species; sources report that adults die shortly after spawning. Native Fish Australia does not recognise it as an aquarium species because of its short lifespan.',
    breeding: 'Spawns in spring and early summer; maturity is reported at about 45 mm and the spawning period may extend for several months. Adults commonly die after spawning. Captive egg and larval protocols were not verified.',
    communitySuitability: { verdict: 'No', reason: 'Its short natural lifespan, schooling needs and lack of established aquarium husbandry make it unsuitable as a routine home-aquarium recommendation.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm local legal status and conservation considerations before any collection; this is not an aquarium trade recommendation.'],
    sources: [
      { label: 'Fishes of Australia — Smallmouth Hardyhead', url: 'https://fishesofaustralia.net.au/home/species/4633' },
      { label: 'Native Fish Australia — Smallmouth Hardyhead', url: 'https://www.nativefish.asn.au/home/page/Smallmouth-hardyhead' },
      { label: 'Museums Victoria — Atherinosoma microstoma', url: 'https://collections.museumsvictoria.com.au/species/15200' }
    ]
  }, 'Tiny crustaceans and insect larvae reflect the documented wild diet; captive staple foods remain unverified.', 'A schooling midwater feeder; distribute small foods across the group and monitor all individuals.', 'A shoaling species should not be kept singly; do not add it to mixed communities without a proven compatible salinity and feeding plan.'),
  'acanthopagrus-butcheri': profile({
    id: 'acanthopagrus-butcheri', reviewedOn: '2026-12-30',
    identification: 'Black Bream — Acanthopagrus butcheri (Munro, 1949), family Sparidae. Silvery olive to golden-brown body with dusky fins; can be confused with Yellowfin Bream and hybridises with it in parts of its range.',
    adultSizeAndFootprint: 'FishBase reports up to 60 cm TL and 4 kg. This is a large, long-lived fish requiring a very large system; no practical home-aquarium minimum was verified.',
    originAndHabitat: 'Endemic to southern Australia. Almost exclusively estuarine, with the entire life cycle completed in estuaries and coastal lakes; adults favour deeper pools and woody cover while juveniles use shallows and seagrass.',
    waterAndStability: 'Highly euryhaline, with estuary populations experiencing freshwater through hypersaline conditions. This does not establish a safe captive salinity swing or a single target. Brackish is the primary browse environment; occasional coastal marine occurrence is recorded.',
    flowOxygenSubstrate: 'Needs extensive open water, strong oxygenation, robust filtration and stable habitat structure. Adult size and activity make ordinary home aquariums inappropriate.',
    socialBehaviour: 'Highly mobile within estuaries. Aquarium group size, territorial behaviour and captive social requirements were not established.',
    dietAndHealth: 'Wild diet and captive ration need species-specific confirmation. Do not assume a generic omnivore diet is complete for a large sparid.',
    lifespanGrowthSourcing: 'A large, long-lived recreational and commercial fish; aquarium lifespan and ornamental captive-bred supply were not established.',
    breeding: 'Spawning occurs in spring and summer near the freshwater-saltwater interface. Pelagic eggs hatch after about 2–3 days and larvae remain planktonic for several weeks before settling. This is not a home-aquarium breeding protocol.',
    communitySuitability: { verdict: 'No', reason: 'A fish reaching about 60 cm and several kilograms is unsuitable for ordinary home aquariums and routine community stocking.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Verify current conservation and fishery controls in its native Australian jurisdictions before discussing collection or trade.'],
    sources: [
      { label: 'Fishes of Australia — Black Bream', url: 'https://fishesofaustralia.net.au/home/species/674' },
      { label: 'FishBase — Acanthopagrus butcheri', url: 'https://www.fishbase.org/summary/14601' }
    ]
  }, 'Do not publish a captive ration; natural feeding ecology must be researched before offering food recommendations.', 'No home-aquarium feeding method is recommended for this large estuarine fish.', 'Not suitable for community aquariums; adult size and ecological requirements preclude routine stocking.'),
  'pseudomugil-signifer': profile({
    id: 'pseudomugil-signifer', reviewedOn: '2026-12-30',
    identification: 'Pacific Blue-eye — Pseudomugil signifer Kner, 1867, family Pseudomugilidae. A variable blue-eyed species; male fin shape and colour vary geographically and intensify during breeding.',
    adultSizeAndFootprint: 'To about 7 cm standard length, commonly around 4 cm. Use a covered aquarium with horizontal swimming space for an active shoal; no species-specific minimum volume was confirmed.',
    originAndHabitat: 'Eastern Australian coastal streams and estuaries, generally close to the sea. Occurs in tidal mangrove creeks, coastal lakes, offshore-island habitats and clear fast-flowing forest streams.',
    waterAndStability: 'Tolerates a wide range from freshwater to seawater in nature. Freshwater is the primary browse home; brackish and marine habitat records remain secondary. Do not convert euryhalinity into a recommendation to change salinity.',
    flowOxygenSubstrate: 'Provide open swimming space, planted margins and good oxygenation. A range of gentle to moderate flow zones reflects its varied natural habitats.',
    socialBehaviour: 'Forms loose schools, sometimes numbering hundreds or more in the wild. Keep a social group; exact minimum captive group size should be confirmed from dedicated husbandry evidence.',
    dietAndHealth: 'Feeds mainly on micro-crustaceans and insect larvae. Offer appropriately sized small live, frozen and accepted prepared foods; do not assume large pellets are suitable.',
    lifespanGrowthSourcing: 'A popular aquarium fish and captive breeding is recorded. Captive lifespan and regional strain-specific growth rates were not confirmed.',
    breeding: 'Opportunistic year-round breeder in natural conditions. Females may deposit 4–10 adhesive eggs daily among aquatic vegetation; larvae hatch in roughly 2–3 weeks at 22–24°C. These are reported observations, not a guaranteed home breeding schedule.',
    communitySuitability: { verdict: 'Conditional', reason: 'A peaceful schooling fish for a covered, stable aquarium with small peaceful tankmates and suitable food access. Avoid large predators and strong feeding competitors.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Check locality or strain identity because geographic forms vary and should not be merged as separate species without taxonomic evidence.'],
    sources: [
      { label: 'Fishes of Australia — Pacific Blue Eye', url: 'https://fishesofaustralia.net.au/home/species/4096' }
    ]
  }, 'Small live or frozen micro-crustaceans and insect larvae, plus accepted appropriately sized prepared foods.', 'Feed small portions in the midwater and near planted margins; observe the whole shoal.', 'Use peaceful similarly sized tankmates; ensure smaller or shy individuals reach the food.'),
  'awaous-ocellaris': profile({
    id: 'awaous-ocellaris', reviewedOn: '2026-12-30',
    identification: 'Ocellated River Goby — Awaous ocellaris (Broussonet, 1782), family Gobiidae. A black ocellus near the rear of the first dorsal fin is a useful diagnostic feature.',
    adultSizeAndFootprint: 'FishBase reports up to 15.5 cm TL. Provide a broad benthic area with fine gravel and stable retreats; no verified minimum aquarium footprint was found.',
    originAndHabitat: 'Indo-West Pacific. Recorded from estuaries into freshwater rivers, often over fine gravel. Amphidromous life history is reported.',
    waterAndStability: 'Natural records include freshwater, brackish and marine environments. No captive salinity schedule was verified. Aquarium water-type assignment remains pending; retain the field habitat information without treating it as a freshwater or brackish aquarium prescription.',
    flowOxygenSubstrate: 'Provide fine gravel or sand, clean oxygenated water, stable flow and sheltered benthic areas. Avoid bare, exposed tanks without grazing and resting surfaces.',
    socialBehaviour: 'Benthic goby; captive social structure and group size are not established. Observe territorial behaviour and provide multiple bottom retreats.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance were not verified. Small benthic invertebrates are cautious trial foods only.',
    lifespanGrowthSourcing: 'Captive lifespan, growth rate and ornamental trade availability are unknown.',
    breeding: 'Amphidromous development implies a marine larval phase, but species-specific captive spawning and larval rearing were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Adult size, amphidromous development and unresolved captive diet and social requirements prevent a reliable community recommendation.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm the adult river habitat and larval migration details from a species-specific life-history study.'],
    sources: [
      { label: 'FishBase Field Guide — Awaous ocellaris', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Awaous&SpeciesName=ocellaris&pda=1&sps=' },
      { label: 'FishBase — Awaous ocellaris', url: 'https://www.fishbase.se/summary/15787' }
    ]
  }, 'Small benthic invertebrates are cautious trial foods; the complete captive diet is unresolved.', 'Offer food close to the substrate and monitor whether the goby captures it.', 'Avoid small vulnerable tankmates and competing bottom-dwellers until predation and territory are established.'),
  'mugilogobius-notospilus': profile({
    id: 'mugilogobius-notospilus', reviewedOn: '2026-12-30',
    identification: 'Freshwater Mangrove Goby — Mugilogobius notospilus (Günther, 1872), family Gobiidae. Retain this species identity separately from other mangrove gobies; maximum size is reported at about 3 cm SL.',
    adultSizeAndFootprint: 'Very small, around 3 cm standard length in FishBase. No species-specific aquarium minimum is established; use a mature, covered, species-focused nano aquarium with stable microfauna and sheltered substrate.',
    originAndHabitat: 'Western Central Pacific. Occurs in brackish estuaries and lower reaches of freshwater streams; FishBase reports amphidromous habitat use.',
    waterAndStability: 'Natural records include freshwater, brackish and marine environments. No captive SG or chemistry target was verified. Aquarium water-type assignment remains pending; lower freshwater-stream records do not by themselves establish long-term freshwater aquarium suitability.',
    flowOxygenSubstrate: 'Provide sheltered fine substrate, leaf/root structure and gentle flow with clean oxygenated water. Avoid strong currents across all resting areas.',
    socialBehaviour: 'A very small benthic goby. Captive group size, territorial range and sex ratio are not established; provide several tiny retreats and monitor feeding.',
    dietAndHealth: 'Genus-level sources report facultative air-breathing, but this is not a substitute for oxygenated water. Species-specific captive diet is not verified; tiny live or frozen invertebrates are cautious trial foods.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and aquarium trade availability are unknown.',
    breeding: 'No species-specific captive spawning, egg care or larval protocol was verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only consider a mature, species-focused aquarium with tiny foods and no predators or fast competitors; husbandry evidence is limited.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm current accepted taxonomy and exact range for M. notospilus before using broader genus-level accounts as species-specific evidence.'],
    sources: [
      { label: 'FishBase — Mugilogobius notospilus', url: 'https://www.fishbase.org/summary/61311' },
      { label: 'FAO Species Identification Guide — Gobiidae', url: 'https://www.fao.org/4/y4160e/y4160e00.htm' }
    ]
  }, 'Tiny live or frozen invertebrates are cautious trial foods; prey size and prepared-food acceptance are unresolved.', 'Feed near sheltered substrate and confirm every fish is taking food.', 'Keep away from larger fish, shrimp predators and fast feeding competitors.'),
  'leiopotherapon-unicolor': profile({
    id: 'leiopotherapon-unicolor', reviewedOn: '2026-12-30',
    identification: 'Spangled Perch — Leiopotherapon unicolor (Günther, 1859), family Terapontidae. A highly variable Australian freshwater grunter; do not confuse it with marine or estuarine terapontids.',
    adultSizeAndFootprint: 'FishBase reports up to 31 cm standard length. This is a large, active fish; no routine home-aquarium minimum was verified.',
    originAndHabitat: 'Endemic to Australia. Occupies streams, billabongs, lakes, dams and temporary inland waters; tolerates an exceptionally wide range of natural salinity, pH and temperature.',
    waterAndStability: 'Primarily freshwater, with brackish and even seawater tolerance recorded. Freshwater is the primary browse home; brackish compatibility is not a reason to maintain it in salt.',
    flowOxygenSubstrate: 'Provide a large freshwater system with open swimming space, robust filtration, oxygenation and stable cover. Its ecological tolerance does not justify exposing aquarium fish to extreme water conditions.',
    socialBehaviour: 'A mobile predatory/omnivorous grunter; aquarium group size and territorial behaviour require confirmation. Large adults may dominate smaller fish.',
    dietAndHealth: 'Wild diet includes insects, crustaceans, molluscs and plant matter. Captive ration and prepared-food acceptance need species-specific confirmation.',
    lifespanGrowthSourcing: 'Captive lifespan and ornamental trade supply are not established. Adult size makes it unsuitable for most home aquariums.',
    breeding: 'Wild spawning occurs in warmer months in shallow areas; males guard and fan eggs. The reported wild timing is not a validated captive breeding protocol.',
    communitySuitability: { verdict: 'No', reason: 'Large adult size and likely predation or dominance risks make it unsuitable for routine community aquariums.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm species-specific aquarium growth and whether any captive-bred ornamental line exists.'],
    sources: [
      { label: 'FishBase Field Guide — Spangled Perch', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Leiopotherapon&SpeciesName=unicolor&print=&sps=' }
    ]
  }, 'A varied omnivorous diet including suitable insect, crustacean and mollusc foods is supported by wild diet records; captive ration remains to be confirmed.', 'Offer food in portions suited to the fish and remove uneaten items promptly.', 'Do not mix with small fish or invertebrates that may be eaten.'),
  'pseudaphritis-urvillii': profile({
    id: 'pseudaphritis-urvillii', reviewedOn: '2026-12-30',
    identification: 'Congolli — Pseudaphritis urvillii (Valenciennes, 1832), family Pseudaphritidae. Also called Tupong. A benthic Australian fish with a broad head and ambush-feeding behaviour.',
    adultSizeAndFootprint: 'FishBase reports up to 36 cm TL, with common length around 17 cm. Provide a large benthic footprint; no validated home-aquarium minimum was found.',
    originAndHabitat: 'Endemic to south-eastern Australia including Tasmania. Inhabits streams and estuaries, sheltering around snags, overhanging banks and leaf litter.',
    waterAndStability: 'Freshwater adults migrate downstream to spawn in brackish estuaries; the species is catadromous and highly euryhaline. Freshwater is the primary browse home, with brackish compatibility retained for its reproductive migration.',
    flowOxygenSubstrate: 'Provide a broad bottom area with leaf litter, stable wood and sheltered bankside cover; maintain clean, oxygenated water and avoid exposed bare substrate.',
    socialBehaviour: 'A benthic ambush predator. Captive social grouping and tolerance of conspecifics are not established.',
    dietAndHealth: 'Wild foods include insects, crustaceans, molluscs, worms and fish. Its predatory feeding means small tankmates may be eaten; captive prepared-food acceptance is unknown.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and aquarium trade availability are not established.',
    breeding: 'Adults migrate downstream to spawn in weedy estuaries, reported from late autumn through winter. No home-aquarium egg or larval protocol was verified.',
    communitySuitability: { verdict: 'No', reason: 'Adult size, predatory feeding and a migratory reproductive cycle make it unsuitable for routine home community aquariums.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm the species-specific migration and estuarine spawning sequence before describing any captive salinity change.'],
    sources: [
      { label: 'FishBase Field Guide — Congolli', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Pseudaphritis&SpeciesName=urvillii&print=&sps=' },
      { label: 'FishBase — Pseudaphritis urvillii', url: 'https://www.fishbase.org/summary/12011' }
    ]
  }, 'Wild diet includes insects, crustaceans, molluscs, worms and fish; do not assume prepared-food acceptance.', 'A benthic ambush predator; offer appropriately sized meaty foods near cover and observe intake.', 'Avoid small fish, shrimp and other animals that can be swallowed.'),
  'percalates-novemaculeatus': profile({
    id: 'percalates-novemaculeatus', reviewedOn: '2026-12-30',
    identification: 'Australian Bass — Percalates novemaculeatus (Steindachner, 1866), family Percalatidae. A native Australian perch; distinguish it from estuary perch and other regional percichthyids.',
    adultSizeAndFootprint: 'FishBase reports up to 60 cm TL and a maximum reported age of 22 years. It is a large fish requiring a very large system; no ordinary home-aquarium minimum is appropriate.',
    originAndHabitat: 'Endemic to eastern Australia from Queensland to Victoria. Occurs in rivers, lakes, streams and brackish estuaries; males tend to occupy lower estuarine reaches while females range farther upstream.',
    waterAndStability: 'Freshwater is the primary adult habitat, with brackish estuaries used during downstream spawning migration. Do not infer a captive salinity schedule from catadromous life history.',
    flowOxygenSubstrate: 'Requires extensive swimming space, robust filtration and oxygenation, stable cover and a system capable of supporting a large predatory fish.',
    socialBehaviour: 'A large predator; adult conspecific behaviour and aquarium group requirements are not established. Smaller fish are potential prey.',
    dietAndHealth: 'Juveniles feed on zooplankton; adults consume insects, crustaceans and fish. Captive diet should not be inferred from juvenile foods alone.',
    lifespanGrowthSourcing: 'Maximum reported age is 22 years. Ornamental captive-bred supply and long-term aquarium performance are not established.',
    breeding: 'Catadromous; downstream migration to estuaries is associated with flood events. Eggs are deposited around plant thickets and sandbars in estuarine settings; no captive breeding protocol was verified.',
    communitySuitability: { verdict: 'No', reason: 'Adult size, lifespan and predatory behaviour make it unsuitable for ordinary home aquariums and community stocking.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Check current Australian fishery and translocation rules before any sourcing discussion.'],
    sources: [
      { label: 'FishBase Field Guide — Australian Bass', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Percalates&speciesname=novemaculeatus' },
      { label: 'FishBase — Percalates novemaculeatus', url: 'https://www.fishbase.org/summary/6463' }
    ]
  }, 'Wild adult diet includes insects, crustaceans and fish; no home-aquarium ration is recommended.', 'Large predatory fish; no generic feeding method or ration is published for home keeping.', 'Not suitable for community aquariums; small fish are prey.'),
  'notesthes-robusta': profile({
    id: 'notesthes-robusta', reviewedOn: '2026-12-30',
    identification: 'Bullrout — Notesthes robusta (Günther, 1860), family Tetrarogidae. Also called Freshwater Bullrout or Freshwater Stonefish. Venomous fin spines are a serious handling hazard.',
    adultSizeAndFootprint: 'FishBase reports up to 30 cm standard length. No home-aquarium minimum was validated; allow a large benthic footprint if documenting specialist housing.',
    originAndHabitat: 'Eastern Australia, Queensland to New South Wales. Normally inhabits freshwater streams over rock, mud or gravel, among aquatic vegetation and woody debris; may move downstream into brackish estuaries during rainy periods.',
    waterAndStability: 'Freshwater is the normal habitat and breeding environment. Brackish estuary occurrence is seasonal or movement-related; freshwater is the primary browse home.',
    flowOxygenSubstrate: 'Provide a broad bottom area with stable rock, gravel, wood and vegetation, gentle flow and clean oxygenated water. Avoid sharp handling or netting contact with the spines.',
    socialBehaviour: 'Sedentary ambush predator that spends much time stationary among cover. Tankmate compatibility is not established and smaller animals may be prey.',
    dietAndHealth: 'Predatory feeding; species-specific captive diet and prepared-food acceptance were not verified. Venomous spines on dorsal, anal and pelvic fins can injure handlers.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and aquarium availability are unknown.',
    breeding: 'Breeding occurs in freshwater; juveniles have been collected from upper river reaches and impoundments. Captive spawning and fry-rearing protocols were not verified.',
    communitySuitability: { verdict: 'No', reason: 'Venomous spines, predatory behaviour and adult size make this unsuitable for routine home aquariums and unsafe for casual handling.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Display an explicit venomous-spine warning wherever this species is surfaced; never provide casual handling advice.'],
    sources: [
      { label: 'FishBase Field Guide — Bullrout', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Notesthes&speciesname=robusta' }
    ]
  }, 'Predatory live foods are the only cautious diet inference; a complete captive diet is unverified.', 'Ambush predator; do not recommend hand-feeding or handling.', 'No community placement is recommended; venomous spines create a serious handling risk.'),
  'philypnodon-grandiceps': profile({
    id: 'philypnodon-grandiceps', reviewedOn: '2026-12-30',
    identification: 'Flathead Gudgeon — Philypnodon grandiceps (Krefft, 1864), family Eleotridae. Also called Big-headed Gudgeon, Bull-headed Gudgeon and Yarra Gudgeon. Distinguish it from the smaller Dwarf Flathead Gudgeon by head, gill and fin characters.',
    adultSizeAndFootprint: 'Commonly around 8 cm and reported to about 12 cm. Provide a sheltered benthic footprint; no validated aquarium minimum was confirmed.',
    originAndHabitat: 'Endemic to eastern and south-eastern Australia. A common freshwater fish of streams, rivers, wetlands and lakes; some individuals occur in brackish lower reaches, coastal lakes and lagoons.',
    waterAndStability: 'Freshwater is the primary habitat. Occasional brackish records support a compatibility note, not a brackish-primary listing or a captive salt-dosing instruction.',
    flowOxygenSubstrate: 'Provide muddy or fine substrate, plant cover, rocks or wood and sheltered low-flow zones. Maintain clean, oxygenated water.',
    socialBehaviour: 'Benthic gudgeon; males develop darker breeding colour. Captive group size and territoriality need confirmation.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance were not fully documented. Small aquatic invertebrates are cautious trial foods.',
    lifespanGrowthSourcing: 'Museum and field sources report common lengths up to about 8 cm and maximum around 11–12 cm. Captive lifespan and ornamental availability are unknown.',
    breeding: 'Breeding mainly occurs in spring and summer. Eggs are attached to solid objects and guarded and fanned by the male; exact captive incubation and fry feeding details need confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small freshwater benthic fish, but adult mouth size, territorial behaviour and captive diet should be checked before pairing with small tankmates or shrimp.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Confirm adult prey size and shrimp compatibility before offering community stocking advice.'],
    sources: [
      { label: 'Australian Museum — Flathead Gudgeon', url: 'https://australian.museum/learn/animals/fishes/flathead-gudgeon-philypnodon-grandiceps/' },
      { label: 'Murray-Darling Basin Fish — Flat-headed Gudgeon', url: 'https://www.mdb.fish/fish-fact-sheets/flat-headed-gudgeon' }
    ]
  }, 'Small aquatic invertebrates are cautious trial foods; confirm acceptance of frozen and prepared foods.', 'Feed close to the bottom and ensure the fish can find food among cover.', 'Monitor predation on tiny fish and shrimp; avoid strong food competition.'),
  'dermogenys-pusilla': profile({
    id: 'dermogenys-pusilla', reviewedOn: '2026-12-30',
    identification: 'Wrestling Halfbeak — Dermogenys pusilla (Kuhl & van Hasselt, 1823), family Zenarchopteridae. A surface-dwelling livebearer with an elongated lower jaw; males may spar with one another.',
    adultSizeAndFootprint: 'About 5.5 cm standard length in the Seriously Fish account. A long surface area is more important than tank depth; a covered aquarium is essential because it is an excellent jumper.',
    originAndHabitat: 'Widespread in South and South-East Asia. Inhabits slow or still waters with surface vegetation, including rivers, canals, ditches, flooded fields, lakes and ponds; occasional semi-brackish occurrence is reported around mangroves.',
    waterAndStability: 'Freshwater is the normal browse home. Semi-brackish occurrence is occasional; hard, alkaline freshwater is acceptable in the cited aquarium account and salt is not required.',
    flowOxygenSubstrate: 'Provide a broad surface, floating plants and a tight-fitting lid. Keep the surface calm enough for feeding and maintain stable water quality.',
    socialBehaviour: 'Surface-oriented and flighty, especially after introduction. Males may wrestle; provide visual breaks and avoid overcrowding.',
    dietAndHealth: 'Surface-feeding small predator; offer small floating live, frozen and accepted prepared foods. Exact nutritional balance and long-term prepared-food acceptance need confirmation.',
    lifespanGrowthSourcing: 'Captive lifespan and growth rate were not established in the source reviewed.',
    breeding: 'A livebearing halfbeak; species-specific gestation, brood size and fry-rearing details should be confirmed before publishing a protocol.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with peaceful fish occupying other zones, a secure lid, surface cover and careful monitoring of male aggression and food access.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Verify livebearing details and sex ratio from a dedicated species account before recommending a breeding setup.'],
    sources: [
      { label: 'Seriously Fish — Wrestling Halfbeak', url: 'https://www.seriouslyfish.com/species/dermogenys-pusilla' }
    ]
  }, 'Small floating live or frozen invertebrates and appropriately sized surface foods; monitor acceptance of prepared foods.', 'Offer food at the surface in several places so subordinate fish can feed.', 'Avoid fin-nippers and fast surface competitors; prevent jumping with a secure lid.'),
  'jordanella-floridae': profile({
    id: 'jordanella-floridae', reviewedOn: '2027-01-02',
    identification: 'Florida Flagfish / American Flagfish — Jordanella floridae (Goode & Bean, 1879), family Cyprinodontidae. A freshwater pupfish with a distinctive flag-like male flank and fin pattern; it is not a seasonal killifish. TFA reports adult males as larger and more colourful, with red flank lines and red dorsal/anal markings; females are plainer and show a dark spot near the rear of the dorsal fin. TFA notes juveniles under roughly 3–4 months can resemble females, so young fish should not be confidently sexed from colour alone.',
    adultSizeAndFootprint: 'Adult size references use different measurement bases: Seriously Fish reports about 5.5 cm standard length; Aquarium Co-Op gives about 5–6 cm; TFA reports 5–6.5 cm total length, with adult males around 5–6.5 cm TL and females around 4–5 cm TL. Do not compare SL and TL as if identical. Aquarium footprint recommendations also differ: Aquarium Co-Op gives about 54 L as a lower-end pair setup, while TFA recommends at least 76 L (20 US gal), with 110 L (29 US gal) preferred for a male and 2–3 females. The larger footprint is the more cautious group-housing recommendation because male territory and female escape cover matter more than body length alone.',
    originAndHabitat: 'Endemic to Florida, USA, including the peninsula and Big Bend Gulf coast. Inhabits shallow, weedy marshes, ponds, lake margins, canals, ditches and slow or still waters with dense vegetation. TFA describes seasonal temperature variation and occasional slightly brackish coastal marsh populations; these observations do not make it a brackish-primary aquarium fish.',
    waterAndStability: 'Subtropical freshwater fish. Published aquarium ranges differ: TFA recommends 19–25 °C, pH 7.0–8.0, GH 10–20 dGH and KH 4–10 dKH; other consulted sources report broader tolerances around 18–30 °C and pH 6.5–8.5, with hardness reports extending lower. Treat TFA values as its preferred husbandry range, not a proven physiological limit; broader tolerance reports are not a reason to target extremes. Keep ammonia and nitrite at 0, and nitrate low (TFA suggests below 20 ppm). Stable conditions matter more than chasing a single number. TFA suggests 25–30% weekly water changes; do not add salt routinely to healthy freshwater tanks.',
    flowOxygenSubstrate: 'Use a secure lid because startled fish may jump; provide gentle-to-moderate filtration, dense fine-leaved plants (for example hornwort or Java moss), floating cover, plant clumps, wood and rocks to break sightlines and create separate territories. Spawning mops may provide additional egg-catching surfaces. TFA recommends bright enough lighting to grow natural algae film for grazing, while retaining shaded refuges. Avoid assuming every natural site is stagnant.',
    socialBehaviour: 'Females and juveniles are generally less territorial; mature males defend patches, chase rival males and may persistently pursue females, especially during spawning. TFA recommends one male with two or three females and says extra males need a much larger tank with distinct planted zones; Aquarium Co-Op also recommends a similar sex ratio. Treat this as a starting arrangement, not a guarantee: monitor individual behaviour and provide escape routes. TFA reports two males in a small tank may fight until the subordinate hides. Male aggression can also cause torn fins, chronic hiding and reduced feeding access. Juveniles under about 3–4 months may be difficult to sex reliably. TFA lists white cloud mountain minnows, zebra danios, rosy barbs, platies, bronze Corydoras and nerite snails as possible companions; adult Amano shrimp are a caution, while cherry shrimp/young shrimp, bettas, fancy guppies, angelfish and least killifish are listed as poor or risky matches. These are source recommendations, not universal guarantees; verify adult size, temperature, water and individual compatibility before mixing.',
    dietAndHealth: 'Omnivorous but strongly plant/algae-leaning. TFA estimates much of the wild diet is algae and soft plant matter, supplemented by insect larvae, small crustaceans and worms. It reports grazing hair/thread algae and sometimes soft black-beard-algae growth, but this is not a substitute for correcting the cause of an algae problem. Offer a vegetable/spirulina-based staple, algae film, occasional blanched spinach, zucchini or shelled peas, plus small live/frozen foods such as Daphnia or brine shrimp; bloodworms should be an occasional rich food. TFA suggests 2–3 small meals daily, each eaten within about two minutes, with grazing between meals; its printable sheet also suggests a weekly fasting day, which should be treated as that source’s husbandry routine rather than a proven requirement for every individual. Overfeeding reduces grazing and worsens water quality. TFA describes torn fins and persistent hiding as possible consequences of male harassment; pale or faded male colour can indicate stress, illness or loss of territory and is not diagnostic by itself. It also lists ich, fin rot and velvet as possible aquarium diseases, but these signs require diagnosis rather than automatic medication. Quarantine new fish, check water quality and injury/harassment first, and choose medication only after identifying the likely condition and checking species/treatment precautions.',
    lifespanGrowthSourcing: 'TFA reports a typical aquarium lifespan of 2–3 years and occasional fish reaching about 4 years. This is a source-reported estimate, not a guaranteed lifespan; reliable comparative captive data remain limited. TFA reports young fish sold around 2.5 cm may reach adult size at roughly 3–4 months under good feeding, but growth depends on conditions.',
    breeding: 'Egg-layer with fractional spawning. Accounts conflict substantially and must remain visible: Seriously Fish describes eggs deposited singly or in small groups on algae/other surfaces and reports no extended parental care; Aquarium Co-Op relays observations of some males defending and fanning eggs; TFA describes a more cichlid-like pattern in which a male selects dense plants or a shallow gravel depression, courts a female, guards/fans sticky eggs and drives intruders away. TFA reports 10–30 eggs per day over several days (about 50–100 across a spawning run), eggs around 1.2–1.5 mm, hatching in about 5–7 days at its suggested 22–25 °C breeding range, with fry becoming free-swimming 1–2 days later. These detailed clutch, nest and guarding claims are TFA-reported husbandry observations and are not independently confirmed by all sources; do not promise that every male will guard eggs. TFA advises conditioning a group for 1–2 weeks on varied live/frozen and vegetable foods, then removing females when spawning ends if the male is chasing them. It recommends leaving the male only while eggs are being guarded and removing him once fry are free-swimming, before fry predation may begin. First foods suggested by TFA are infusoria/green water, followed by newly hatched brine shrimp and finely crushed vegetable flake, in 3–5 small daily meals. TFA reports no need for dry incubation. No universal temperature rise or drop trigger is established by the sources reviewed; do not apply another species’ seasonal trigger to this fish.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best with similarly robust, active fish that tolerate its subtropical, moderately hard-water preference. Males may chase or nip slow, long-finned or timid fish; females need visual cover and feeding access. Delicate plants may be grazed or damaged. Small shrimp and shrimplets are vulnerable. TFA’s suggested tank-mate list is useful as a starting point but must be checked against the actual aquarium and individual fish.' },
    southAfricaLegal: legal,
    unresolved: [...unknowns, 'Reconcile the competing descriptions of egg deposition, nest/pit use, male egg guarding and duration of parental care; TFA reports more extensive guarding than Seriously Fish.', 'Verify TFA-reported clutch size, egg dimensions, hatching interval and fry-feeding schedule independently before treating them as established species-wide values.', 'Confirm juvenile sexing age and growth-to-maturity estimates across additional sources.', 'TFA lists ich, fin rot and velvet as possible diseases; species-specific medication sensitivities and treatment protocols remain unverified.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — American Flagfish care, feeding, behaviour, breeding and health (updated November 2026)', url: 'https://tropicalfishandaquariums.com/killifish/american-flagfish/' },
      { label: 'Seriously Fish — Florida Flagfish', url: 'https://www.seriouslyfish.com/species/jordanella-floridae/' },
      { label: 'Aquarium Co-Op — American Flagfish care and breeding', url: 'https://www.aquariumcoop.com/blogs/aquarium/flagfish' },
      { label: 'FishBase Field Guide — Flagfish', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Jordanella&SpeciesName=floridae&pda=1&sps=' }
    ]
  }, 'Spirulina or vegetable flakes as a staple; algae film for grazing; blanched spinach, zucchini or shelled peas; Daphnia or brine shrimp several times weekly; chopped bloodworms only occasionally. TFA gives a plant-heavy feeding plan.', 'TFA suggests 2–3 small feeds daily, each consumed within about two minutes, while allowing natural algae grazing. Observe body condition and water quality; its suggested weekly fasting day is a source-specific routine, not a universal requirement.', 'Feed in more than one area and provide cover so subordinate fish and females can reach food despite territorial chasing; watch for hiding, thinning or repeated missed meals.'),
};
