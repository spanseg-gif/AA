import { BRACKISH_FISH_RESEARCH_BATCH_02 } from './brackish-fish-research-batch-02';
import { BRACKISH_FISH_RESEARCH_BATCH_03 } from './brackish-fish-research-batch-03';
import { BRACKISH_FISH_RESEARCH_BATCH_04 } from './brackish-fish-research-batch-04';
import { BRACKISH_FISH_RESEARCH_BATCH_05 } from './brackish-fish-research-batch-05';
import { BRACKISH_FISH_RESEARCH_BATCH_06 } from './brackish-fish-research-batch-06';
import { BRACKISH_FISH_RESEARCH_BATCH_07 } from './brackish-fish-research-batch-07';
import { BRACKISH_FISH_RESEARCH_BATCH_08 } from './brackish-fish-research-batch-08';
import { BRACKISH_FISH_RESEARCH_BATCH_09 } from './brackish-fish-research-batch-09';
import { BRACKISH_FISH_RESEARCH_BATCH_10 } from './brackish-fish-research-batch-10';
import { FRESHWATER_FISH_RESEARCH_BATCH_01 } from './freshwater-fish-research-batch-01';
export type FishResearchProfile = {
  id: string;
  status: 'researched-draft' | 'research-incomplete';
  reviewedOn: string;
  identification: string;
  adultSizeAndFootprint: string;
  originAndHabitat: string;
  waterAndStability: string;
  flowOxygenSubstrate: string;
  socialBehaviour: string;
  dietAndHealth: string;
  lifespanGrowthSourcing: string;
  breeding: string;
  communitySuitability: { verdict: 'Yes' | 'Conditional' | 'No' | 'Not assessed'; reason: string };
  southAfricaLegal: string;
  unresolved: string[];
  sources: { label: string; url: string }[];
  researchChecklist?: { section: string; items: string[] }[];
  appliedResearchNotes?: { section: string; notes: string[] }[];
};

export const FISH_FEEDING_SUBCATEGORIES = [
  { id: 'adult-frequency', label: 'Adult feeding frequency', matches: ['adult feeding frequency', 'adult maintenance feeding schedule', 'adult feeding schedule'] },
  { id: 'juvenile-frequency', label: 'Juvenile feeding frequency', matches: ['juvenile feeding frequency', 'juvenile feeding schedule', 'subadult feeding'] },
  { id: 'fry-frequency', label: 'Fry feeding frequency', matches: ['fry feeding frequency', 'fry feeding schedule', 'first foods', 'yolk sac'] },
  { id: 'suitable-foods', label: 'Suitable food types', matches: ['suitable food types', 'suitable live foods', 'suitable frozen foods', 'vegetable and plant matter', 'food variety', 'prepared staple foods'] },
  { id: 'feeding-method', label: 'Feeding behaviour and method', matches: ['feeding behaviour and method', 'feeding behaviour', 'feeding location', 'feeding time', 'natural feeding adaptations'] },
  { id: 'portion-sizes', label: 'Portion sizes', matches: ['portion sizes', 'portion size', 'measured portions'] },
  { id: 'feeding-access', label: 'Feeding access in community aquariums', matches: ['feeding access in community aquariums', 'feeding access', 'community feeding', 'food access'] },
  { id: 'leftovers', label: 'Leftover food and removal', matches: ['leftover food and removal', 'leftovers', 'uneaten food', 'food removal'] },
  { id: 'underfeeding', label: 'Signs of underfeeding', matches: ['signs of underfeeding', 'underfeeding', 'hollow belly', 'sunken abdomen'] },
  { id: 'overfeeding', label: 'Signs of overfeeding', matches: ['signs of overfeeding', 'overfeeding', 'excessive feeding'] }
] as const;

export const FISH_RESEARCH_CHECKLIST = [
  { section: '1. Fish identification', items: [
    'Common name',
    'Scientific name',
    'Other common names, trade names and synonyms',
    'Fish type and classification',
    'Family',
    'Genus',
    'Natural distribution',
    'Natural habitat',
    'Wild-caught or captive-bred status'
  ]},
  { section: '2. Physical characteristics', items: [
    'Adult size — male',
    'Adult size — female',
    'Maximum recorded adult size',
    'Body shape and distinguishing physical features',
    'Sexual differences and reliable sex identification',
    'Growth rate and development',
    'Expected lifespan in captivity'
  ]},
  { section: '3. Aquarium size and environment', items: [
    'Suggested minimum aquarium volume, with assumptions',
    'Recommended aquarium dimensions — length, width and height',
    'Required swimming space and usable footprint',
    'Suitable aquarium setup',
    'Open swimming areas',
    'Hiding places, shelters and territory',
    'Plant and decoration requirements',
    'Lighting requirements',
    'Water flow and current requirements',
    'Oxygenation and surface movement requirements',
    'Filtration requirements and adult bioload'
  ]},
  { section: '4. Water parameters', items: [
    'Temperature — preferred and tolerated range',
    'pH — preferred and tolerated range',
    'GH (general hardness)',
    'KH (carbonate hardness)',
    'TDS (total dissolved solids)',
    'Salinity, where applicable',
    'Ammonia considerations and sensitivity',
    'Nitrite considerations and sensitivity',
    'Nitrate considerations and sensitivity',
    'Water stability requirements',
    'Sensitivity to sudden parameter changes and swings'
  ]},
  { section: '5. Substrate and aquarium layout', items: [
    'Recommended substrate',
    'Suitable substrate alternatives',
    'Unsuitable or potentially harmful substrate',
    'Bottom-dwelling and foraging requirements',
    'Digging, sifting or burrowing behaviour',
    'Plant compatibility and plant disturbance',
    'Wood, rock, cave and shelter requirements',
    'Natural habitat simulation and aquascape'
  ]},
  { section: '6. Feeding and nutrition', items: [
    'Adult feeding frequency',
    'Juvenile feeding frequency',
    'Fry feeding frequency',
    'Suitable food types',
    'Feeding behaviour and method',
    'Portion sizes',
    'Feeding access in community aquariums',
    'Leftover food and removal',
    'Signs of underfeeding',
    'Signs of overfeeding'
  ]},
  { section: '7. Behaviour and temperament', items: [
    'Temperament',
    'Activity level',
    'Preferred swimming region',
    'Day, dusk or night activity',
    'Territorial behaviour',
    'Aggression and triggers',
    'Shoaling or schooling behaviour',
    'Social hierarchy and conspecific interactions',
    'Minimum group size',
    'Preferred group size',
    'Male-to-female ratio, where applicable'
  ]},
  { section: '8. Tankmates and compatibility', items: [
    'Suitable tankmates',
    'Conditionally suitable tankmates and conditions',
    'Incompatible fish and reasons',
    'Shrimp compatibility and predation risk',
    'Crayfish compatibility and predation or injury risk',
    'Snail compatibility',
    'Other invertebrate compatibility',
    'Predation risks based on adult size and mouth/gape',
    'Competition risks — territory, activity and feeding',
    'Community aquarium suitability — Yes, Conditional or No, with reasons'
  ]},
  { section: '9. Breeding and reproduction', items: [
    'Type of breeding and reproductive mode',
    'Livebearer or egg-layer; specific reproductive method',
    'Breeding behaviour and courtship',
    'Sexual maturity — age and/or size',
    'Reliable sexing features and breeding sex ratio',
    'Conditioning diet and breeding preparation',
    'Breeding conditions and environmental triggers',
    'Temperature and water conditions for breeding',
    'Spawning requirements and egg-laying location',
    'Number of eggs or offspring, where documented',
    'Egg incubation and development period',
    'Fry or young development',
    'Parental care or absence of parental care',
    'Fry first foods and feeding schedule',
    'Fry survival, grow-out and separation considerations',
    'Breeding difficulty and responsible rehoming considerations'
  ]},
  { section: '10. Health and common problems', items: [
    'Common diseases and health conditions',
    'Parasites and parasite risks',
    'Bacterial infections',
    'Fungal infections',
    'Known genetic vulnerabilities',
    'Stress indicators and warning signs',
    'Common causes of illness',
    'Water-quality sensitivity and health consequences',
    'Quarantine requirements',
    'Prevention and evidence-based care',
    'Medication sensitivities, including salt or copper where species-specific evidence supports them'
  ]},
  { section: '11. Special considerations', items: [
    'Beginner suitability and reasons',
    'Intermediate or advanced care requirements',
    'Special equipment requirements',
    'Special dietary needs',
    'Wild-caught or captive-bred sourcing considerations',
    'Conservation status',
    'South African legal, import, possession and invasive-species considerations',
    'Common identification mistakes and look-alike species',
    'Important species-specific warnings'
  ]},
  { section: '12. Overall care assessment', items: [
    'Overall difficulty level',
    'Community suitability — Yes, Conditional or No, with explanation',
    'Main care challenges',
    'Recommended aquarium conditions',
    'Essential things an aquarist should know before acquiring this fish'
  ]}
] as const;

export function createPendingFishResearchProfile(id: string): FishResearchProfile {
  const pending = '';
  return {
    id, status: 'research-incomplete', reviewedOn: 'Not yet reviewed',
    identification: pending, adultSizeAndFootprint: pending, originAndHabitat: pending,
    waterAndStability: pending, flowOxygenSubstrate: pending, socialBehaviour: pending,
    dietAndHealth: pending, lifespanGrowthSourcing: pending, breeding: pending,
    communitySuitability: { verdict: 'Not assessed', reason: 'Compatibility has not yet been researched; do not treat this listing as stocking approval.' },
    southAfricaLegal: pending,
    unresolved: FISH_RESEARCH_CHECKLIST.flatMap(section => section.items),
    sources: [],
    researchChecklist: FISH_RESEARCH_CHECKLIST.map(section => ({ section: section.section, items: [...section.items] }))
  };
}


const CORYDORADINAE_GROUP_RESEARCH = {
  reviewedOn: '2026-12-26',
  adultSizeAndFootprint: '',
  flowOxygenSubstrate: 'Corydoras breathe primarily through their gills and can supplement oxygen uptake by gulping atmospheric air. The air passes through a thin-walled, highly vascularised posterior intestine where gas exchange occurs; residual gas is expelled through the vent. This is intestinal air breathing, not labyrinth breathing: Corydoras do not possess a labyrinth organ. Occasional brief surface gulps can be normal. Repeated or prolonged surfacing, several fish gasping together, rapid gill movement or lingering at the surface warrants checks of temperature, dissolved oxygen and surface movement, ammonia, nitrite and possible gill irritation or disease. Provide smooth fine sand or smooth rounded gravel; avoid sharp or abrasive substrate. Keep open areas for foraging and turning, with plants, wood and shaded retreats nearby. Do not crowd the usable floor with hardscape.',
  socialBehaviour: 'Corydoras are social, group-living catfish. Keep at least four together; six or more of the same species is a stronger practical starting point for many commonly kept species. Eight to ten or more may be beneficial where adult size, floor area, filtration and feeding capacity allow. Tiny shoaling species such as pygmaeus and hastatus may benefit from larger same-species groups. A mixed collection of single Corydoras species is not a reliable substitute for a proper same-species group. Never increase numbers beyond what the aquarium can safely support.',
  dietAndHealth: 'Corydoras are bottom-foraging omnivores that search the substrate for small food items. They are not algae-eating cleaners and must not be expected to survive on leftovers. Provide a deliberate, varied diet that reaches the bottom in suitable pieces, including quality sinking foods and appropriate frozen or live foods. Spread food across more than one accessible area when needed so faster tankmates or dominant individuals do not monopolise it. Monitor body condition and ensure every fish is feeding.',
  appliedResearchNotes: [
    { section: '3. Aquarium size and environment', notes: [
      'Required swimming space and usable footprint: Use a long, suitably wide footprint with open substrate and clear routes for the adult group to forage and move together. Increase usable floor area as group size or adult body size increases; tank volume alone does not establish adequate floor space.',
      'Suitable aquarium setup: Provide open foraging areas alongside planted or wooded cover and shaded retreats. The bottom should be treated as active habitat, not leftover space.',
      'Water flow and current requirements: Provide steady circulation suited to the individual species and its natural habitat. Avoid a strong jet across the entire bottom; retain calmer areas where fish can rest and forage.',
      'Oxygenation and surface movement: Maintain effective gas exchange and good dissolved oxygen through appropriate filtration and surface movement. Corydoras can also gulp air and exchange gases through a specialised intestine; occasional brief gulps can be normal, but repeated gasping or several fish surfacing together requires water-quality and oxygen checks.'
    ] },
    { section: '4. Water parameters', notes: [
      'Temperature — preferred and tolerated range: Requirements differ among species. Use the individual species’ supported range; do not apply one genus-wide temperature band.',
      'pH — preferred and tolerated range: Requirements differ among species. Match the selected species and maintain stable conditions rather than chasing a single genus-wide value.',
      'GH (general hardness): Check the individual species’ documented range. The reviewed group guide does not establish one shared GH target.',
      'KH (carbonate hardness): No single group-wide KH target is established by these sources; leave species-specific value unresolved until verified.',
      'TDS (total dissolved solids): No single group-wide TDS target is established by these sources; leave species-specific value unresolved until verified.',
      'Water stability requirements: Maintain clean, stable water and match the exact species rather than treating all Corydoras as identical.'
    ] },
    { section: '5. Substrate and aquarium layout', notes: [
      'Recommended substrate: Smooth fine sand supports natural sifting and foraging.',
      'Suitable substrate alternatives: Smooth, rounded gravel can work where it is not abrasive and the fish can forage safely.',
      'Unsuitable or potentially harmful substrate: Avoid sharp or abrasive material that may injure barbels or the underside.',
      'Bottom-dwelling and foraging requirements: Keep open substrate and feeding areas so the group can search the bottom naturally.',
      'Plant and decoration requirements: Plants and wood provide structure and cover, but leave open routes and foraging areas.',
      'Wood, rock, cave and shelter requirements: Provide nearby shaded retreats and cover without filling the entire floor with hardscape.'
    ] },
    { section: '6. Feeding and nutrition', notes: [
      'Adult feeding frequency: For healthy adult Corydoradinae in routine maintenance, one deliberate daily feeding is a practical starting point. Adjust the total ration to species, body size, activity, body condition and competition. A second smaller feed may help where competition, body condition or the individual species requires it; divide the daily ration rather than automatically doubling the total. Do not leave adults unfed for a week or longer as a routine schedule.',
      'Juvenile feeding frequency: Growing juveniles need reliable daily access to appropriately small, nutritious food. A daily sinking staple is a practical baseline; adjust food size and total ration as they grow. Where a juvenile is thin, growing poorly or being outcompeted, assess access and condition before increasing the total ration.',
      'Fry feeding frequency and first foods: Newly hatched fry generally use the yolk sac before external feeding begins, commonly for about 1–2 days depending on development. After yolk absorption, offer very small first foods such as powdered complete fry food, live microworms or appropriately sized newly hatched Artemia. A published Corydoras rearing protocol supports two small feeds daily; more frequent feeds should only be used when fry consume them and water quality can be maintained.',
      'Breeding and recovery feeding: Condition mature fish before spawning with a varied, nutrient-rich diet that includes a complete prepared staple and suitable live or frozen invertebrate foods. Some documented breeding protocols use more frequent feeding during conditioning; this is not the routine adult maintenance schedule. After spawning, illness or stress, return to normal portions according to appetite and body condition rather than automatically increasing food.',
      'Portion sizes and signs of inadequate or excessive feeding: There is no universal number of pellets, wafers or tablets per fish. Begin with a modest portion, observe actual intake and adjust for fish number, body size, food density and competition. Monitor individuals for progressive thinning, a hollow or pinched abdomen, poor juvenile growth or repeated missed meals. Persistent leftovers, food trapped in substrate, bloating where relevant, excess waste or deteriorating water quality indicate that portions or frequency may be excessive. A fish losing condition despite apparent feeding may be ill or excluded from food, not simply need a larger tank-wide ration.',
      'Food variety, suitable food types, rotation and nutritional balance: Use a complete, nutritionally balanced sinking food as the reliable staple, and rotate suitable live and frozen small invertebrates as supplements. Depending on species and size, examples include Daphnia, Artemia, chironomid larvae/bloodworm, Tubifex and other appropriately sized worms or crustaceans. Do not assume vegetable matter or algae wafers are a universal dietary requirement. Variety should complement the staple rather than displace it or increase the total ration unnecessarily.',
      'Food size, preparation and suitable prepared foods: Match particle size and format to mouth size and life stage. Suitable prepared options include complete sinking micro-pellets, granules, small pellets or tablets that reach the feeding zone and can be swallowed. Tiny species and fry may need small-grade or finely crushed food. Thaw frozen foods before offering them and avoid oversized or hard pieces that fish cannot swallow.',
      'Natural diet, feeding classification and feeding adaptations: Corydoradinae are generally benthic or bottom-foraging omnivores that search substrate and surfaces for small invertebrates, insect larvae, worms, crustaceans and other edible organic material. Diet varies by species and habitat. Some dwarf species, notably Gastrodermus hastatus, show greater use of pelagic zooplankton. Corydoras are not algae cleaners or a clean-up crew; they must not be expected to live on fish waste or leftovers. Their barbels and downward-facing mouths support substrate searching; some species also use midwater when feeding.',
      'Feeding behaviour, food access and feeding management: Food reaching the bottom does not prove every fish has eaten. Use sinking foods and place them in more than one open feeding area when necessary. Observe the whole group, especially shy, small, slow or subordinate individuals, and check whether larger or faster tankmates intercept the food. Adjust location and timing to the species’ activity pattern; feeding after lights dim may help some shy or evening-active fish, but confirm actual intake rather than assuming all Corydoradinae are nocturnal. Allow fish to finish actively eating, then remove remaining prepared or frozen food before it decays or is left overnight; inspect the substrate after feeding and remove fry-food residue regularly.'
    ] },
    { section: '7. Behaviour and temperament', notes: [
      'Temperament: Generally peaceful and non-territorial, although individuals may compete for food at feeding points.',
      'Preferred swimming region: Most species forage on the bottom. Pygmaeus and hastatus are notable small species that also use midwater.',
      'Shoaling or schooling behaviour: Corydoras often associate loosely, forage near one another, separate and regroup; they do not need to remain in a rigid synchronized school.',
      'Minimum group size: At least four is a lower practical floor, not a guarantee of ideal social conditions.',
      'Preferred group size: Six or more of the same species is a useful starting point for many common species; eight to ten or more can be better where space, filtration and feeding capacity allow. Pygmaeus and hastatus may benefit from larger groups.',
      'Male-to-female ratio, where applicable: No universal group sex ratio is established by the reviewed sources.'
    ] },
    { section: '8. Tankmates and compatibility', notes: [
      'Suitable tankmates: Choose peaceful species whose water requirements overlap and which do not harass Corydoras or prevent them from reaching food.',
      'Conditionally suitable tankmates and conditions: Other bottom-dwellers require assessment for space, feeding competition and whether they dominate or harass the bottom area.',
      'Incompatible fish and reasons: Avoid aggressive or predatory fish that can injure, harass or swallow Corydoras; assess adult size and behaviour rather than relying on a blanket community label.',
      'Community aquarium suitability — Yes, Conditional or No, with reasons: Often suitable with peaceful, compatible fish when water needs, bottom space and feeding access are appropriate. This is not approval for every community combination.'
    ] },
    { section: '9. Breeding and reproduction', notes: [
      'Breeding behaviour and courtship: Genus-level references describe seasonal associations with rising water and cooler rain influx; spawning cues and exact conditions vary by species and should not be copied as a universal recipe.',
      'Spawning requirements and egg-laying location: Egg placement differs among species and may include plants, glass, rocks or sheltered surfaces. Confirm the individual species before giving a specific spawning-site instruction.'
    ] },
    { section: '11. Special considerations', notes: [
      'Common identification mistakes and look-alike species: Julii Cory and Three-Lined Cory are frequently confused in trade. Glass & Gill distinguishes the finer, separate spotting of Julii from the reticulated pattern and lateral markings of Three-Lined Cory; confirm identity from reliable diagnostic features, not the shop label alone.',
    ] },
    { section: '10. Health and common problems', notes: [
      'Common health risks: no single disease profile applies to every Corydoradinae species. Check water quality, oxygenation, substrate hygiene, quarantine and stress before attributing illness to a species-specific vulnerability.',
      'Stress indicators and warning signs: repeated surface visits, group gasping, rapid gill movement, loss of appetite, damaged barbels or persistent hiding require investigation.',
      'Medication sensitivities: do not assume a universal salt or copper sensitivity; verify the exact medication and species before treatment.'
    ] },
    { section: '12. Overall care assessment', notes: [
      'Overall difficulty level: varies substantially by species; do not apply one genus-wide beginner rating.',
      'Main care challenges: correct species identification, matching water conditions, providing suitable floor area and same-species social groups, maintaining clean substrate and ensuring every fish receives food.',
      'Recommended aquarium conditions: use the individual species profile for temperature and chemistry; maintain stable, clean, well-oxygenated water and an open foraging area.',
      'Essential things an aquarist should know: Corydoradinae are not interchangeable. Confirm the exact species before selecting tankmates, temperature, aquarium dimensions or breeding conditions.'
    ] }
  ],
  sources: [
    { label: 'Glass & Gill — Corydoras care and species guide (South Africa)', url: 'https://www.glassandgill.co.za/pages/corydoras' },
    { label: 'Glass & Gill — Corydoras group size guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/should-corydoras-be-in-groups' },
    { label: 'Glass & Gill — Corydoras aquarium setup guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/the-perfect-corydoras-aquarium' },
    { label: 'Glass & Gill — Corydoras feeding guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/what-do-corydoras-eat' },
    { label: 'Glass & Gill — Best tankmates for Corydoras', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/best-tank-mates-for-corydoras' },
    { label: 'Glass & Gill — Corydoras water parameters guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/corydoras-water-parameters-temperature-ph-hardness' },
    { label: 'A-Z Animals — Cory catfish genus overview', url: 'https://a-z-animals.com/animals/cory-catfish/' },
    { label: 'Creature Companion — 10 common Cory catfish types', url: 'https://creature-companions.in/10-common-types-of-cory-catfish/' },
    { label: 'The Spruce Pets — 12 Corydoras species', url: 'https://www.thesprucepets.com/cory-species-1381075' },
    { label: 'Graham et al. — Aerial respiration in Corydoras aeneus', url: 'https://www.researchgate.net/publication/237986846_Aerial_respiration_in_the_catfish_Corydoras_aeneus_Callichthyidae' },
    { label: 'PubMed — Intestinal adaptations and aerial respiration', url: 'https://pubmed.ncbi.nlm.nih.gov/12597538/' },
    { label: 'Practical Fishkeeping — Why Corydoras take gulps from the surface', url: 'https://www.practicalfishkeeping.co.uk/features/why-do-corydoras-take-gulps-from-the-surface/' },
    { label: 'Comprehensive Corydoras husbandry protocol — adult and fry feeding', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/' },
    { label: 'Ornamental Aquatic Trade Association (OATA) — Freshwater catfish feeding and care', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/' },
    { label: 'Tropical Fish Hobbyist — Dwarf Corydoras and fry feeding', url: 'https://www.tfhmagazine.com/articles/freshwater/corydoras-in-miniature-full-article' },
    { label: 'Corydoras juvenile/subadult husbandry study', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11470158/' }
  ]
};



const CORYDORADINAE_FEEDING_SPECIFICS: Record<string, string[]> = {
  'hoplisoma-sterbai': ["Food variety, suitable food types, rotation and nutritional balance: Species-specific feeding profile recommends a quality sinking pellet or tablet as the staple, supplemented with suitable live or frozen Daphnia, Artemia and bloodworm."],
  'osteogaster-aenea': ["Natural diet, feeding classification and feeding adaptations: Seriously Fish describes this species as a foraging omnivore; the genus-level diet should not be interpreted as algae grazing or scavenging.","Food variety, suitable food types, rotation and nutritional balance: Suitable foods include sinking dried foods and small live or frozen items such as bloodworm and Tubifex; varied feeding is recommended."],
  'hoplisoma-panda': ["Food variety, suitable food types, rotation and nutritional balance: Species profile recommends a quality sinking pellet or tablet as staple, supplemented with Daphnia, Artemia, bloodworm and similar live or frozen foods."],
  'hoplisoma-paleatum': ["Natural diet, feeding classification and feeding adaptations: Wild gut analyses describe an opportunistic omnivore consuming worms, crustaceans, plant matter and other zoobenthos.","Food variety, suitable food types, rotation and nutritional balance: The species accepts varied aquarium foods; use a quality dried sinking food with regular small live or frozen foods."],
  'gastrodermus-pygmaeus': ["Food size, preparation and suitable prepared foods: Its very small mouth requires small-grade dried foods or food ground down before feeding; do not offer particles too large to swallow.","Food variety, suitable food types, rotation and nutritional balance: Small live and frozen foods such as sifted Daphnia and Artemia nauplii are recommended to support condition alongside suitable prepared foods.","Feeding behaviour, food access and feeding management: This tiny species can be intimidated by larger tankmates and may lose access to food; choose similarly sized, peaceful companions and observe that each fish actually feeds. It also uses midwater more than many Corydoradinae."],
  'gastrodermus-hastatus': ["Natural diet, feeding classification and feeding adaptations: Unlike many bottom-oriented Corydoradinae, this species is partly adapted to forage on pelagic zooplankton.","Food variety, suitable food types, rotation and nutritional balance: Its profile specifically recommends plenty of live Daphnia and Artemia, alongside small sinking dried foods and suitable frozen/live foods.","Feeding behaviour, food access and feeding management: Its small size and different feeding zone mean it does not compete well with much larger or more robust tankmates; ensure food is available in the water column as well as at the bottom."],
  'hoplisoma-julii': ["Food variety, suitable food types, rotation and nutritional balance: Species profile describes a foraging omnivore that accepts sinking dried foods and small live or frozen foods such as chironomid larvae/bloodworm and Tubifex; do not rely on leftovers."],
  'hoplisoma-metae': ["Food variety, suitable food types, rotation and nutritional balance: Species factsheet recommends quality flake and sinking tablet foods, with frozen bloodworm and suitable live whiteworms or Grindal worms as variety."],
  'hoplisoma-simile': ["Food variety, suitable food types, rotation and nutritional balance: Species profile recommends a quality sinking pellet or tablet as staple, supplemented with live and frozen Daphnia, Artemia, bloodworm and similar foods."],
  'brochis-arcuata': ["Food variety, suitable food types, rotation and nutritional balance: Species profile lists granular foods, sinking tablets, quality flake and frozen bloodworm; broader Corydoradinae sources also describe small live and frozen invertebrates as suitable variety."],
  'brochis-splendens': ["Natural diet, feeding classification and feeding adaptations: Described as an omnivorous foraging Corydoradinae; the species research records natural foods including insect larvae, worms and small crustaceans.","Food variety, suitable food types, rotation and nutritional balance: Use quality sinking granules or small pellets as staple; suitable sinking tablets, live Daphnia or microworms, and thawed frozen bloodworm or Daphnia can add variety. Match all foods to the fish’s size."],
  'aspidoras-raimundi': ["Natural diet, feeding classification and feeding adaptations: Seriously Fish describes Aspidoras as foraging omnivores.","Food variety, suitable food types, rotation and nutritional balance: Suitable foods include sinking dried foods and small live or frozen foods such as bloodworm and Tubifex. Do not rely on leftovers or expect this fish to clean the aquarium."],
  'hoplisoma-axelrodi': ["Food variety, suitable food types, rotation and nutritional balance: Species profile describes a foraging omnivore accepting sinking dried foods and small live or frozen foods such as bloodworm and Tubifex; variety supports condition."],
  'corydoras-septentrionalis': ["Food variety, suitable food types, rotation and nutritional balance: Species profile lists sinking dried foods and small live or frozen foods including bloodworm, brine shrimp and chopped earthworm."],
  'osteogaster-rabauti': ["Food variety, suitable food types, rotation and nutritional balance: Existing species factsheet-based research lists varied granular foods, sinking tablets, quality flake and frozen bloodworm, with suitable live foods as variety."],
  'osteogaster-sp-cw010': ["Food variety, suitable food types, rotation and nutritional balance: Existing species research records quality flake and tablet foods, with suitable frozen or live foods occasionally; exact species-specific feeding frequency and prey preference have not been verified."],
  'osteogaster-cw023': ["Food variety, suitable food types, rotation and nutritional balance: Existing species factsheet-based research records quality flake and tablet foods, with suitable frozen or live foods occasionally; exact species-specific feeding frequency and prey preference have not been verified."],
  'scleromystax-barbatus': ["Natural diet, feeding classification and feeding adaptations: Seriously Fish describes Scleromystax as foraging omnivores.","Food variety, suitable food types, rotation and nutritional balance: Suitable foods include sinking dried foods and small live or frozen foods such as bloodworm and Tubifex. Do not rely on leftovers or expect this species to clean the aquarium."],
  'hoplisoma-trilineatum': ["Food variety, suitable food types, rotation and nutritional balance: ScotCat lists commercial flake, granular and tablet foods, plus frozen bloodworm and Daphnia; live Daphnia, Cyclops, Grindal worms and bloodworms can provide variety. Whiteworms are suggested sparingly because of fat content."],
  'corydoras-adolfoi': ["Food variety, suitable food types, rotation and nutritional balance: Species research supports small sinking foods as a staple with suitable live and frozen invertebrates for variety; do not rely on algae-cleaning behaviour or leftovers.","Food size, preparation and suitable prepared foods: Choose small food particles appropriate to the species’ mouth; fry may take microworms or newly hatched Artemia after yolk-sac absorption."],
};

const CORYDORAS_SPECIES_RESEARCH: Record<string, Partial<FishResearchProfile>> = {
  'hoplisoma-sterbai': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: "Sterbai's Cory — Hoplisoma sterbai (Knaack, 1962), formerly Corydoras sterbai; family Callichthyidae, subfamily Corydoradinae. Native to the upper Rio Guaporé region of Brazil and Bolivia. Distinguish it from Brochis haraldschultzi: Sterbai has pale spots on a dark head, while haraldschultzi has darker markings on a lighter head.",
    adultSizeAndFootprint: 'the species care guide records up to 65 mm standard length; the species factsheet reports males around 6.0 cm and females around 6.5 cm. the species care guide gives a 45 × 30 cm base as its small-group reference; treat this as a source recommendation, not a universal stocking guarantee. Allow additional floor area for a larger same-species group and good feeding access.',
    originAndHabitat: 'Upper Rio Guaporé, Brazil, with records from Bolivia. Reported habitats include small tributaries, creeks, pools and flooded-forest areas.',
    waterAndStability: 'Temperature: 24–28°C is the overlap supported by the species care guide (24–28°C) and the species factsheet (23–28°C); the species database gives a cooler 21–25°C reference, so retain that source-specific difference rather than blending it into the main range. pH: 6.0–7.2 is the common range between the species care guide (6.0–7.6) and the species factsheet (6.0–7.2); the species database gives 6.0–8.0. GH: the species care guide reports 1–15 dGH; the species database gives a broader 2–25 dH. No reliable species-specific KH or TDS consensus found. Maintain stable, clean water; avoid abrupt changes and chronic substrate fouling.',
    dietAndHealth: 'Omnivorous bottom-forager. Use a quality sinking pellet or tablet as the staple and vary with appropriately sized live or frozen foods such as Daphnia, Artemia and bloodworm. Keep the substrate clean; poorly maintained or dirty substrate can damage barbels. Corydoras have sharp pectoral spines that can snag nets and puncture skin during handling.',
    breeding: 'Egg-layer and generally considered one of the easier Corydoras to spawn. the species care guide describes conditioning with varied live, frozen and prepared foods, then a large cooler-water change with increased oxygenation and flow when females are full of eggs. A male-to-female ratio around 2:1 is commonly recommended. Use gentle sponge filtration and fine plants or moss; exact incubation and fry schedule should be confirmed from a species-specific breeding record before publishing a fixed number.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with small-to-medium peaceful fish sharing compatible water conditions. Avoid large, aggressive or predatory tankmates. Assess other bottom-dwellers for floor-space and food competition; adult shrimp may coexist, but shrimplets and eggs may be eaten.' },
    unresolved: ['Species-specific KH and TDS','Reliable captive lifespan and growth curve','Exact egg incubation and fry first-food schedule','Species-specific health and medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ["Common name: Sterbai's Cory.", 'Scientific name: Hoplisoma sterbai (Knaack, 1962); formerly Corydoras sterbai.', 'Natural distribution: Upper Rio Guaporé, Brazil; also reported from Bolivia.', 'Distinguishing features: pale spots on a dark head; do not confuse with Brochis haraldschultzi, which has the contrasting dark-on-light head pattern.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 6.0 cm reported by the species factsheet.', 'Adult size — female: approximately 6.5 cm reported by the species factsheet.', 'Maximum recorded adult size: 65 mm standard length in the species care guide; the species database reports 6.8 cm standard length.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide gives a 45 × 30 cm base as a small-group reference; increase floor area for larger groups and ensure open foraging routes.', 'Water flow and current requirements: appreciates some water movement, but provide refuges and avoid excessive current.'] },
      { section: '4. Water parameters', notes: ['Temperature — preferred range: 24–28°C (common overlap of the species care guide and the species factsheet); the species database separately reports 21–25°C.', 'pH — reported care range: 6.0–7.2 (common overlap of the species care guide and the species factsheet); the species database reports 6.0–8.0.', 'GH (general hardness): the species care guide 1–15 dGH; the species database 2–25 dH. These are source ranges, not a claim that every value is equally optimal.', 'KH (carbonate hardness): species-specific target not established by the reviewed sources.', 'TDS (total dissolved solids): species-specific target not established by the reviewed sources.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: peaceful small-to-medium tetras, rasboras, danios and similarly calm fish with overlapping water requirements.', 'Incompatible fish and reasons: avoid large or aggressive fish capable of swallowing, injuring or persistently harassing them.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding difficulty: commonly described as relatively easy for a Corydoras.', 'Breeding conditions: condition with varied foods; a cooler, well-oxygenated water change and increased flow are reported spawning cues. Exact incubation time remains unresolved.'] }
    ],
    sources: [
      { label: "Seriously Fish — Hoplisoma sterbai", url: 'https://www.seriouslyfish.com/species/hoplisoma-sterbai' },
      { label: 'ScotCat — Hoplisoma sterbai factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_sterbai.html' },
      { label: 'FishBase — Corydoras sterbai summary', url: 'https://www.fishbase.org/summary/Corydoras-sterbai.html' }
    ]
  },
  'osteogaster-aenea': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Bronze Cory — Osteogaster aenea (Gill, 1858), formerly Corydoras aeneus. Family Callichthyidae, subfamily Corydoradinae. Taxonomic caution: the historic wide South American range appears to include a complex of similar taxa; many aquarium fish sold as bronze Corys are commercially farmed and may not represent O. aenea sensu stricto.',
    adultSizeAndFootprint: 'the species care guide and the species database report a maximum around 7.5 cm standard length. the species care guide gives an 80 × 30 cm aquarium base as its reference. Treat this as a species-care reference, not an automatic stocking approval; size the footprint and filtration for the adult group.',
    originAndHabitat: 'Type locality is Trinidad. The currently accepted distribution includes Trinidad and parts of northern South America, but the very broad historical South American range is taxonomically uncertain. The species is demersal and occurs in shallow streams, pools and flowing water; habitat conditions vary.',
    waterAndStability: 'Temperature: 25–27°C is the common overlap between the species care guide (21–27°C) and the species database records (including 25–28°C in one field-guide entry); retain the broader source ranges as context rather than presenting them as one universal optimum. pH: 6.0–8.0 is shared by the species care guide and the species database. GH: 5–15 dGH is the overlap between the species care guide (2–15 dGH) and the species database (5–19 dH). No reliable species-specific KH or TDS consensus found. Maintain clean, stable water and avoid sudden swings.',
    dietAndHealth: 'Omnivorous bottom-forager. Offer a varied diet that reaches the substrate, including quality sinking prepared foods and suitable small live or frozen invertebrate foods. Do not rely on leftovers or treat the fish as an algae cleaner. Maintain a clean, non-abrasive foraging surface and monitor barbels and body condition.',
    lifespanGrowthSourcing: 'the species care guide reports that aquarium fish sold under the bronze Cory name are almost all commercially farmed, but the taxonomic identity of some farmed stocks is uncertain; do not assume every fish labelled C. aeneus is wild O. aenea.',
    breeding: 'Oviparous egg-layer; O. aenea has been widely bred in captivity and is used in published husbandry protocols. Corydoradinae typically use a T-position during spawning and attach adhesive eggs to surfaces. Species-specific egg counts, incubation duration and fry schedule should not be stated without a source tied to the stock/line.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful and suitable with compatible peaceful fish when temperature, water quality, floor area and feeding access are appropriate. Avoid predatory or aggressive tankmates. Adult shrimp may coexist in some setups, but shrimplets, eggs and fry are vulnerable to opportunistic feeding.' },
    unresolved: ['Resolve the taxonomic identity of individual trade stocks','Species-specific KH and TDS','Reliable captive lifespan and growth curve','Detailed species-specific incubation and fry-rearing schedule','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Bronze Cory.', 'Scientific name: Osteogaster aenea (Gill, 1858); formerly Corydoras aeneus.', 'Taxonomic warning: the historical wide range attributed to C. aeneus likely includes similar but distinct taxa; trade labels such as schultzei or venezuelanus may be misapplied.', 'Wild-caught or captive-bred status: most aquarium trade fish sold as bronze Corys are commercially farmed; exact identity/provenance may be uncertain.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: about 7.5 cm standard length in the species care guide and the species database.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide gives an 80 × 30 cm base reference; adjust for group size, filtration, feeding and usable floor area.'] },
      { section: '4. Water parameters', notes: ['Temperature — source overlap: 25–27°C; the species care guide reports 21–27°C, while a the species database field-guide entry reports 25–28°C.', 'pH — common reported range: 6.0–8.0.', 'GH (general hardness): 5–15 dGH is the overlap of the species care guide (2–15 dGH) and the species database (5–19 dH).', 'KH (carbonate hardness): species-specific target not established by the reviewed sources.', 'TDS (total dissolved solids): species-specific target not established by the reviewed sources.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding status: captive breeding is well established, but exact egg counts, incubation and fry schedule should be tied to a documented breeding source rather than inferred from the genus.'] },
      { section: '11. Special considerations', notes: ['Important species-specific warning: aquarium trade identity can be uncertain because the old C. aeneus concept covered a broad complex of similar fish. Confirm supplier identity where possible.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Osteogaster aenea', url: 'https://www.seriouslyfish.com/species/osteogaster-aenea/' },
      { label: 'FishBase — Osteogaster aenea', url: 'https://www.fishbase.org/summary/Corydoras_aeneus.html' },
      { label: 'FishBase field guide — Osteogaster aenea', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Osteogaster&print=1&speciesname=aenea' },
      { label: 'Biosafety Clearing-House — Osteogaster aenea species profile', url: 'https://bch.cbd.int/es/database/ORGA/BCH-ORGA-SCBD-301188-1' }
    ]
  },
  'hoplisoma-panda': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Panda Cory — Hoplisoma panda, formerly Corydoras panda; family Callichthyidae, subfamily Corydoradinae. Native to the upper Amazon in Peru. The dark markings around the eyes and caudal peduncle give the familiar panda-like appearance.',
    adultSizeAndFootprint: 'the species care guide records up to 50 mm standard length and gives a 45 × 30 cm base as a small-group reference. Increase usable floor area as group size and bioload rise; keep open substrate for foraging.',
    originAndHabitat: 'Upper Amazon, Peru. Reported from clearwater and blackwater streams and tributaries, often with sandy bottoms. Some habitats receive seasonal Andean meltwater and can cool to around 19°C; this is a natural seasonal observation, not a recommendation to expose captive-bred stock to abrupt chilling.',
    waterAndStability: 'For established captive-bred stock, the species care guide gives 22–25°C, pH 6.0–7.4 and GH 1–12 dGH. Wild populations experience seasonal cooler inflows; do not treat the approximately 19°C habitat observation as a routine target or use sudden cooling. No species-specific KH or TDS target confirmed. Keep conditions stable and water clean.',
    dietAndHealth: 'Omnivorous and readily accepts quality sinking pellets or tablets, supplemented with appropriately sized live or frozen Daphnia, Artemia and bloodworm. Ensure all individuals receive food. Poor substrate hygiene can damage barbels; Corydoras also have sharp pectoral spines, so handle carefully.',
    lifespanGrowthSourcing: 'the species care guide reports that virtually all aquarium-trade specimens are commercially farmed. Wild-caught and captive-bred fish may differ in adaptation to aquarium conditions.',
    breeding: 'Oviparous egg-layer. the species care guide describes breeding similarly to other Corydoras: condition with varied foods, use a higher male ratio (around two males per female), then a large cooler-water change with increased oxygenation and flow when females are full of eggs. Exact incubation and fry schedule remain unresolved for this profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with small, calm fish that share its cooler temperature preference. Avoid long-term warm-water communities and predatory or boisterous tankmates. Assess bottom-space and food competition; adult shrimp may coexist, while shrimplets and eggs can be eaten.' },
    unresolved: ['Species-specific KH and TDS','Exact captive lifespan and growth curve','Species-specific egg incubation and fry first-food schedule','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Panda Cory.', 'Scientific name: Hoplisoma panda; formerly Corydoras panda.', 'Natural distribution: upper Amazon basin, Peru.', 'Natural habitat: clearwater and blackwater streams and tributaries, often over sand; seasonal meltwater can lower wild temperatures.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 50 mm standard length.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: 45 × 30 cm base is the the species care guide small-group reference; increase floor area for a larger group and maintain open foraging space.'] },
      { section: '4. Water parameters', notes: ['Temperature — captive-care reference: 22–25°C. Do not turn the approximately 19°C seasonal wild-water observation into an abrupt cooling instruction.', 'pH — reported range: 6.0–7.4.', 'GH (general hardness): 1–12 dGH.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding conditions: varied conditioning foods; a cooler, large water change and increased oxygenation/flow are reported Corydoras spawning cues. Exact egg and fry timings remain unverified for this species.'] },
      { section: '11. Special considerations', notes: ['Wild habitat can cool seasonally; captive-bred specimens are generally maintained at 22–25°C and should not be chilled abruptly.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hoplisoma panda', url: 'https://www.seriouslyfish.com/species/hoplisoma-panda' },
      { label: 'FishBase — Gastrodermus/Corydoradinae husbandry references', url: 'https://www.fishbase.org/' }
    ]
  },
  'hoplisoma-paleatum': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Peppered Cory — Hoplisoma paleatum, formerly Corydoras paleatus; family Callichthyidae, subfamily Corydoradinae. Native to southern Brazil, Uruguay, Paraguay and Argentina.',
    adultSizeAndFootprint: 'the species care guide records up to 70 mm standard length and gives a 61 × 38 cm base reference. This is a larger-bodied Corydoras than the dwarf species; provide substantial open bottom area for a same-species group.',
    originAndHabitat: 'Southern Brazil, Uruguay, Paraguay and Argentina. Occurs in rivers, tributaries and standing waters including pools and small lakes.',
    waterAndStability: 'the species care guide gives 22–26°C, pH 6.0–7.0 and GH 0–12 dGH. A separate older husbandry source reports a lower temperature range for some populations; because locality and source differences exist, use 22–26°C as the current species-profile reference and retain lower figures as a source-specific observation rather than the default. No species-specific KH or TDS consensus found. Maintain stable pH and clean water.',
    dietAndHealth: 'Wild gut analyses indicate an opportunistic omnivore consuming worms, crustaceans, plant matter and other bottom-dwelling food items. In aquaria, provide varied quality sinking prepared foods and suitable small live/frozen foods. Poorly maintained or abrasive substrate can contribute to barbel damage.',
    lifespanGrowthSourcing: 'Most aquarium-trade fish are captive-bred; wild-caught specimens may show stronger colour. A reliable species-specific captive lifespan and growth curve were not established in the reviewed sources.',
    breeding: 'Oviparous egg-layer. Breeds in the general Corydoras manner; exact species-specific egg count and incubation schedule were not established here. Do not publish a fixed number without a species-specific breeding record.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with calm fish that share its relatively cooler temperature range. Avoid keeping it long-term in warmer tropical communities that require higher temperatures. Assess floor-space and feeding competition; small offspring of shrimp and fish may be eaten.' },
    unresolved: ['Resolve lower-temperature source discrepancy by population/locality','Species-specific KH and TDS','Captive lifespan and growth curve','Exact incubation and fry schedule','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Peppered Cory.', 'Scientific name: Hoplisoma paleatum; formerly Corydoras paleatus.', 'Natural distribution: southern Brazil, Uruguay, Paraguay and Argentina.', 'Natural habitat: rivers, tributaries, pools and small lakes.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 70 mm standard length.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide gives a 61 × 38 cm base reference; maintain open bottom area for a group.'] },
      { section: '4. Water parameters', notes: ['Temperature — current the species care guide reference: 22–26°C; lower values reported by older sources should remain source-specific until population context is verified.', 'pH — 6.0–7.0.', 'GH (general hardness): 0–12 dGH in the species care guide.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '11. Special considerations', notes: ['Temperature compatibility: this species is a cooler-water Corydoras; avoid long-term placement in a warm community solely because it is sold as a tropical fish.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hoplisoma paleatum', url: 'https://www.seriouslyfish.com/species/hoplisoma-paleatum' },
      { label: 'CAT CHAT — Corydoras breeding and species notes', url: 'https://www.catfishstudygroup.org/pdf/journal/2004_1.pdf' }
    ]
  },
  'gastrodermus-pygmaeus': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Pygmy Cory — Gastrodermus pygmaeus (Knaack, 1966), formerly Corydoras pygmaeus; family Callichthyidae, subfamily Corydoradinae. Distinguish it from G. hastatus: pygmaeus has a dark lateral stripe running along the body, whereas hastatus has a distinct dark caudal-peduncle spot.',
    adultSizeAndFootprint: 'the species database reports a maximum of 2.1 cm standard length for male/unsexed specimens. No reliable species-specific minimum footprint was established in the sources reviewed; provide a long, open aquarium footprint for an active same-species group rather than using body size alone to justify a tiny tank.',
    originAndHabitat: 'Recorded from the Madeira River basin in Brazil, with older hobby literature also documenting records in tributaries of the Madeira and nearby Amazonian systems. It is a tiny shoaling Corydoradinae that can use the midwater as well as the bottom.',
    waterAndStability: 'the species database reports pH 6.0–8.0, GH 2–25 dH and 22–26°C. These are broad database ranges, not a narrow optimum. No species-specific KH or TDS consensus found. Maintain clean, stable water and avoid abrupt changes.',
    dietAndHealth: 'Small omnivorous forager. Use fine-sized sinking foods that the fish can swallow, with appropriately sized small live or frozen foods. Ensure food is not monopolised by larger tankmates; do not rely on leftovers. Avoid housing with fish large enough to view these tiny Corys as prey.',
    breeding: 'Oviparous egg-layer. the species database describes the female carrying 2–4 eggs between the pelvic fins while the male fertilises them, then attaching the sticky eggs to a suitable surface; this sequence repeats, with about 100 eggs reported in the cited account. Provide fine plants or spawning surfaces and remove eggs/adults as needed to protect eggs. Exact incubation and fry first-food schedule remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful but exceptionally small. Best with similarly small, calm species. Larger fish may prey on adults, and eggs or fry are vulnerable. Do not assume adult shrimp or small fish offspring are safe; separate breeding stock when raising young.' },
    unresolved: ['Species-specific minimum footprint and adult bioload','Species-specific KH and TDS','Reliable captive lifespan and growth curve','Egg incubation and fry first-food schedule','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Pygmy Cory.', 'Scientific name: Gastrodermus pygmaeus (Knaack, 1966); formerly Corydoras pygmaeus.', 'Natural distribution: Madeira River basin, South America.', 'Identification from Tail-spot Pygmy Cory: pygmaeus has a dark lateral body stripe; hastatus has a dark diamond-like spot at the caudal peduncle.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 2.1 cm standard length in the species database.'] },
      { section: '3. Aquarium size and environment', notes: ['Required swimming space and usable footprint: despite its tiny adult size, provide open routes and enough floor and midwater space for a same-species group; do not choose a tank by litres alone.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species database range: 22–26°C.', 'pH — the species database range: 6.0–8.0.', 'GH (general hardness): the species database range 2–25 dH.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred swimming region: unlike most Corydoras, pygmaeus regularly uses midwater as well as the bottom.', 'Preferred group size: maintain a substantial same-species group; exact optimum group size is not established by the cited species account.'] },
      { section: '8. Tankmates and compatibility', notes: ['Predation risks based on adult size and mouth/gape: because adults reach only about 2.1 cm standard length, avoid fish large enough to swallow or hunt them.'] },
      { section: '9. Breeding and reproduction', notes: ['Egg-laying method: female carries 2–4 eggs between pelvic fins during fertilisation, then attaches adhesive eggs to a surface; the cycle repeats. About 100 eggs are reported in the cited the species database account.', 'Egg incubation and fry first foods: species-specific timing and first-food schedule remain unresolved.'] },
      { section: '11. Special considerations', notes: ['Small adult size does not make this species safe with predatory tankmates or remove its need for an adequate same-species group, appropriately sized food and suitable filtration.'] }
    ],
    sources: [
      { label: 'FishBase — Gastrodermus pygmaeus', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=12194&lang=English' },
      { label: 'CAT CHAT — Pygmy Cory and related species', url: 'https://www.catfishstudygroup.org/pdf/journal/2009_1.pdf' },
      { label: 'Seriously Fish — Corydoras species guide', url: 'https://www.seriouslyfish.com/' }
    ]
  },
  'gastrodermus-hastatus': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Tail-spot Pygmy Cory — Gastrodermus hastatus, formerly Corydoras hastatus; family Callichthyidae, subfamily Corydoradinae. Distinguish it from G. pygmaeus by its dark, roughly diamond-shaped caudal-peduncle spot; pygmaeus has a long dark lateral stripe.',
    adultSizeAndFootprint: 'A reliable adult maximum and species-specific minimum aquarium footprint were not confirmed from the sources retrieved in this pass. Do not substitute a pygmaeus size figure or invent a litre minimum; keep this field unresolved pending a species-specific measurement source.',
    originAndHabitat: 'Recorded across the Amazon and Río Paraguay basins, including Brazil, Bolivia, Paraguay and northeastern Argentina. Unlike most Corydoras, it swims in midwater and may form mixed shoals with similarly patterned small characins. the specialist catfish group field notes describe natural groups of roughly 15–20 individuals.',
    waterAndStability: 'No sufficiently supported species-specific consensus for temperature, pH, GH, KH or TDS was confirmed in the sources retrieved in this pass. Do not copy a generic genus range into the normal field as a species target. Maintain clean, stable freshwater and update this section when species-specific water records are checked.',
    dietAndHealth: 'Small omnivorous forager. Provide fine-sized sinking foods and suitable tiny live/frozen foods; because this species uses midwater, ensure food is available in the water column as well as at the bottom. Prevent larger tankmates from outcompeting it.',
    breeding: 'Oviparous Corydoradinae; detailed species-specific breeding conditions, egg counts, incubation and fry foods were not verified in this pass. Do not copy the pygmaeus egg count or assume identical timing.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and tiny, with unusual midwater shoaling behaviour. Keep with similarly small, non-predatory fish. Larger tankmates may prey on adults; eggs and fry are vulnerable. Assess food competition in the water column.' },
    unresolved: ['Verified adult size and sexual dimorphism','Species-specific aquarium footprint','Species-specific temperature, pH, GH, KH and TDS','Species-specific egg count, incubation and fry diet','Captive lifespan and trade sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Tail-spot Pygmy Cory.', 'Scientific name: Gastrodermus hastatus; formerly Corydoras hastatus.', 'Natural distribution: Amazon and Río Paraguay basins; Brazil, Bolivia, Paraguay and northeastern Argentina are reported.', 'Identification from Pygmy Cory: hastatus has a dark diamond-like spot at the tail base; pygmaeus has a continuous dark lateral stripe.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male and female: not confirmed from the species-specific sources retrieved; do not copy pygmaeus measurements.'] },
      { section: '3. Aquarium size and environment', notes: ['Required swimming space and usable footprint: provide open midwater as well as bottom area because this species does not remain exclusively benthic.'] },
      { section: '4. Water parameters', notes: ['Temperature, pH, GH, KH and TDS: species-specific values not yet verified; keep unresolved rather than substituting a generic Corydoras range.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred swimming region: midwater; unlike most Corydoras, it forms shoals away from the substrate.', 'Natural group observation: the specialist catfish group describes natural groups of approximately 15–20; treat this as a field observation, not a universal aquarium minimum.'] },
      { section: '8. Tankmates and compatibility', notes: ['Predation risks based on adult size and mouth/gape: avoid larger fish that could swallow this small species; exact adult size still needs verification.'] },
      { section: '9. Breeding and reproduction', notes: ['Species-specific breeding method, egg count, incubation and fry first foods remain unresolved; do not copy G. pygmaeus figures.'] },
      { section: '11. Special considerations', notes: ['Its tiny adult size and midwater behaviour do not make this species safe with predatory tankmates or remove its need for an adequate same-species group, appropriately sized food and suitable filtration.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Gastrodermus hastatus', url: 'https://www.seriouslyfish.com/species/gastrodermus-hastatus' },
      { label: 'Catfish Study Group — Cat Chat, dwarf Corydoras notes', url: 'https://www.catfishstudygroup.org/pdf/journal/2009_1.pdf' }
    ]
  },
  'hoplisoma-julii': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Julii Cory — Hoplisoma julii (Steindachner, 1906), formerly Corydoras julii. Native to coastal river systems south of the Amazon delta in northeastern Brazil. Often confused with H. trilineatum; true H. julii has numerous small distinct head spots, while H. trilineatum generally has vermiform/reticulated head markings. Many trade fish labelled Julii may be H. trilineatum.',
    adultSizeAndFootprint: 'the species care guide records up to 55 mm standard length and recommends a 90 × 30 cm aquarium base. the species factsheet reports males around 5.5 cm and females around 6 cm. Provide open bottom space for a same-species group.',
    originAndHabitat: 'Coastal river systems in northeastern Brazil, south of the Amazon delta; recorded from river basins in Piauí, Maranhão, Pará and Amapá. Some wider-range reports may represent misidentifications.',
    waterAndStability: 'the species care guide gives 20–26°C, pH 5.5–7.5 and GH 2–12 dGH. the species factsheet gives 23–27°C and pH 6.0–7.2. Common overlap: 23–26°C and pH 6.0–7.2. No species-specific KH or TDS consensus found. Keep water stable and substrate clean.',
    dietAndHealth: 'Foraging omnivore. Provide varied sinking dried foods and appropriately sized live or frozen foods such as chironomid larvae and other small invertebrates. Never rely on leftovers or describe it as a cleaner. Keep sand or smooth rounded gravel scrupulously clean to protect barbels.',
    breeding: 'Oviparous egg-layer. Detailed species-specific breeding timings were not confirmed in this pass. Corydoras-style conditioning and spawning triggers may be useful as general context, but exact egg count, incubation and fry feeding should remain unresolved until verified for H. julii.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful with similarly sized, calm fish sharing its water range. Avoid aggressive or predatory tankmates and ensure bottom space and feeding access. Adult shrimp may coexist depending on setup, but shrimplets, eggs and fry are vulnerable.' },
    unresolved: ['Resolve trade misidentification with H. trilineatum','Species-specific KH and TDS','Species-specific breeding timing and fry schedule','Captive lifespan and growth curve','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Julii Cory; also traded as Leopard Cory.', 'Scientific name: Hoplisoma julii (Steindachner, 1906); formerly Corydoras julii.', 'Natural distribution: coastal river systems in northeastern Brazil south of the Amazon delta.', 'Common identification mistake: H. julii has fine, distinct head spots; H. trilineatum generally has vermiform/reticulated head markings. Many fish sold as Julii may be H. trilineatum.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm reported by the species factsheet.', 'Adult size — female: approximately 6.0 cm reported by the species factsheet.', 'Maximum recorded adult size: 55 mm standard length in the species care guide.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide recommends a 90 × 30 cm base; keep clear foraging routes and increase space for larger groups.'] },
      { section: '4. Water parameters', notes: ['Temperature — common overlap: 23–26°C (the species care guide 20–26°C; the species factsheet 23–27°C).', 'pH — common overlap: 6.0–7.2 (the species care guide 5.5–7.5; the species factsheet 6.0–7.2).', 'GH (general hardness): the species care guide 2–12 dGH.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '11. Special considerations', notes: ['Common identification mistake: trade labels are unreliable; inspect head pattern and confirm provenance before treating a specimen as true H. julii.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hoplisoma julii', url: 'https://www.seriouslyfish.com/species/hoplisoma-julii' },
      { label: 'ScotCat — Hoplisoma julii factsheet', url: 'https://www.scotcat.com/callichthyidae/hoplisoma_julii.htm' },
      { label: 'ScotCat — Hoplisoma trilineatum comparison', url: 'https://www.scotcat.com/factsheets/hoplisoma_trilineatum.htm' }
    ]
  },
  'hoplisoma-metae': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Bandit Cory — Hoplisoma metae (Eigenmann, 1914), formerly Corydoras metae; family Callichthyidae, subfamily Corydoradinae. Native to the Rio Meta basin in Colombia. The dark eye band crossing the head is a key identifying feature.',
    adultSizeAndFootprint: 'the species factsheet reports males around 4.5 cm and females around 5.0 cm. A species-specific minimum footprint was not established in the sources retrieved; provide a long enough open bottom area for a same-species group rather than inventing a volume.',
    originAndHabitat: 'Rio Meta basin, Colombia. More detailed species-specific habitat measurements were not established in the retrieved sources.',
    waterAndStability: 'the species factsheet gives 22–25°C and pH 6.0–7.2. A second independent species-specific source is still needed to establish consensus. GH, KH and TDS are unresolved. Keep water clean and stable.',
    dietAndHealth: 'Accepts quality flake, sinking tablets and suitably sized frozen foods such as bloodworm; varied live foods including whiteworms and grindal worms can be offered. Ensure food reaches the bottom and all fish feed.',
    breeding: 'Oviparous egg-layer. the species factsheet describes reproduction as following the general Corydoras/Hoplisoma pattern but does not provide a species-specific egg count, incubation period or fry schedule. Keep those details unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with small, calm fish with compatible water needs. Maintain a same-species group of six or more where the aquarium footprint and filtration allow. Avoid predatory fish and assess bottom-space and food competition.' },
    unresolved: ['Independent second source for temperature and pH','Species-specific GH, KH and TDS','Species-specific natural habitat detail','Egg count, incubation and fry schedule','Captive lifespan and sourcing proportions','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Bandit Cory.', 'Scientific name: Hoplisoma metae (Eigenmann, 1914); formerly Corydoras metae.', 'Natural distribution: Rio Meta basin, Colombia.', 'Distinguishing feature: dark band crossing the eyes and head.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 4.5 cm reported by the species factsheet.', 'Adult size — female: approximately 5.0 cm reported by the species factsheet.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet reference: 22–25°C; a second independent species-specific range is still required.', 'pH — the species factsheet reference: 6.0–7.2; independent confirmation is still required.', 'GH, KH and TDS: species-specific values not yet established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred group size: the species factsheet recommends purchasing at least six specimens.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding pattern: the species factsheet describes general Corydoras/Hoplisoma-style reproduction; exact species-specific timings and fry care remain unresolved.'] }
    ],
    sources: [{ label: 'ScotCat — Hoplisoma metae factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_metae.html' }]
  },
  'hoplisoma-simile': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Similis Cory — Hoplisoma simile (Hieronimus, 1991), formerly Corydoras similis; also traded as False Blotch-tail Cory or Smudge-spot Cory. Native to the Madeira River basin in Brazil, including the Jamari River drainage in Rondônia.',
    adultSizeAndFootprint: 'the species factsheet reports males around 5.5 cm and females around 6.0 cm, while the species database reports a maximum 3.8 cm standard length. These measurements are not directly comparable and the discrepancy needs a measurement-basis check. Do not choose a tank size from the smaller figure alone; allow open floor area for a group.',
    originAndHabitat: 'Madeira River basin, Brazil, including the Jamari River drainage in Rondônia. the species factsheet notes it occurs alongside other Corydoradinae in its natural habitat.',
    waterAndStability: 'Temperature: 22–26°C is supported by the species factsheet and the species database. pH: 6.0–7.2 is the common overlap between the species factsheet (6.0–7.2) and the species database (6.0–8.0). GH: the species factsheet gives 6–15 dGH and the species database gives 2–25 dH; 6–15 dGH is the overlap. KH and TDS not established. Maintain stable, clean water.',
    dietAndHealth: 'Readily accepts commercial flake, granular and tablet foods, plus frozen foods such as bloodworm and Daphnia. Suitable live foods include Daphnia, Cyclops, Grindal worms and bloodworm. Ensure prepared food reaches the bottom and is not monopolised.',
    breeding: 'Oviparous egg-layer. Species-specific breeding timing, egg number, incubation and fry schedule were not established in the retrieved sources; do not copy another species’ figures.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suited to small-to-medium calm tankmates such as tetras, rasboras and danios when water needs overlap. Keep six or more together. Avoid predatory fish and assess bottom-space and food competition.' },
    unresolved: ['Resolve adult-size measurement discrepancy (the species factsheet vs the species database)','Species-specific KH and TDS','Species-specific breeding and fry-rearing details','Captive lifespan and trade sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Similis Cory; also called False Blotch-tail Cory or Smudge-spot Cory.', 'Scientific name: Hoplisoma simile (Hieronimus, 1991); formerly Corydoras similis.', 'Natural distribution: Madeira River basin, Brazil; Jamari River drainage in Rondônia.'] },
      { section: '2. Physical characteristics', notes: ['Adult size: the species factsheet reports males 5.5 cm and females 6.0 cm; the species database reports 3.8 cm standard length. Measurement basis must be reconciled before treating these as equivalent.'] },
      { section: '4. Water parameters', notes: ['Temperature — 22–26°C (the species factsheet and the species database).', 'pH — common overlap 6.0–7.2 (the species factsheet 6.0–7.2; the species database 6.0–8.0).', 'GH (general hardness): common overlap 6–15 dGH (the species factsheet 6–15; the species database 2–25 dH).', 'KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred group size: Keep six or more together individuals.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: small-to-medium peaceful tetras, rasboras and danios with overlapping water requirements.'] }
    ],
    sources: [
      { label: 'ScotCat — Hoplisoma simile factsheet', url: 'https://www.scotcat.com/callichthyidae/hoplisoma_simile.htm' },
      { label: 'FishBase — Hoplisoma simile', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=49839&lang=English' },
      { label: 'ScotCat — Hoplisoma simile species notes', url: 'https://www.scotcat.com/factsheets/hoplisoma_similie.htm' }
    ]
  },
  'brochis-arcuata': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Skunk Cory — Brochis arcuata (Elwin, 1938), formerly Corydoras arcuatus; also called Arched Cory. Family Callichthyidae, subfamily Corydoradinae. The broad dark arched stripe from the snout, across the eye and along the back to the tail is distinctive.',
    adultSizeAndFootprint: 'the species factsheet reports males around 7.5 cm and females around 8.0 cm, while the species database reports 4.8 cm standard length. The measurement bases are not directly comparable and should be reconciled; plan for a medium-to-large Corydoradinae and do not use the smaller standard-length figure as total length.',
    originAndHabitat: 'Reported from the Rio Madeira near the Humaitá region of Brazil; the species database records the upper Amazon basin. The exact extent of the distribution needs taxonomic/locality reconciliation.',
    waterAndStability: 'Temperature: 22–26°C is the overlap of the species factsheet (22–26°C) and the species database (22–26°C). pH: 6.0–7.2 is the common overlap of the species factsheet (6.5–7.2 in one factsheet) and the species database (6.0–8.0). the species database gives GH 2–25 dH; no narrower independent GH consensus found. KH and TDS unresolved. Maintain clean, stable water.',
    dietAndHealth: 'Accepts a varied omnivorous diet including granular foods, sinking tablets, quality flake and frozen bloodworm. Maintain smooth, clean substrate for snout-led foraging; avoid abrasive surfaces.',
    breeding: 'Oviparous egg-layer. the species database describes a Corydoradinae-style egg-transfer sequence for this species: the female holds 2–4 eggs between the pelvic fins during fertilisation, then attaches sticky eggs to a surface; repeated cycles may yield about 100 eggs in the cited account. Incubation and fry schedule remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'the species factsheet describes it as suitable for a community with smaller tankmates such as rasboras and tetras. Confirm adult size and floor-space needs, avoid aggressive or predatory fish, and assess food competition. Eggs and fry remain vulnerable.' },
    unresolved: ['Resolve adult-size measurement basis','Confirm exact distribution limits','Species-specific GH, KH and TDS','Egg incubation and fry first-food schedule','Captive lifespan and sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Skunk Cory; also called Arched Cory.', 'Scientific name: Brochis arcuata (Elwin, 1938); formerly Corydoras arcuatus.', 'Natural distribution: Rio Madeira, Humaitá region, Brazil; the species database also records the upper Amazon basin.', 'Distinguishing feature: broad dark arched stripe running from the mouth/eye along the back to the tail.'] },
      { section: '2. Physical characteristics', notes: ['Adult size: the species factsheet reports males 7.5 cm and females 8.0 cm; the species database reports 4.8 cm standard length. Measurement basis needs reconciliation.'] },
      { section: '4. Water parameters', notes: ['Temperature — 22–26°C (the species factsheet and the species database).', 'pH — common overlap 6.5–7.2 (the species factsheet 6.5–7.2; the species database 6.0–8.0).', 'GH (general hardness): the species database 2–25 dH; narrower consensus not established.', 'KH and TDS: species-specific values not established.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: peaceful smaller fish such as rasboras and tetras, provided adult size and feeding access are considered.'] },
      { section: '9. Breeding and reproduction', notes: ['Egg-laying sequence: female carries 2–4 eggs between pelvic fins during fertilisation, then attaches adhesive eggs to a surface; the species database cites about 100 eggs per repeated spawning sequence. Exact incubation and fry timing unresolved.'] }
    ],
    sources: [
      { label: 'ScotCat — Brochis arcuata', url: 'https://www.scotcat.com/callichthyidae/brochis_arcuata.htm' },
      { label: 'FishBase — Brochis arcuatus', url: 'https://www.fishbase.org/summary/Brochis_arcuatus.html' },
      { label: 'ScotCat — Brochis arcuata factsheet', url: 'https://www.scotcat.com/factsheets/brochis_arcuata.html' }
    ]
  },
  'brochis-splendens': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Emerald Cory / Emerald Catfish — Brochis splendens (Castelnau, 1855), formerly placed in Brochis and widely known in aquarium literature as Corydoras splendens. Family Callichthyidae, subfamily Corydoradinae. This is a large, deep-bodied member of the Corydoradinae, distinguished by its longer-based dorsal fin and armoured snout.',
    adultSizeAndFootprint: 'Large-bodied Corydoradinae. Provide a broad, long bottom footprint for a same-species group, with open foraging routes, suitable turning space and filtration sized for the adult fish and bioload. A 120 × 45 cm base is a published husbandry recommendation; assess the actual group size and adult dimensions rather than relying on litres alone.',
    originAndHabitat: 'Amazon basin, including the Rio Tocantins in Brazil and upper Amazon localities in Peru and Ecuador. It forms aggregations in smaller tributaries and still or slow-moving waters such as backwaters, oxbows and marginal lakes, including shallow, vegetated and muddy habitats.',
    waterAndStability: 'Temperature: 22–28°C. pH: 6.0–7.5. GH: soft to moderately hard; approximately 4–15 dGH is a practical care range, not a rigid target. KH: no defensible species-specific consensus; maintain stable carbonate buffering rather than chasing an invented number. TDS: 95–105 ppm is a published successful captive-rearing protocol using a particular remineraliser, not a universal species limit. A separate wild CW097 aeneus-lineage collection record at 17 ppm TDS, pH 5.5 and near-zero hardness illustrates how locality values can differ; it is not an Emerald Cory target. The captive protocol recorded GH around 4–5 dGH. Ammonia 0 and nitrite 0; keep nitrate low, aiming for no more than 20 mg/L above the source-water baseline. Maintain stable conditions and avoid abrupt chemistry changes.',
    dietAndHealth: 'Omnivorous bottom-forager. Natural foods include insect larvae, worms and small crustaceans. For adult maintenance, one deliberate feeding per day is a supported starting schedule; a published Corydoras husbandry protocol found once-daily feeding sufficient for adult maintenance. Use a quality sinking granule or small pellet as the staple, with suitable sinking tablets and occasional varied frozen/live foods such as bloodworm, Tubifex, Daphnia or other appropriately sized invertebrates. During breeding conditioning, the same protocol used twice-daily feeding; do not automatically apply that increased schedule to routine maintenance. After hatching, allow 1–2 days for yolk-sac absorption, then offer tiny powdered prepared food, thawed baby brine shrimp or microworms twice daily as a documented Corydoras rearing approach. Feed portions that reach the bottom and are consumed; check that every fish gets access, distribute food across more than one spot if needed, and remove uneaten food daily. Do not rely on leftovers or treat this fish as an aquarium cleaner.',
    breeding: 'Egg-layer. The female collects eggs in a pelvic-fin basket and attaches them individually to plants or other surfaces. Published captive spawning reports include approximately 830–1,100 eggs; these are reported outcomes, not a guaranteed clutch size. Incubation timing and species-specific fry development remain unresolved. For newly hatched fry, a Corydoras husbandry protocol advises waiting 1–2 days for yolk-sac absorption, then feeding tiny foods such as powdered prepared food, thawed baby brine shrimp or microworms twice daily; apply this as a documented genus-level rearing method, not a confirmed Emerald-only trial.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and social, but substantially larger and deeper-bodied than many Corydoras. Keep a proper same-species group only where the aquarium has enough bottom area, filtration and feeding capacity. Choose peaceful tankmates that are too large to be swallowed. Adult shrimp may coexist, but shrimplets, fish eggs and fry are vulnerable to opportunistic feeding.' },
    unresolved: ['Confirm the source and measurement basis for sex-specific adult size figures; published maximum-size records differ','Species-specific minimum aquarium footprint and adult bioload beyond published base-dimension guidance','Species-specific KH and universal TDS limits','Reliable captive lifespan and growth curve','Emerald-specific egg incubation and fry development timings','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Emerald Cory or Emerald Catfish.', 'Scientific name: Brochis splendens (Castelnau, 1855); also widely encountered under the historical combination Corydoras splendens.', 'Natural distribution: Amazon basin, including the Rio Tocantins in Brazil and upper Amazon localities in Peru and Ecuador.', 'Classification: large, deep-bodied Corydoradinae with a longer-based dorsal fin and armoured snout.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm in the sex-specific size figure supplied for this review; the exact source entry and measurement basis still need confirmation. Treat this as a provisional reported measurement, not a confirmed maximum.', 'Adult size — female: approximately 6 cm in the sex-specific size figures supplied for this review; females are broader-bodied and generally grow larger than males.', 'Maximum recorded adult size: published records include 8.0 cm standard length and up to 9.9 cm standard length. These larger records do not match the provisional 5.5–6 cm sex-specific figures on a clearly stated common measurement basis. Keep the records separate and plan for the larger documented body size; do not treat 5.5–6 cm as the species maximum.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length, width and height: a published base recommendation is 120 × 45 cm; use this as a reference point and increase space as group size and adult bioload require.', 'Required swimming space and usable footprint: provide a broad bottom footprint for a large, deep-bodied Corydoradinae, with open foraging routes and room for the group to turn and move together.'] },
      { section: '4. Water parameters', notes: ['Temperature: 22–28°C.', 'pH: 6.0–7.5.', 'GH: soft to moderately hard; approximately 4–15 dGH as a practical range, not a rigid target.', 'KH: no defensible species-specific consensus found; maintain stable carbonate buffering and do not invent a target.', 'TDS: 95–105 ppm is a successful captive-rearing reference using a specific remineraliser, not a universal limit. The separate 17 ppm wild CW097 aeneus-lineage locality record is context only, not a target for this species.', 'Captive-rearing protocol GH: approximately 4–5 dGH.', 'Ammonia and nitrite: 0. Nitrate: keep low; no more than 20 mg/L above source-water baseline.'] },
      { section: '9. Breeding and reproduction', notes: ['Egg-laying method: female carries eggs in the pelvic-fin basket and attaches them individually to plants or other objects.', 'Number of eggs: documented captive spawnings include approximately 830–1,100 eggs; these are reported outcomes, not a guaranteed clutch size.', 'Fry feeding: after yolk-sac absorption, tiny powdered food, thawed baby brine shrimp and microworms twice daily are documented in a Corydoras rearing protocol; exact Emerald-specific incubation and development timing remains unresolved.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Brochis splendens', url: 'https://www.seriouslyfish.com/species/brochis-splendens' },
      { label: 'ScotCat — Brochis splendens factsheet', url: 'https://www.scotcat.com/factsheets/brochis_splendens.htm' },
      { label: 'FishBase — Brochis splendens', url: 'https://www.fishbase.org/summary/Brochis_splendens.html' },
      { label: 'Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Corydoradinae species water-parameter table', url: 'https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf' },
      { label: 'Corydoras husbandry and captive-rearing protocol', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/' },
      { label: 'Ornamental Aquatic Trade Association (OATA) — Planted aquarium water-quality guidance', url: 'https://ornamentalfish.org/wp-content/uploads/How-to-set-up-and-maintain-a-planted-aquarium.pdf' }
    ]
  },
  'aspidoras-raimundi': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: "Ceará Bulldog Cory / Raimundi's Aspidoras — Aspidoras raimundi (Steindachner, 1907); family Callichthyidae, subfamily Corydoradinae. The accepted genus remains Aspidoras. the species factsheet lists Aspidoras menezesi and A. spilotus as synonyms and notes that C125/C119 trade codes refer to this species.",
    adultSizeAndFootprint: 'Approximately 3.3 cm standard length. Other published adult figures of 3.5–4.0 cm use a different or unspecified measurement basis and are not directly comparable. Provide a planted, open-bottom aquarium for a same-species group of six or more.',
    socialBehaviour: 'Small, group-living Aspidoras. the species factsheet recommends groups of six or more and small, non-aggressive companions. Aspidoras have different swimming habits and body/head proportions from Corydoras; do not assume every genus-level Corydoras behaviour applies.',
    flowOxygenSubstrate: 'Provide a planted area for cover and a soft substrate such as sand or small rounded gravel. Species-specific current and oxygen targets were not established in the retrieved sources.',
    originAndHabitat: 'Parnaíba River basin, Maranhão, Brazil. the species database records creek habitats. the species factsheet notes that Aspidoras differ from Corydoras in swimming habits and body/head proportions.',
    waterAndStability: 'Temperature: 20–23°C is reported by both the species database and the species factsheet. pH: 6.0–6.5 is the overlap between the species database (5.8–6.5) and the species factsheet (6.0–7.0). the species database gives hardness up to 8 dH; no reliable KH or TDS value found. Maintain clean, stable water.',
    dietAndHealth: 'Accepts flake, tablet foods and small live or frozen foods. Provide appropriately sized food and ensure all individuals feed. Species-specific disease and medication sensitivities are not established.',
    breeding: 'Oviparous egg-layer. Detailed species-specific courtship, egg number, incubation and fry diet were not verified in the retrieved sources; keep those details unresolved rather than copying Corydoras figures.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small, peaceful Aspidoras best kept in a group of six or more with small, non-aggressive tankmates. Avoid predatory fish and monitor competition for food and bottom space.' },
    unresolved: ['Species-specific aquarium footprint and adult bioload','Exact sex differences and growth curve','KH and TDS','Species-specific breeding, egg incubation and fry diet','Captive lifespan and trade sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ["Common name: Ceará Bulldog Cory; Raimundi's Aspidoras.", 'Scientific name: Aspidoras raimundi (Steindachner, 1907).', 'Synonyms/trade identity: the species factsheet lists A. menezesi and A. spilotus as synonyms and notes C125/C119 as the same species.', 'Natural distribution: Parnaíba River basin, Maranhão, Brazil.', 'Genus distinction: Aspidoras differ from Corydoras in swimming habits and skull/body proportions; do not present them as identical genus members.'] },
            { section: '4. Water parameters', notes: ['Temperature — 20–23°C (the species database and the species factsheet).', 'pH — common overlap 6.0–6.5 (the species database 5.8–6.5; the species factsheet 6.0–7.0).', 'GH (general hardness): the species database reports up to 8 dH.', 'KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred group size: the species factsheet recommends groups of six or more; choose small, non-aggressive companions.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: small, peaceful, non-aggressive fish with matching cooler-water conditions.', 'Incompatible fish and reasons: avoid predatory or boisterous species that can injure, swallow or outcompete this small Aspidoras.'] }
    ],
    sources: [
      { label: 'ScotCat — Aspidoras raimundi', url: 'https://www.scotcat.com/callichthyidae/aspidoras_raimundi.htm' },
      { label: 'FishBase — Aspidoras raimundi', url: 'https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Aspidoras&SpeciesName=raimundi&pda=1&sps=' },
      { label: 'FishBase — Aspidoras raimundi species summary', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=46265&lang=English' }
    ]
  },
  'hoplisoma-axelrodi': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Banded Cory — Hoplisoma axelrodi (Rössel, 1962), formerly Corydoras axelrodi. Native to the Meta River basin in Colombia. The species shows variable colour forms; CW021 is described by the species factsheet as a colour form of H. axelrodi, while C003/Deckeri is similar but should not be merged without identity evidence.',
    adultSizeAndFootprint: 'the species factsheet reports males around 4.5 cm and females around 5.0 cm; the species database records 4.2 cm standard length. Measurement basis differs. Provide open bottom area for a same-species group of six or more; no reliable species-specific tank footprint was confirmed.',
    originAndHabitat: 'Meta River basin, Colombia. More detailed species-specific habitat data were not established in the retrieved sources.',
    waterAndStability: 'Temperature: 22–25°C is the the species factsheet range; the species database gives 22–26°C, so 22–25°C is the overlap. pH: 6.5–7.2 is the the species factsheet range and lies within the species database’s broader 6.0–8.0. the species database GH 2–25 dH is broad; no species-specific KH or TDS consensus found. Wild imports may be sensitive during initial acclimation; use careful, gradual acclimation and stable clean water.',
    dietAndHealth: 'Omnivorous. Readily accepts flake, granular and tablet foods, frozen foods such as bloodworm and Daphnia, and suitable live foods including Daphnia, Cyclops and Grindal worms. the species factsheet notes wild specimens can be sensitive when first imported.',
    breeding: 'Oviparous egg-layer. the species database describes a female carrying 2–4 eggs between the pelvic fins during fertilisation, then attaching the adhesive eggs to a surface; repeated cycles may produce around 100 eggs in the cited account. Exact incubation and fry schedule remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with small-to-medium calm fish such as tetras, rasboras and danios when water needs overlap. Keep a same-species group of six or more where space allows. Avoid predatory fish and assess feeding competition.' },
    unresolved: ['Species-specific aquarium footprint','Species-specific KH and TDS','Resolve adult-size measurement basis','Captive lifespan and sourcing proportions','Egg incubation and fry schedule','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Banded Cory.', 'Scientific name: Hoplisoma axelrodi (Rössel, 1962); formerly Corydoras axelrodi.', 'Natural distribution: Meta River basin, Colombia.', 'Trade variation: the species factsheet notes multiple colour forms and identifies CW021 as a colour form of H. axelrodi; similar C003/Deckeri should remain distinct unless identity is confirmed.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 4.5 cm reported by the species factsheet.', 'Adult size — female: approximately 5.0 cm reported by the species factsheet.', 'Maximum recorded adult size: 4.2 cm standard length in the species database; measurement basis differs from the species factsheet figures.'] },
      { section: '4. Water parameters', notes: ['Temperature — common overlap: 22–25°C (the species factsheet 22–25°C; the species database 22–26°C).', 'pH — 6.5–7.2 in the species factsheet; the species database gives a broader 6.0–8.0.', 'GH: the species database reports 2–25 dH; no narrower consensus.', 'KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred group size: Keep six or more together.'] },
      { section: '9. Breeding and reproduction', notes: ['Egg-laying sequence: female carries 2–4 eggs between pelvic fins during fertilisation, then attaches adhesive eggs to a surface; the species database cites about 100 eggs after repeated cycles.'] },
      { section: '11. Special considerations', notes: ['Wild-import acclimation: the species factsheet notes that newly imported wild specimens can be sensitive; acclimate carefully and avoid abrupt water changes.'] }
    ],
    sources: [
      { label: 'ScotCat — Hoplisoma axelrodi', url: 'https://www.scotcat.com/callichthyidae/hoplisoma_axelrodi.htm' },
      { label: 'ScotCat — Hoplisoma axelrodi factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_axelrodi.htm' },
      { label: 'FishBase — Hoplisoma axelrodi', url: 'https://www.fishbase.org/summary/Hoplisoma_axelrodi.html' }
    ]
  },
  'corydoras-septentrionalis': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Northern Kongnose Cory — Corydoras septentrionalis Gosline, 1940. Unlike many Corydoradinae moved in the 2024 revision, this species remains in Corydoras (Lineage 1). the species factsheet notes three pairs of rictal barbels, a rare feature shared with only a few other species; C061 and C099 are the same species.',
    adultSizeAndFootprint: 'the species database records up to 4.9 cm standard length; the species factsheet reports males around 5.0 cm and females around 6.0 cm. Provide open floor area for a same-species group; no reliable species-specific minimum footprint was confirmed.',
    originAndHabitat: 'Orinoco River basin in Venezuela and Colombia, with reports from northern Guyana. the species database describes spring habitats with current. the species factsheet gives a locality at Río Piña near Maturín, Venezuela.',
    waterAndStability: 'Temperature: 20–26°C and pH 6.5–7.2 are reported by the species factsheet; the species database gives a broader pH 6.0–8.0 and GH 2–25 dH. Use the the species factsheet species range as the practical reference, while retaining the broader database range as source-specific context. KH and TDS unresolved. Provide clean, oxygenated water and some current consistent with spring habitat.',
    dietAndHealth: 'Accepts a varied omnivorous diet including granular foods, sinking tablets, frozen bloodworm and quality flake. Keep soft, clean substrate for snout-led foraging and ensure food reaches the bottom.',
    breeding: 'Oviparous egg-layer. Species-specific breeding details, egg count, incubation and fry foods were not confirmed in the retrieved sources. Do not copy another species’ timings.',
    communitySuitability: { verdict: 'Conditional', reason: 'the species factsheet considers the longer-snouted species suitable for many community aquariums. Choose peaceful, similarly sized fish, preserve bottom feeding access and avoid predatory or aggressive tankmates.' },
    unresolved: ['Species-specific KH and TDS','Specific current/flow and substrate measurements','Species-specific breeding and fry schedule','Captive lifespan and sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Northern Kongnose Cory.', 'Scientific name: Corydoras septentrionalis Gosline, 1940; retained in genus Corydoras in the 2024 classification.', 'Natural distribution: Orinoco River basin, including Venezuela and Colombia; northern Guyana is also reported.', 'Identification: three pairs of rictal barbels are reported; C061 and C099 are trade codes for the same species.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.0 cm reported by the species factsheet.', 'Adult size — female: approximately 6.0 cm reported by the species factsheet.', 'Maximum recorded adult size: 4.9 cm standard length in the species database.'] },
      { section: '3. Aquarium size and environment', notes: ['Water flow and current requirements: the species database describes spring habitat with current; provide well-oxygenated water and suitable circulation without excessive current.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet reference: 20–26°C.', 'pH — the species factsheet reference: 6.5–7.2; the species database gives a broader 6.0–8.0.', 'GH: the species database reports 2–25 dH.', 'KH and TDS: species-specific values not established.'] },
      { section: '11. Special considerations', notes: ['Taxonomy: Corydoras septentrionalis remains in Corydoras; do not automatically rename every Corydoradinae species Hoplisoma.'] }
    ],
    sources: [
      { label: 'FishBase — Corydoras septentrionalis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis&pda=1&sps=' },
      { label: 'ScotCat — Corydoras septentrionalis', url: 'https://www.scotcat.com/callichthyidae/corydoras_septentrionalis.htm' }
    ]
  },
  'hoplisoma-oiapoquense': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Stripe-tailed Panda Cory — Hoplisoma oiapoquense (Nijssen, 1972), formerly Corydoras oiapoquensis. Native to the Oyapock/Oiapoque River basin in French Guiana. Some specimens vary in tail banding and dorsal-fin blotch expression.',
    adultSizeAndFootprint: 'the species factsheet reports males around 5.0 cm and females around 5.5 cm; the species database reports a maximum 4.5 cm standard length. A species-specific minimum footprint was not established; preserve open floor area for a same-species group.',
    originAndHabitat: 'Known from Cumuri Creek on the left bank of the Oyapock/Oiapoque River upstream of the first rapids in French Guiana. the species database notes the species has not been found beyond the upstream area above the first rapids.',
    waterAndStability: 'Temperature: 23–25°C is reported by the species factsheet; the species database gives a broader 22–26°C, so 23–25°C is the overlap. pH: 6.0–7.2 is reported by the species factsheet. A documented spawning setup used pH 6.0 and GH 1 dGH, but this is a breeding observation, not a universal maintenance target. No species-specific KH or TDS consensus found.',
    dietAndHealth: 'Accepts quality flake, sinking tablets and suitable frozen foods such as bloodworm; whiteworm should be offered sparingly. Fry can accept newly hatched brine shrimp early in development according to the species factsheet. Keep feeding access protected from larger, faster tankmates.',
    breeding: 'Oviparous egg-layer. the species factsheet documents spawning at about 25°C, pH 6.0 and GH 1 dGH in its breeding setup. Adults may eat very small fry; remove eggs or protect them and return juveniles only when large enough to avoid predation. Exact incubation duration was not reported in the retrieved extract.',
    communitySuitability: { verdict: 'Conditional', reason: 'Shy and peaceful; use small South American characins or smaller rasboras. Larger fish may intimidate it and prevent feeding. Eggs and very small fry are at risk of being eaten, including by adults.' },
    unresolved: ['Species-specific KH and TDS','Captive lifespan and sourcing proportions','Exact egg incubation and fry grow-out schedule','Species-specific health and medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Stripe-tailed Panda Cory.', 'Scientific name: Hoplisoma oiapoquense (Nijssen, 1972); formerly Corydoras oiapoquensis.', 'Natural distribution: Cumuri Creek, Oyapock/Oiapoque River basin, French Guiana.', 'Appearance varies: some specimens lack tail banding or the black dorsal blotch.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.0 cm reported by the species factsheet.', 'Adult size — female: approximately 5.5 cm reported by the species factsheet.', 'Maximum recorded adult size: 4.5 cm standard length in the species database.'] },
      { section: '4. Water parameters', notes: ['Temperature — common overlap: 23–25°C (the species factsheet 23–25°C; the species database 22–26°C).', 'pH — the species factsheet reference: 6.0–7.2.', 'GH: one documented breeding setup used 1 dGH; this is not a universal maintenance target.', 'KH and TDS: species-specific values not established.'] },
      { section: '8. Tankmates and compatibility', notes: ['Conditionally suitable tankmates: small South American characins and smaller rasboras; avoid larger fish that intimidate it or block feeding access.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding conditions: the species factsheet documents a spawning setup at approximately 25°C, pH 6.0 and GH 1 dGH.', 'Fry survival: adults may eat very small fry; protect eggs and delay return of young until they are large enough.'] }
    ],
    sources: [
      { label: 'ScotCat — Hoplisoma oiapoquense', url: 'https://www.scotcat.com/callichthyidae/hoplisoma_oiapoquense.htm' },
      { label: 'ScotCat — Hoplisoma oiapoquense breeding factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_oiapoquense.html' },
      { label: 'FishBase — Hoplisoma oiapoquense', url: 'https://www.fishbase.se/summary/Corydoras_oiapoquensis.html' }
    ]
  },
  'osteogaster-rabauti': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: "Rabaut's Cory — Osteogaster rabauti (La Monte, 1941), formerly Corydoras rabauti; also listed under the older synonym Corydoras myersi. Family Callichthyidae, subfamily Corydoradinae.",
    adultSizeAndFootprint: 'the species factsheet reports males around 5.0 cm and females around 5.5 cm; the species database records 5.0 cm standard length. No reliable species-specific minimum footprint was confirmed; provide open bottom area for a same-species group.',
    originAndHabitat: 'Rio Negro basin in Brazil and Rio Yavari near Benjamin Constant, Peru; the species database also lists upper Amazon, Solimões and Negro River basins.',
    waterAndStability: 'Temperature: 22–25°C is reported by the species factsheet; pH 6.0–7.2. the species database gives broader pH 6.0–8.0 and GH 2–25 dH. No independent second temperature range retrieved; keep the species factsheet range as source-specific until corroborated. KH and TDS unresolved.',
    dietAndHealth: 'Readily accepts varied granular foods, sinking tablets, quality flake and frozen bloodworm; suitable live foods can add variety. Maintain clean substrate and ensure the fish receive dedicated bottom foods.',
    breeding: 'Oviparous egg-layer. the species factsheet provides images of eggs and fry at several developmental stages, but the retrieved text did not establish exact incubation days or a complete fry-feeding schedule. Do not infer timings from photographs alone.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful group-living Corydoradinae; choose small, calm fish with compatible water requirements. Maintain a same-species group of six or more where space permits; avoid predatory tankmates and food competition.' },
    unresolved: ['Independent confirmation of temperature range','Species-specific KH and TDS','Species-specific aquarium footprint','Exact egg count, incubation and fry schedule','Captive lifespan and trade sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ["Common name: Rabaut's Cory.", 'Scientific name: Osteogaster rabauti (La Monte, 1941); formerly Corydoras rabauti.', 'Synonyms: the species database and the species factsheet list Corydoras myersi as an older synonym.', 'Natural distribution: Rio Negro basin, Brazil, and Rio Yavari near Benjamin Constant, Peru; the species database includes the upper Amazon and Solimões basins.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.0 cm reported by the species factsheet.', 'Adult size — female: approximately 5.5 cm reported by the species factsheet.', 'Maximum recorded adult size: 5.0 cm standard length in the species database.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet reference: 22–25°C; independent corroboration is still required.', 'pH — the species factsheet 6.0–7.2; the species database gives broader 6.0–8.0.', 'GH: the species database reports 2–25 dH.', 'KH and TDS: species-specific values not established.'] },
      { section: '9. Breeding and reproduction', notes: ['Eggs and fry are documented in the species factsheet image records, but exact incubation and feeding timings remain unresolved from the retrieved text.'] }
    ],
    sources: [
      { label: 'ScotCat — Osteogaster rabauti', url: 'https://www.scotcat.com/callichthyidae/osteogaster_rabauti.htm' },
      { label: 'FishBase — Osteogaster rabauti', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Osteogaster&speciesname=rabauti' }
    ]
  },
  'osteogaster-sp-cw010': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Gold Laser Cory / Orange Laser Cory — Osteogaster sp. CW010, an undescribed Corydoradinae trade taxon from Peru. CW010 is the recognised aquarium trade code; Orange Laser is a variable common/trade name for this same CW010 form, not a separately established species. Do not assign a formal binomial until scientifically described.',
    adultSizeAndFootprint: 'the species factsheet reports males around 5.5 cm and females around 6.0 cm. No reliable species-specific minimum footprint was established; maintain a same-species group of six or more and provide open bottom area.',
    originAndHabitat: 'Reported from Pucallpa, Peru. the species factsheet describes a yellow/gold shoulder stripe from the nape to the caudal peduncle, a lighter green body and an opercular gold patch. It resembles CW009 but has a yellow rather than green shoulder stripe.',
    waterAndStability: 'the species factsheet gives 22–26°C and pH 6.5–7.2; it also notes the fish may do better in cooler water. No independent second source with a complete species-specific range was confirmed. GH, KH and TDS remain unresolved. Avoid presenting retailer ranges as scientific limits.',
    dietAndHealth: 'the species factsheet recommends quality flake and tablet foods with occasional frozen or live foods. Ensure food reaches the bottom and all members of the group feed.',
    breeding: 'Oviparous egg-layer. the species factsheet documents breeding as Corydoradinae but exact egg count, incubation and fry schedule were not verified in the retrieved extract. Do not copy a different CW species’ breeding values.',
    communitySuitability: { verdict: 'Conditional', reason: 'Reported as peaceful and suitable with small-to-medium calm tankmates such as tetras, rasboras and danios. Maintain a same-species group and avoid aggressive or predatory fish. Assess adult shrimp and shrimplet risks separately.' },
    unresolved: ['Independent species-specific water-parameter source','GH, KH and TDS','Species-specific minimum footprint','Exact breeding and fry-rearing details','Captive lifespan and sourcing','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Gold Laser Cory; Orange Laser Cory is an alternate trade/common name for CW010.', 'Scientific name: Osteogaster sp. CW010; undescribed species-level taxon, not a formal binomial.', 'Trade identity: CW010 is the canonical code; do not list Orange Laser as a separate biological species.', 'Natural distribution: Pucallpa, Peru is the locality reported by the species factsheet.', 'Distinguishing feature: gold/yellow shoulder stripe from nape to caudal peduncle, with lighter green body; distinguish from CW009 by stripe colour.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm reported by the species factsheet.', 'Adult size — female: approximately 6.0 cm reported by the species factsheet.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet reference: 22–26°C; the same source notes it may do better in cooler water.', 'pH — the species factsheet reference: 6.5–7.2.', 'GH, KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Preferred group size: Keep six or more together.'] },
      { section: '11. Special considerations', notes: ['Trade naming: Orange Laser and Gold Laser are used for CW010; retain them as searchable aliases for one CW010 profile, not as separate species.'] }
    ],
    sources: [
      { label: 'ScotCat — Osteogaster sp. CW010', url: 'https://www.scotcat.com/factsheets/osteogaster_sp_cw010.htm' },
      { label: 'ScotCat — Osteogaster sp. CW010 species page', url: 'https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm' },
      { label: 'Aquarist Atlas — Osteogaster sp. CW010', url: 'https://www.aquaristatlas.com/corydoras/osteogaster-sp-cw010/' }
    ]
  },
  'osteogaster-cw023': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Orange-stripe Cory — Osteogaster sp. CW023, an undescribed Corydoradinae taxon from Peru. Retain CW023 as its identity code; do not merge it with CW010 Gold/Orange Laser Cory based on similar trade colour descriptions.',
    adultSizeAndFootprint: 'the species factsheet reports males around 5.5 cm and females around 6.0 cm. A reliable species-specific minimum footprint was not established; provide open bottom area for a same-species group.',
    originAndHabitat: 'Peru. The retrieved species account does not provide a more precise locality or habitat description.',
    waterAndStability: 'the species factsheet gives 22–26°C and pH 6.0–7.2. A second independent species-specific range was not retrieved; GH, KH and TDS remain unresolved. Maintain stable, clean water.',
    dietAndHealth: 'the species factsheet recommends quality flake and tablet foods with occasional frozen or live foods. Feed deliberately at the bottom and monitor all fish for adequate intake.',
    breeding: 'Oviparous egg-layer. Detailed species-specific spawning conditions, egg count, incubation and fry schedule were not verified in the retrieved account.',
    communitySuitability: { verdict: 'Conditional', reason: 'Reported as peaceful like many Corydoradinae; use calm, similarly sized tankmates with overlapping water requirements. Maintain a same-species group and assess predation on eggs, fry and shrimplets separately.' },
    unresolved: ['Precise natural locality and habitat','Independent temperature and pH confirmation','GH, KH and TDS','Species-specific footprint, growth and lifespan','Detailed breeding and fry-rearing evidence','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Orange-stripe Cory (CW023).', 'Scientific name: Osteogaster sp. CW023; undescribed trade taxon.', 'Natural distribution: Peru; precise locality not supplied in the retrieved account.', 'Identity warning: CW023 remains separate from CW010; similar orange/gold colour descriptions do not prove they are the same fish.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm reported by the species factsheet.', 'Adult size — female: approximately 6.0 cm reported by the species factsheet.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet reference: 22–26°C.', 'pH — the species factsheet reference: 6.0–7.2.', 'GH, KH and TDS: species-specific values not established.'] },
      { section: '11. Special considerations', notes: ['Keep CW023 separate from CW010 Gold Laser/Orange Laser; confirm identity code rather than relying on colour or common-name wording.'] }
    ],
    sources: [{ label: 'ScotCat — Osteogaster sp. CW023', url: 'https://www.scotcat.com/callichthyidae/osteogaster_sp_cw023.htm' }]
  },
  'scleromystax-barbatus': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Bearded Cory — Scleromystax barbatus (Quoy & Gaimard, 1824), formerly Corydoras barbatus. This is a distinct genus within Corydoradinae, not a Hoplisoma species.',
    adultSizeAndFootprint: 'Approximately 9.0–10.0 cm standard length. This is one of the largest Corydoradinae; provide substantial usable floor area.',
    originAndHabitat: 'Coastal drainages of southeastern Brazil from Rio de Janeiro to Santa Catarina. Found in freshwater small flowing tributary streams and still ponds over sand or fine pebbles, often with mud. It is not a brackish species despite coastal distribution.',
    waterAndStability: 'Temperature: 19–24°C is the overlap supported by the species factsheet (19–24°C), the species account (18–24°C) and the aquarium publication (16–24°C). pH: 6.5–7.2 is supported by the species factsheet; the aquarium publication gives a broader 5.5–7.5. the species database gives a broad pH 6–8 and GH 2–25 dH. KH and TDS not established. Avoid chronic warm tropical conditions; provide clean, well-oxygenated water.',
    dietAndHealth: 'Omnivorous bottom forager with a strong animal-food component; natural foods include worms, insect larvae, small crustaceans and detrital material. Offer suitable frozen/live foods such as Artemia and mosquito larvae alongside quality sinking granules, flakes and tablets. Do not rely on leftovers.',
    socialBehaviour: 'Large, active Corydoradinae. Mature males can be aggressively territorial toward each other and may fight, sometimes causing serious injury. Do not keep multiple males together in a small aquarium. Sex and adult group composition require planning; a generic Corydoras group-size rule is not adequate for this species.',
    breeding: 'Oviparous egg-layer. the species database describes a distinctive spawning sequence in which the female rests on a pectoral fin and fans with the other while eggs enter the pelvic-fin basket and are fertilised. Exact egg number, incubation and fry schedule need further source review.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only in a large, cooler-water community with peaceful fish that do not compete for bottom space. Adult males can be territorial toward one another; plan sex composition and space carefully. Avoid small prey-sized tankmates and monitor shrimp offspring risk.' },
    unresolved: ['Reliable male/female tank group composition','Exact territorial behaviour and injury-prevention husbandry','Species-specific GH, KH and TDS','Egg count, incubation and fry-rearing schedule','Captive lifespan and sourcing proportions','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Bearded Cory; also called Banded Cory or Checkerboard Cory.', 'Scientific name: Scleromystax barbatus (Quoy & Gaimard, 1824); formerly Corydoras barbatus.', 'Natural distribution: coastal drainages from Rio de Janeiro to Santa Catarina, southeastern Brazil.'] },
      { section: '2. Physical characteristics', notes: ['Sex differences: mature males develop beard-like cheek odontodes; this visible feature does not establish a different adult size.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide recommends a 120 × 45 cm base; this is a large species requiring substantially more floor area than small Corydoras.', 'Natural substrate: sand or fine pebbles, often with mud; replicate smooth foraging surfaces.'] },
      { section: '4. Water parameters', notes: ['Temperature — common overlap: 19–24°C (the species factsheet 19–24°C; the species account 18–24°C; the aquarium publication 16–24°C).', 'pH — the species factsheet 6.5–7.2; broader sources include 5.5–7.5 and the species database 6.0–8.0.', 'GH: the species database gives a broad 2–25 dH; no narrower consensus established.', 'KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Territorial behaviour: mature males can be aggressively territorial toward other males; do not keep multiple males in a small aquarium.'] },
      { section: '8. Tankmates and compatibility', notes: ['Conditionally suitable tankmates: peaceful fish suited to cooler water and a large aquarium; avoid small prey-sized fish and bottom-space competitors.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding behaviour: during fertilisation, the female rests on one pectoral fin and fans with the other as eggs enter the pelvic-fin basket.', 'Spawning conditions: cooler, well-oxygenated water changes may encourage spawning; this is a reported trigger, not a guaranteed response.', 'Egg-laying locations: adhesive eggs may be attached to aquarium glass, fine-leaved plants or spawning mops. Offer suitable surfaces and inspect them after spawning.', 'Egg incubation and fry care: an incubation period of about 3–4 days is reported. After yolk absorption, fry need very small live foods and excellent water quality.'] },
      { section: '11. Special considerations', notes: ['Temperature: this is a subtropical species; do not treat it as a standard warm-water tropical Corydoras.', 'Special warning: male territorial aggression can cause serious injury in confined spaces.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Scleromystax barbatus', url: 'https://www.seriouslyfish.com/species/scleromystax-barbatus/' },
      { label: 'ScotCat — Scleromystax barbatus', url: 'https://www.scotcat.com/callichthyidae/s_barbatus.htm' },
      { label: 'FishBase — Scleromystax barbatus', url: 'https://www.fishbase.org/summary/Scleromystax-barbatus' },
      { label: 'Practical Fishkeeping — Cool-water Corydoras', url: 'https://www.practicalfishkeeping.co.uk/features/articles/2017/3/14/hang-out-with-the-cool-crowd' },
      { label: 'Fauna Tropica — Scleromystax barbatus', url: 'https://www.faunatropica.eu/animals/fish/corydoradinae/scleromystax-barbatus/' }
    ]
  },
  'corydoras-elisae': {
    status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: "Supplier label: 'C. elisae' / Corydoras ellisae. The accepted taxonomic treatment lists Corydoras ellisae Gosline, 1940 as a synonym of Corydoras aurofrenatus Eigenmann & Kennedy, 1903 (Tencatt et al., 2020). This does not prove that a fish sold under the misspelled label 'elisae' is correctly identified; keep the aquarium listing provisional until specimen identity is checked.",
    adultSizeAndFootprint: 'If the supplier fish is confirmed as Corydoras aurofrenatus, the species factsheet reports males around 5.0 cm and females around 5.5 cm. Do not apply those figures to an unverified specimen.',
    originAndHabitat: 'Corydoras aurofrenatus is reported from the Río Paraguay-Paraná system in Paraguay, with records in Argentina and Bolivia. The supplier specimen locality is not known.',
    waterAndStability: 'For confirmed C. aurofrenatus, the species factsheet reports 22–26°C and pH 6.0–7.2. Do not assign these parameters to the supplier fish until identity is confirmed. GH, KH and TDS unresolved.',
    dietAndHealth: 'No reliable species-specific diet or health profile can be safely assigned while the supplier identity remains unconfirmed. Use only cautious general Corydoradinae husbandry and do not present it as species-verified.',
    breeding: 'No species-specific breeding guidance should be assigned until the supplier specimen is identified. C. ellisae synonymy does not establish the identity of the aquarium fish.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Supplier identity is unresolved. Do not provide stocking compatibility approval until the fish is confirmed as Corydoras aurofrenatus or another species.' },
    unresolved: ['Confirm supplier specimen identity with diagnostic photographs/locality','Confirm accepted taxon before publishing full care parameters','Species-specific footprint, chemistry, diet, breeding and compatibility','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ["Supplier/common label: 'C. elisae' / Corydoras ellisae.", 'Taxonomic status: Corydoras ellisae Gosline, 1940 is treated as a synonym of Corydoras aurofrenatus in current taxonomic catalogues.', 'Identification warning: synonymy does not confirm that an aquarium specimen sold as “C. elisae” is truly C. aurofrenatus; keep the record provisional pending specimen-level confirmation.'] },
      { section: '2. Physical characteristics', notes: ['Adult size: only use the 5.0 cm male / 5.5 cm female values if the specimen is confirmed as Corydoras aurofrenatus.'] },
      { section: '4. Water parameters', notes: ['Temperature and pH: the species factsheet reports 22–26°C and pH 6.0–7.2 for confirmed C. aurofrenatus only; do not assign these values to the unverified supplier specimen.', 'GH, KH and TDS: unresolved until identity is confirmed.'] },
      { section: '8. Tankmates and compatibility', notes: ['Community suitability: not assessed while the supplier identity remains unresolved.'] },
      { section: '11. Special considerations', notes: ['Do not treat the misspelling “C. elisae” as proof of taxonomic identity; verify the actual fish before publishing a species profile.'] }
    ],
    sources: [
      { label: 'Eschmeyer’s Catalog of Fishes — Corydoras ellisae synonymy', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4845' },
      { label: 'FishBase — Corydoras ellisae synonym record', url: 'https://www.fishbase.org/Nomenclature/SynonymSummary.php?GSID=4845&GenusName=Corydoras&ID=112117&SpecCode=48825&SpeciesName=ellisae&SynonymsRef=123578' },
      { label: 'Seriously Fish — Corydoras aurofrenatus', url: 'https://www.seriouslyfish.com/species/corydoras-aurofrenatus' },
      { label: 'ScotCat — Corydoras aurofrenatus', url: 'https://www.scotcat.com/callichthyidae/c_aurofrenatus.htm' }
    ]
  },
  'hoplisoma-trilineatum': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Three-lined Cory — Hoplisoma trilineatum (Cope, 1872), formerly Corydoras trilineatus/trilineatus. Native to the central and Peruvian Amazon region; species identity is often confused with H. julii in aquarium trade.',
    adultSizeAndFootprint: 'the species database reports up to 6.1 cm standard length; the species factsheet reports males around 5.0 cm and females around 5.5 cm. the species database cites group keeping of five or more and a 60 cm minimum aquarium length from its referenced husbandry source; treat this as a starting reference, not a universal volume rule.',
    originAndHabitat: 'Central Amazon River basin, Peruvian Amazon and reported coastal drainages of Suriname. the species factsheet lists tributaries of the Rio Ampiyacu in Peru and the Rio Napo and Rio Pastaza in Ecuador; distribution records should be interpreted with taxonomic caution.',
    waterAndStability: 'the species database reports pH 6.0–8.0 and GH 5–19 dH; the species factsheet reports 24–27°C and pH 6.0–7.2. Common pH overlap is 6.0–7.2. No reliable cross-source temperature consensus from the retrieved sources; use 24–27°C as the the species factsheet care reference and flag the lack of a second species-specific temperature source. KH and TDS unresolved. Maintain clean, stable water.',
    dietAndHealth: 'Omnivorous bottom-forager. Provide varied sinking foods and suitable small live or frozen invertebrate foods. Maintain clean sand or smooth rounded gravel; poor substrate hygiene can damage barbels.',
    breeding: 'Oviparous egg-layer. Exact species-specific breeding timings, egg count and fry schedule were not established from the retrieved sources. Use general Corydoras breeding context cautiously and do not publish unverified incubation figures.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and group-living; suitable with similarly sized calm fish sharing water needs. Avoid predatory or aggressive tankmates. Assess bottom-space and food competition, and remember eggs, fry and shrimplets may be eaten.' },
    unresolved: ['Species-specific temperature confirmation from another independent source','Species-specific KH and TDS','Exact breeding and fry-rearing details','Captive lifespan and growth curve','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Three-lined Cory.', 'Scientific name: Hoplisoma trilineatum (Cope, 1872); former trade/scientific combinations include Corydoras trilineatus.', 'Natural distribution: central Amazon and Peruvian Amazon; Suriname coastal drainages also reported by the species database.', 'Common identification mistake: often sold as Julii Cory; H. trilineatum generally has vermiform/reticulated head markings and a more robust body, while true H. julii has finer distinct head spots.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.0 cm reported by the species factsheet.', 'Adult size — female: approximately 5.5 cm reported by the species factsheet.', 'Maximum recorded adult size: 6.1 cm standard length in the species database.'] },
      { section: '3. Aquarium size and environment', notes: ['Suggested minimum aquarium length: the species database cites 60 cm from its referenced aquarium source; also maintain open bottom area for a same-species group.'] },
      { section: '4. Water parameters', notes: ['Temperature — the species factsheet care reference: 24–27°C; a second independent species-specific temperature source is still needed.', 'pH — common overlap: 6.0–7.2 (the species database 6.0–8.0; the species factsheet 6.0–7.2).', 'GH (general hardness): the species database 5–19 dH.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Minimum group size: the species database cites five or more individuals; aim for six or more same-species fish when space and filtration allow.'] },
      { section: '11. Special considerations', notes: ['Common identification mistake: H. trilineatum and H. julii are frequently confused in trade; check head pattern and body build rather than relying on the shop label.'] }
    ],
    sources: [
      { label: 'FishBase — Hoplisoma trilineatum', url: 'https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Hoplisoma&SpeciesName=trilineatum&print=&sps=' },
      { label: 'ScotCat — Hoplisoma trilineatum factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_trilineatum.htm' },
      { label: 'ScotCat — Hoplisoma julii factsheet', url: 'https://www.scotcat.com/callichthyidae/hoplisoma_julii.htm' }
    ]
  }
};

export function createCorydoradinaeResearchProfile(id: string): FishResearchProfile {
  const base = createPendingFishResearchProfile(id);
  const remaining = FISH_RESEARCH_CHECKLIST.flatMap(section => section.items);
  const individual = CORYDORAS_SPECIES_RESEARCH[id] || {};
  const individualNotes = individual.appliedResearchNotes || [];
  const isAspidoras = id.startsWith('aspidoras-');
  const groupNotes = CORYDORADINAE_GROUP_RESEARCH.appliedResearchNotes.filter(section => !isAspidoras || section.section === '6. Feeding and nutrition').map(section => ({ section: section.section, notes: [...section.notes] }));
  const mergedNotes = groupNotes.map(section => {
    const specificNotes = individualNotes.filter(item => item.section === section.section).flatMap(item => item.notes);
    const specificLabels = new Set(specificNotes.map(note => {
      const colon = note.indexOf(':');
      return colon < 0 ? '' : note.slice(0, colon).trim().toLowerCase();
    }).filter(Boolean));
    return {
      ...section,
      notes: [
        ...section.notes.filter(note => {
          const colon = note.indexOf(':');
          if (colon < 0) return true;
          const label = note.slice(0, colon).trim().toLowerCase();
          if (specificLabels.has(label)) return false;
          if (individual.communitySuitability && label.startsWith('community aquarium suitability')) return false;
          return true;
        }),
        ...specificNotes
      ]
    };
  });
  for (const section of individualNotes.filter(item => !groupNotes.some(group => group.section === item.section))) {
    mergedNotes.push({ section: section.section, notes: [...section.notes] });
  }
  const feedingSection = mergedNotes.find(section => section.section === '6. Feeding and nutrition');
  if (feedingSection) {
    const specificFeeding = CORYDORADINAE_FEEDING_SPECIFICS[id] || [];
    feedingSection.notes.push(...specificFeeding);
  }
  if (individual.communitySuitability && individual.communitySuitability.verdict !== 'Not assessed') {
    const compatibilitySection = mergedNotes.find(section => section.section === '8. Tankmates and compatibility');
    if (compatibilitySection) compatibilitySection.notes.push(
      'Community aquarium suitability — ' + individual.communitySuitability.verdict + ': ' + individual.communitySuitability.reason
    );
  }
  return {
    ...base,
    ...individual,
    reviewedOn: individual.reviewedOn || CORYDORADINAE_GROUP_RESEARCH.reviewedOn,
    adultSizeAndFootprint: individual.adultSizeAndFootprint || (isAspidoras ? '' : CORYDORADINAE_GROUP_RESEARCH.adultSizeAndFootprint),
    flowOxygenSubstrate: individual.flowOxygenSubstrate || (isAspidoras ? '' : CORYDORADINAE_GROUP_RESEARCH.flowOxygenSubstrate),
    socialBehaviour: individual.socialBehaviour || (isAspidoras ? '' : CORYDORADINAE_GROUP_RESEARCH.socialBehaviour),
    communitySuitability: individual.communitySuitability || {
      verdict: 'Not assessed',
      reason: 'Group-level social and respiratory guidance is available, but compatibility must be assessed for the individual species, aquarium and proposed tankmates.'
    },
    unresolved: individual.unresolved || remaining,
    appliedResearchNotes: mergedNotes,
    sources: individual.sources || [...CORYDORADINAE_GROUP_RESEARCH.sources]
  };
}

const legalPending = 'South African import, possession, collection and invasive-species requirements have not yet been checked against current official schedules for this species.';


type PlecoResearchDraftInput = Omit<FishResearchProfile, 'status' | 'reviewedOn' | 'researchChecklist' | 'appliedResearchNotes'> & { feedingNotes: string[]; reviewedOn?: string };
function createPlecoResearchDraft(input: PlecoResearchDraftInput): FishResearchProfile {
  const base = createPendingFishResearchProfile(input.id);
  return {
    ...base, ...input, status: 'researched-draft', reviewedOn: input.reviewedOn || '2026-12-27',
    researchChecklist: FISH_RESEARCH_CHECKLIST.map(section => ({ section: section.section, items: [...section.items] })),
    appliedResearchNotes: [
      { section: '6. Feeding and nutrition', notes: [...input.feedingNotes] },
      { section: '12. Overall care assessment', notes: ['Overall care assessment: Community suitability is ' + input.communitySuitability.verdict + '. This is a research draft, not stocking approval.'] }
    ]
  };
}

export const FISH_RESEARCH_PROFILES: Record<string, FishResearchProfile> = {
  'scatophagus-tetracanthus': {
    ...createPendingFishResearchProfile('scatophagus-tetracanthus'),
    reviewedOn: '2026-12-27',
    identification: "African scat — Scatophagus tetracanthus. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "USFWS's FishBase-derived screening summary reports up to 30 cm total length; OATA gives 30–40 cm for scats as a group. Plan conservatively and retain the measurement difference.",
    originAndHabitat: "Indo-West Pacific, including East African rivers, lagoons and coastal waters. Recorded in freshwater, brackish and marine environments. OATA notes juvenile scats use brackish conditions and adults do best in full-strength seawater.",
    waterAndStability: "22–30°C is reported in the USFWS screening summary. Exact pH, hardness and species-specific salinity targets are not established. Adult marine requirements must not be confused with juvenile brackish care.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Scats are omnivorous; OATA's group guidance includes plant matter and invertebrate foods. Species-specific diet proportions remain unverified.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Captive breeding and early-life salinity are not verified.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"USFWS — African Scat Ecological Risk Screening Summary","url":"https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-African-Scat.pdf"},{"label":"OATA — Monos, scats & archerfish","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Scats are omnivorous; OATA's group guidance includes plant matter and invertebrate foods. Species-specific diet proportions remain unverified.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'zenarchopterus-dunckeri': {
    ...createPendingFishResearchProfile('zenarchopterus-dunckeri'),
    reviewedOn: '2026-12-27',
    identification: "Duncker's river garfish — Zenarchopterus dunckeri. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "FishBase reports up to 14 cm standard length. Sex-specific size difference not established.",
    originAndHabitat: "Indo-West Pacific tropical estuarine species, recorded at the surface of estuaries and mangrove areas. FishBase notes its habitat may be confined to brackish water.",
    waterAndStability: "Aquarium Glaser recommends 5–15 g/L marine salt. Temperature, pH, GH, KH and TDS targets need further species-specific verification.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Feeds on terrestrial insects in nature; Aquarium Glaser reports acceptance of flake food in captivity. Complete long-term diet remains to be researched.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Probably egg-laying based on genus-level reports, but detailed species-specific captive breeding is not documented.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"FishBase — Zenarchopterus dunckeri","url":"https://www.fishbase.se/summary/17043"},{"label":"Aquarium Glaser — Zenarchopterus dunckeri","url":"https://www.aquariumglaser.de/en/19-halfbeaks/zenarchopterus_dunckeri_en-2/"},{"label":"Fishes of Andaman Sea — Zenarchopterus dunckeri","url":"https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/hemiramphidae/04.html"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Feeds on terrestrial insects in nature; Aquarium Glaser reports acceptance of flake food in captivity. Complete long-term diet remains to be researched.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'omobranchus-zebra': {
    ...createPendingFishResearchProfile('omobranchus-zebra'),
    reviewedOn: '2026-12-27',
    identification: "Zebra blenny — Omobranchus zebra. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "FishBase reports up to 6 cm standard length. No verified sex-specific size difference.",
    originAndHabitat: "Indo-West Pacific. Adults are recorded from mangroves and brackish waters, including estuaries and lagoons; larvae are planktonic in shallow coastal water.",
    waterAndStability: "FishBase confirms brackish and marine environments but does not give an aquarium salinity range. Do not treat a vendor's 10–20 ppt suggestion as a universal target.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Sparse species-specific data; a trade account describes insect and crustacean feeding and prepared-food acceptance. Captive diet breadth needs verification.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Oviparous; eggs are demersal and adhesive, attached to a surface by an adhesive pedestal. Larvae are planktonic. Captive protocol is unknown.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"FishBase — Omobranchus zebra","url":"https://www.fishbase.org/summary/25046"},{"label":"FishBase Ecology — Omobranchus zebra","url":"https://www.fishbase.se/Ecology/Omobranchus_zebra"},{"label":"Aqua Imports — Indian Zebra Blenny","url":"https://www.aqua-imports.com/product/indian-zebra-blenny/"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Sparse species-specific data; a trade account describes insect and crustacean feeding and prepared-food acceptance. Captive diet breadth needs verification.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'oryzias-javanicus': {
    ...createPendingFishResearchProfile('oryzias-javanicus'),
    reviewedOn: '2026-12-27',
    identification: "Javanese ricefish — Oryzias javanicus. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "Seriously Fish reports about 35 mm standard length. Maximum total length not confirmed.",
    originAndHabitat: "Peninsular Thailand, Malaysia, Singapore and Indonesia. Typically found in coastal, normally brackish streams, pools and mangroves, but freshwater populations are also recorded; wide salinity tolerance.",
    waterAndStability: "Seriously Fish advises identifying source population; where origin is unknown it suggests 1–3 g/L marine salt as a cautious starting point. Not a universal target.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Small prepared foods and appropriately sized invertebrate foods are reasonable aquarium options, but detailed species-specific feeding research is limited.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Egg-laying ricefish; species-specific incubation and fry first-food details need further research.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"Seriously Fish — Oryzias javanicus","url":"https://www.seriouslyfish.com/species/oryzias-javanicus/"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Small prepared foods and appropriately sized invertebrate foods are reasonable aquarium options, but detailed species-specific feeding research is limited.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'fundulus-grandis': {
    ...createPendingFishResearchProfile('fundulus-grandis'),
    reviewedOn: '2026-12-27',
    identification: "Gulf killifish — Fundulus grandis. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "Reliable adult aquarium size and minimum footprint were not confirmed in the reviewed source.",
    originAndHabitat: "Coastal Gulf of Mexico; common in brackish salt-marsh and mangrove habitats. Also recorded from near-freshwater coastal streams and hypersaline tide pools.",
    waterAndStability: "Extremely euryhaline in the wild, from near-freshwater to hypersaline water. Wild tolerance does not justify abrupt captive salinity changes. Aquarium temperature and pH need further review.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "University of Florida IFAS reports natural feeding mainly on small crustaceans, snails and worms. Prepared-food acceptance needs verification.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Species-specific spawning substrate, egg incubation and fry-rearing schedule remain to be researched.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"University of Florida IFAS — Gulf Killifish","url":"https://ask.ifas.ufl.edu/publication/FA190"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: University of Florida IFAS reports natural feeding mainly on small crustaceans, snails and worms. Prepared-food acceptance needs verification.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'zenarchopterus-dispar': {
    ...createPendingFishResearchProfile('zenarchopterus-dispar'),
    reviewedOn: '2026-12-27',
    identification: "Feathered river garfish — Zenarchopterus dispar. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "FishBase reports up to 19 cm total length.",
    originAndHabitat: "Indo-Pacific; recorded in shallow water around mangroves in sheltered bays. Early juveniles occur at the surface of estuarine mangroves. It is cross-salinity, not brackish-exclusive.",
    waterAndStability: "FishBase field-guide summary gives pH 7–8 and hardness around 10 dH, but these are recorded conditions, not a complete aquarium target. Salinity needs population-specific review.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Species-specific diet is limited; related garfish eat insects at the surface, but this is not fully verified for every Z. dispar population.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Internal fertilisation is characteristic of the family; species-specific young development and captive breeding need further research.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"FishBase — Zenarchopterus dispar","url":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=090&genusname=Zenarchopterus&speciesname=dispar"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Species-specific diet is limited; related garfish eat insects at the surface, but this is not fully verified for every Z. dispar population.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'terapon-jarbua': {
    ...createPendingFishResearchProfile('terapon-jarbua'),
    reviewedOn: '2026-12-27',
    identification: "Jarbua terapon — Terapon jarbua. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "FishBase reports up to 36 cm total length; Aquarium Glaser reports around 35 cm. Plan for a large adult, not the small juvenile trade size.",
    originAndHabitat: "Widespread Indo-Pacific coastal fish around river mouths and sandy intertidal areas. Juveniles use brackish and fresh water; spawning occurs in the sea.",
    waterAndStability: "Aquarium Glaser recommends 24–28°C and pH above 8, noting broad salinity tolerance. Adult salinity depends on life stage and source population.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Feeds on algae, benthic invertebrates and small fish; aquarium diet should be varied and sized to the fish. Exact ration and frequency need species-specific research.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Spawning takes place in the sea. Aquarium Glaser reports the male is said to guard the spawn; captive larval rearing is poorly documented.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"Aquarium Glaser — Terapon jarbua","url":"https://www.aquariumglaser.de/en/25-perchlike-fishes/terapon-jarbua-2/"},{"label":"FishBase — Terapon jarbua","url":"https://fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Terapon&SpeciesName=jarbua&pda=1&sps="},{"label":"USGS — Jarbua terapon","url":"https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=3607"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Feeds on algae, benthic invertebrates and small fish; aquarium diet should be varied and sized to the fish. Exact ration and frequency need species-specific research.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'datnioides-campbelli': {
    ...createPendingFishResearchProfile('datnioides-campbelli'),
    reviewedOn: '2026-12-27',
    identification: "New Guinea tiger perch — Datnioides campbelli. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "Seriously Fish reports 35 cm standard length and a minimum base around 210 × 60 cm (about 756 L). Not suitable for ordinary home community tanks.",
    originAndHabitat: "Southern New Guinea. Euryhaline: recorded in brackish tidal creeks in the lower Fly River basin, but also freshwater tributaries and swamps far upstream, at least 900 km from the sea.",
    waterAndStability: "Can survive in medium-to-hard freshwater or brackish conditions. A verified species-specific temperature, pH, GH/KH/TDS and salinity schedule is not established.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Treat as a predatory Datnioides; exact captive diet breadth and ration require further research. Small fish and crustaceans may be at risk.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Captive spawning salinity, eggs and larval rearing are not verified.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"Seriously Fish — Datnioides campbelli","url":"https://www.seriouslyfish.com/species/datnioides-campbelli/"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Treat as a predatory Datnioides; exact captive diet breadth and ration require further research. Small fish and crustaceans may be at risk.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'polynemus-paradiseus': {
    ...createPendingFishResearchProfile('polynemus-paradiseus'),
    reviewedOn: '2026-12-27',
    identification: "Paradise threadfin — Polynemus paradiseus. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "FishBase reports up to 30 cm; Practical Fishkeeping gives about 25 cm. Use 30 cm as an upper planning reference pending population-specific confirmation.",
    originAndHabitat: "Eastern Indian Ocean and western Pacific, from India to Thailand. Estuarine and amphidromous; FishBase records freshwater, brackish and marine environments and freshwater entry during breeding season.",
    waterAndStability: "Euryhaline, recorded in freshwater, brackish and marine environments. No single aquarium salinity target is justified.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "FishBase records crustaceans, small fish and benthic organisms. Practical Fishkeeping reports newly imported fish may initially need live foods before accepting frozen foods.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Amphidromous life history is reported, but captive breeding and larval care are not established.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"FishBase — Polynemus paradiseus","url":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=104&genusname=Polynemus&speciesname=paradiseus"},{"label":"Practical Fishkeeping — Paradise Threadfin","url":"https://www.practicalfishkeeping.co.uk/features/the-paradise-threadfin-polynemus-paradiseus/"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: FishBase records crustaceans, small fish and benthic organisms. Practical Fishkeeping reports newly imported fish may initially need live foods before accepting frozen foods.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'oryzias-dancena': {
    ...createPendingFishResearchProfile('oryzias-dancena'),
    reviewedOn: '2026-12-27',
    identification: "Indian ricefish — Oryzias dancena. Common name is the public catalogue label; retain the scientific name as the identity key. Verify trade specimens against diagnostic features and locality where uncertain.",
    adultSizeAndFootprint: "Seriously Fish reports about 35 mm standard length. Maximum total length not confirmed.",
    originAndHabitat: "South Asia. Coastal fish recorded in strongly brackish, tidally influenced mangroves as well as acidic freshwater forest streams, rivers, pools and oxbows. Naturally cross-salinity.",
    waterAndStability: "Natural records span strongly brackish to freshwater habitats. Source locality should guide aquarium salinity; no single target is appropriate for all populations.",
    flowOxygenSubstrate: "Provide a habitat-appropriate setup with secure cover and adequate swimming or shelter space. Species-specific flow, substrate and oxygen targets need further research.",
    socialBehaviour: 'Species-specific group size, conspecific aggression and adult social behaviour are not yet sufficiently verified. Do not infer group size from related species; monitor interactions and feeding access.',
    dietAndHealth: "Small prepared foods and appropriately sized invertebrate foods are practical starting options, but detailed species-specific feeding research is limited.",
    lifespanGrowthSourcing: 'Captive lifespan, growth curve, wild-caught versus captive-bred proportions and routine disease sensitivities are not yet verified. Local trade availability is not established; do not imply local availability.',
    breeding: "Species-specific spawning, egg attachment, incubation and fry first-food schedule need further research.",
    communitySuitability: { verdict: 'Conditional', reason: 'This is a brackish/estuarine or naturally cross-salinity species. Compatibility must be assessed against actual salinity, life stage, adult size, predation risk and documented social needs. This draft is not stocking approval.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.',
    unresolved: ['Verify preferred and tolerated temperature, pH, GH, KH and TDS for aquarium maintenance.', 'Confirm adult footprint and group/social requirements from species-specific sources.', 'Complete species-specific captive feeding and health research.', 'Verify captive breeding, egg/young care and fry first foods.', 'Confirm current South African import, possession and invasive-species status.', 'Confirm local trade availability and source-population identity.'],
    sources: [{"label":"Seriously Fish — Oryzias dancena","url":"https://www.seriouslyfish.com/species/oryzias-dancena"}],
    appliedResearchNotes: [{ section: '6. Feeding and nutrition', notes: ["Adult feeding frequency: No species-specific aquarium schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.","Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately small, reliable daily meals while growth is active.","Fry feeding frequency: A verified species-specific fry schedule and first-food protocol were not found; do not invent one.","Suitable food types: Small prepared foods and appropriately sized invertebrate foods are practical starting options, but detailed species-specific feeding research is limited.","Feeding behaviour and method: Match food size and delivery to the fish's documented feeding zone; observe actual intake rather than assuming it has eaten.","Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm each fish reaches food; use separated feeding points or species-focused housing where competition or predation is likely.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped organic waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."] }]
  },
  'hypancistrus-seideli-l333': {
    ...createPendingFishResearchProfile('hypancistrus-seideli-l333'),
    reviewedOn: '2026-12-27',
    identification: 'King Tiger Pleco — Hypancistrus seideli, Loricariidae; formally described in 2025 from the Rio Xingu. L066, L236, L287, L333, L399 and L400 are documented trade forms/phenotypes assigned to this species. Pattern and body shape vary with age and form, so retain the original L-code as a searchable alias and preserve captive-line identity. Do not add L470 to this group without separate taxonomic confirmation.',
    sources: [
      { label: 'Neotropical Ichthyology — Two new species of Hypancistrus from the rio Xingu (2025)', url: 'https://www.ni.bio.br/content/v23n1/1982-0224-2024-0080/1982-0224-ni-23-01-e240080.pdf' },
      { label: 'Seriously Fish — Hypancistrus seideli', url: 'https://www.seriouslyfish.com/species/hypancistrus-seideli' },
      { label: 'ScotCat — Hypancistrus seideli factsheet', url: 'https://www.scotcat.com/loricariidae/hypancistrus_seideli.htm' },
      { label: 'Glass & Gill — What Are L-Numbers?', url: 'https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers' }
    ]
  },
  'pleco-l102': {
    ...createPendingFishResearchProfile('pleco-l102'),
    reviewedOn: '2026-12-27',
    identification: 'Snowball Pleco — Hypancistrus cf. inspector, Loricariidae. Some L-number catalogues list L102 as Hypancistrus inspector from the Rio Negro, while specialist comparison cautions that the Rio Negro L102 trade form should not automatically be equated with the named H. inspector population. Retain cf. and treat the identification as provisional.',
    sources: [
      { label: 'Glass & Gill — Snowball Plecos: Why the L-Number Matters More Than the Name', url: 'https://www.glassandgill.co.za/blogs/plecos/snowball-pleco-l-number-identification' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l201': {
    ...createPendingFishResearchProfile('pleco-l201'),
    reviewedOn: '2026-12-27',
    identification: 'Spotted Hypancistrus — Hypancistrus sp. L201, Loricariidae. Some L-number catalogues identify L201 as Hypancistrus contradens from the Orinoco/Casiquiare region, while specialist comparison treats it as a distinct code-identified spotted Hypancistrus form that is often confused with H. contradens. Keep the code-based name pending stronger evidence; do not silently apply the species name.',
    sources: [
      { label: 'Glass & Gill — Snowball Plecos: Why the L-Number Matters More Than the Name', url: 'https://www.glassandgill.co.za/blogs/plecos/snowball-pleco-l-number-identification' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l471': {
    ...createPendingFishResearchProfile('pleco-l471'),
    reviewedOn: '2026-12-27',
    identification: 'Mini Snowball Pleco — Hypancistrus sp. L471, Loricariidae. The code identifies a small, undescribed Hypancistrus form associated in the specialist comparison with the Ventuari region. Retain the genus-level identification; the reported small adult size must be checked against further specialist evidence before being used as a tank-planning guarantee.',
    sources: [
      { label: 'Glass & Gill — Snowball Plecos: Why the L-Number Matters More Than the Name', url: 'https://www.glassandgill.co.za/blogs/plecos/snowball-pleco-l-number-identification' },
      { label: 'Aquarist Atlas — Plecos', url: 'https://www.aquaristatlas.com/plecos/' }
    ]
  },
  'pleco-l001': {
    ...createPendingFishResearchProfile('pleco-l001'),
    reviewedOn: '2026-12-27',
    identification: 'Gold Spot Pleco — Pterygoplichthys joselimaianus (Weber, 1991), Loricariidae, subfamily Hypostominae. Trade identifiers L001 and L022 are generally treated as the same species, although colour forms have been described differently. Older literature uses Glyptoperichthys joselimaianus. Native to the Tocantins River basin in Brazil.',
    adultSizeAndFootprint: 'Plan around an adult of approximately 40–50 cm total length. Published figures vary: 30–35 cm in some aquarium care sheets, about 40 cm in specialist catfish references, and up to 50 cm total length in a specialist L-number database; a documented standard-length measurement is about 30.7 cm and must not be confused with total length. For long-term adult care, use a tank at least 180 cm long with a broad floor area; around 450–570 L or more is a conservative planning range, not a guarantee that any tank of that volume is adequate. A 150 cm / 250 L minimum appears in older care sheets but is a low-end figure for a fish that may approach 50 cm total length and produce substantial waste. No reliable species-specific evidence establishes a different male and female body-size range; keep one shared adult-size estimate. Males are reported to develop larger fins, especially the dorsal fin.',
    originAndHabitat: 'Native to the Tocantins River basin in Brazil, including the Pará, Goiás and Tocantins region; the type locality is associated with the Rio Tocantins near Tucuruí. The exact microhabitat and seasonal habitat use need further species-specific confirmation. This is a freshwater, bottom-dwelling loricariid. The trade forms L001 and L022 are generally treated as one species, with colour-pattern differences reported between forms.',
    waterAndStability: 'A practical preferred range is approximately 25–29°C, with published aquarium ranges extending about 23–30°C. A commonly reported pH range is 6.5–7.2; broader tolerance claims extend outside this and should not be treated as a reason to make rapid adjustments. One care sheet reports GH around 3–10 dGH, while other references describe broader hardness tolerance; retain 3–10 dGH as a published guide rather than a proven limit. No defensible species-specific KH or TDS target was established. Maintain ammonia 0 and nitrite 0, keep nitrate low through effective filtration and regular water changes, and avoid sudden temperature or pH swings.',
    flowOxygenSubstrate: 'Use strong, reliable filtration sized for a large, high-waste adult. Provide brisk water movement through part of the aquarium and quieter resting areas out of the current; maintain good oxygenation and surface exchange. Dim lighting, a dark substrate, bogwood, secure rocky caves and shaded retreats are suitable. Secure all heavy décor so it cannot shift if the fish moves around it. Robust plants such as Anubias and Java fern attached to wood are safer choices than delicate or newly planted stems, which may be uprooted during foraging. No single substrate grain size has been established as a strict species-specific requirement.',
    socialBehaviour: 'A bottom-dwelling fish that commonly shelters in shaded retreats and is more likely to forage when lighting is reduced. Juveniles are generally peaceful, but adults can become boisterous and territorial, particularly toward their own kind and similarly sized loricariids competing for shelters. There is no evidence-based need to keep a group; a single adult is the safer default. Multiple large specimens require a very spacious aquarium, separate shelters and visual barriers.',
    dietAndHealth: 'Omnivorous grazer and forager. Algae and natural biofilm are supplementary foods, not a complete diet. Offer a varied plant-rich base with complete sinking catfish foods and occasional animal-protein foods. A major avoidable problem is starvation or malnutrition when the fish is purchased as an algae-cleaner and is not deliberately fed. Adults produce substantial waste, so heavy filtration, regular maintenance and removal of uneaten vegetables are important.',
    lifespanGrowthSourcing: 'Described as long-lived, but a reliable species-specific captive lifespan in years was not established in the reviewed evidence. It grows into a large adult and must be planned for from purchase size. The species has been bred in commercial ponds in Southeast Asia; an individual fish may be captive-bred or wild-caught, so verify provenance rather than assuming. The species is listed as Least Concern in the 2022 assessment cited by specialist catfish references; this does not remove the need to verify current local rules or prevent release into the wild.',
    breeding: 'Egg-layer. Natural spawning is associated with long tunnels excavated into muddy riverbanks, which provide the spawning/incubation site. Home-aquarium breeding is considered very difficult because a suitable bank-like burrow is not normally available; commercial pond breeding is reported. Exact sexual maturity, courtship sequence, egg count, incubation duration, fry development and parental-care details were not reliably established. Males are reported to have larger fins, especially the dorsal fin; this is not evidence that males have a different adult body-size range.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can live with appropriately sized, peaceful community fish in a very large, mature freshwater aquarium. Adult size, high waste output and territorial behaviour around other large plecos or similar bottom-dwelling loricariids make it unsuitable for small aquariums and cramped mixed-pleco communities. Provide ample floor space, multiple shelters and feeding access.' },
    southAfricaLegal: 'Species-specific South African import, possession and invasive-species status has not yet been verified. Do not infer legality from aquarium-trade availability; check current national and provincial requirements before import, transport, sale or possession. Never release aquarium specimens into natural waterways.',
    unresolved: [
      'Exact maximum total length and the spread of adult sizes across wild and captive populations.',
      'A reliable species-specific captive lifespan in years.',
      'Species-specific KH and TDS targets, and a validated nitrate threshold.',
      'Juvenile feeding frequency beyond a practical daily baseline; no species-specific fry first-food or fry-feeding schedule was verified.',
      'Precise adult portion sizes by body mass and feeding frequency across life stages.',
      'Age/size at sexual maturity, courtship details, egg count, incubation time, fry development and confirmed parental-care behaviour.',
      'Species-specific disease predispositions and medication sensitivities.',
      'Current South African import, possession and invasive-species rules.'
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: [
        'Common name: Gold Spot Pleco; also called Gold-flecked Sailfin Pleco or Marbled Sailfin Plec.',
        'Scientific name: Pterygoplichthys joselimaianus (Weber, 1991).',
        'Trade identifiers: L001 and L022 are generally treated as the same species; preserve the code supplied with the individual fish.',
        'Older scientific combination: Glyptoperichthys joselimaianus.',
        'Classification: Family Loricariidae; subfamily Hypostominae; tribe Pterygoplichthini.',
        'Natural distribution: Tocantins River basin, Brazil, including the states of Pará, Goiás and Tocantins.',
        'Wild/captive-bred: Commercial pond breeding is reported in Southeast Asia; verify the provenance of each fish.'
      ] },
      { section: '2. Physical characteristics', notes: [
        'Adult size: Plan for approximately 40–50 cm total length; do not confuse the documented standard-length measurement with total length.',
        'Male size: No reliable separate male body-size range established.',
        'Female size: No reliable separate female body-size range established.',
        'Sex differences: Mature males are reported to develop larger fins, especially the dorsal fin. Female fullness alone is not a reliable sexing method.',
        'Growth: A small shop juvenile is not representative of its eventual adult size; exact species-specific growth rate is not established.',
        'Lifespan: Described as long-lived, but an exact captive lifespan in years remains unverified.'
      ] },
      { section: '3. Aquarium size and environment', notes: [
        'Adult aquarium planning: Use a tank at least 180 cm long with a broad, unobstructed footprint for a mature specimen.',
        'Volume: Approximately 450–570 L or more is a conservative planning range; tank dimensions, filtration and stocking still determine suitability.',
        'Lower published minimums: 150 cm / 250 L appears in older care sheets, but it is a low-end figure for a fish that may approach 50 cm total length.',
        'Filtration: Use strong, reliable filtration and accessible mechanical media; adults produce substantial waste.',
        'Lighting: Dim to moderate lighting with shaded resting areas.',
        'Shelters: Provide secure caves, bogwood and rocky retreats large enough for the adult to turn around.',
        'Water movement: Create brisk-flow areas and quieter resting zones rather than forcing the whole tank into one strong current.',
        'Oxygenation: Maintain good oxygenation and surface exchange.',
        'Plants: Prefer robust plants attached to wood, such as Anubias and Java fern; foraging may uproot delicate or newly planted plants.'
      ] },
      { section: '4. Water parameters', notes: [
        'Temperature: A practical preferred range is 25–29°C; published ranges vary from about 23°C to 30°C.',
        'pH: A common published range is 6.5–7.2; broader tolerance claims exist, so prioritise stable conditions.',
        'GH: One care sheet reports approximately 3–10 dGH; broader hardness tolerance is also claimed, so treat this as a guide rather than a proven limit.',
        'KH: No reliable species-specific target verified.',
        'TDS: No reliable species-specific target verified.',
        'Ammonia and nitrite: Maintain both at 0.',
        'Nitrate: Keep low with effective filtration and regular partial water changes; a species-specific numerical ceiling was not established.',
        'Stability: Avoid sudden temperature, pH or hardness changes.'
      ] },
      { section: '5. Substrate and aquarium layout', notes: [
        'Substrate: A dark substrate is commonly used in aquarium care; no strict species-specific grain-size requirement was verified.',
        'Foraging: Leave open bottom areas for the fish to move and graze.',
        'Wood and rock: Use stable bogwood and secure rocky caves; do not allow heavy décor to wobble or topple.',
        'Shelter: Provide shaded retreats with enough room for the adult body.',
        'Planting: Attach robust plants to wood or rock; loose delicate plants may be uprooted during foraging.',
        'Natural layout: Combine shaded cover, secure retreats, open floor space, brisk-flow areas and calmer resting zones.'
      ] },
      { section: '6. Feeding and nutrition', notes: [
        'Adult feeding frequency: A practical starting point is one deliberate feed daily, offered as lighting is reduced or after lights-out. Fresh vegetable matter can be offered regularly; the exact species-specific schedule has not been established.',
        'Juvenile feeding frequency: Ensure juveniles receive food every day and are not expected to live on algae. Smaller portions may be divided into more than one feed if growth and body condition require it; no validated L001-specific multiple-feed schedule was found.',
        'Fry feeding frequency and first foods: Not yet verified for this species. Do not copy a generic pleco fry schedule without evidence.',
        'Suitable food types: Vegetable matter such as courgette, cucumber, lettuce, pumpkin, squash, spinach and sweet potato; algae wafers; complete sinking catfish pellets, granules, tablets or wafers; occasional frozen foods such as bloodworm and chopped prawn.',
        'Feeding behaviour and method: Omnivorous grazer/forager. Algae and biofilm supplement the diet but are not sufficient alone. Offer sinking foods and plant matter on the bottom, preferably when the fish is most active.',
        'Portion sizes: Begin with a modest amount that the fish can consume during its active period. Adjust to body condition and actual intake rather than using a fixed pellet count.',
        'Feeding access in community aquariums: Place sinking foods where the pleco can reach them without being displaced by faster bottom-feeders. Use more than one feeding location if other large bottom dwellers compete.',
        'Leftover food and removal: Remove uneaten vegetables the following morning and clear persistent food debris to limit water-quality deterioration.',
        'Signs of underfeeding: Progressive thinning, a hollow or pinched abdomen, poor growth or continued reliance on algae alone. Check whether the fish is actually reaching the food.',
        'Signs of overfeeding: Persistent uneaten food, vegetables decomposing in the tank, excess waste and deteriorating water quality. Reduce the ration and improve removal rather than allowing food to accumulate.',
        'Breeding and recovery feeding: A varied, nutritious diet with complete sinking foods and suitable vegetable matter is appropriate during conditioning; exact conditioning frequency and recovery schedules remain unverified.',
        'Food preparation: Anchor vegetable pieces so they remain accessible on the bottom; cut them to manageable pieces and thaw frozen foods before offering.'
      ] },
      { section: '7. Behaviour and temperament', notes: [
        'Temperament: Generally peaceful toward appropriately sized community fish, but adults can become boisterous.',
        'Activity: Often shelters during bright periods and forages more when lighting is reduced.',
        'Swimming region: Bottom-dwelling.',
        'Territorial behaviour: Adults may defend preferred shelters against their own kind and similarly sized loricariids.',
        'Group size: No group requirement established; a single adult is the safer default.',
        'Multiple specimens: Only consider in a very spacious aquarium with multiple shelters and visual barriers.'
      ] },
      { section: '8. Tankmates and compatibility', notes: [
        'Suitable tankmates: Appropriately sized, peaceful mid-water community fish that tolerate the same warm freshwater conditions.',
        'Conditional tankmates: Other large bottom-dwellers only where there is ample floor space, separate shelters and reliable feeding access.',
        'Incompatible situations: Small aquariums, cramped mixed-pleco communities and setups with only one contested cave.',
        'Shrimp, crayfish and snail compatibility: Species-specific interaction evidence was not established; assess the adult fish size and the invertebrate species rather than assuming blanket safety.',
        'Predation: No reliable evidence found that this species routinely hunts healthy mid-water fish; do not claim it is a universal predator or a clean-up fish.',
        'Community verdict: Conditional — appropriate only when adult size, territory, waste production and food access can be accommodated.'
      ] },
      { section: '9. Breeding and reproduction', notes: [
        'Reproductive mode: Egg-layer.',
        'Natural spawning site: Long tunnels excavated into muddy riverbanks are reported as the natural nesting/incubation site.',
        'Aquarium breeding: Home-aquarium spawning is considered very difficult because the bank-like burrow is hard to reproduce.',
        'Commercial breeding: Pond breeding is reported for the ornamental trade.',
        'Sexing: Males are reported to have larger fins, especially the dorsal fin; reliable juvenile sexing is not established.',
        'Maturity, courtship, egg count, incubation time, fry development and confirmed parental care: Not yet verified.'
      ] },
      { section: '10. Health and common problems', notes: [
        'Common preventable problem: Starvation or malnutrition when bought as an algae-eating cleaner and not given a complete deliberate diet.',
        'Water-quality risk: Adults produce substantial waste; insufficient filtration or neglected maintenance can cause deteriorating conditions.',
        'Stress indicators: Reduced feeding, hiding beyond its normal pattern, rapid breathing or visible loss of body condition require checks of water quality, oxygen and health.',
        'Prevention: Quarantine new fish, maintain stable clean water, provide strong filtration and monitor actual food intake.',
        'Disease and medication sensitivities: No reliable species-specific disease list or medication sensitivity was verified.'
      ] },
      { section: '11. Special considerations', notes: [
        'Care level: Intermediate mainly because of adult size, space, filtration and feeding demands.',
        'Sourcing: Commercial pond-bred fish are reported; ask for provenance and do not assume all stock is captive-bred.',
        'Conservation: Listed as Least Concern in the 2022 assessment cited by specialist catfish references.',
        'South African legal status: Not yet verified; check current national and provincial import/possession requirements before acquisition or movement.',
        'Identification mistakes: Older literature may use Glyptoperichthys joselimaianus. L001 and L022 are generally treated as the same species, but preserve the supplied code and do not confuse this fish with other large sailfin plecos.',
        'Important warning: This is not a small clean-up fish and should not be acquired for algae control.'
      ] },
      { section: '12. Overall care assessment', notes: [
        'Overall difficulty: Intermediate for a keeper able to provide a very large, mature and well-filtered freshwater aquarium.',
        'Community suitability: Conditional; choose peaceful tankmates and manage competition with other large bottom-dwellers.',
        'Main challenges: Adult size, high waste output, shelter territory, plant disturbance and the need for a deliberate varied diet.',
        'Recommended conditions: A long adult aquarium with broad floor space, strong filtration, oxygenated water, stable warm parameters, secure shaded shelters and reliable bottom-feeding access.',
        'Before acquiring: Confirm the adult housing plan first. Do not buy a juvenile for a small aquarium or as an algae-cleaner.'
      ] }
    ],
    sources: [
      { label: 'ScotCat — Pterygoplichthys joselimaianus', url: 'https://www.scotcat.com/loricariidae/pterygoplichthys_joselimaianus.htm' },
      { label: 'Fishkeeping — Gold Spot Pleco L001/L022 care sheet', url: 'https://www.fishkeeping.co.uk/modules/caresheets/caresheet.php?caresheetID=94' },
      { label: 'Glass & Gill — Gold Spot Pleco care and keeping', url: 'https://www.glassandgill.co.za/products/gold-spot-pleco' },
      { label: 'Fishkeeper — Marbled Sailfin Plec L001/L022', url: 'https://www.fishkeeper.co.uk/fish/freshwater/catfish/marbled-sailfin-plec-l001-l022' },
      { label: 'Welsfans — Pterygoplichthys joselimaianus L001', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=86' }
    ]
  },
  'pleco-l002': {
    ...createPendingFishResearchProfile('pleco-l002'),
    reviewedOn: '2026-12-27',
    identification: 'Tiger Pleco / Tiger Peckoltia — Panaqolus sp. (L002), Loricariidae. L002 is an undescribed code-identified form from the Rio Tocantins near Cametá, Brazil; L074 is linked to the same trade form in specialist references. Older sources and some official lists use Panaque sp., but current specialist catfish references place the Tiger Pleco in Panaqolus. The names Panaqolus vermiculata and Peckoltia vermiculata are misapplied to this fish and refer to a different species.',
    adultSizeAndFootprint: 'Adult length is approximately 12–13 cm total length. A source-specific breeding setup describes an 80 × 40 cm footprint for a group of five to six fish; this is not a universal minimum for every stocking combination. Another older profile gives 60 L for one fish, but that should not be used as a blanket recommendation because wood-eating Panaqolus produce substantial waste and males may defend caves and food. Provide a long, well-filtered aquarium with several pieces of suitable wood, rocks and separate cave options. No reliable species-specific difference in male and female adult body size has been established.',
    originAndHabitat: 'Native to Brazil, Pará, Rio Tocantins near Cametá. The trade form is known as L002 and is linked with L074 in specialist references. Similar-looking Panaqolus from other river systems may be different local forms; do not merge L169, L271, L374 or L403 into this record without stronger evidence. This is a freshwater, bottom-dwelling wood-eating loricariid.',
    waterAndStability: 'A practical published range is approximately 24–28°C. pH recommendations vary from 6.0–7.0 to 6.5–7.5; use stable water around pH 6.5–7.0 as a conservative overlap rather than chasing a number. No reliable species-specific GH, KH or TDS target was established. Maintain ammonia 0 and nitrite 0, keep nitrate low through effective filtration and regular water changes, and avoid abrupt parameter changes.',
    flowOxygenSubstrate: 'Provide strong, efficient filtration because wood-eating Panaqolus produce substantial amounts of faeces. Maintain good oxygenation and a noticeable current, with calmer retreats around wood and caves. Driftwood is an essential dietary component as well as structure; provide suitable aquarium-safe wood continuously. Add rocks and secure one-ended breeding caves. No strict species-specific substrate grain size was verified; keep the bottom clean and avoid unstable heavy décor.',
    socialBehaviour: 'Generally peaceful in a community aquarium once settled, but males can quarrel over caves, territory and food. A fish may venture out during the day when it feels secure; activity is not exclusively nocturnal. There is no absolute requirement to keep a group. If keeping several, provide multiple caves, wood stations and visual barriers, and monitor male competition.',
    dietAndHealth: 'A wood-eating, predominantly plant-oriented Panaqolus. Wood is an important digestive food component, not merely decoration. Supplement it with vegetable foods and sinking plant-rich tablets. Do not treat it as an algae eater; algae may not be eaten. Avoid a meat-heavy or high-protein staple diet because excessive animal protein is associated with fatty-deposit problems in this fish. Some specialist guidance allows occasional small crustaceans or insect larvae, but these should remain minor supplements, not the dietary base.',
    lifespanGrowthSourcing: 'A reliable species-specific captive lifespan in years was not established. The species is a regular Brazilian export and wild-caught fish are commonly encountered; captive breeding is possible but is not described as frequent in the reviewed sources. Verify the exact L-code and locality where possible, because similar-looking Panaqolus from different river systems can be confused.',
    breeding: 'Cave-spawner. The male guards the brood in a one-ended cave and fans the eggs to maintain water movement and oxygenation. A practical breeding setup uses secure caves with a single entrance, strong oxygenation and current directed past the cave entrance. One breeding guide suggests a ratio of one male to two or three females and raising temperature to approximately 26–29°C, but this should be treated as a reported setup rather than a universal requirement. Fry remain in the cave until the yolk sac is used; exact incubation time, egg count and first external foods were not reliably established.',
    communitySuitability: { verdict: 'Conditional', reason: 'Usually peaceful with suitable community fish, but needs continuous access to wood and plant-based foods, strong filtration and adequate bottom space. Males can quarrel over caves and feeding sites; avoid cramped combinations with similarly territorial bottom-dwellers. Do not place it in a planted aquarium where plant damage is unacceptable or where it cannot receive enough vegetable matter.' },
    southAfricaLegal: 'Species-specific South African import, possession and invasive-species status has not yet been verified. An older Brazilian field report described restrictions for a locally sampled L02/74 population at that time, but that historical statement is not current legal guidance and does not establish present South African status. Check current national and provincial requirements before import, transport, sale or possession. Never release aquarium fish into the wild.',
    unresolved: [
      'Reliable captive lifespan in years.',
      'Species-specific GH, KH and TDS values and a validated nitrate threshold.',
      'A robust minimum aquarium dimension for a single adult versus a group; published minimums differ substantially.',
      'Exact adult male/female body-size ranges; no reliable size dimorphism established.',
      'Adult, juvenile and fry feeding schedules with measured portions.',
      'Egg count, incubation duration, fry growth timeline and first external foods.',
      'Species-specific disease predispositions and medication sensitivities.',
      'Current South African import, possession and invasive-species rules.'
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: [
        'Common name: Tiger Pleco; also traded as Tiger Peckoltia or Tiger Panaque.',
        'Scientific identification: Panaqolus sp. L002; the species has not been formally described.',
        'Alternative trade code: L074 is linked to the L002 form in specialist references.',
        'Older generic placement: some older sources use Panaque sp.; current specialist references place the Tiger Pleco in Panaqolus.',
        'Incorrect names: Panaqolus vermiculata and Peckoltia vermiculata are misapplied to L002 and refer to a different species.',
        'Family: Loricariidae. Natural range: Rio Tocantins near Cametá, Pará, Brazil.'
      ] },
      { section: '2. Physical characteristics', notes: [
        'Adult size: approximately 12–13 cm total length.',
        'Male size: no reliable separate adult body-size range established.',
        'Female size: no reliable separate adult body-size range established.',
        'Sex differences: mature males develop a broader head and more prominent odontodes behind the gill covers and on the pectoral spines; these features are shorter in females.',
        'Growth rate and captive lifespan: exact species-specific figures remain unverified.'
      ] },
      { section: '3. Aquarium size and environment', notes: [
        'Adult footprint: provide a long aquarium with enough bottom area for wood, caves and feeding stations.',
        'Group example: one breeding guide describes an 80 × 40 cm footprint for five to six fish; treat this as a specific setup, not a universal minimum.',
        'Volume: an older 60 L single-fish suggestion is not adopted as a general adult recommendation because filtration and territory needs vary.',
        'Filtration: strong, efficient filtration is important because wood-eating Panaqolus produce substantial waste.',
        'Flow and oxygen: provide a noticeable current and good oxygenation, with calmer resting areas around wood and caves.',
        'Shelter: provide several pieces of driftwood, rocks and secure caves with one entrance for breeding.',
        'Lighting: provide cover and shaded retreats; fish may emerge during the day when secure.'
      ] },
      { section: '4. Water parameters', notes: [
        'Temperature: approximately 24–28°C.',
        'pH: published ranges vary; a conservative overlap is approximately 6.5–7.0.',
        'GH: no reliable species-specific target verified.',
        'KH: no reliable species-specific target verified.',
        'TDS: no reliable species-specific target verified.',
        'Ammonia and nitrite: maintain both at 0.',
        'Nitrate: keep low with effective filtration and regular water changes; no species-specific numerical ceiling established.',
        'Stability: avoid abrupt temperature, pH or hardness changes.'
      ] },
      { section: '5. Substrate and aquarium layout', notes: [
        'Wood: driftwood is essential as a dietary component and must be continuously available.',
        'Shelter: provide wood, rocks and secure caves; use one-ended caves for breeding.',
        'Territory: distribute several wood pieces and caves so individuals are not forced to compete for one retreat.',
        'Substrate: no strict species-specific grain-size preference verified; keep the bottom clean and décor stable.',
        'Plants: this is not a safe choice for delicate planted layouts; insufficient vegetable foods can lead to plant damage.'
      ] },
      { section: '6. Feeding and nutrition', notes: [
        'Adult feeding frequency: offer a deliberate plant-rich feed daily as a practical starting point, with suitable wood continuously available. Exact species-specific frequency has not been established.',
        'Juvenile feeding frequency: provide reliable daily access to suitably sized vegetable foods and sinking plant-rich foods; divide into smaller feeds if body condition or competition requires it. A validated L002-specific schedule is not available.',
        'Fry feeding frequency and first foods: newly hatched fry remain in the cave while using the yolk sac. The first external foods and feeding schedule are not verified.',
        'Suitable food types: suitable aquarium-safe wood, courgette/zucchini, cucumber and complete sinking vegetable-rich tablets. Some specialist guidance permits occasional small crustaceans or insect larvae, but keep animal foods minor.',
        'Feeding behaviour and method: wood-eating grazer/rasper; wood is part of its diet and digestive process. Do not assume it will clean algae from the aquarium.',
        'Portion sizes: use modest portions that can be consumed without leaving vegetables to decompose; no species-specific pellet count or gram amount established.',
        'Feeding access in community aquariums: place food close to wood and cave territories, and use multiple feeding points where other bottom-feeders compete.',
        'Leftover food and removal: remove uneaten vegetables after feeding and check the aquarium the following morning; keep wood in place as a continuous food resource.',
        'Signs of underfeeding: progressive thinning, poor growth or failure to maintain body condition; check that the fish has access to wood and food rather than relying on visible algae.',
        'Signs of overfeeding: persistent vegetable remains, excess faecal waste and deteriorating water quality. Avoid regular high-protein feeding because of the reported fatty-deposit risk.',
        'Breeding and recovery feeding: maintain a varied, plant-rich diet with wood available during conditioning; no specific conditioning frequency has been established.'
      ] },
      { section: '7. Behaviour and temperament', notes: [
        'Temperament: generally peaceful once settled.',
        'Activity: may forage during daylight when it feels secure; provide cover rather than assuming it is strictly nocturnal.',
        'Territorial behaviour: males may quarrel over caves, food and preferred territories.',
        'Social system: can be kept in groups, but there is no requirement to maintain a shoal.',
        'Group management: provide multiple caves, wood stations and visual barriers if keeping several individuals.'
      ] },
      { section: '8. Tankmates and compatibility', notes: [
        'Suitable tankmates: peaceful community fish that tolerate the same warm freshwater conditions and do not compete heavily for bottom shelters.',
        'Conditional tankmates: other bottom-dwellers only when there are enough separate caves, wood pieces and feeding stations.',
        'Incompatible setups: cramped bottom-dweller communities with one cave or limited access to food.',
        'Plant compatibility: not recommended for delicate planted aquariums where foraging damage is unacceptable.',
        'Shrimp, crayfish and snail compatibility: species-specific evidence not established; assess individual invertebrate risk rather than assuming compatibility.',
        'Community verdict: Conditional — peaceful by nature but needs wood, strong filtration and controlled competition for caves and food.'
      ] },
      { section: '9. Breeding and reproduction', notes: [
        'Reproductive mode: egg-layer; cave-spawner.',
        'Breeding cave: provide a secure cave with one entrance so the male can guard the brood.',
        'Sex ratio: one male to two or three females is suggested in one breeding guide; not a proven universal ratio.',
        'Breeding conditions: one guide reports approximately 26–29°C, strong oxygenation and current directed across the cave entrance.',
        'Parental care: male guards the eggs and fans them to maintain water movement and oxygenation.',
        'Fry: remain in the cave while the yolk sac is used; external first foods and schedule remain unverified.',
        'Egg number and incubation time: not yet verified.'
      ] },
      { section: '10. Health and common problems', notes: [
        'Diet-related risk: inadequate wood and plant matter can lead to poor condition; too much animal protein is associated with fatty-deposit problems.',
        'Water-quality risk: large waste output requires efficient filtration and regular maintenance.',
        'Stress risks: competition for a single cave or feeding site can cause repeated conflict.',
        'Prevention: provide continuous wood, a plant-rich diet, multiple shelters, strong filtration and quarantine new fish.',
        'Disease and medication sensitivities: no reliable species-specific list verified.'
      ] },
      { section: '11. Special considerations', notes: [
        'Care level: manageable once settled, but wood supply, filtration and bottom-territory planning are essential.',
        'Sourcing: wild-caught imports are common; captive breeding occurs but is not described as frequent.',
        'Conservation: IUCN status not evaluated in the reviewed species factsheet.',
        'Legal status: current South African import and possession status not verified.',
        'Identification: use Panaqolus sp. L002; avoid the misapplied names Panaqolus vermiculata and Peckoltia vermiculata.',
        'Similar trade forms: L169, L271, L374 and L403 are similar-looking locality forms; do not merge them without evidence.'
      ] },
      { section: '12. Overall care assessment', notes: [
        'Overall difficulty: moderate once established; reliable wood, vegetable foods and strong filtration are non-negotiable.',
        'Community suitability: Conditional; peaceful with suitable fish but males may defend caves and feeding sites.',
        'Main care challenges: wood-dependent diet, high waste, cave territory and avoiding excess animal protein.',
        'Recommended conditions: stable warm freshwater, strong oxygenated current, secure caves, rocks, continuous wood and plant-rich feeding.',
        'Before acquiring: confirm the fish is L002/L074 rather than a similar-looking Panaqolus from another river system.'
      ] }
    ],
    sources: [
      { label: 'ScotCat — Panaqolus sp. (L002)', url: 'https://www.scotcat.com/loricariidae/panaqolus_sp_l002.htm' },
      { label: 'Aquarium Glaser — Panaqolus sp. L2', url: 'https://www.aquariumglaser.de/en/10-catfishes/panaqolus-sp-l2-2/' },
      { label: 'Catfish Codex — Panaqolus sp. L2 / L74', url: 'https://catfishcodex.com/page-one/panaqolus/panaqolus-sp-l2-l74/' },
      { label: 'Tropical Fish Site — Tiger Peckoltia L002', url: 'https://www.tropicalfishsite.com/tiger-peckoltia-panaque-sp-l002/' }
    ]
  },
  'pleco-l003': {
    ...createPendingFishResearchProfile('pleco-l003'),
    reviewedOn: '2026-12-27',
    identification: 'Kieser Pleco — Baryancistrus sp. L003, Loricariidae. The fish remains undescribed at species level; do not assign it to Baryancistrus niveatus (L026), a separate and often confused species. Native to the Rio Tocantins drainage near Cametá, Pará, Brazil.',
    adultSizeAndFootprint: 'Plan for an adult of approximately 25–30 cm total length. Published estimates differ: one specialist factsheet gives 25 cm and a specialist L-number database gives about 30 cm. A 150 cm aquarium length is a published starting recommendation, not a universal minimum; provide a broad footprint, secure retreats and strong filtration. No reliable species-specific evidence establishes separate male and female body-size ranges.',
    originAndHabitat: 'Freshwater loricariid from the Rio Tocantins drainage near Cametá in Pará, Brazil. The river system includes clear-water flowing habitats. Exact microhabitat and seasonal use remain unverified. L003 is an informal trade identifier, not a formal species name.',
    waterAndStability: 'Published temperature recommendations range from 24–30°C, with specialist sources clustering around 25–29°C or 26–30°C. A practical target is 26–29°C with stable, well-oxygenated water. Published pH ranges vary from 5.5–7.5 to 6.5–7.2; prioritise stability rather than chasing a number. Species-specific GH, KH and TDS targets are not established. Maintain ammonia 0 and nitrite 0, keep nitrate low and avoid abrupt changes.',
    flowOxygenSubstrate: 'Provide strong water movement and high dissolved oxygen, with sheltered areas outside the strongest current. Use efficient filtration for a large, high-waste bottom-dweller. Include substantial aquarium-safe wood, smooth rocks and secure caves or crevices. Keep heavy décor stable and supported. No strict species-specific substrate grain size has been verified.',
    socialBehaviour: 'Adults can be strongly territorial, especially toward their own kind and other Baryancistrus. Do not assume two plecos will share a cave or feeding area. A single specimen is the lower-risk default unless the aquarium has substantial floor space, separated retreats and managed feeding stations. Primarily bottom-dwelling; provide shaded hiding places.',
    dietAndHealth: 'Predominantly vegetarian grazer. Offer a varied plant-based diet including quality algae/aufwuchs-focused prepared foods and suitable vegetables such as courgette and cucumber; do not rely on naturally growing aquarium algae alone. Some specialist references also list frozen bloodworm, insect larvae and prawn/shrimp foods, but these should be supplementary rather than the dietary base. Remove uneaten fresh food promptly. Good oxygenation, stable warm water and low organic waste are important.',
    lifespanGrowthSourcing: 'A reliable species-specific captive lifespan and growth rate have not been established. The fish grows substantially beyond the small juvenile size commonly seen in trade; plan for the adult footprint before acquisition. It may be confused with Baryancistrus niveatus (L026), so confirm the L-code and locality. Brazilian export-list records do not establish current South African import or possession legality.',
    breeding: 'Captive breeding status is not established in the reviewed species-specific references. Mature males are reported to have a broader, longer head and longer pectoral-fin spines; these are sexing clues, not evidence of a body-size difference. Spawning site, courtship, egg count, incubation, fry development, parental care and first foods remain unverified. Do not infer a cave-spawning protocol from other pleco genera.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with robust, peaceful fish occupying other aquarium zones, but adult size, warm-water needs, high oxygen demand and territorial behaviour make it unsuitable for small tanks or crowded bottom-dweller communities. Avoid similarly shaped or territorial Baryancistrus unless the aquarium is exceptionally spacious with separated shelters and feeding areas.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Baryancistrus sp. L003 has not been verified. Do not infer legality from trade availability or Brazilian export-list entries. Check current national and provincial requirements before import, transport, sale or possession. Never release aquarium fish into natural waterways.',
    unresolved: ['Adult size distribution: specialist sources report approximately 25 cm and approximately 30 cm total length.', 'Species-specific preferred temperature and pH limits; published ranges differ.', 'GH, KH, TDS and nitrate guidance supported by L003-specific evidence.', 'Validated minimum aquarium footprint beyond the published 150 cm tank-length recommendation.', 'Reliable captive lifespan, growth rate and age at maturity.', 'Species-specific adult, juvenile and fry feeding schedules and measured portions.', 'Confirmed captive breeding reports, courtship, spawning site, egg count, incubation and fry care.', 'Species-specific disease predispositions and medication sensitivities.', 'Current South African import, possession and invasive-species rules.'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Kieser Pleco; trade identifier L003.', 'Scientific identification: Baryancistrus sp. L003; no species epithet established.', 'Family Loricariidae; subfamily Hypostominae.', 'Origin: Rio Tocantins drainage near Cametá, Pará, Brazil.', 'Do not confuse with Baryancistrus niveatus (L026), a separate look-alike.'] },
      { section: '2. Physical characteristics', notes: ['Dark brown to black body with white to yellowish spots.', 'Adult size estimates: approximately 25–30 cm total length; sources differ.', 'Mature males are reported to have a broader, longer head and longer pectoral-fin spines.', 'No reliable evidence establishes different male and female adult body-size ranges.', 'A membrane joining the posterior dorsal-fin base toward the adipose-fin area is a useful Baryancistrus identification feature.'] },
      { section: '3. Aquarium size and environment', notes: ['A specialist L-number database lists 150 cm as a recommended aquarium length.', 'Treat this as a starting reference, not a universal minimum.', 'Prioritise a broad floor area, strong filtration, high oxygenation, secure caves and separated retreats.', 'Plan for the adult fish, not the small juvenile size at purchase.'] },
      { section: '4. Water parameters', notes: ['Temperature: published ranges vary from 24–30°C; practical overlap 26–29°C.', 'pH: published guidance varies from 5.5–7.5 to 6.5–7.2; prioritise stability.', 'GH, KH and TDS: no reliable L003-specific target established.', 'Ammonia 0; nitrite 0; keep nitrate low with filtration and water changes.', 'Avoid rapid temperature, pH or hardness changes.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use smooth rocks, substantial aquarium-safe wood and secure caves or crevices.', 'Provide shaded retreats and more than one shelter to reduce competition.', 'Keep heavy rocks and wood stable and supported.', 'No strict species-specific substrate grain size verified.'] },
      { section: '6. Feeding and nutrition', notes: ['Adult feeding frequency: establish a planned daily routine; exact L003-specific frequency trials are unavailable. Split into smaller feeds if useful.', 'Juvenile feeding frequency: provide reliable daily access to suitable food; a precise L003-specific schedule is not established.', 'Fry feeding frequency: unknown; species-specific fry-rearing evidence was not found.', 'Suitable food types: plant-based sinking foods, algae/aufwuchs-focused prepared foods, courgette and cucumber; frozen bloodworm, insect larvae and prawn/shrimp foods only as supplements.', 'Feeding behaviour and method: bottom-grazing sucker-mouth catfish; place food near sheltered grazing areas and observe after lights dim if shy.', 'Portion sizes: offer amounts consumed without persistent leftovers; adjust to body condition. No validated gram-per-body-mass portion is available.', 'Feeding access in community aquariums: use more than one bottom feeding location where competitors are present and confirm the pleco gets its share.', 'Leftover food and removal: remove uneaten fresh vegetables and excess food promptly before decay increases organic load.', 'Signs of underfeeding: progressive loss of body condition, sunken abdomen, reduced strength or persistent failure to compete for food; also investigate illness and water quality.', 'Signs of overfeeding: persistent uneaten food, deteriorating water quality and excessive waste; reduce portions and remove leftovers.'] },
      { section: '7. Behaviour and temperament', notes: ['Adults may be strongly territorial toward conspecifics and other Baryancistrus.', 'Competition centres on caves, sheltered resting sites and feeding areas.', 'A single specimen is the safer default; multiple fish require substantial space and separated territories.', 'Bottom-dwelling; provide shaded cover and secure retreats.'] },
      { section: '8. Tankmates and compatibility', notes: ['Potential tankmates: robust, peaceful fish suited to warm, oxygen-rich water that mainly use middle or upper zones.', 'Other large bottom-dwellers are conditional on space, shelter and feeding access.', 'Avoid cramped combinations with other Baryancistrus or similarly territorial plecos.', 'Shrimp, crayfish, snails and other invertebrate interactions have not been specifically verified; do not promise safety or label them automatically incompatible.'] },
      { section: '9. Breeding and reproduction', notes: ['Reproductive mode, captive spawning reports and breeding conditions remain unverified for L003.', 'Do not assume a cave-spawning method solely because other loricariids use caves.', 'Egg number, incubation, fry development, parental care and first foods are unknown.', 'No reliable breeding sex ratio established.'] },
      { section: '10. Health and common problems', notes: ['No L003-specific disease predisposition or medication sensitivity established.', 'Key preventable risks include poor oxygenation, unstable water, inadequate feeding and chronic organic waste.', 'Quarantine and observe new arrivals; do not apply salt, copper or medication restrictions without species-specific evidence.'] },
      { section: '11. Special considerations', notes: ['Not recommended as a beginner pleco; specialist references warn that adult Baryancistrus can be difficult and highly territorial.', 'Requires a large aquarium, strong filtration, high oxygenation, warm stable water and deliberate feeding.', 'Confirm L003 identity because it is often confused with Baryancistrus niveatus (L026).', 'Current South African legal status remains unverified.'] },
      { section: '12. Overall care assessment', notes: ['Care level: advanced; adult size, warm water, oxygen demand and territoriality require planning.', 'Community suitability: Conditional with robust peaceful tankmates and sufficient bottom space.', 'Main challenges: adult footprint, oxygen-rich stable water, grazer diet and territorial conflict.', 'Before acquiring: confirm the L-code, plan for a 25–30 cm adult and a large aquarium, and ensure filtration and food access are adequate.'] }
    ],
    sources: [
      { label: 'ScotCat — Baryancistrus sp. L003', url: 'https://www.scotcat.com/loricariidae/baryancistrus_l03.htm' },
      { label: 'Welsfans — Baryancistrus sp. L003 L-number database', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=82' },
      { label: 'L-Welse — Baryancistrus sp. L003', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/12' },
      { label: 'Brazilian IBAMA — 2012 ornamental freshwater fish positive list', url: 'https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf' },
      { label: 'Save the Little Fish — Kieser Pleco L003', url: 'https://savethelittlefish.org/species/L003/' }
    ]
  },
  'pleco-l004': {
    ...createPendingFishResearchProfile('pleco-l004'),
    reviewedOn: '2026-12-27',
    identification: 'Angelicus Pleco — Hypancistrus sp. L004/L005, Loricariidae. L004 and L005 are the juvenile and adult forms from the same Rio Tocantins population near Cametá; retain L005 as a searchable alias, not a separate listing. L028 (Rio Guamá) and L073 (Rio do Pará) are geographically distinct populations and remain separate trade records until their taxonomic relationship is resolved. “Peckoltia angelicus” is an incorrect trade name.',
    adultSizeAndFootprint: 'Adult size is commonly given as approximately 10 cm standard length or 12 cm total length; some references give 12–15 cm. Plan for a fish around 12 cm total length. Seriously Fish gives a minimum base of 120 × 30 cm; this is a footprint reference, not a volume-only rule. Provide several caves, broken sightlines and enough floor area to reduce competition. No reliable sex-specific adult body-size range is established; mature males are more slender than females in body condition and have broader heads and stronger odontodes.',
    originAndHabitat: 'Native to the lower Rio Tocantins near Cametá in Pará, northern Brazil. L004 and L005 are one Tocantins population represented by different growth stages in the L-number trade system. The closely related-looking L028 and L073 labels represent fish from the Rio Guamá and Rio do Pará respectively; do not silently merge these geographically separate populations.',
    waterAndStability: 'Published temperatures cluster around 25–30°C; a practical target is 26–29°C. Published pH guidance spans approximately 5.5–7.5, with some references narrower at 6.5–7.5. Hardness recommendations vary widely (about 1–20 dGH in one specialist profile); maintain stable, clean water rather than chasing extremes. GH/KH/TDS-specific limits are not firmly established. Keep ammonia and nitrite at 0 and nitrate low through regular maintenance.',
    flowOxygenSubstrate: 'Requires strong current and high oxygenation. One specialist care profile recommends filter turnover around 8–12 times aquarium volume per hour; treat this as a flow-planning reference and ensure the fish also has sheltered resting zones. Use efficient filtration, stable smooth rocks, driftwood and caves sized to the fish. Dim lighting and shaded retreats help this shy bottom-dweller. Secure décor and avoid stagnant, waste-collecting corners.',
    socialBehaviour: 'Generally peaceful with suitable tankmates and can be kept in groups where enough caves and floor area are provided. Territorial disputes can occur around caves, especially between males. Hypancistrus species may hybridise; avoid keeping this fish with other Hypancistrus species. Do not treat L028/L073 as confirmed synonyms of the L004/L005 population.',
    dietAndHealth: 'Omnivorous with a strong preference for animal-based foods as adults; juveniles may take vegetable matter more readily. Offer a varied staple of quality sinking foods with frozen/live invertebrate foods such as brine shrimp, mosquito larvae, insect larvae and mussel in suitable rotation. Some vegetable content is acceptable, but this is not an algae-cleaning pleco. Ensure food reaches caves and shaded bottom areas. Strong filtration and oxygenation are important because the species is sensitive to poor water quality.',
    lifespanGrowthSourcing: 'A dependable species-specific captive lifespan and growth rate were not established. Growth changes the spot pattern: juvenile spots are larger and become smaller/more numerous as the fish matures. L004 and L005 represent the same population at different growth stages. Confirm the population code and do not use the false name “Peckoltia angelicus”. Current South African legal status has not been verified.',
    breeding: 'Cave-spawner; the male guards and fans the clutch. The species has been bred in aquaria. Provide appropriately sized caves with a secure fit and good flow at the entrance. Courtship sequence, reliable egg counts, incubation duration, fry growth rates and first external foods were not consistently established in the reviewed references; do not copy figures from L028 spawning reports without identifying the population.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a carefully selected community of peaceful fish that tolerate warm, clean, oxygen-rich water. Avoid other Hypancistrus species because hybridisation has been reported. Provide adequate bottom space and caves; other territorial cave-dwelling catfish may compete for shelters.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Hypancistrus sp. L004/L005 has not been verified. Do not infer legality from trade availability; check current national and provincial requirements before import, transport, sale or possession. Never release aquarium fish into natural waterways.',
    unresolved: ['Reliable captive lifespan and species-specific growth rate.', 'Validated adult footprint beyond the published 120 × 30 cm base dimensions.', 'GH, KH and TDS limits and a numerical nitrate ceiling.', 'Adult, juvenile and fry feeding schedules and evidence-based portion sizes.', 'Population-specific clutch size, incubation duration, fry development and first external foods for the L004/L005 Tocantins population.', 'Species-specific disease predispositions and medication sensitivities.', 'Current South African import, possession and invasive-species rules.'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Angelicus Pleco / Portel Angelicus Pleco.', 'Scientific identification: Hypancistrus sp.; undescribed at species level.', 'L004 and L005: same Rio Tocantins population; L004 is the juvenile form and L005 the adult form in classic L-number references.', 'L028 (Rio Guamá) and L073 (Rio do Pará) are geographically distinct populations; do not automatically merge them with L004/L005.', '“Peckoltia angelicus” is an incorrect trade name.', 'Family Loricariidae; subfamily Hypostominae.'] },
      { section: '2. Physical characteristics', notes: ['Dark grey to black body with pale spots; juvenile spots are larger and become smaller/more numerous with age.', 'Adult size: approximately 10 cm standard length; commonly about 12 cm total length, with some sources reporting 12–15 cm.', 'Males: broader head and more developed odontodes on pectoral-fin rays and interopercular region; males are reported to be more slender.', 'Females: generally fuller-bodied; do not infer a separate adult size range from fullness.', 'No reliable sex-specific adult body-size range established.'] },
      { section: '3. Aquarium size and environment', notes: ['Published base-footprint reference: 120 × 30 cm; assess tank dimensions and stocking rather than relying on volume alone.', 'Provide several caves, rocks, driftwood, shaded retreats and broken lines of sight.', 'Strong current and high oxygenation are important; provide calmer resting zones.', 'Use efficient filtration and maintain clean water.', 'Dim lighting is beneficial for a shy bottom-dweller.'] },
      { section: '4. Water parameters', notes: ['Temperature: approximately 25–30°C; practical target 26–29°C.', 'pH: published range about 5.5–7.5; narrower references give 6.5–7.5.', 'Hardness: one specialist profile reports 1–20 dGH; treat as a broad tolerance guide.', 'KH and TDS: no dependable species-specific targets established.', 'Ammonia 0; nitrite 0; keep nitrate low and avoid sudden changes.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use smooth substrate, stable rocks, driftwood and correctly sized caves.', 'Provide more caves than territorial males and avoid single-point shelter bottlenecks.', 'Arrange décor to break lines of sight while preserving strong flow and oxygen exchange.', 'Keep cave entrances clear and décor stable.'] },
      { section: '6. Feeding and nutrition', notes: ['Adult feeding frequency: provide a deliberate daily feeding routine, with smaller portions split across the day if needed; an L004-specific controlled schedule is unavailable.', 'Juvenile feeding frequency: provide daily access to suitable food; juveniles may take vegetable matter more readily, but a precise frequency trial is unavailable.', 'Fry feeding frequency: species-specific first-food and feeding-frequency evidence for this population was not established; monitor yolk-sac absorption and use suitable tiny foods only when fry are free-swimming.', 'Suitable food types: quality sinking omnivore/carnivore foods, brine shrimp, mosquito larvae, insect larvae and mussel; some vegetable matter can be included.', 'Feeding behaviour and method: bottom-feeding, cave-associated fish; place food near retreats and observe after lights dim to confirm intake.', 'Portion sizes: offer small amounts that are eaten without persistent leftovers; adjust to body condition and remove uneaten foods. No validated gram-per-body-mass ration exists.', 'Feeding access in community aquariums: target food to more than one bottom location where competitors are present and check that the pleco receives its share.', 'Leftover food and removal: remove uneaten frozen foods and decaying vegetable matter promptly; maintain clean cave entrances and substrate.', 'Signs of underfeeding: sunken abdomen, loss of body condition, reduced activity or failure to emerge for food; also investigate disease and water quality.', 'Signs of overfeeding: uneaten food, excess waste and deteriorating water quality; reduce portions and improve removal rather than withholding a balanced staple.'] },
      { section: '7. Behaviour and temperament', notes: ['Generally peaceful but territorial around preferred caves.', 'Can be kept in groups where adequate floor space and multiple caves are available.', 'Males may compete for caves; provide more shelters than fish.', 'Do not keep with other Hypancistrus species because hybridisation has been reported.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable with peaceful midwater fish that tolerate warm, oxygen-rich conditions.', 'Avoid other Hypancistrus species to prevent hybridisation.', 'Use caution with territorial bottom-dwellers that may monopolise caves or food.', 'Invertebrate safety has not been specifically established for this population.'] },
      { section: '9. Breeding and reproduction', notes: ['Cave-spawner; male guards and fans eggs.', 'Captive breeding has been reported.', 'Provide a snug cave with good water movement at its entrance.', 'Population-specific clutch size, incubation duration and fry first foods remain unverified for L004/L005.'] },
      { section: '10. Health and common problems', notes: ['No unique disease predisposition established in the reviewed sources.', 'Poor oxygenation, unstable warm water and organic waste accumulation are avoidable risks.', 'Check body condition and feeding access; newly imported fish may be stressed or underweight.', 'Quarantine new fish and avoid unverified medication restrictions.'] },
      { section: '11. Special considerations', notes: ['Do not buy or identify it as a “Peckoltia angelicus”; the correct genus is Hypancistrus.', 'L004 and L005 are the same Tocantins population at different growth stages.', 'L028 and L073 are separate river populations and remain separate catalogue identities pending taxonomic resolution.', 'Avoid mixing Hypancistrus species because of hybridisation risk.'] },
      { section: '12. Overall care assessment', notes: ['Care level: moderate; needs warm, stable, clean, oxygen-rich water and strong flow.', 'Community suitability: Conditional; peaceful tankmates are possible, but avoid other Hypancistrus.', 'Main challenges: oxygenation, filtration, cave competition and targeted feeding.', 'Provide a 120 × 30 cm or larger usable base, multiple caves and a carefully managed bottom-feeding routine.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hypancistrus sp. L004', url: 'https://www.seriouslyfish.com/species/hypancistrus-sp-l004' },
      { label: 'ScotCat — Hypancistrus sp. L004', url: 'https://www.scotcat.com/loricariidae/hypancistrus_sp_l004.htm' },
      { label: 'AquaInfo — Angelicus Pleco L004', url: 'https://aquainfo.nl/en/article/hypancistrus-sp-angelicus-pleco-l004/' },
      { label: 'Catfish Codex — Hypancistrus sp. L4/L5/L28/L73', url: 'https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/' }
    ]
  },
  'pleco-l028': {
    ...createPlecoResearchDraft({
      id: 'pleco-l028',
      identification: 'Guamá Angelicus Pleco (L028) — undescribed Hypancistrus sp., Loricariidae. This is the Rio Guamá locality form recorded near Ourém, Pará, Brazil. Current specialist treatment groups L004, L005, L028 and L073 within one undescribed species, but identifies them as geographically distinct populations. AA keeps L028 as its own searchable locality record; do not use L004/L005 or L073 as aliases. “Peckoltia angelicus” is an incorrect trade name.',
      adultSizeAndFootprint: 'Reported maximum is about 12 cm total length; the combined specialist species account gives 100 mm standard length, which is not the same measurement. Aquarium recommendations vary: one L-number database lists a 100 cm tank, while the current specialist species account recommends a 120 × 30 cm base. Use the larger footprint as a conservative starting reference and provide multiple caves and broken sightlines. No reliable male/female adult body-size difference is established.',
      originAndHabitat: 'Rio Guamá near Ourém in Pará, northern Brazil. This locality distinguishes L028 from the Tocantins L004/L005 population and the Rio do Pará L073 population. It is an undescribed Hypancistrus within the same Angelicus species complex; do not infer that the locality forms are separate formally described species.',
      waterAndStability: 'Specialist guidance for the shared undescribed species gives 26–30°C, pH 5.5–7.5 and GH 1–20 dGH. Other L-number records give a narrower temperature range. A single L028 breeder reported a maintained aquarium at 27°C, pH 7.4, GH 4–5 dGH, KH 2 dKH and conductivity 140 µS/cm; this is one successful tank observation, not a universal target. KH and TDS limits remain unverified. Keep ammonia and nitrite at 0 and nitrate low with consistent maintenance.',
      flowOxygenSubstrate: 'Use strong biological filtration, good dissolved oxygen and steady water movement. Recreate a flowing-stream environment with sand, fine gravel, water-worn stones and shaded caves. Keep sheltered resting areas and broken sightlines; avoid stagnant, waste-collecting corners. The current specialist guidance recommends clean water and regular substantial water changes.',
      socialBehaviour: 'A territorial Hypancistrus. A published L028 keeper described separate male territories at opposite ends of a 250 L aquarium, with cave and driftwood shelter; the author considered this one of the more territorial Hypancistrus forms. Do not assume a group is automatically peaceful. Provide multiple caves and feeding points, and monitor male conflict. Avoid other Hypancistrus species because hybridisation has been reported.',
      dietAndHealth: 'Omnivorous, with a strong preference for animal-based foods in the observed L028 account. Offer quality sinking foods and suitable frozen/live aquatic invertebrates such as bloodworms, Daphnia, mosquito larvae and freshwater shrimp. Spirulina or vegetable foods may be offered as part of variety, but the L028 keeper reported low interest in vegetables. Ensure food reaches sheltered bottom areas. Poor water quality and low oxygen are important risks for stream-dwelling Hypancistrus.',
      lifespanGrowthSourcing: 'No dependable L028-specific captive lifespan or growth curve was established. Verify the Rio Guamá locality and retain the L028 code because similar Angelicus populations are traded under other numbers. Spot size and pattern vary with age and locality. Wild-caught versus captive-bred proportions are not established. Current South African legal status remains unverified.',
      breeding: 'Cave-spawner with male brood care. A published L028 breeding account describes a male fanning a cave clutch and reports approximately 30 eggs, around 5–6 mm, in one observed spawn; those eggs were no longer present after about two weeks. This is a single account, not a dependable normal clutch size or incubation period. Captive spawning is possible, but reliable fry development and first-food schedules remain unresolved.',
      communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful fish that tolerate warm, clean, oxygen-rich water, provided the aquarium has adequate bottom area, multiple shelters and feeding access. Territoriality toward conspecifics and similarly shaped bottom-dwellers must be monitored. Do not keep with other Hypancistrus because of hybridisation risk.' },
      southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Hypancistrus sp. L028 has not been verified. Do not infer legality from trade availability; check current national and provincial requirements before acquisition or movement. Never release aquarium fish.',
      unresolved: ['Confirm whether all L028 trade specimens represent the Rio Guamá population near Ourém.', 'Resolve standard-length versus total-length reporting and confirm adult maximum.', 'Verify KH, TDS, preferred flow range and long-term nitrate tolerance.', 'Establish a repeatable L028-specific breeding, incubation and fry-rearing protocol; the reported clutch is one observation only.', 'Confirm captive lifespan, growth and wild-caught/captive-bred proportions.', 'Verify current South African import and possession requirements.'],
      sources: [
        { label: 'Seriously Fish — Hypancistrus sp. L004 species account and locality populations (revised 2026)', url: 'https://www.seriouslyfish.com/species/hypancistrus-sp-l004' },
        { label: 'ScotCat — Hypancistrus sp. L028 from the Rio Guamá, including a captive breeding account', url: 'https://www.scotcat.com/articles/article50.htm' },
        { label: 'ScotCat — Hypancistrus sp. L004/L005 and related forms', url: 'https://www.scotcat.com/loricariidae/hypancistrus_sp_l004.htm' },
        { label: 'Welsfans — Hypancistrus L-number locality database', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=hypancistrus' },
        { label: 'L-Welse — Hypancistrus sp. L028 locality record', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/39/cat/30' },
        { label: 'Catfish Codex — Hypancistrus sp. L4/L5/L28/L73 locality forms', url: 'https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/' }
      ],
      feedingNotes: [
        'Adult feeding frequency: Offer one measured daily feeding as a practical starting schedule; adjust to body condition, actual intake and water quality. No controlled L028-specific schedule was found.',
        'Juvenile feeding frequency: Provide small daily meals while growing and confirm each fish reaches the food; no validated L028-specific juvenile schedule is available.',
        'Fry feeding frequency: A repeatable L028 fry schedule and first-food protocol were not established in the reviewed account; do not invent one.',
        'Suitable food types: Use quality sinking foods with suitable frozen/live aquatic invertebrates such as bloodworms, Daphnia, mosquito larvae and freshwater shrimp. Vegetable/spirulina foods can be offered but may be less readily accepted.',
        'Feeding behaviour and method: Feed on the bottom near caves and sheltered areas, then observe actual intake. This shy fish may feed most reliably when disturbance is low.',
        'Portion sizes: No measured L028-specific ration is available. Start modestly, monitor body condition and remove uneaten foods.',
        'Feeding access in community aquariums: Use more than one feeding point and make sure subordinate fish can reach food without entering a dominant male’s cave territory.',
        'Leftover food and removal: Remove uneaten frozen and prepared foods promptly; siphon waste from caves, gravel and hardscape.',
        'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
        'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
      ]
    }),
    reviewedOn: '2026-12-28'
  },
  'pleco-l073': {
    ...createPlecoResearchDraft({
      id: 'pleco-l073',
      identification: 'Portel Angelicus Pleco (L073) — undescribed Hypancistrus sp., Loricariidae. This locality form is associated with the Rio do Pará near Portel, Pará, Brazil. Current specialist treatment groups L004, L005, L028 and L073 within one undescribed species but explicitly identifies them as geographically distinct populations. AA keeps L073 as its own searchable locality record; do not use L004/L005 or L028 as aliases. “Peckoltia angelicus” is an incorrect trade name.',
      adultSizeAndFootprint: 'The shared specialist species account reports approximately 100 mm standard length; L-number databases commonly list around 12 cm total length. These are different measurement bases and should not be treated as conflicting identical measurements. A 120 × 30 cm base is the current specialist minimum reference; another database lists a 100 cm aquarium baseline. Prefer the larger usable footprint, several caves and broken sightlines. No reliable sex-specific adult body-size difference is established.',
      originAndHabitat: 'Rio do Pará near Portel municipality in Pará, northern Brazil. This locality distinguishes L073 from the Tocantins L004/L005 population and the Rio Guamá L028 population. It remains an undescribed Hypancistrus within the same Angelicus species complex; separate locality records do not imply separate formally described species.',
      waterAndStability: 'Current specialist guidance for the shared undescribed species gives 26–30°C, pH 5.5–7.5 and GH 1–20 dGH. Welsfans lists 26–30°C for the L073 locality entry. KH and TDS limits are not established. Maintain stable, clean, well-oxygenated water; ammonia and nitrite should remain at 0 and nitrate low through regular maintenance.',
      flowOxygenSubstrate: 'Provide strong biological filtration, good oxygenation and steady water movement. Use sand, fine gravel, water-worn stones and shaded caves to recreate a flowing-stream environment. Include sheltered resting areas and broken sightlines; avoid stagnant, waste-collecting corners. Regular substantial water changes are recommended for the shared species account.',
      socialBehaviour: 'A peaceful but territorial Hypancistrus, particularly toward conspecifics and similarly shaped bottom-dwellers. Provide several caves and feeding locations; monitor mature males around shelters. Avoid keeping with other Hypancistrus species because hybridisation has been reported. L073-specific group-size evidence is limited.',
      dietAndHealth: 'The shared specialist species account describes likely omnivory with preference for aquatic invertebrates. Offer quality sinking foods and suitable frozen/live foods such as Daphnia, mosquito larvae, chironomid larvae and prawn/shrimp. Juveniles may also accept some fruit or parboiled vegetable matter. Ensure food reaches the bottom and maintain high water quality and oxygenation.',
      lifespanGrowthSourcing: 'No dependable L073-specific captive lifespan, growth curve or captive-bred proportion was established. Preserve the L073 code and Portel locality; visually similar L004/L005 and L028 forms should not be assumed to share the same collection population. Spot pattern can vary with age and locality. Current South African legal status remains unverified.',
      breeding: 'Cave-spawner with male brood care; captive breeding is reported for the undescribed Angelicus species complex. No reliable L073-specific egg count, incubation duration or fry first-food schedule was established. Do not transfer the single L028 clutch observation to L073 as if it were a verified L073 result.',
      communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful fish that tolerate warm, clean, oxygen-rich water, provided there is enough bottom area, multiple caves and reliable feeding access. Monitor territorial behaviour and avoid other Hypancistrus species because of hybridisation risk.' },
      southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Hypancistrus sp. L073 has not been verified. Do not infer legality from trade availability; check current national and provincial requirements before acquisition or movement. Never release aquarium fish.',
      unresolved: ['Confirm whether all L073 trade specimens represent the Rio do Pará population near Portel.', 'Confirm total-length maximum and distinguish it from standard-length measurements.', 'Verify KH, TDS and any L073-specific flow or water chemistry differences.', 'Establish L073-specific breeding observations, clutch size, incubation and fry first foods.', 'Confirm captive lifespan, growth and wild-caught/captive-bred proportions.', 'Verify current South African import and possession requirements.'],
      sources: [
        { label: 'Seriously Fish — Hypancistrus sp. L004 species account and locality populations (revised 2026)', url: 'https://www.seriouslyfish.com/species/hypancistrus-sp-l004' },
        { label: 'Welsfans — Hypancistrus L-number locality database', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=hypancistrus' },
        { label: 'ScotCat — Hypancistrus sp. L004/L005 and related forms', url: 'https://www.scotcat.com/loricariidae/hypancistrus_sp_l004.htm' },
        { label: 'Catfish Codex — Hypancistrus sp. L4/L5/L28/L73 locality forms', url: 'https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l4-l5-l28-l73/' },
        { label: 'AquariumDomain — L073 locality listing', url: 'https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml' }
      ],
      feedingNotes: [
        'Adult feeding frequency: Offer one measured daily feeding as a practical starting schedule; adjust to body condition, actual intake and water quality. No L073-specific schedule was verified.',
        'Juvenile feeding frequency: Provide small daily meals while growing and confirm each fish reaches the food; no validated L073-specific juvenile schedule is available.',
        'Fry feeding frequency: A repeatable L073 fry schedule and first-food protocol were not established; do not invent one.',
        'Suitable food types: Use quality sinking foods with suitable frozen/live aquatic invertebrates such as Daphnia, mosquito larvae, chironomid larvae and prawn/shrimp. Juveniles may accept some fruit or parboiled vegetable matter.',
        'Feeding behaviour and method: Feed on the bottom near caves and sheltered areas, then observe actual intake. Keep feeding disturbance low for this shy fish.',
        'Portion sizes: No measured L073-specific ration is available. Start modestly, monitor body condition and remove uneaten foods.',
        'Feeding access in community aquariums: Provide multiple feeding points so subordinate fish can reach food without entering a dominant male’s cave territory.',
        'Leftover food and removal: Remove uneaten frozen and prepared foods promptly; siphon waste from caves, gravel and hardscape.',
        'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
        'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
      ]
    }),
    reviewedOn: '2026-12-28'
  },
  'pleco-l006': {
    ...createPendingFishResearchProfile('pleco-l006'),
    reviewedOn: '2026-12-27',
    identification: 'Brown Dot Peckoltia / Spotted Peckoltia — Peckoltia oligospila (Günther, 1864), Loricariidae. Older sources use the combination Hemiancistrus oligospilus or the original Chaetostomus oligospilus. The currently used combination in the specialist species treatment is Peckoltia oligospila.',
    adultSizeAndFootprint: 'Specialist profiles give approximately 10 cm standard length, while general L-number references list 12–15 cm total length. Plan for an adult around 12–15 cm total length. Seriously Fish recommends a base around 120 × 30 cm; provide a flowing-stream layout with rocks, sand, fine gravel, water-worn boulders, wood and multiple shaded retreats. Males are reported to be more slender and less stocky than females, but no distinct male/female adult length ranges were established.',
    originAndHabitat: 'Native to the lower Amazon tributaries in Pará and Tocantins, Brazil, especially the Rio Tocantins and Rio Capim systems and their tributaries. The type locality is reported as Rio Capim. Its care profile recommends a flowing-stream aquarium with varied rock, sand and gravel and water-worn boulders.',
    waterAndStability: 'Published aquarium guidance: 24–30°C, pH 5.5–7.5 and approximately 2–15 dGH. A narrower practical target is 25–29°C with stable pH around 6.0–7.2 where it matches the source water. Species-specific KH and TDS targets are not established. Maintain ammonia 0 and nitrite 0; keep nitrate low with effective filtration and routine water changes.',
    flowOxygenSubstrate: 'Replicate a flowing stream with mixed smooth rocks, sand, fine gravel and water-worn boulders. Add driftwood branches, terracotta pipes and plant pots to create nooks, shaded spaces and broken sightlines. Maintain brisk current and high oxygenation with efficient filtration. Ensure calmer pockets exist behind décor and keep the substrate free of trapped organic waste.',
    socialBehaviour: 'Relatively peaceful overall but territorial toward conspecifics and similarly shaped species. It is not automatically a shoaling fish; provide separate shelters and feeding places if keeping more than one. Males develop odontodes on the caudal peduncle and opercle and are described as more slender than females.',
    dietAndHealth: 'Omnivorous, with a likely wild preference for aquatic invertebrates. Offer varied sinking foods, frozen Daphnia, mosquito larvae, bloodworm, prawn/shrimp and other suitable invertebrate foods, balanced with some fruit, parboiled potato, vegetables and Spirulina-containing foods. Do not rely on algae alone. Maintain oxygen-rich water and remove uneaten food to limit organic loading.',
    lifespanGrowthSourcing: 'A dependable species-specific captive lifespan and growth rate were not established. Standard-length and total-length measurements differ between references; use the stated 12–15 cm total-length planning range rather than confusing the 10 cm standard-length figure with total length. Current South African import, possession and invasive-species status has not been verified.',
    breeding: 'Cave-spawner; the male is responsible for brood care. The reviewed species account confirms the reproductive mode but does not provide dependable clutch size, incubation duration, fry growth or first-food details. Provide caves and suitable cover, but do not invent a species-specific breeding trigger or exact fry schedule.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a carefully stocked community with peaceful fish, but it may defend shelters against similar bottom-dwellers. Provide enough floor area, separate hiding places and targeted feeding. Avoid cramped groups of similarly shaped Peckoltia or other territorial loricariids.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Peckoltia oligospila has not been verified. Check current national and provincial requirements before import, transport, sale or possession; trade availability is not proof of legality. Never release aquarium fish into natural waterways.',
    unresolved: ['Exact maximum total length across populations; references report 10 cm standard length and 12–15 cm total length.', 'Reliable captive lifespan and growth rate.', 'Species-specific KH, TDS and nitrate thresholds.', 'Evidence-based adult, juvenile and fry feeding schedules and portion sizes.', 'Clutch size, incubation time, fry development and first external foods.', 'Species-specific disease predispositions and medication sensitivities.', 'Current South African import, possession and invasive-species rules.'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common names: Brown Dot Peckoltia; Spotted Peckoltia.', 'Scientific name: Peckoltia oligospila (Günther, 1864).', 'Older combinations: Hemiancistrus oligospilus; originally Chaetostomus oligospilus.', 'L-number: L006.', 'Family Loricariidae; subfamily Hypostominae.', 'Distribution: Rio Tocantins and Rio Capim tributaries in Pará and Tocantins, Brazil.'] },
      { section: '2. Physical characteristics', notes: ['Maximum length is reported as about 10 cm standard length; L-number references commonly give 12–15 cm total length.', 'Body has faint spots and saddle markings; distinguish from similar Peckoltia using spot and fin-pattern characters.', 'Males develop odontodes on the caudal peduncle and opercle and are more slender.', 'Females are generally stockier when mature; do not infer a separate maximum size range from body fullness.', 'No reliable sex-specific adult length range established.'] },
      { section: '3. Aquarium size and environment', notes: ['Published minimum base dimensions: about 120 × 30 cm.', 'Create a flowing-stream layout with mixed rocks, sand, fine gravel and water-worn boulders.', 'Add driftwood branches, terracotta pipes and plant pots for caves and broken sightlines.', 'Use efficient filtration, brisk flow and high oxygenation.', 'Provide shaded retreats and calmer pockets behind décor.'] },
      { section: '4. Water parameters', notes: ['Temperature: 24–30°C; practical target 25–29°C.', 'pH: 5.5–7.5; narrower references around 6.0–7.2.', 'GH: 2–15 dGH.', 'KH and TDS: species-specific values not established.', 'Ammonia 0; nitrite 0; keep nitrate low and maintain stable conditions.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use mixed smooth rocks, sand and fine gravel with water-worn boulders.', 'Add wood and terracotta or ceramic shelters to create crevices.', 'Arrange décor to interrupt direct lines of sight.', 'Keep flow and oxygen high while retaining sheltered resting zones.', 'Remove detritus from rockwork and feeding areas.'] },
      { section: '6. Feeding and nutrition', notes: ['Adult feeding frequency: provide a varied daily feeding routine; exact L006-specific trials are unavailable. Rotate prepared foods and suitable frozen foods rather than overloading the tank at one feeding.', 'Juvenile feeding frequency: provide reliable daily access to small sinking foods and invertebrate foods; no validated L006 juvenile schedule was found.', 'Fry feeding frequency: unknown; the reviewed species account confirms cave spawning but not fry-rearing schedules or first foods.', 'Suitable food types: sinking dried foods, frozen Daphnia, mosquito larvae, bloodworm, prawn/shrimp, Spirulina-containing foods, small amounts of fruit, parboiled potato and suitable vegetables.', 'Feeding behaviour and method: bottom-foraging omnivore with likely preference for aquatic invertebrates; place food among sheltered rocks and wood.', 'Portion sizes: use small portions that are consumed without persistent leftovers; adjust to body condition. No gram-per-body-mass ration is established.', 'Feeding access in community aquariums: target food to separate sheltered locations so faster fish do not take the entire ration.', 'Leftover food and removal: remove uneaten frozen foods, fruit and vegetables promptly; clean detritus from rockwork.', 'Signs of underfeeding: sunken abdomen, thinning body, reduced activity or repeated failure to access food; also investigate illness and water quality.', 'Signs of overfeeding: persistent food residue, rising organic waste or deteriorating water quality; reduce portions and improve removal.'] },
      { section: '7. Behaviour and temperament', notes: ['Relatively peaceful but territorial with conspecifics and similarly shaped species.', 'Provide broken sightlines and more than one shelter.', 'Males may show territorial behaviour around caves.', 'Not a confirmed shoaling species; do not assume group housing is required.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable with peaceful community fish that tolerate warm, clean, oxygen-rich water.', 'Use caution with similarly shaped Peckoltia and other bottom-dwelling loricariids.', 'Avoid overcrowding the bottom zone; ensure independent feeding access.', 'Invertebrate predation risk is not sufficiently documented for a blanket compatibility claim.'] },
      { section: '9. Breeding and reproduction', notes: ['Cave-spawner.', 'Male provides brood care.', 'Exact cave dimensions, spawning triggers, clutch size, incubation and fry first foods remain unverified.', 'Do not transfer breeding figures from another Peckoltia species.'] },
      { section: '10. Health and common problems', notes: ['No unique disease predisposition established in reviewed sources.', 'Poor oxygenation and accumulated organic waste are avoidable risks.', 'Monitor body condition and ensure bottom food is not monopolised by tankmates.', 'Quarantine new fish and avoid unverified medication restrictions.'] },
      { section: '11. Special considerations', notes: ['Use the current name Peckoltia oligospila; older sources may use Hemiancistrus oligospilus.', 'Do not confuse standard length with total length when planning aquarium space.', 'Needs current, oxygenated water and a structured flowing-stream layout.', 'Current South African legal status remains unverified.'] },
      { section: '12. Overall care assessment', notes: ['Care level: moderate; not especially difficult when current, oxygenation and shelter are provided.', 'Community suitability: Conditional because it can defend shelters from similar bottom-dwellers.', 'Main challenges: oxygen-rich flowing water, bottom feeding access and territorial shelter use.', 'Plan for an adult around 12–15 cm total length and a broad, structured footprint.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Peckoltia oligospila L006', url: 'https://www.seriouslyfish.com/species/peckoltia-oligospila' },
      { label: 'Fishkeeper — Brown Dot Plec L006', url: 'https://www.fishkeeper.co.uk/fish/freshwater/catfish/brown-dot-plec-l006' },
      { label: 'FishBase — Peckoltia oligospila', url: 'https://www.fishbase.org/summary/49963' },
      { label: 'AquaInfo — L-number reference', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l007': {
    ...createPendingFishResearchProfile('pleco-l007'),
    reviewedOn: '2026-12-27',
    identification: 'Galaxy Pleco / Galaxy Vampire Pleco — Leporacanthicus cf. galaxias (L007) / Leporacanthicus galaxias (L029), Loricariidae. Aquarium Adventures uses one canonical entry for the fish identified in the trade under L007 and L029. L007 is historically recorded as Leporacanthicus cf. galaxias in some references, while L029 is usually listed as L. galaxias; sources differ on whether reported shape, spot and locality differences represent a distinct population or variation within the same fish. For the AA catalogue, both L-numbers resolve to this single Galaxy Pleco profile; the historical identification uncertainty remains visible here.',
    adultSizeAndFootprint: 'Published L007-specific estimates are around 25 cm, but the measurement basis is not consistently stated; published L. galaxias/L029 estimates are often listed at 25–30 cm; reports vary and should be treated as approximate for the combined trade identity. Plan conservatively for a large fish approaching 25 cm and a broad base of at least 120 × 45 cm; larger is appropriate for multiple individuals. Some specialist sources recommend a 150 cm tank for more than one. No reliable male/female body-size ranges were established.',
    originAndHabitat: 'L007 is associated with the Rio Guamá in Pará, Brazil. It is a rheophilic fish from warm, clear, highly oxygenated flowing water. The exact microhabitat and collection locality should be confirmed for individual specimens. L029 is also associated with the Galaxy Pleco trade identity, with locality descriptions varying among references. AA keeps the L007 and L029 codes together on one entry; locality details should be retained when known for an individual specimen.',
    waterAndStability: 'L007-specific care sources cluster around 26–30°C; broader L. galaxias references give 25–29°C. A practical target is 26–29°C with high oxygenation and stable conditions. pH recommendations for the described L. galaxias are around 6.0–7.5; L007-specific pH data are sparse, so use stable, slightly acidic to neutral water rather than treating this as a hard limit. GH, KH and TDS targets are not established. Maintain ammonia 0, nitrite 0 and low nitrate.',
    flowOxygenSubstrate: 'Needs strong flow and high dissolved oxygen. Use powerful, reliable filtration, substantial surface movement or supplementary aeration, and a spacious sandy or fine-gravel base with smooth rocks and large driftwood pieces. Provide shaded caves and multiple retreats with broken sightlines. Secure décor and leave open floor area for a large bottom-dwelling fish. Strong current should not eliminate all resting zones.',
    socialBehaviour: 'Primarily nocturnal or crepuscular and often hides during the day. Can be territorial toward conspecific males and similar-looking bottom-dwellers. Provide separated caves and feeding stations. Do not assume that a peaceful juvenile will remain tolerant as it matures. The large specialised teeth and jaw are adapted to animal prey; it is not an algae-cleaner.',
    dietAndHealth: 'Predominantly carnivorous, feeding on animal prey including snails, mussels and crustaceans; suitable aquarium foods include quality sinking carnivore foods, shrimp, krill, mussel and other appropriate frozen invertebrates. Some references also advise a small amount of vegetable matter or mixed prepared food. Avoid an algae-only or plant-only diet. Maintain high oxygen, strong filtration and good water quality because large carnivorous plecos produce substantial waste.',
    lifespanGrowthSourcing: 'A reliable L007-specific captive lifespan and growth rate were not established. Adult size references vary and some are extrapolated from L. galaxias/L029; keep the L007 estimate distinct where possible. L007 is often imported under the cf. galaxias label; check provenance and spot/body shape rather than relying on a generic “Vampire Pleco” trade name. Current South African legal status has not been verified.',
    breeding: 'Reliable L007-specific captive breeding details were not established in the reviewed sources. The formally described L. galaxias has been reported to excavate tunnels in riverbanks just below the waterline; that natural nesting behaviour should not be assumed to describe captive L007 breeding. Do not invent cave-spawning, clutch size, incubation or fry care for L007.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only suitable with robust, peaceful fish that tolerate warm, highly oxygenated water and do not compete for the same bottom shelters. Adult size, carnivorous diet and territorial behaviour make it unsuitable for small tanks, crowded bottom communities or tanks containing similarly shaped plecos without substantial space and separate retreats.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Leporacanthicus cf. galaxias L007 has not been verified. Do not infer legality from trade availability or Brazilian export references. Check current national and provincial requirements before import, transport, sale or possession. Never release aquarium fish into natural waterways.',
    unresolved: ['Confirm whether L007 is a distinct species or a geographic form of Leporacanthicus galaxias.', 'L007-specific maximum adult total length and growth rate.', 'L007-specific pH, GH, KH and TDS tolerances.', 'Reliable captive lifespan.', 'L007-specific captive breeding reports, reproductive behaviour and fry development.', 'Adult, juvenile and fry feeding schedules and measured portions.', 'Species-specific disease predispositions and medication sensitivities.', 'Current South African import, possession and invasive-species rules.'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common names: Galaxy Pleco, Galaxy Vampire Pleco, Tusken Pleco.', 'Scientific identification: Leporacanthicus cf. galaxias L007; not confirmed as the same taxon as L029.', 'Family Loricariidae; subfamily Hypostominae.', 'Origin: Rio Guamá, Pará, Brazil.', 'L007 is often described as having larger spots, a shorter snout and a higher dorsal fin than L029.', 'Some older references merge L007 and L029 or suggest the differences may reflect growth; preserve the uncertainty and keep the catalogue records separate.'] },
      { section: '2. Physical characteristics', notes: ['Dark body with large pale spots; L007 is described with a higher dorsal fin and shorter snout than L029.', 'Published L007 adult estimate is around 25 cm; the measurement basis and exact upper limit are not well established.', 'Mature males may have broader/longer heads and more odontodes; do not infer a different body-size range without direct evidence.', 'No reliable sex-specific adult size range established.'] },
      { section: '3. Aquarium size and environment', notes: ['Use a broad base; specialist profile gives approximately 120 × 45 cm for one fish.', 'A 150 cm tank is suggested by some references for keeping more than one.', 'Provide sand or fine smooth substrate, large wood, smooth rocks and multiple shaded retreats.', 'Use powerful filtration and high oxygenation.', 'Provide open bottom area and broken sightlines.'] },
      { section: '4. Water parameters', notes: ['Temperature: L007 sources approximately 26–30°C; broader L. galaxias sources 25–29°C.', 'pH: about 6.0–7.5 is reported for L. galaxias; L007-specific data are limited.', 'GH, KH and TDS: no robust L007-specific targets established.', 'Ammonia 0; nitrite 0; keep nitrate low.', 'Stability and oxygenation are more important than chasing a narrow pH figure.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use sand or smooth fine substrate and stable smooth rocks.', 'Provide large wood, caves and shaded retreats.', 'Create separate shelters and break lines of sight where multiple fish are kept.', 'Maintain strong flow while retaining quieter resting areas.', 'Secure heavy décor against shifting.'] },
      { section: '6. Feeding and nutrition', notes: ['Adult feeding frequency: provide a planned daily feeding routine; exact L007-specific feeding trials are unavailable. Offer suitable animal foods after lights dim if the fish is shy.', 'Juvenile feeding frequency: provide daily access to appropriately sized animal-based foods; a validated L007 juvenile schedule is not available.', 'Fry feeding frequency: unknown; L007-specific captive fry-rearing evidence was not established.', 'Suitable food types: quality sinking carnivore foods, shrimp, krill, mussel, snails and suitable frozen invertebrate foods; a little vegetable matter may be accepted but is not the dietary base.', 'Feeding behaviour and method: nocturnal/crepuscular bottom predator; use feeding tongs or target feeding to sheltered areas if necessary, and confirm food is consumed.', 'Portion sizes: offer small portions that are eaten without leaving persistent leftovers; adjust to body condition. No validated weight-based ration is available.', 'Feeding access in community aquariums: use a dedicated feeding spot or more than one bottom location so competitors do not take the whole ration.', 'Leftover food and removal: promptly remove uneaten meaty foods and shells/food debris that could decay and increase organic load.', 'Signs of underfeeding: sunken belly, loss of body condition, reduced activity or failure to respond to food; also assess parasites, stress and water quality.', 'Signs of overfeeding: uneaten protein-rich food, excess waste and deteriorating water quality; reduce portions and remove leftovers.'] },
      { section: '7. Behaviour and temperament', notes: ['Nocturnal or crepuscular; often hides during daylight.', 'Territorial behaviour may occur toward conspecific males and similarly shaped bottom-dwellers.', 'Provide separate caves and visual barriers.', 'Large adult size and strong jaws require secure décor and appropriate tankmates.'] },
      { section: '8. Tankmates and compatibility', notes: ['Potential tankmates: robust peaceful fish occupying middle or upper water zones and tolerating warm, oxygen-rich conditions.', 'Avoid small bottom-dwelling fish and invertebrates that may be viewed as prey; specific predation risk varies with size.', 'Do not house with similar territorial Leporacanthicus without a very large footprint and separated shelters.', 'Do not assume shrimp, snails or small crustaceans are safe.'] },
      { section: '9. Breeding and reproduction', notes: ['L007-specific captive breeding evidence was not confirmed.', 'L. galaxias natural history includes riverbank burrow nesting, but this is not confirmed for captive L007.', 'Courtship, egg numbers, incubation, fry development and parental care remain unknown for L007.', 'Do not copy cave-spawning assumptions from Hypancistrus or Peckoltia.'] },
      { section: '10. Health and common problems', notes: ['No unique L007 disease predisposition established.', 'Key husbandry risks include poor oxygenation, waste accumulation and inadequate animal-protein nutrition.', 'Check that newly imported fish have a rounded abdomen and clear eyes; a sunken belly can indicate emaciation.', 'Quarantine new fish and avoid unverified medication restrictions.'] },
      { section: '11. Special considerations', notes: ['This is a large carnivorous pleco, not an algae-cleaning fish.', 'AA consolidates L007 and L029 into one Galaxy Pleco entry; historical differences in code use and locality descriptions are retained as identification notes.', 'Requires strong oxygenation, filtration and substantial bottom space.', 'Current South African legal status remains unverified.'] },
      { section: '12. Overall care assessment', notes: ['Care level: advanced; adult size, strong flow, oxygen demand, carnivorous diet and territoriality require planning.', 'Community suitability: Conditional with robust fish and substantial bottom space.', 'Main challenges: oxygen-rich stable water, high-waste filtration, secure retreats and targeted meaty feeding.', 'Plan for an adult approaching 25 cm (measurement basis uncertain) and a broad tank base of at least 120 × 45 cm.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Leporacanthicus galaxias and L007 variant notes', url: 'https://www.seriouslyfish.com/species/leporacanthicus-galaxias' },
      { label: 'Fauna Tropica — Leporacanthicus cf. galaxias L007', url: 'https://www.faunatropica.eu/animals/fish/loricariidae/leporacanthicus-cf-galaxias-l7/' },
      { label: 'ScotCat — Leporacanthicus galaxias', url: 'https://www.scotcat.com/loricariidae/leporacanthicus_galaxias.htm' },
      { label: 'ScotCat — Leporacanthicus galaxias factsheet', url: 'https://www.scotcat.com/factsheets/leporacanthicus_galaxias.html' },
      { label: 'Brazilian 2012 ornamental-fish positive list — historical L007 and L029 code entries', url: 'https://www.gov.br/ibama/pt-br/centrais-de-conteudo/arquivos/arquivos-pdf/ini-20mpa-mma-20n01-2012-20-20peixes-20ornamentais-20continentais-pdf' }
    ]
  },
  'pleco-l008': {
    ...createPendingFishResearchProfile('pleco-l008'),
    reviewedOn: '2026-12-27',
    identification: 'Leopard Peckoltia — Peckoltia sp. L008, Loricariidae. The species remains undescribed; do not assign a formal binomial. It is recorded from tributaries of the Rio do Pará near Oeiras do Pará in Pará, Brazil. It is similar in general appearance to L205, but that does not establish synonymy.',
    adultSizeAndFootprint: 'Specialist references report approximately 13 cm, while another L-number database gives about 15 cm. Plan for an adult around 13–15 cm total length. L-Welse recommends an aquarium from about 100 cm long; provide a broad base with multiple caves, wood and broken sightlines, especially for a group of adults. No reliable separate male/female adult size ranges are established.',
    originAndHabitat: 'Native to tributaries of the Rio do Pará near Oeiras do Pará, Pará, northeastern Brazil. The species is known from the lower Amazon region. Exact microhabitat and water chemistry in the collection locality are not well documented; aquarium recommendations describe warm, oxygen-rich water and structured bottom habitat.',
    waterAndStability: 'Published temperature recommendations cluster around 25–29°C. pH references range from 6.0–7.5, with one database giving 6.0–7.0; a practical stable range is approximately pH 6.0–7.2. Hardness is described as soft to medium or broadly tolerant; a separate database lists 2–20 dGH. KH and TDS targets are not established. Maintain ammonia 0, nitrite 0 and low nitrate with good filtration and regular water changes.',
    flowOxygenSubstrate: 'Provide warm, well-oxygenated water with efficient filtration and noticeable current. Use wood, caves and rockwork to create multiple retreats; keep more caves than fish where a group is maintained. Smooth sand or fine gravel is suitable; no species-specific grain size has been established. Secure heavy décor and maintain open routes along the bottom.',
    socialBehaviour: 'Generally described as peaceful and tolerant of conspecifics when adequate shelters are available, although individuals may defend a preferred area. It can be shy and remain close to its chosen retreat. Group housing is possible in a suitably sized aquarium with enough caves and separated territories; do not assume that every group will be conflict-free.',
    dietAndHealth: 'Omnivorous. Offer quality sinking foods, frozen/live foods and invertebrate-rich items, with some vegetable matter such as cucumber or broccoli and appropriate wood in the aquarium. Soft wood is recommended by specialist care notes. Avoid treating it as an algae-only cleaner. Ensure food reaches sheltered areas and remove uneaten foods promptly.',
    lifespanGrowthSourcing: 'A reliable captive lifespan and growth rate were not established in the reviewed sources. Adult size estimates vary from 13 to 15 cm. Sexually mature males develop odontodes on the gill-cover region, pectoral-fin spines, posterior body and upper caudal rays; no reliable sex-specific body-size difference is established. Current South African legal status has not been verified.',
    breeding: 'Reliable L008-specific captive breeding details were not established in the reviewed references. Sexing features are described, but spawning mode, cave use, clutch size, incubation, parental care and fry first foods remain unverified. Do not assume a cave-spawning protocol solely from other Peckoltia species.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful and potentially suitable with compatible community fish, including conspecifics where enough caves and bottom space are provided. It can be shy and may defend a preferred shelter. Avoid crowding it with aggressive or similarly shaped bottom-dwellers.' },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species status for Peckoltia sp. L008 has not been verified. Check current national and provincial requirements before import, transport, sale or possession; trade availability is not proof of legality. Never release aquarium fish into natural waterways.',
    unresolved: ['Formal scientific description and species-level identity.', 'Confirm adult size range: sources report 13 cm and approximately 15 cm.', 'Species-specific GH, KH, TDS and nitrate limits.', 'Reliable captive lifespan and growth rate.', 'Adult, juvenile and fry feeding schedules and evidence-based portions.', 'Confirmed captive breeding reports, spawning behaviour, clutch size, incubation and fry care.', 'Species-specific disease predispositions and medication sensitivities.', 'Current South African import, possession and invasive-species rules.'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Leopard Peckoltia; L008.', 'Scientific identification: Peckoltia sp. L008; undescribed at species level.', 'Family Loricariidae; subfamily Hypostominae.', 'Origin: tributaries of Rio do Pará near Oeiras do Pará, Pará, Brazil.', 'Similar in general appearance to L205, but synonymy is not established.'] },
      { section: '2. Physical characteristics', notes: ['Adult size references: approximately 13–15 cm total length.', 'Leopard-like spotting/patterning; do not identify by common name alone.', 'Males develop odontodes behind the gill covers, on pectoral-fin spines, posterior body and upper caudal-fin rays.', 'No reliable male/female adult size ranges established; female fullness is not a separate size measurement.', 'Exact growth rate and captive lifespan remain unknown.'] },
      { section: '3. Aquarium size and environment', notes: ['L-Welse lists an aquarium length from approximately 100 cm.', 'Use a broad floor area with multiple caves and hiding places.', 'For groups, provide more caves than fish and separate territories with wood and rockwork.', 'Use efficient filtration and high oxygenation; an additional air stone may be useful.', 'Plants are optional; choose robust plants secured to décor if used.'] },
      { section: '4. Water parameters', notes: ['Temperature: 25–29°C.', 'pH: approximately 6.0–7.5; a narrower listing gives 6.0–7.0.', 'Hardness: soft to medium; another source lists 2–20 dGH.', 'KH and TDS: species-specific targets not established.', 'Ammonia 0; nitrite 0; keep nitrate low and conditions stable.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use smooth sand or fine gravel; no specific grain size established.', 'Include soft aquarium-safe wood, caves and stable rockwork.', 'Maintain more caves than fish when keeping a group.', 'Break direct lines of sight and retain open bottom routes.', 'Secure heavy décor and avoid stagnant waste traps.'] },
      { section: '6. Feeding and nutrition', notes: ['Adult feeding frequency: provide a varied daily feeding routine; exact L008-specific feeding trials are unavailable.', 'Juvenile feeding frequency: provide daily access to suitably sized sinking and frozen foods; a precise L008 juvenile schedule is not established.', 'Fry feeding frequency: unknown; species-specific fry-rearing and first-food evidence was not found.', 'Suitable food types: quality sinking tablets/pellets, frozen or live invertebrate foods, suitable flake foods, cucumber, broccoli and other balanced vegetable matter.', 'Feeding behaviour and method: bottom-feeding omnivore; place food near sheltered wood and caves and observe that shy individuals feed.', 'Portion sizes: use small portions consumed without persistent leftovers; adjust to body condition. No validated weight-based ration exists.', 'Feeding access in community aquariums: place food at separate bottom locations if tankmates compete and confirm each fish has access.', 'Leftover food and removal: remove uneaten frozen foods and vegetables promptly; clean food debris from caves and wood.', 'Signs of underfeeding: sunken abdomen, thinning body, reduced activity or failure to access food; investigate illness and water quality too.', 'Signs of overfeeding: persistent uneaten food, excessive waste or deteriorating water quality; reduce portions and improve removal.'] },
      { section: '7. Behaviour and temperament', notes: ['Generally peaceful and may be maintained in groups with adequate space.', 'Can be shy and remain close to a preferred shelter.', 'Individuals may defend a chosen retreat; provide multiple caves and broken sightlines.', 'Do not assume every group will be conflict-free.'] },
      { section: '8. Tankmates and compatibility', notes: ['Potentially suitable with peaceful community fish that tolerate warm, oxygen-rich water.', 'Conspecific groups are conditional on space and shelter availability.', 'Avoid aggressive or similarly shaped bottom-dwellers that monopolise caves.', 'Invertebrate compatibility has not been specifically established.'] },
      { section: '9. Breeding and reproduction', notes: ['L008-specific captive breeding evidence was not established in the reviewed references.', 'Spawning mode, cave use, clutch size, incubation and parental care remain unknown.', 'Male odontodes are described but do not prove a particular breeding method.', 'Do not copy breeding details from other Peckoltia species without L008-specific evidence.'] },
      { section: '10. Health and common problems', notes: ['No unique L008 disease predisposition established.', 'Maintain high oxygenation, clean water and efficient filtration.', 'Shy fish can miss food in busy community tanks; monitor body condition.', 'Quarantine new arrivals and avoid unverified medication restrictions.'] },
      { section: '11. Special considerations', notes: ['The species remains undescribed; use Peckoltia sp. L008 rather than inventing a binomial.', 'Do not confuse resemblance to L205 with proven synonymy.', 'Provide enough caves for groups and keep oxygen high.', 'Current South African legal status remains unverified.'] },
      { section: '12. Overall care assessment', notes: ['Care level: moderate; requires warm, oxygen-rich water, caves and steady filtration.', 'Community suitability: Conditional; generally peaceful but needs shelter and bottom feeding access.', 'Main challenges: shy feeding behaviour, cave availability and maintaining oxygen-rich water.', 'Plan for a 13–15 cm adult and a tank around 100 cm long or larger with a broad base.'] }
    ],
    sources: [
      { label: 'ScotCat — Peckoltia sp. L008', url: 'https://www.scotcat.com/loricariidae/peckoltia_sp_l008.htm' },
      { label: 'L-Welse — Peckoltia sp. L008', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/17' },
      { label: 'Akvaforum — Peckoltia sp. L008', url: 'https://akvaforum.no/lex/fish.cfm/13536/Peckoltia-sp-L008' },
      { label: 'AquariumDomain — Pleco L-number reference, Part 1', url: 'https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml' }
    ]
  },
  'pleco-l142': {
    ...createPendingFishResearchProfile('pleco-l142'),
    reviewedOn: '2026-12-27',
    identification: 'Big White-spot Pleco — Baryancistrus sp., Loricariidae, associated with the Tapajós drainage. L142 and LDA33/LDA033 refer to the same trade identity. Do not confuse it with the smaller spotted Hypancistrus forms sold under Snowball names such as L102, L201 or L471.',
    adultSizeAndFootprint: 'Specialist guidance reports approximately 25–30 cm adult total length. Plan for a broad, unobstructed bottom footprint, substantial grazing surfaces and secure retreats. One South African specialist guide suggests at least 350 L with generous bottom space as a starting point, not a universal stocking guarantee; aquarium dimensions, other bottom dwellers and filtration capacity still matter.',
    dietAndHealth: 'A grazing Baryancistrus: provide extensive attached biofilm/aufwuchs grazing surfaces and a varied plant-rich and mixed prepared diet. Do not apply the more animal-protein-focused feeding assumption used for smaller Hypancistrus forms.',
    sources: [
      { label: 'Glass & Gill — Snowball Plecos: Why the L-Number Matters More Than the Name', url: 'https://www.glassandgill.co.za/blogs/plecos/snowball-pleco-l-number-identification' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l260': {
    ...createPendingFishResearchProfile('pleco-l260'),
    reviewedOn: '2026-12-27',
    identification: 'Queen Arabesque Pleco / Scribble Pleco — Hypancistrus sp., Loricariidae. L260 is an undescribed code-identified form in the supplied taxonomic references. Keep the scientific identification at genus level; do not assign a species name.',
    sources: [
      { label: 'Glass & Gill — What Are L-Numbers?', url: 'https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers' },
      { label: 'Aquarist Atlas — Plecos', url: 'https://www.aquaristatlas.com/plecos/' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l340': {
    ...createPendingFishResearchProfile('pleco-l340'),
    reviewedOn: '2026-12-27',
    identification: 'Mega Clown Pleco / Red Zebra Pleco — Hypancistrus sp., Loricariidae. L340 is also linked to LDA19 in cross-reference lists. Both codes refer to the same code-identified form; retain LDA19 as a search alias and do not create a second species listing.',
    sources: [
      { label: 'Aquarist Atlas — Plecos', url: 'https://www.aquaristatlas.com/plecos/' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'hypancistrus-zebra': {
    ...createPendingFishResearchProfile('hypancistrus-zebra'),
    reviewedOn: '2026-12-27',
    identification: 'Zebra Pleco — Hypancistrus zebra (Isbrücker & Nijssen, 1991), Loricariidae. The established trade identifier is L046; L098 is recorded as a variant/historical allocation in some L-number lists. Native to the Rio Xingu in Pará, Brazil. Keep the scientific identity and trade codes as separate searchable fields.',
    sources: [
      { label: 'AquariumDomain — Pleco L-number reference, Part 1', url: 'https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml' },
      { label: 'Glass & Gill — What Are L-Numbers?', url: 'https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers' },
      { label: 'Aquarist Atlas — Plecos', url: 'https://www.aquaristatlas.com/plecos/' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l018': {
    ...createPendingFishResearchProfile('pleco-l018'),
    reviewedOn: '2026-12-27',
    identification: 'Gold Nugget Pleco — Baryancistrus xanthellus, Loricariidae. The L-number references link L018, L085 and L177, with LDA060 as a separate-system identifier, to this species. These codes describe recognised trade/population forms and must not become separate species records.',
    sources: [
      { label: 'AquariumDomain — Pleco L-number reference, Part 1', url: 'https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml' },
      { label: 'Aquarist Atlas — Plecos', url: 'https://www.aquaristatlas.com/plecos/' },
      { label: 'AquaInfo — L-Numbers and LDA-numbers', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ]
  },
  'pleco-l075': createPlecoResearchDraft({
    id: "pleco-l075",
    identification: "Para Pleco — *Peckoltia sabaji* Armbruster, 2003. L075, L124 and L301 are linked identifiers; LDA02 is a separate LDA code associated with the same species. Older sources sometimes place it in Ancistomus or Hemiancistrus, but the formal description is Peckoltia sabaji.",
    adultSizeAndFootprint: "Published maximum is 19.77 cm standard length; aquarium references commonly report around 20–25 cm total length. Plan for a broad-footprint aquarium around 120–150 cm long or larger, with substantial bottom space and filtration.",
    originAndHabitat: "Guyana Shield drainages in Guyana and Venezuela, including Essequibo, Negro and Orinoco systems. Found in medium-to-large rivers among boulders, commonly in runs and riffles; juveniles may shelter in lateritic rock holes.",
    waterAndStability: "Aquarium references report approximately 25–30°C and pH 6.0–7.5. Reliable species-specific GH, KH and TDS consensus is unavailable. Keep water stable, clean and oxygen-rich; do not interpret broad ranges as measured wild-water limits.",
    flowOxygenSubstrate: "Provide secure smooth boulders, rock crevices and open bottom space, with steady current and strong oxygenation. Use non-abrasive substrate around rockwork and ensure all stones are stable.",
    socialBehaviour: "Several specimens may be kept together in spacious aquaria, but minimum group size and male aggression thresholds are not established. Provide multiple retreats and feeding stations.",
    dietAndHealth: "Plant- and aufwuchs-oriented omnivore. Offer vegetable matter and quality sinking foods, with suitable frozen invertebrates such as mosquito larvae or brine shrimp as variety. It is not an obligate wood-eater.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established. Diagnostic features include a long body, small head spots becoming larger toward the caudal peduncle and fin, and usually absent opercular odontodes in adults. IUCN assessment is Least Concern (2020). South African legal/import status is unchecked.",
    breeding: "Species-specific captive breeding, clutch size, incubation and fry care were not confirmed. Do not infer a complete breeding protocol from genus-level cave-spawning behaviour.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a carefully planned community with robust fish sharing warm, oxygen-rich conditions, but adult size and bottom-space needs rule out small or crowded aquaria. Monitor feeding and shelter competition." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before import, transport, sale or possession.",
    unresolved: ["Captive lifespan and growth rate.","Species-specific GH, KH and TDS.","Minimum group size and adult territoriality.","Captive spawning, clutch size, incubation and fry schedule.","Current South African legal/import status."],
    sources: [
      { label: "Armbruster (2003) — Peckoltia sabaji, Zootaxa 344:1–12", url: "https://doi.org/10.11646/zootaxa.344.1.1" },
      { label: "FishBase — Peckoltia sabaji field guide and biology", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=862&genusname=Peckoltia&speciesname=sabaji" },
      { label: "ScotCat — Peckoltia sabaji factsheet", url: "https://www.scotcat.com/loricariidae/peckoltia_sabaji.htm" },
      { label: "Welsfans — L-number database", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to varied plant-forward foods; adjust to body condition and grazing opportunity.",
      "Juvenile feeding frequency: Offer small sinking foods daily and check that juveniles feed reliably.",
      "Fry feeding frequency: No verified P. sabaji fry schedule was found.",
      "Suitable food types: Aufwuchs, vegetable matter, quality sinking herbivore/omnivore foods and occasional frozen invertebrates.",
      "Feeding behaviour and method: Bottom grazer/forager; place sinking foods near rockwork and sheltered sites.",
      "Portion sizes: No measured ration is published; adjust to intake, body condition and filtration capacity.",
      "Feeding access in community aquariums: Use multiple feeding stations so subordinate fish can feed.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables promptly.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or deteriorating water quality."
    ]
  }),
  'aspidoras-raimundi': createCorydoradinaeResearchProfile('aspidoras-raimundi'),
  'corydoras-adolfoi': {
    ...createCorydoradinaeResearchProfile('corydoras-adolfoi'),
    id: 'corydoras-adolfoi', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Adolfo’s Cory — Hoplisoma adolfoi (Burgess, 1982), formerly Corydoras adolfoi. Family Callichthyidae, subfamily Corydoradinae. Native to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Often confused with Hoplisoma duplicareum; colour pattern alone may not reliably separate them.',
    adultSizeAndFootprint: 'Adult length: about 5.5–6 cm. Published records vary slightly and may use different measurement bases. No reliable species-specific minimum aquarium footprint has been established; provide a suitable open bottom area for a same-species group rather than relying on an invented litre minimum.',
    originAndHabitat: 'Apparently highly localised to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Inhabits pristine blackwater tributaries and flooded forest; natural water is typically tea-coloured, very soft, low-conductivity and acidic.',
    waterAndStability: 'Common-ground care guidance: temperature 22–26°C; pH approximately 6.0–7.0; soft water, with GH around 1–8 dGH as a practical overlap rather than a strict biological limit. Source-specific broader values are retained separately where they differ. KH: no defensible species-specific target found; keep buffering stable. TDS: 95–105 ppm is a published successful captive-rearing protocol using a specific remineraliser; practical captive reference, not a universal species limit. A wild CW097 aeneus-lineage site was reported at 17 ppm TDS, pH 5.5 and near-zero hardness, showing locality variation. The protocol’s GH was about 4–5 dGH. KH: no reliable species-specific consensus; keep buffering stable. Ammonia 0 and nitrite 0; keep nitrate low (no more than 20 mg/L above source-water baseline).',
    flowOxygenSubstrate: 'Use gentle filtration, good oxygenation, fine sand (preferred) or clean smooth rounded gravel, driftwood, leaf litter and sheltered cover. Avoid sharp substrate and excessive current. Corydoras breathe mainly through gills and supplement oxygen uptake by gulping air for intestinal gas exchange; they do not have a labyrinth organ. Occasional brief gulps can be normal; repeated surfacing or group gasping requires immediate water-quality and oxygen checks.',
    socialBehaviour: 'Peaceful, gregarious and bottom-oriented. Keep at least 4–6 together. Beginner guidance: aim for six or more of the same species when footprint, filtration and feeding capacity allow. Mature females may appear broader and rounder, especially when carrying eggs; juveniles are difficult to sex.',
    dietAndHealth: 'Foraging omnivore. Beginner food suggestions: suitable small sinking foods as a dependable staple, with appropriately sized frozen or live invertebrate foods as optional variety. Examples include small insect larvae and crustaceans. These are food-type suggestions, not required brands or products. Do not rely on leftovers or describe the fish as an aquarium cleaner. Maintain excellent water quality.',
    lifespanGrowthSourcing: 'A dependable species-specific captive lifespan, growth curve and trade proportions of wild-caught versus captive-bred fish were not established. Handle carefully: stiff pectoral-fin spines can puncture skin and cause painful injuries.',
    breeding: 'Oviparous egg-layer. the species care guide describes breeding similarly to other Corydoras. A suggested breeder group ratio is about two males per female. Cooler-water changes with increased oxygenation and flow may stimulate spawning, but this is not a guaranteed protocol. Eggs are commonly placed on aquarium glass; fine-leaved plants or spawning mops can be offered. Remove adults or eggs after spawning. Reported incubation is about 3–4 days; after yolk absorption, fry can take very small live foods such as microworms or newly hatched Artemia. Fry raising requires excellent water quality.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful with small, non-aggressive fish that share its soft-water and temperature needs. Avoid predatory or boisterous tankmates and assess bottom-feeding competition. Adult shrimp may coexist depending on species and conditions; shrimplets, eggs and fry may be eaten.' },
    southAfricaLegal: 'South African import, possession and invasive-species status has not yet been checked against current official schedules for this species.',
    unresolved: ['Reliable species-specific minimum aquarium footprint and group bioload', 'Resolve published temperature and pH conflicts against locality-specific evidence', 'Species-specific KH and TDS guidance', 'Captive lifespan and growth curve', 'Verified captive-bred versus wild-caught trade proportions', 'Detailed fry survival and grow-out protocol', 'Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Adolfo’s Cory.', 'Scientific name: Hoplisoma adolfoi (Burgess, 1982); formerly Corydoras adolfoi.', 'Family: Callichthyidae; subfamily: Corydoradinae.', 'Natural distribution: Upper Rio Negro near São Gabriel da Cachoeira, Brazil; other locality reports need confirmation.', 'Natural habitat: Very soft, low-conductivity blackwater tributaries and flooded forest.', 'Wild-caught or captive-bred status: trade proportions have not been verified.'] },
      { section: '2. Physical characteristics', notes: ['Sex differences: mature females may appear broader and rounder, especially when carrying eggs. This is a body-shape observation, not evidence of a different adult size. Juveniles are difficult to sex.', 'Expected lifespan in captivity: no sufficiently reliable species-specific figure confirmed.'] },
      { section: '3. Aquarium size and environment', notes: ['Aquarium footprint: no reliable species-specific minimum dimensions or litre volume have been established. Provide a suitably long, open bottom area for the same-species group, with clear substrate for foraging and feeding; do not treat a guessed litre figure as a species requirement.', 'Suitable aquarium setup: soft-water, blackwater-influenced layout with gentle filtration, cover and open sand.', 'Water flow and current requirements: gentle filtration; avoid excessive current.', 'Oxygenation and surface movement requirements: maintain good oxygenation and surface movement without excessive flow.'] },
      { section: '4. Water parameters', notes: ['Temperature — preferred and tolerated range: the species care guide 20–26°C; the species database 22–26°C; older the species factsheet guidance is warmer. Conservative reference: 22–26°C, subject to source/locality.', 'pH — preferred and tolerated range: the species care guide 4.0–7.0; the species database gives a broader range. Wild habitat is acidic; favour stable soft acidic-to-neutral water.', 'GH (general hardness): the species care guide 1–5 dGH; wild habitat is very soft.', 'KH (carbonate hardness): no reliable species-specific target confirmed.', 'TDS (total dissolved solids): no reliable species-specific target confirmed; wild habitat is low conductivity.', 'Ammonia and nitrite: keep at 0 / undetectable.', 'Nitrate: keep low and avoid chronic accumulation.', 'Water stability requirements: avoid abrupt parameter swings; match source water and acclimate carefully.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Recommended substrate: fine sand.', 'Suitable substrate alternatives: smooth rounded gravel kept scrupulously clean.', 'Unsuitable or potentially harmful substrate: sharp or abrasive substrate.', 'Bottom-dwelling and foraging requirements: provide open bottom area for natural foraging.', 'Wood, rock, cave and shelter requirements: driftwood branches, leaf litter and sheltered cover.'] },
      { section: '7. Behaviour and temperament', notes: ['Temperament: peaceful and gregarious.', 'Preferred swimming region: primarily bottom-dwelling.', 'Shoaling or schooling behaviour: social, group-living Corydoradinae.', 'Minimum group size: Keep at least 4–6 together.', 'Preferred group size: aim for six or more of the same species where footprint and filtration allow.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: small, peaceful fish with matching soft-water and temperature requirements.', 'Conditionally suitable tankmates and conditions: other bottom-dwellers only where space and feeding access are sufficient.', 'Incompatible fish and reasons: predatory or aggressive fish that can injure, harass or swallow them.', 'Shrimp compatibility and predation risk: adult shrimp may coexist depending on species and conditions; shrimplets may be eaten.', 'Community aquarium suitability: Conditional — depends on water chemistry, peaceful behaviour, bottom-space availability and food access.'] },
      { section: '9. Breeding and reproduction', notes: ['Type of breeding and reproductive mode: oviparous egg-layer.', 'Breeding behaviour and courtship: similar to other Corydoras; mature females become visibly full of eggs.', 'Breeding conditions and environmental triggers: cooler, large water changes with increased oxygenation and flow are reported breeder triggers; not guaranteed.', 'Spawning requirements and egg-laying location: eggs commonly placed on aquarium glass; fine-leaved plants or spawning mops can be offered.', 'Egg incubation and development period: about 3–4 days reported.', 'Fry first foods and feeding schedule: very small live foods such as microworms or newly hatched Artemia after yolk absorption.', 'Fry survival, grow-out and separation considerations: remove adults or eggs after spawning; excellent water quality is important.'] },
      { section: '10. Health and common problems', notes: ['Stress indicators and warning signs: repeated surfacing, group gasping, rapid gill movement, loss of appetite or persistent hiding require investigation.', 'Common causes of illness: poor water quality, oxygen problems, abrupt parameter changes and stress should be checked first.', 'Medication sensitivities: no species-specific salt or copper sensitivity verified; do not invent a blanket claim.', 'Handling warning: pectoral-fin spines can puncture skin; use care when netting or transferring.'] },
      { section: '11. Special considerations', notes: ['Beginner suitability and reasons: peaceful, but soft-water habitat and unresolved aquarium-size evidence mean it is not automatically suitable for every beginner community.', 'Common identification mistakes and look-alike species: can be confused with Hoplisoma duplicareum; colour pattern alone may not reliably distinguish them.', 'Important species-specific warnings: pectoral-fin spines can cause painful punctures. Occasional surface air-gulping is normal; persistent or group gasping is not.'] },
      { section: '12. Overall care assessment', notes: ['Overall difficulty level: moderate practical care; peaceful, but benefits from soft, stable water and excellent maintenance. Species-specific difficulty ratings vary.', 'Community suitability: Conditional — match water, temperament, bottom space and feeding access.', 'Main care challenges: correct identification, suitable soft water, stable conditions, proper group size and fry-rearing water quality.', 'Essential things an aquarist should know: keep a same-species group, provide smooth substrate and dedicated sinking food, and do not treat the fish as a cleaner.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hoplisoma adolfoi species profile', url: 'https://www.seriouslyfish.com/species/hoplisoma-adolfoi/' },
      { label: 'FishBase — Hoplisoma adolfoi species summary', url: 'https://fishbase.org/summary/46040' },
      { label: 'ScotCat — Hoplisoma adolfoi factsheet', url: 'https://www.scotcat.com/factsheets/hoplisoma_adolfoi.htm' },
      { label: 'Glass & Gill — Corydoras care and species guide (South Africa)', url: 'https://www.glassandgill.co.za/pages/corydoras' }
    ]
  },
  'nimbochromis-venustus': {
    id: 'nimbochromis-venustus', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Giraffe cichlid / Venustus, Nimbochromis venustus (Boulenger, 1908), a large predatory haplochromine cichlid. The common name refers to the giraffe-like dark blotches. It is an ambush predator, not a general-purpose Malawi community fish.',
    adultSizeAndFootprint: 'Seriously Fish records 250 mm standard length and a minimum base of 120 × 45 cm (about 205 L at its example height). This is a minimum reference, not a complete stocking allowance; adult mass was not found.',
    originAndHabitat: 'Endemic to Lake Malawi. Recorded in relatively shallow shoreline water (15 m or less), across rocky areas and soft mud/sand substrates.',
    waterAndStability: 'Aquarium reference: 24–28°C, pH 7.6–8.8, GH 10–25 dGH. Keep temperature and alkaline mineral conditions stable; a species-specific KH/TDS target was not established.',
    flowOxygenSubstrate: 'Use open swimming space, rock piles/caves and preferably sand or other soft substrate. Maintain strong biological filtration and good oxygenation appropriate to a large, meaty-food predator; exact flow rate is not specified by the source.',
    socialBehaviour: 'Naturally described as a loner. Males may be aggressive to one another. Keep singly, or use one male with several females only in a suitably large dedicated breeding set-up. It may lie against the substrate while ambushing prey.',
    dietAndHealth: 'Piscivore in nature. In aquaria it accepts dead meaty foods such as prawns and fish flesh; live feeder fish are not necessary. Avoid mammalian meat. Monitor bioload and water quality closely; species-specific medication sensitivity and disease incidence remain unverified.',
    lifespanGrowthSourcing: 'Adult size is documented; growth rate, lifespan and captive-bred/wild-caught proportions were not established in the source reviewed.',
    breeding: 'Maternal mouthbrooder. A breeding group reference is one male with 3–6 females in a dedicated aquarium of at least 120 cm length. Male displays and selects a flat rock or substrate depression; female collects fertilised eggs. Incubation duration, maturity age and fry first-food protocol still need a separate source check.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with robust, similarly large Lake Malawi fish that cannot be swallowed and that tolerate the same alkaline water. Smaller mbuna, small community fish and juveniles are prey risks; not suitable for a typical mixed community.' },
    southAfricaLegal: legalPending,
    unresolved: ['Adult mass and lifespan', 'KH/TDS tolerance and swing sensitivity', 'Specific flow/oxygen target', 'Disease and medication sensitivities', 'Maturity age, incubation duration and fry first foods', 'Current South African legal/import status'],
    sources: [{label:'Seriously Fish — Nimbochromis venustus',url:'https://www.seriouslyfish.com/species/nimbochromis-venustus'}]
  },
  'toxotes-jaculatrix': {
    id: 'toxotes-jaculatrix', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Banded archerfish, Toxotes jaculatrix (Pallas, 1767). Confirm identity carefully against other Toxotes species; trade names and juvenile markings can cause confusion.',
    adultSizeAndFootprint: 'FishBase records a maximum of 30 cm total length and a common length around 20 cm. A defensible minimum aquarium footprint has not yet been verified; do not use a small generic community-tank estimate.',
    originAndHabitat: 'Indo-West Pacific, from India eastwards through Southeast Asia and Oceania to northern Australia. Recorded in freshwater and brackish environments; estuarine and mangrove-edge habitat is important.',
    waterAndStability: 'FishBase lists tropical conditions around 25–30°C and freshwater/brackish ecology. A reliable species-specific pH, GH, KH, TDS and salinity range has not yet been confirmed. Do not assume it can be moved abruptly between salinities.',
    flowOxygenSubstrate: 'Surface-oriented fish associated with banks and overhanging vegetation. Aquarium design must provide unobstructed surface access, secure cover and room for feeding behaviour; exact current, substrate and oxygen targets need further research.',
    socialBehaviour: 'Archerfish are visual surface feeders and use water jets to knock prey from vegetation. Group structure, minimum group size and conspecific aggression for this species require further verification.',
    dietAndHealth: 'Known archerfish feeding ecology is strongly insectivorous at the surface. Species-specific aquarium diet breadth, vitamin needs, lifespan and medication sensitivity remain to be verified.',
    lifespanGrowthSourcing: 'Maximum length is recorded by FishBase; growth curve, lifespan and trade sourcing/captive-bred proportion are not yet verified.',
    breeding: 'Captive breeding details, maturity, courtship, egg type, salinity requirements through early life and larval foods are not yet verified for this profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist, surface-feeding fish with substantial adult size and possible salinity needs. Community choices must be assessed for adult size, water regime and competition at the surface; a generic community verdict would be unsafe.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank footprint and height', 'Full salinity and chemistry range', 'Social group requirements', 'Complete diet and lifespan', 'Captive breeding and larval requirements', 'Current South African legal/import status'],
    sources: [{label:'FishBase — Toxotes jaculatrix',url:'https://www.fishbase.se/summary/8229'}]
  },
  'toxotes-microlepis': {
    id: 'toxotes-microlepis', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Smallscale archerfish, Toxotes microlepis Günther, 1860. Distinguish from T. jaculatrix and T. chatareus using reliable identification references rather than trade labels alone.',
    adultSizeAndFootprint: 'FishBase records 15 cm standard length. A verified minimum aquarium footprint and adult mass were not found in the sources reviewed.',
    originAndHabitat: 'Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo. Occurs in large rivers, along flowing and still shorelines with overhanging vegetation; more frequently found upstream from estuaries than some congeners.',
    waterAndStability: 'FishBase lists freshwater and brackish ecology. A species-specific temperature, pH, hardness, KH/TDS and salinity range still needs verification; do not infer exact salinity tolerance from habitat labels.',
    flowOxygenSubstrate: 'Shoreline habitat with overhanging vegetation and access to surface prey. Flow, substrate and dissolved-oxygen targets need a species-specific source check.',
    socialBehaviour: 'Surface-oriented archerfish. Group size, social hierarchy and compatibility with other archerfish species are not established in the sources reviewed.',
    dietAndHealth: 'FishBase records terrestrial insects, zooplankton, crustaceans and aquatic insect larvae. Aquarium feeding plan, lifespan, disease profile and medication sensitivity need further research.',
    lifespanGrowthSourcing: 'Maximum standard length and range are recorded; lifespan, growth rate and captive-bred/wild-caught trade proportions remain unknown.',
    breeding: 'Breeding mode, salinity at spawning and larval development, maturity and first foods remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Requires a specialist assessment of surface feeding, adult size, water regime and social needs. Do not assume compatibility with small fish or with other archerfish species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank footprint', 'Temperature and full chemistry range', 'Group size and interspecific behaviour', 'Aquarium feeding and lifespan', 'Breeding and larval salinity', 'Current South African legal/import status'],
    sources: [{label:'FishBase — Toxotes microlepis',url:'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=418&genusname=Toxotes&speciesname=microlepis'}]
  },
  'toxotes-chatareus': {
    id: 'toxotes-chatareus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Spotted / seven-spot archerfish, Toxotes chatareus (Hamilton, 1822). The Australian Museum uses “sevenspot archerfish”; verify spots and meristics where trade identification is uncertain.',
    adultSizeAndFootprint: 'Sources differ in how maximum length is expressed: FishBase reports up to 40 cm standard length, while the Australian Museum describes a specimen at 24 cm and gives a species maximum around 40 cm total length. Treat the 40 cm figure as an upper reference and resolve the measurement discrepancy before setting a tank minimum. Adult mass has not been verified.',
    originAndHabitat: 'South and Southeast Asia to New Guinea and northern Australia. Mainly recorded in brackish mangrove estuaries but also enters freshwater rivers, streams, lakes and billabongs; often near shaded banks with overhanging vegetation.',
    waterAndStability: 'FishBase lists freshwater/brackish ecology and tropical conditions around 25–30°C. It reports breeding in both fresh and brackish water, but that does not prove all life stages thrive at all salinities. Full pH/GH/KH/TDS and salinity ranges remain unverified.',
    flowOxygenSubstrate: 'Use a large, secure, surface-accessible aquarium with overhanging structure and open feeding space. Flow and substrate targets are not yet established.',
    socialBehaviour: 'A surface-feeding archerfish that shoots water at insects above the surface. Adult predation risk to smaller tankmates must be considered. Group size and conspecific social behaviour need more evidence.',
    dietAndHealth: 'FishBase records surface feeding on insects and floating material, with crustaceans and small fish also consumed. The Australian Museum describes swimming and floating insects as primary prey. Aquarium diet breadth, lifespan and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum size is large for an aquarium fish; lifespan, growth and sourcing status need additional research.',
    breeding: 'FishBase reports breeding in fresh and brackish water during the wet season; females release buoyant eggs and reported fecundity is 20,000–150,000. Maturity, incubation and larval first foods still need verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Specialist large fish; small fish and crustaceans may be prey. Any tankmates must tolerate the same water regime and be too large to be swallowed. Confirm salinity through the animal’s life stage.' },
    southAfricaLegal: legalPending,
    unresolved: ['Tank footprint and vertical clearance', 'Full chemistry/salinity tolerances', 'Group behaviour', 'Lifespan and disease sensitivities', 'Larval rearing and maturity details', 'Current South African legal/import status'],
    sources: [
      {label:'Australian Museum — Seven-spot Archerfish',url:'https://australian.museum/learn/animals/fishes/sevenspot-archerfish-toxotes-chatareus/'},
      {label:'FishBase — Toxotes chatareus',url:'https://www.fishbase.se/summary/Toxotes-chatareus.html'}
    ]
  },
  'enteromius-fasciolatus': {
    id: 'enteromius-fasciolatus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'African banded barb / Red barb / Rooi-ghieliemientjie, Enteromius fasciolatus (Günther, 1868). Formerly placed in Barbus. FishBase also records the name Linyonga.',
    adultSizeAndFootprint: 'FishBase records 6 cm standard length. A species-specific minimum aquarium footprint and adult mass have not yet been verified.',
    originAndHabitat: 'Southern and central African inland waters, including Cunene, Okavango, upper and middle Zambezi (including Kafue), upper Kasai and upper Congo/Luapula systems. Associated with well-oxygenated but vegetated waters, floodplain channels and permanent lagoons.',
    waterAndStability: 'FishBase lists freshwater, pH around 6 and hardness 5–12 dH. Temperature, KH, TDS and tolerance of rapid chemistry changes need additional confirmation.',
    flowOxygenSubstrate: 'Well-oxygenated vegetated water is reported. Provide cover and oxygenation; exact current and substrate preferences require more species-specific evidence.',
    socialBehaviour: 'Reported as shy and most active in early morning and late afternoon, emerging in subdued light. Group size and hierarchy are not established in the sources reviewed.',
    dietAndHealth: 'Omnivorous: small worms, crustaceans, insects and plant matter; often feeds from plant surfaces. Aquarium diet should reflect this mixed feeding guild. Lifespan, growth rate and medication sensitivities are not verified.',
    lifespanGrowthSourcing: 'Adult standard length is documented. Wild range is broad in southern/central Africa; trade sourcing and captive-bred status need further checking.',
    breeding: 'FishBase reports seasonal movement during rains. Detailed spawning mode, maturity, egg development, parental care and fry foods remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful, similarly sized freshwater fish where oxygenation, cover and water conditions match. Its shy nature and activity pattern make boisterous competitors a concern; group requirement needs confirmation.' },
    southAfricaLegal: 'A southern African native species. Current collection, possession, transport and sale rules must be checked for the relevant province and catchment; do not collect from the wild without confirming permits and conservation rules.',
    unresolved: ['Minimum tank footprint and group size', 'Temperature, KH/TDS and swing tolerance', 'Detailed substrate/flow preferences', 'Lifespan and health sensitivities', 'Breeding and fry-rearing details', 'Provincial collection and possession rules'],
    sources: [{label:'FishBase — Enteromius fasciolatus',url:'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=516&genusname=Enteromius&speciesname=fasciolatus'}]
  },
  'dawkinsia-assimilis': {
    id: 'dawkinsia-assimilis', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Dawkinsia assimilis (Jerdon, 1849), often called Mascara barb. It belongs to the South Asian Dawkinsia complex; distinguish from D. filamentosa by mouth position, barbel proportions and other diagnostic characters, not colour alone.',
    adultSizeAndFootprint: 'FishBase records 11.15 cm standard length. No verified minimum aquarium footprint or adult mass was found in the reviewed source.',
    originAndHabitat: 'Endemic to India. FishBase records a variety of habitats, from slow-flowing bank areas with muddy substrate to clear rocky reaches and relatively fast-flowing water.',
    waterAndStability: 'Freshwater is recorded. Species-specific aquarium temperature, pH, GH/KH/TDS and swing tolerance require confirmation; do not copy D. filamentosa values automatically.',
    flowOxygenSubstrate: 'Habitat records range from slow muddy margins to clear, faster rocky reaches, indicating population/habitat variation. A precise aquarium flow and substrate prescription needs a specialist profile.',
    socialBehaviour: 'A schooling barb; related Dawkinsia husbandry suggests group living, but the minimum group size and adult aggression for D. assimilis need source confirmation.',
    dietAndHealth: 'A likely omnivorous forager, but the complete species-specific diet and disease/medication sensitivities need further research.',
    lifespanGrowthSourcing: 'FishBase records 11.15 cm standard length. IUCN status in the FishBase record is Endangered (assessed 25 June 2020); confirm the current Red List assessment before publication. Trade origin and captive-bred availability are unverified.',
    breeding: 'Seriously Fish describes egg-scattering, free spawning without parental care for this species; controlled spawning uses a separate mature-water tank and egg-protection substrate. Maturity, exact fecundity and fry foods need more evidence.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially appropriate only in a large enough, peaceful riverine community with compatible flow and water chemistry. Its adult size and conservation status require careful sourcing; species-specific tankmate evidence remains incomplete.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum footprint and group size', 'Full chemistry and flow ranges', 'Species-specific diet and lifespan', 'Current IUCN assessment and conservation threats', 'Breeding maturity, fecundity and fry foods', 'South African import status'],
    sources: [
      {label:'FishBase — Dawkinsia assimilis',url:'https://www.fishbase.net.br/FieldGuide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=assimilis&pda=1&sps='},
      {label:'Seriously Fish — Dawkinsia assimilis',url:'https://www.seriouslyfish.com/species/dawkinsia-assimilis'}
    ]
  },
  'amatolacypris-trevelyani': {
    id: 'amatolacypris-trevelyani', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Border barb / Grens-ghieliemientjie, Amatolacypris trevelyani (Günther, 1877). Formerly placed in Barbus and later Pseudobarbus; the current genus Amatolacypris was erected in 2018. Keiskamma populations have reported genetic divergence and should not automatically be treated as identical to the Buffalo River type population.',
    adultSizeAndFootprint: 'Faunafri records 95 mm total length. A minimum aquarium footprint and adult mass have not been established from the sources reviewed.',
    originAndHabitat: 'South African endemic, known from the Buffalo and Keiskamma river systems in the Eastern Cape. Occurs in clear-water pools and riffles with rocky habitat and woody riparian vegetation; abundance is lower where riparian cover is poor.',
    waterAndStability: 'Freshwater river species. Aquarium temperature, pH, GH, KH, TDS and tolerance of captive conditions have not been established; do not invent a care range from other barbs.',
    flowOxygenSubstrate: 'Natural habitat includes clear flowing streams, pools and riffles over rocky habitat. High oxygen and clean, stable water are prudent habitat-derived considerations, but aquarium flow targets and substrate dimensions need verification.',
    socialBehaviour: 'Wild social structure, activity cycle and aquarium group size are not established in the sources reviewed.',
    dietAndHealth: 'Feeds on aquatic and terrestrial insects, especially mayfly nymphs, as well as seeds and algae. Captive diet, lifespan, growth, disease and medication sensitivities need more research.',
    lifespanGrowthSourcing: 'A South African native fish with a restricted river-system range. Do not recommend wild collection or trade sourcing without verifying conservation status, permits and provenance.',
    breeding: 'Breeds in spring and early summer. Detailed spawning substrate, maturity, egg development, parental care and fry feeding are not yet verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Not yet suitable for generic community advice. A riverine, oxygen-demanding native species with limited range; aquarium husbandry and legal sourcing must be established first.' },
    southAfricaLegal: 'South African native species. Check current provincial and national freshwater-fish collection, possession, transport and trade requirements before acquisition; verify current conservation listing and local catchment provenance. No wild-capture advice should be given.',
    unresolved: ['Current SANBI/IUCN conservation category', 'Captive husbandry trials and tank footprint', 'Water chemistry and temperature', 'Social group and activity cycle', 'Detailed breeding and fry care', 'Provincial legal/permit requirements'],
    sources: [{label:'Faunafri — Amatolacypris trevelyani',url:'https://faunafri.africamuseum.be/cloffa/table/taxon2/view?idtaxon%3Aint=13855'},{label:'SANBI Red List — Amatolacypris trevelyani',url:'https://speciesstatus.sanbi.org/taxa/detail/050/'}]
  },
  'puntius-titteya': {
    id: 'puntius-titteya', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Cherry barb, Puntius titteya (Deraniyagala, 1929); older combinations include Barbus titteya and Capoeta titteya. Commercial strains include selectively bred red and albino forms.',
    adultSizeAndFootprint: 'Seriously Fish records 50 mm standard length and a minimum base of 60 × 30 cm. Adult mass and lifespan are not established in the cited profile.',
    originAndHabitat: 'Endemic to the Kelani and Nilwala river basins in Sri Lanka’s southwestern wet zone. The species is commonly captive-farmed for the aquarium trade.',
    waterAndStability: 'Aquarium reference: 20–27°C, pH 6.0–8.0, GH 2–20 dGH. KH/TDS limits and tolerance of abrupt shifts are not specified; stable, clean water remains important.',
    flowOxygenSubstrate: 'Use a planted aquarium with cover and open swimming areas; provide gentle-to-moderate circulation and reliable filtration. Exact wild substrate and flow profile should be added from a habitat source in the next review.',
    socialBehaviour: 'Peaceful shoaling fish; keep at least 6–10. Males are slimmer and more colourful; adequate conspecific numbers reduce skittishness and improve display behaviour.',
    dietAndHealth: 'Small omnivore. Offer quality small pellets/flakes with regular small live/frozen foods such as Daphnia, Artemia and insect larvae. Species-specific lifespan, growth and medication sensitivity still need verification.',
    lifespanGrowthSourcing: 'Mostly commercially farmed according to Seriously Fish, including ornamental strains; a colour strain should not automatically be assumed to represent the wild type. Growth and lifespan remain unresolved.',
    breeding: 'Egg-scattering free spawner with no parental care. Condition adults, use a separate mature-water spawning tank with fine-leaved plants/mops or mesh/marbles to protect eggs, dim lighting and gentle aeration. Exact incubation and first-food details still need a source.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful and suitable for a carefully selected community of similarly sized, non-predatory fish. Maintain a proper group and avoid large predators or highly boisterous tankmates.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth curve', 'KH/TDS and rapid-swing tolerance', 'Specific natural substrate/current evidence', 'Disease and medication sensitivities', 'Egg incubation and fry first foods', 'South African import status'],
    sources: [{label:'Seriously Fish — Cherry barb',url:'https://www.seriouslyfish.com/species/puntius-titteya'}]
  },
  'desmopuntius-endecanalis': {
    id: 'desmopuntius-endecanalis', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Desmopuntius endecanalis (Roberts, 1989); older combinations include Systomus endecanalis and Puntius endecanalis. The genus placement has historically been treated tentatively in some taxonomic sources.',
    adultSizeAndFootprint: 'Seriously Fish records 50 mm standard length and a minimum base of 75 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Apparently endemic to the Kapuas River basin in West Kalimantan, Borneo, including the Danau Sentarum lake system. Exact habitat is unconfirmed; related species often occupy peat-swamp and blackwater streams with leaf litter and submerged vegetation.',
    waterAndStability: 'Aquarium reference: 19–26°C, pH 4.0–7.0, GH 1–8 dGH. These are husbandry recommendations, not proof that every wild locality has identical chemistry. KH/TDS and swing sensitivity are unreported.',
    flowOxygenSubstrate: 'A planted forest-stream style aquarium with soft substrate, dim light, roots, branches and leaf litter is recommended. Strong filtration is not required for its naturally sluggish-water context, but oxygenation and biological stability must be maintained.',
    socialBehaviour: 'Shoaling species; keep at least 8–10. Avoid vigorous or boisterous tankmates that may outcompete it. Sexual dimorphism is not confirmed; females are suspected to be fuller-bodied.',
    dietAndHealth: 'Probably a micropredator on small insects, worms, crustaceans and zooplankton. Feed appropriately sized live/frozen foods with quality small prepared foods; prepared food should not be the sole diet. Lifespan and medication sensitivity remain unknown.',
    lifespanGrowthSourcing: 'Maximum standard length recorded; lifespan, growth curve and captive-bred/wild-caught trade proportions need confirmation.',
    breeding: 'Breeding is unrecorded in the species account. Do not assume the reproductive details of congeners; maturity, spawning mode, egg care and fry foods remain unknown.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable for a peaceful Southeast Asian community with similarly sized fish and low competition at feeding time, but the exact habitat and reproductive biology remain incompletely documented.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirmed habitat and taxonomic notes', 'Lifespan/growth', 'KH/TDS and stability tolerances', 'Breeding biology and fry care', 'Disease/medication sensitivity', 'South African import status'],
    sources: [{label:'Seriously Fish — Desmopuntius endecanalis',url:'https://www.seriouslyfish.com/species/desmopuntius-endecanalis'},{label:'Eschmeyer’s Catalog of Fishes',url:'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60159'}]
  },
  'eirmotus-octozona': {
    id: 'eirmotus-octozona', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Eirmotus octozona, commonly sold as the false eight-banded barb. It can be confused in trade with E. insignis; confirm the eight-bar pattern and species identity.',
    adultSizeAndFootprint: 'Seriously Fish records 36 mm standard length and a minimum base of 60 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Origin is uncertain. Type-series aquarium fish were said to originate from Bueng Boraphet, Thailand, but subsequent sampling did not confirm the species there. Malaysian peat-swamp origin has been suggested; Bornean records may be E. insignis.',
    waterAndStability: 'Species-specific aquarium temperature, pH, GH, KH and TDS values need further source verification. Do not transfer water parameters from congeners whose habitats differ.',
    flowOxygenSubstrate: 'Related Eirmotus species inhabit shaded slow forest streams, swamps and peat forests with dense marginal vegetation, leaf litter or mud. This is contextual genus-level habitat information, not confirmed E. octozona habitat.',
    socialBehaviour: 'Shy shoaling fish; Seriously Fish recommends at least 8–10. It can be intimidated and outcompeted by larger or more boisterous fish.',
    dietAndHealth: 'Species-specific diet details and health/medication sensitivity remain insufficiently documented. Small live foods and appropriately sized prepared foods should be assessed after confirming feeding ecology.',
    lifespanGrowthSourcing: 'Adult length recorded; population origin, lifespan, growth and trade provenance remain uncertain. Ask suppliers for collection locality and exact identification.',
    breeding: 'Detailed species-specific breeding information has not yet been verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with very small, peaceful fish that will not intimidate or outcompete it. Not suitable for boisterous community tanks; its uncertain identity and origin require care.' },
    southAfricaLegal: legalPending,
    unresolved: ['Exact origin and current wild distribution', 'Water chemistry and temperature', 'Detailed diet and lifespan', 'Breeding biology', 'Trade identity and provenance', 'South African import status'],
    sources: [{label:'Seriously Fish — Eirmotus octozona',url:'https://www.seriouslyfish.com/species/eirmotus-octozona'}]
  },
  'dawkinsia-filamentosa': {
    id: 'dawkinsia-filamentosa', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Filament barb, Dawkinsia filamentosa (Valenciennes, 1844); formerly Leuciscus filamentosus and Puntius filamentosus. Adult male fin filaments vary by population and may be seasonal.',
    adultSizeAndFootprint: 'Seriously Fish records up to 120 mm standard length and recommends a base of at least 120 × 45 cm. FishBase reports a larger maximum total length (18 cm); retain the measurement distinction and do not confuse SL with TL. Adult mass is not verified.',
    originAndHabitat: 'Endemic to the Western Ghats of southern India, including Kerala, Tamil Nadu and Karnataka. Occurs in riverine habitats; a flowing-stream set-up is recommended.',
    waterAndStability: 'Aquarium reference: 20–25°C, pH 6.0–7.0, GH 2–15 dGH. KH/TDS and tolerance of rapid swings are not specified.',
    flowOxygenSubstrate: 'Use a river-style aquarium with water-worn rocks, sand and fine gravel, moderate current and high dissolved oxygen. It is intolerant of accumulated organic pollutants; maintain very clean water and regular water changes.',
    socialBehaviour: 'Schooling species; ideally 8–10. Active and sizeable; choose tankmates robust enough not to be intimidated. Males develop stronger colour and breeding tubercles.',
    dietAndHealth: 'Foraging omnivore taking worms, insects, crustaceans, plant material and organic debris. Provide varied live/frozen foods with quality prepared foods. Pristine water is important; specific medication sensitivities and lifespan are not established.',
    lifespanGrowthSourcing: 'Maximum size varies by source and measurement (12 cm standard length in Seriously Fish; FishBase records 18 cm TL). Verify the specimen’s locality and adult form; trade sourcing and captive-bred availability need further checking.',
    breeding: 'Egg-scattering free spawner with no parental care. A separate spawning tank with egg-protective mesh/marbles or fine-leaved plants is recommended; exact maturity, incubation and fry first foods need confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a large, clean, well-oxygenated riverine community with similarly active fish. Too large and active for small or timid community species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve maximum size differences (SL/TL)', 'Adult mass and lifespan', 'KH/TDS and swing tolerance', 'Detailed breeding timing, incubation and fry diet', 'Health/medication sensitivities', 'South African import status'],
    sources: [{label:'Seriously Fish — Dawkinsia filamentosa',url:'https://www.seriouslyfish.com/species/dawkinsia-filamentosa'},{label:'FishBase — Dawkinsia filamentosa',url:'https://www.fishbase.org/summary/46164FieldGuide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=filamentosa&print=&sps='}]
  },
  'desmopuntius-pentazona': {
    id: 'desmopuntius-pentazona', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Five-banded barb, Desmopuntius pentazona. Do not confuse it with D. hexazona or other similarly barred Desmopuntius species.',
    adultSizeAndFootprint: 'Seriously Fish records 55 mm standard length and a minimum base of 80 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Most often associated with peat swamps and blackwater streams, still waters with submerged grasses, aquatic plants and dense riparian vegetation.',
    waterAndStability: 'Aquarium reference: 21–26°C, pH 4.0–7.0, GH 1–5 dGH. Very low mineral content and acidic conditions are part of the natural habitat context; KH/TDS limits and swing tolerance need direct confirmation.',
    flowOxygenSubstrate: 'Use a heavily planted or forest-stream aquarium with soft substrate, dim lighting, roots, branches and leaf litter. Strong flow is unnecessary; maintain stable oxygenation without creating a torrent.',
    socialBehaviour: 'Shoaling fish; maintain a group of at least 8–10. Avoid boisterous fish that may intimidate it or outcompete it for food.',
    dietAndHealth: 'Small omnivore/micropredator; feed small live/frozen invertebrates and suitable prepared foods. Lifespan, growth and medication sensitivity are not established in the reviewed sources.',
    lifespanGrowthSourcing: 'Adult standard length documented. Wild-caught/captive-bred trade proportions and lifespan need further research.',
    breeding: 'Like related small cyprinids, it is expected to be an egg-scattering free spawner, but species-specific breeding evidence and parental care need confirmation before publication as a definitive statement.',
    communitySuitability: { verdict: 'Conditional', reason: 'Appropriate only with peaceful, small, slow-to-moderate tankmates that tolerate soft acidic water. Avoid large, boisterous or highly competitive fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and chemistry swing sensitivity', 'Species-specific diet details', 'Confirm breeding mode, incubation and fry foods', 'Health/medication sensitivity', 'South African import status'],
    sources: [{label:'Seriously Fish — Desmopuntius pentazona',url:'https://www.seriouslyfish.com/species/desmopuntius-pentazona'}]
  },
  'haludaria-fasciata': {
    id: 'haludaria-fasciata', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Melon barb, Haludaria fasciata (Jerdon, 1849); historical trade labels include Puntius fasciatus and “ember”, “banded” or “black spot” barb. Colour and bar patterns vary among Western Ghats populations; avoid mixing locality forms where identity is important.',
    adultSizeAndFootprint: 'Seriously Fish records 70 mm standard length and a minimum base of 90 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Endemic to the Western Ghats of southern India, across Goa, Karnataka, Kerala and Tamil Nadu. Recorded in hill streams, major rivers, canals, ponds, lakes and ditches.',
    waterAndStability: 'Aquarium reference: 22–26°C, pH 6.0–7.5, GH 2–10 dGH. KH/TDS and rapid-swing tolerance are not specified.',
    flowOxygenSubstrate: 'A slow-flowing stream style with sand/gravel, smooth water-worn rocks, roots, branches, plants and leaf litter. Gentle filtration with some water movement is recommended.',
    socialBehaviour: 'Peaceful but a vigorous feeder that may outcompete timid or slow fish. Keep a mixed-sex group of at least 8–10; males display and compete for female attention.',
    dietAndHealth: 'Foraging omnivore taking diatoms, algae, detritus, small insects, worms, crustaceans and zooplankton. Feed a varied diet with live/frozen foods and quality prepared foods containing plant/algal matter. Lifespan and medication sensitivities need further research.',
    lifespanGrowthSourcing: 'Adult size and geographic range documented; lifespan, growth and captive-bred/wild-caught proportion not yet verified. Confirm source locality because the trade may mix colour forms.',
    breeding: 'Detailed species-specific breeding schedule, egg incubation, parental care and fry first foods require further research.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful for a barb and can suit a well-researched community of similarly sized fish, provided slower feeders are not outcompeted and group size is adequate.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and swing tolerance', 'Breeding and fry-rearing details', 'Disease/medication sensitivities', 'Locality form identity and trade sourcing', 'South African import status'],
    sources: [{label:'Seriously Fish — Haludaria fasciata',url:'https://www.seriouslyfish.com/species/haludaria-fasciata'}]
  },
  'enteromius-unitaeniatus': {
    id: 'enteromius-unitaeniatus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Slender barb, Enteromius unitaeniatus, formerly placed in Barbus. SANBI notes that southern African populations differ morphologically from some Congo-basin material and that a taxonomic review is needed.',
    adultSizeAndFootprint: 'A reliable adult size and minimum aquarium footprint were not confirmed in the SANBI species account reviewed; do not publish an unverified size estimate.',
    originAndHabitat: 'Southern African populations include isolated localities in the Phongolo system and neighbouring Mozambique/Eswatini/South Africa. SANBI describes medium-to-strong flow over sandy bottoms in main river channels and sandy back-eddies near rapids; also present in open dams and lakes.',
    waterAndStability: 'Freshwater. Species-specific aquarium temperature, pH, GH, KH and TDS ranges were not available in the reviewed SANBI account.',
    flowOxygenSubstrate: 'Natural habitat suggests a riverine aquarium with sandy substrate, strong oxygenation and moderate-to-strong current, but the exact aquarium flow requirement needs direct husbandry evidence.',
    socialBehaviour: 'Schooling/group size, hierarchy and activity cycle not established in the reviewed source.',
    dietAndHealth: 'SANBI records aquatic invertebrates and grass seeds. Aquarium feeding regime, lifespan, disease and medication sensitivity require further research.',
    lifespanGrowthSourcing: 'SANBI notes geographically isolated populations and taxonomic uncertainty. Provenance and identification should be checked carefully; captive-bred availability and lifespan are not established.',
    breeding: 'SANBI reports breeding after summer rains. Spawning mode, maturity, eggs/young, parental care and fry diet remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only consider after adult size, group needs and aquarium water/flow requirements are verified. It is a river-channel species and should not be assumed suitable for a quiet-water community.' },
    southAfricaLegal: 'South African native-range species. Verify provincial collection, possession, transport and trade rules, and ensure exact catchment provenance. Do not encourage wild collection without permits.',
    unresolved: ['Adult size and tank footprint', 'Aquarium chemistry range', 'Group size and social behaviour', 'Lifespan and health profile', 'Detailed spawning and fry care', 'Current South African legal and conservation status'],
    sources: [{label:'SANBI Red List — Enteromius unitaeniatus',url:'https://speciesstatus.sanbi.org/taxa/detail/168/'}]
  },
  'puntigrus-tetrazona': {
    id: 'puntigrus-tetrazona', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Tiger barb, Puntigrus tetrazona (Bleeker, 1855); older combinations include Puntius tetrazona, Barbus tetrazona and Capoeta tetrazona. Aquarium-trade tiger barbs may include taxonomic confusion and heavily inbred ornamental strains.',
    adultSizeAndFootprint: 'Seriously Fish records 60 mm standard length and a minimum base of 80 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Probably endemic to central and southern Sumatra, Indonesia. Some Bornean records may be other congeners. Habitat is incompletely confirmed; forest streams and tributaries are suggested from related species.',
    waterAndStability: 'Aquarium reference: 20–26°C, pH 5.0–8.0, GH 1–20 dGH. Wild fish are recommended toward the acidic/soft end; KH/TDS and abrupt-swing tolerance need more evidence.',
    flowOxygenSubstrate: 'Decorated aquarium with floating/overhanging vegetation and driftwood roots/branches. Exact natural flow and substrate remain unconfirmed; maintain good filtration and oxygenation.',
    socialBehaviour: 'Gregarious with loose male hierarchies. Keep at least 8–10 to reduce pressure on other fish. Can be fin-nipping and boisterous, especially when kept in insufficient numbers or cramped conditions; avoid timid, slow, long-finned tankmates.',
    dietAndHealth: 'Likely omnivore taking aquatic invertebrates, plant matter and detritus. Feed quality prepared foods with regular Daphnia, Artemia and insect larvae. Monitor fin damage and stress; specific medication sensitivities and lifespan need research.',
    lifespanGrowthSourcing: 'Mostly commercially produced; wild specimens are rarely traded. Seriously Fish notes identity confusion and weak/deformed farmed fish from inbreeding. Ask for reputable captive-bred stock.',
    breeding: 'Egg-scattering free spawner with no parental care. Use a separate mature-water tank, dim lighting and egg-protective mesh/marbles or fine-leaved plants. Exact incubation and fry first foods remain to be documented.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can fit a robust, active community if kept in a sufficiently large group. Not suitable with slow, timid or long-finned species and may harass tankmates.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve aquarium-trade identity and strain health', 'Lifespan and growth', 'KH/TDS and swing tolerance', 'Specific disease/medication sensitivities', 'Incubation and fry first foods', 'South African import status'],
    sources: [{label:'Seriously Fish — Tiger barb',url:'https://www.seriouslyfish.com/species/puntigrus-tetrazona'}]
  },
  'betta-splendens': {
    id: 'betta-splendens', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Siamese fighting fish, Betta splendens Regan, 1910. The wild species is distinct from the many ornamental strains with altered colour and finnage; do not assume all trade fish represent wild-type biology.',
    adultSizeAndFootprint: 'Seriously Fish records 70 mm standard length and a minimum base of 45 × 30 cm (about 41 L at its example height) for a single male or pair. Tiny bowls/jars are not supported.',
    originAndHabitat: 'Native to central Thailand. Inhabits rice paddies, swamps, ditches, ponds and sluggish streams, often shaded by surface and marginal vegetation over mud, sand or leaf litter.',
    waterAndStability: 'Aquarium reference: 22–30°C, pH 6.0–8.0, GH 1–15 dGH. Natural waters can fluctuate seasonally, but captive fish still need stable, clean conditions. KH/TDS and swing thresholds need more research.',
    flowOxygenSubstrate: 'Use a planted, shaded aquarium with surface cover, floating plants, leaf litter and refuges. Avoid strong current; gentle sponge filtration is suitable. Keep the tank covered because bettas jump, but leave access to humid air above the surface for labyrinth breathing.',
    socialBehaviour: 'Adult males should be housed separately from other males. Best treated as a species-specific, carefully planned set-up rather than a standard community fish; individual temperament varies. Avoid fin-nipping or competitive tankmates.',
    dietAndHealth: 'Predominantly carnivorous, taking small aquatic invertebrates. Offer suitable high-quality betta pellets and varied small frozen/live foods. Lifespan, growth, common disease risks and medication sensitivities need a fuller evidence pass.',
    lifespanGrowthSourcing: 'Wild populations face habitat degradation and genetic contamination from introduced ornamental/other Betta forms. Trade fish are commonly selectively bred; distinguish wild conservation status from ornamental strain provenance.',
    breeding: 'Betta splendens is a bubble-nest builder; detailed courtship, maturity, conditioning, egg/fry timing and first-food requirements need a species-specific source pass before marking complete.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best kept alone or in a carefully evaluated individual set-up. Do not assume compatibility with other bettas or a generic community; long fins and individual aggression make tankmate selection highly specific.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and swing sensitivity', 'Species-specific disease/medication profile', 'Full breeding protocol and fry foods', 'Wild versus ornamental sourcing and conservation', 'South African import status'],
    sources: [{label:'Seriously Fish — Betta splendens',url:'https://www.seriouslyfish.com/species/betta-splendens'}]
  },
  'herotilapia-multispinosa': {
    id: 'herotilapia-multispinosa', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Rainbow cichlid, Herotilapia multispinosa (Günther, 1867). A relatively peaceful Central American cichlid compared with many larger regional cichlids.',
    adultSizeAndFootprint: 'Seriously Fish records up to 175 mm standard length and a minimum base of 90 × 38 cm, although its narrative notes aquarium specimens often around 10 cm. FishBase records 17 cm total length. Treat the larger figure as the conservative adult planning value until this discrepancy is resolved; adult mass is unknown.',
    originAndHabitat: 'Central America, especially eastern Honduras, Nicaragua and Costa Rica. Inhabits turbid lakes, swamps and marshes with soft muddy bottoms.',
    waterAndStability: 'Aquarium reference: 22–28°C, pH 7.0–8.0, GH 0–20 dGH. FishBase records 7–8 pH and 9–20 dH in nature. KH/TDS and swing sensitivity are not specified.',
    flowOxygenSubstrate: 'Sand substrate is recommended; natural habitat is muddy. Provide plants and cover, subdued lighting and slow-to-moderate flow.',
    socialBehaviour: 'Forms pairs and both sexes are territorial, particularly around spawning. Described as peaceful for a Central American cichlid, but pair territories still require space.',
    dietAndHealth: 'Feeds on detritus, algae and plant material in nature. In aquaria offer quality cichlid pellets with plant/algal content and varied frozen/live foods. Lifespan, growth rate and medication sensitivity need more research.',
    lifespanGrowthSourcing: 'FishBase lists the species as Least Concern (assessment dated 17 June 2019); this is not a substitute for checking current trade sourcing. Lifespan and captive-bred proportion are not verified.',
    breeding: 'Substrate spawner. Pair cleans a smooth rock/slate; female lays eggs and male fertilises them. Both parents fan eggs; hatch is reported in about two days and fry become free-swimming roughly a week later. Both parents provide care; first foods need further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a carefully selected community with robust peaceful fish of compatible size. Breeding pairs become territorial; small fish and delicate tankmates may be at risk.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve adult size SL/TL/narrative discrepancy', 'Adult mass and lifespan', 'KH/TDS and swing tolerance', 'Disease/medication sensitivity', 'Fry first foods and parental care duration', 'South African import status'],
    sources: [{label:'Seriously Fish — Rainbow cichlid',url:'https://www.seriouslyfish.com/species/herotilapia-multispinosa'},{label:'FishBase — Herotilapia multispinosa',url:'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Herotilapia&SpeciesName=multispinosa&print=&sps='}]
  },
  'anomalochromis-thomasi': {
    id: 'anomalochromis-thomasi', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'African butterfly cichlid, Anomalochromis thomasi (Boulenger, 1915), formerly Paratilapia thomasi. The genus is monotypic in the cited profile, though traded colour forms may represent unresolved diversity.',
    adultSizeAndFootprint: 'Seriously Fish records 80 mm standard length and a minimum base of 80 × 30 cm. FishBase records 50 mm standard length, a notable discrepancy requiring taxonomic/measurement review. Do not collapse the figures; plan conservatively and investigate.',
    originAndHabitat: 'Coastal rivers from Guinea to Liberia; occurs in shaded forest streams with overhanging vegetation and tannin-stained water.',
    waterAndStability: 'Aquarium reference: 23–27°C, pH 5.5–7.5, GH 1–15 dGH. FishBase records pH 6–8 and dH 5–12. KH/TDS and rapid-change tolerance remain unverified.',
    flowOxygenSubstrate: 'Provide flat rocks for spawning, roots, driftwood, clay-pot caves and cover. Plants are optional but useful; this species does not normally dig up substrate. Avoid vigorous flow and disruptive tankmates.',
    socialBehaviour: 'Peaceful and loosely gregarious; best maintained in a small group while young so pairs can form. Territorial when spawning. Males grow larger and females become rounder when carrying eggs.',
    dietAndHealth: 'Accepts quality cichlid pellets and varied live/frozen foods. Detailed natural feeding guild, lifespan, growth and medication sensitivity require more research.',
    lifespanGrowthSourcing: 'Wild origin is West African coastal rivers. Lifespan and trade sourcing are not established; verify the identity of colour/locality forms.',
    breeding: 'Substrate spawner. A bonded pair cleans a flat rock or broad leaf; female lays eggs and male fertilises. Both parents fan eggs; hatch is reported within about two days and fry become free-swimming after about a week. Raise young with suitable tiny live foods; exact first-food evidence remains to be added.',
    communitySuitability: { verdict: 'Yes', reason: 'A peaceful dwarf cichlid for a calm community with similarly small fish, Corydoras and small characins, provided spawning territories are respected. Avoid large or boisterous fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve 5 cm vs 8 cm standard-length discrepancy', 'Lifespan and growth', 'KH/TDS and swing tolerance', 'Natural diet and disease sensitivities', 'Exact fry first foods and parental care period', 'South African import status'],
    sources: [{label:'Seriously Fish — Anomalochromis thomasi',url:'https://www.seriouslyfish.com/species/anomalochromis-thomasi'},{label:'FishBase — Anomalochromis thomasi',url:'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=324&genusname=Anomalochromis&speciesname=thomasi'}]
  },
  'apistogramma-agassizii': {
    id: 'apistogramma-agassizii', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Agassiz’s dwarf cichlid, Apistogramma agassizii (Steindachner, 1875); former name Geophagus agassizii and synonym Apistogramma parva. Locality forms vary markedly; avoid mixing distinct forms when maintaining line identity.',
    adultSizeAndFootprint: 'Seriously Fish records males to 75 mm standard length and females to 50 mm standard length. A 60 × 30 cm base is cited for a single pair; larger groups need more space. Adult mass is not recorded.',
    originAndHabitat: 'Amazon/Solimões basin from the Ucayali in Peru to the Capim River in Brazil. Occupies slower tributaries and creeks with accumulated leaf litter.',
    waterAndStability: 'Aquarium reference: 22–29°C, GH 0–10 dGH. The profile lists pH 3–4 for some wild populations, while commercially produced fish are often more adaptable; this is not a universal target. KH/TDS and source-locality differences need careful assessment.',
    flowOxygenSubstrate: 'Soft sand, wood roots/branches, caves, dried leaf litter and shaded areas. Dim lighting and floating plants are useful. Keep flow gentle and avoid very large water changes; stability is important.',
    socialBehaviour: 'Males are larger, more colourful and have extended fins. Captive-raised fish are the better community choice; wild fish are better kept alone or with small dither fish and should not be mixed casually with other Apistogramma.',
    dietAndHealth: 'Carnivorous, feeding mainly on benthic invertebrates. Offer Artemia, Daphnia, chironomid larvae and suitable sinking prepared foods. Requires a mature, stable aquarium; detailed lifespan and medication sensitivity need more research.',
    lifespanGrowthSourcing: 'Wild locality forms are distinct in colour/pattern; trade includes captive-bred ornamental forms. Confirm origin and locality rather than assuming all A. agassizii have identical chemistry needs.',
    breeding: 'Cave-spawning dwarf cichlid; female provides primary egg and fry care while male defends territory. Exact maturity, clutch size, incubation and first foods should be completed from a species-specific breeding source before profile clearance.',
    communitySuitability: { verdict: 'Conditional', reason: 'Captive-raised fish may fit a peaceful community with suitable small tankmates. Wild fish and locality forms may need specialised soft/acidic water and should be maintained more conservatively.' },
    southAfricaLegal: legalPending,
    unresolved: ['Locality-specific chemistry ranges and KH/TDS', 'Lifespan/growth and adult mass', 'Disease and medication sensitivities', 'Exact spawning and fry-rearing figures', 'Captive-bred versus wild-caught sourcing', 'South African import status'],
    sources: [{label:'Seriously Fish — Apistogramma agassizii',url:'https://www.seriouslyfish.com/species/apistogramma-agassizii'}]
  },
  'pterophyllum-altum': {
    id: 'pterophyllum-altum', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Altum angelfish, Pterophyllum altum. Distinguish from P. scalare and P. leopoldi; trade misidentification and hybrids are possible.',
    adultSizeAndFootprint: 'Seriously Fish records up to 178 mm total length but does not provide a minimum aquarium base. The tall fin profile requires a genuinely tall aquarium and adequate swimming length; a precise footprint and adult mass remain unverified.',
    originAndHabitat: 'Native to Colombia and Venezuela in the upper Rio Negro and upper Orinoco tributaries, including the Inírida and Atabapo.',
    waterAndStability: 'Aquarium reference: 28–32°C, pH 4.8–6.2, GH 0–5 dGH. Requires very soft, acidic water and high, stable temperature. KH/TDS values and rapid-swing tolerance need explicit verification.',
    flowOxygenSubstrate: 'Densely planted, well-covered aquarium with floating plants, broad leaves and overhanging roots. Soft sand/fine gravel; slow flow to reflect quiet rivers. Maintain high water quality and oxygenation without strong current.',
    socialBehaviour: 'Peaceful with suitably large tankmates, but anything small enough to swallow is prey. A group of juveniles may be grown on to allow a pair to form; detailed adult group requirements need more evidence.',
    dietAndHealth: 'Wild-caught fish can be difficult to feed and may initially require live foods before transition to frozen/prepared foods. Seriously Fish notes sensitivity to nitrate accumulation and stress-related disease; detailed medication sensitivities need more evidence.',
    lifespanGrowthSourcing: 'Many traded specimens are wild-caught according to Seriously Fish. Confirm provenance and quarantine carefully. Lifespan and growth curve are not yet verified.',
    breeding: 'Captive breeding is difficult and very soft, acidic water is required. A group of about six juveniles may yield a pair. Pairs lay eggs on vertical surfaces and may consume spawns; parental care and fry-rearing details require further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful, larger fish that tolerate very warm, soft, acidic water. Small tetras, guppies and other swallowable fish are prey; this is a demanding specialist species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank height and footprint', 'Adult mass and lifespan', 'KH/TDS and stability thresholds', 'Complete social/group requirements', 'Detailed fry-rearing and first-food plan', 'Wild sourcing/conservation and South African import status'],
    sources: [{label:'Seriously Fish — Pterophyllum altum',url:'https://www.seriouslyfish.com/species/pterophyllum-altum'}]
  },

  'pleco-l009': createPlecoResearchDraft({
      "id": "pleco-l009",
      "identification": "Smoky Peckoltia — Peckoltia sp. L009, an undescribed loricariid from the Rio do Pará basin near Oeiras do Pará, Brazil. Some trade listings use Peckoltia arenaria, but that identification is not established; keep L009 distinct from L008 unless evidence supports synonymy.",
      "adultSizeAndFootprint": "Approximately 15 cm total length is reported. A 100 cm aquarium length is a published starting reference, not a universal minimum; provide a broad bottom area and several caves.",
      "originAndHabitat": "Rio do Pará basin near Oeiras do Pará, Pará, Brazil. Exact microhabitat and seasonal use are poorly documented.",
      "waterAndStability": "Published guidance: 25–29°C and pH 5.5–7.5. Species-specific GH/KH/TDS limits are not established; maintain stable, clean, oxygen-rich water, ammonia 0, nitrite 0 and low nitrate.",
      "flowOxygenSubstrate": "Good filtration and steady circulation with calmer resting areas. Use smooth sand or fine gravel, wood, rocks and multiple secure caves; keep the substrate clean.",
      "socialBehaviour": "Individual or small-group keeping is reported where enough shelters exist. Monitor cave and feeding-site competition; no species-specific schooling requirement is established.",
      "dietAndHealth": "Omnivorous bottom-forager. Offer complete sinking foods, suitable vegetables and appropriate frozen/live invertebrates. Do not rely on algae or leftovers as the staple.",
      "lifespanGrowthSourcing": "Captive lifespan and growth curve are unknown. Confirm L009 identity and locality; trade use of P. arenaria is not sufficient evidence.",
      "breeding": "Captive breeding is not confirmed in reviewed species-specific records. Courtship, spawning site, clutch, incubation and fry care remain unresolved.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Potentially suitable with peaceful fish using other zones if adult footprint, water quality and shelters are adequate. Monitor competition with other plecos and bottom-dwellers."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Formal species description and definitive identity.",
        "Adult size range and minimum footprint.",
        "GH/KH/TDS limits and lifespan/growth.",
        "Age-specific feeding schedules and measured portions.",
        "Captive breeding and fry details.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "Welsfans — Peckoltia sp. L009",
          "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=94"
        },
        {
          "label": "ScotCat — Peckoltia sp. L009",
          "url": "https://www.scotcat.com/loricariidae/peckoltia_sp_l009_3.htm"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Complete sinking omnivore foods, vegetables and appropriately sized frozen/live invertebrates.",
        "Feeding behaviour and method: Bottom-foraging omnivore; offer food near caves and sheltered areas, especially as lighting dims.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l011': createPlecoResearchDraft({
      "id": "pleco-l011",
      "identification": "Red-fin Thresher Pleco — Aphanotorulus emarginatus (Valenciennes, 1840). L011 (Rio Xingu), L035 (Rio Araguaia), L108 (Rio Napo) and L116 (Rio Trombetas) are recognised geographic forms; retain locality provenance. Do not add L131 without stronger evidence.",
      "adultSizeAndFootprint": "Up to about 40 cm standard length is reported; do not confuse SL with total length. A 120 × 45 cm base is described as barely adequate for one fish, not a comfortable universal minimum. Plan substantially larger for adults and multiple fish.",
      "originAndHabitat": "Amazon region of Brazil, Ecuador, Peru and Bolivia. The L-number forms have distinct river localities. Inhabits flowing, highly oxygenated water over sand, rocks and stones.",
      "waterAndStability": "Published temperature 25–29°C; pH about 6.0–7.5; one reference gives 5–10 dGH. KH/TDS consensus is limited. Maintain stable clean water, ammonia/nitrite 0 and low nitrate.",
      "flowOxygenSubstrate": "Strong circulation and high oxygenation; broad sandy bottom, smooth stones, shaded retreats and substantial filtration. Leave open floor and swimming space.",
      "socialBehaviour": "Surprisingly peaceful and relatively non-territorial, but smaller tankmates may be intimidated by its size. Group keeping only where footprint and filtration are adequate.",
      "dietAndHealth": "Omnivorous and generally unfussy; include vegetables, complete sinking foods and suitable frozen invertebrates. Inspect new imports for rounded abdomen and non-sunken eyes; emaciation is a recognised concern.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. Very large adult; confirm L-code and locality. South African legal status unverified.",
      "breeding": "Captive reproduction is unreported in the reviewed specialist account; do not infer cave spawning from other loricariids.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Adult size, flow and oxygen demands make this unsuitable for ordinary small community tanks. Smaller fish may be intimidated; only consider where adult footprint and filtration are adequate."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Captive lifespan/growth and adult footprint.",
        "GH/KH/TDS; portions and age-specific feeding.",
        "Captive breeding/fry.",
        "Whether L131 belongs; not added.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "Seriously Fish — Aphanotorulus emarginatus",
          "url": "https://www.seriouslyfish.com/species/aphanotorulus-emarginatus/"
        },
        {
          "label": "ScotCat — Aphanotorulus emarginatus",
          "url": "https://www.scotcat.com/loricariidae/aphanotorulus_emarginatus.htm"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Vegetable matter, complete sinking catfish foods and suitable frozen invertebrates.",
        "Feeding behaviour and method: Large bottom-forager; spread food over accessible sand/rock and avoid competition.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l014': createPlecoResearchDraft({
      "id": "pleco-l014",
      "identification": "Goldie Pleco — Scobinancistrus aureatus (Burgess, 1994). L014 is a historical trade identifier; Sunshine Pleco is an established alternative common name.",
      "adultSizeAndFootprint": "About 30 cm standard length is reported; aquarium references give 30–40 cm total length. Specialist adult tank guidance reaches 180–200 cm length. Smaller footprints are only suggested when it is the sole bottom-dweller, not as a universal minimum.",
      "originAndHabitat": "Endemic to Rio Xingu basin, Pará, Brazil, including Volta Grande and the mouth of Rio Iriri. Rocky substrate, stones, tree trunks and roots in flowing water. Brazilian recovery planning flags habitat impacts associated with Belo Monte.",
      "waterAndStability": "Published temperature 25–29°C; pH 5.8–7.2. GH/KH/TDS not established. Maintain warm, stable, oxygen-rich water; ammonia/nitrite 0 and nitrate low.",
      "flowOxygenSubstrate": "Strong reliable filtration and high oxygenation; current with sheltered resting zones, smooth sand/rounded gravel, stable rocks, wood and numerous caves. Avoid pump/filter failure.",
      "socialBehaviour": "Often peaceful with suitable tankmates, but adults can become territorial around caves and other bottom-dwellers. More active at dusk/night; multiple adults need separate shelters.",
      "dietAndHealth": "Predominantly carnivorous; natural diet includes snails and other animal prey. Offer sinking carnivore foods, insect larvae, shrimp, mussel and other frozen invertebrates. Vegetables are optional, not the dietary base.",
      "lifespanGrowthSourcing": "Captive lifespan/growth uncertain. Juvenile spots and orange fins become smaller/less vivid as adults mature. Brazilian national recovery plan assessed it as Vulnerable; this is not a global IUCN status.",
      "breeding": "Captive cave breeding with male brood care reported. One account reports around 150 eggs; treat as an observation, not guaranteed. Incubation/fry schedule unresolved.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Large size, high oxygen demand and territoriality require a spacious mature aquarium, multiple caves and feeding points. Avoid crowded bottom communities."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Captive lifespan/growth; adult TL range.",
        "GH/KH/TDS; juvenile/fry schedules and portions.",
        "Incubation and first fry foods.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Scobinancistrus aureatus",
          "url": "https://www.scotcat.com/factsheets/scobiancistrus_aureatus.htm"
        },
        {
          "label": "Fauna Tropica — L014",
          "url": "https://www.faunatropica.eu/animals/fish/loricariidae/scobinancistrus-aureatus-l14/"
        },
        {
          "label": "Brazilian Ministry of Environment — Xingu/Tapajós recovery plan",
          "url": "https://www.gov.br/mma/pt-br/composicao/sbc/dpes/planos-de-recuperacao-para-especies-aquaticas-ameacadas-de-extincao/plano_de_recuperacao_peixes_do_xingu_e_tapajos.pdf"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Sinking carnivore foods, snails, insect larvae, shrimp, mussel and other animal foods; vegetables only supplementary.",
        "Feeding behaviour and method: Bottom forager, often active at dusk/night; place food near sheltered rockwork.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l015': createPlecoResearchDraft({
      "id": "pleco-l015",
      "identification": "Candy Stripe Peckoltia — Peckoltia cf. vittata. Some references use P. vittata without qualification; retain cf. because aquarium-trade identity may vary. L015 is the trade code.",
      "adultSizeAndFootprint": "Approximately 12–14 cm total length. A 100 × 40 cm base is a planning reference for multiple specimens or a mixed bottom community, not a universal minimum.",
      "originAndHabitat": "Associated with lower Rio Xingu basin, Pará, Brazil; flowing, warm, oxygen-rich water. Trade/locality records vary, so retain specimen provenance.",
      "waterAndStability": "Published ranges overlap around 24–28°C and pH 5.5–7.5. GH/KH/TDS limits are not established; maintain stable, clean, oxygen-rich water.",
      "flowOxygenSubstrate": "Good circulation with sheltered resting areas; smooth substrate, wood, rocks, plants and secure caves. Keep feeding areas accessible and clean.",
      "socialBehaviour": "Generally peaceful but may defend caves and bottom territory. Not a schooling fish; group keeping needs several retreats and sufficient floor space.",
      "dietAndHealth": "Omnivorous; offer sinking foods, insect larvae, shrimp and other frozen foods, plus vegetable matter and biofilm. Not an algae-only cleaner.",
      "lifespanGrowthSourcing": "Captive lifespan unknown; commercial sources sometimes quote around eight years but this is not a verified study. South African legal status unverified.",
      "breeding": "Captive cave spawning and male brood care reported; one hobbyist account reports 10–50 eggs, not a guaranteed clutch. Incubation and first fry foods unresolved.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Generally suitable with peaceful community fish if warm oxygen-rich water and bottom feeding access are maintained. Manage cave and food competition."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Confirm species-level status of L015.",
        "Lifespan/growth; GH/KH/TDS.",
        "Feeding schedules/portions; incubation/fry foods.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "Catfish Codex — Peckoltia cf. vittata L015",
          "url": "https://catfishcodex.com/page-one/peckoltia/peckoltia-cf-vittata/"
        },
        {
          "label": "AquaInfo — Candy Striped Pleco L015",
          "url": "https://aquainfo.nl/en/article/peckoltia-vittata-candy-striped-pleco-l015/"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Complete sinking foods, insect larvae, shrimp and other frozen foods, plus some vegetable matter and biofilm.",
        "Feeding behaviour and method: Omnivorous bottom-forager; offer sinking foods near shelters and confirm access.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l016': createPlecoResearchDraft({
      "id": "pleco-l016",
      "identification": "Blue-spotted Pleco — Spectracanthicus punctatissimus (Steindachner, 1881). L016, L030 and L315 are associated with this species; Oligancistrus is treated as a synonym of Spectracanthicus. Keep distinct from L031 Parancistrus nudiventris, also traded as Peppermint Pleco.",
      "adultSizeAndFootprint": "FishBase reports 10.6 cm standard length; specialist aquarium references give around 15 cm total length. Plan around 12–15 cm TL with a long, well-oxygenated aquarium and secure retreats.",
      "originAndHabitat": "Rio Xingu basin around Altamira, Pará, Brazil; rocky flowing water with high oxygenation. L016/L030/L315 are treated as one species.",
      "waterAndStability": "Published temperature 26–30°C; pH 6.0–7.2. GH/KH/TDS not established. Maintain stable clean water and high oxygen; ammonia/nitrite 0 and nitrate low.",
      "flowOxygenSubstrate": "Strong current, reliable filtration, surface movement and smooth rock crevices with sheltered resting areas.",
      "socialBehaviour": "Small active bottom-dweller; provide separate retreats and monitor shelter competition. Males have broader heads and more developed odontodes behind gill covers and on pectoral spines.",
      "dietAndHealth": "Omnivorous; vegetable matter, complete sinking tablets/pellets and suitable frozen foods. Grazing on natural surfaces does not remove need for deliberate feeding.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. Do not confuse with L031 Peppermint Pleco. South African legal status unverified.",
      "breeding": "Captive breeding has been reported, but reliable species-specific courtship, egg, incubation and fry details were not established.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Can suit peaceful fish that tolerate warm, strongly oxygenated water. Provide enough caves and avoid overcrowding the bottom."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Lifespan/growth; long-term footprint; GH/KH/TDS.",
        "Feeding schedules/portions; exact breeding/fry protocol.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Spectracanthicus punctatissimus",
          "url": "https://www.scotcat.com/loricariidae/spectracanthicus_punctatissimus.htm"
        },
        {
          "label": "FishBase — Spectracanthicus punctatissimus",
          "url": "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=076&genusname=Spectracanthicus&speciesname=punctatissimus"
        },
        {
          "label": "Chamon & Rapp Py-Daniel (2014) — Spectracanthicus revision",
          "url": "https://www.scielo.br/j/ni/a/VggmyGcj3f9pF7NP6SzKQVk/?ilang=pt_BR&lang=en"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Vegetable matter, complete sinking catfish foods and suitable frozen foods in a varied omnivorous diet.",
        "Feeding behaviour and method: Grazes submerged surfaces; supplement periphyton with sinking foods.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l017': createPlecoResearchDraft({
      "id": "pleco-l017",
      "identification": "Wolverine Pleco — Hopliancistrus wolverine Oliveira et al., 2021. L017 was first used for a different Pseudancistrus fish now assigned L067, then reassigned to this species. Do not merge with L067 or automatically add LDA15.",
      "adultSizeAndFootprint": "Approximately 15 cm total length. Provide a long aquarium with broad bottom area, secure caves and strong circulation; no species-specific minimum volume established.",
      "originAndHabitat": "Middle Rio Xingu, Volta Grande and nearby Rio Iriri, Pará, Brazil; flowing oxygen-rich river habitat.",
      "waterAndStability": "Published temperature 26–30°C; pH 6.0–7.0. GH/KH/TDS unverified. Maintain warm stable water, good oxygenation and regular maintenance.",
      "flowOxygenSubstrate": "Noticeable current, high oxygenation, reliable filtration, smooth rocks, wood and secure shaded caves; retain calmer resting pockets.",
      "socialBehaviour": "Described as peaceful. Males have broader heads and more prominent bristles along snout edge. Provide multiple caves and monitor interactions.",
      "dietAndHealth": "Omnivorous; vegetables, complete sinking tablets and suitable live/frozen Cyclops, Daphnia and brine shrimp. Do not rely on algae alone.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown; formal description dates to 2021. Verify L017 identity due historical code reassignment. South African legal status unverified.",
      "breeding": "Species-specific captive breeding and fry details not established; do not infer a generic Hopliancistrus spawning protocol.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "May suit a selected community with warm oxygen-rich water, adequate caves and bottom space. Do not confuse with L067 Pseudancistrus asurini."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Lifespan/growth; footprint; GH/KH/TDS.",
        "Feeding schedules/portions; captive breeding/fry.",
        "LDA15 relation; South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Hopliancistrus wolverine",
          "url": "https://www.scotcat.com/loricariidae/hopliancistrus_wolverine.htm"
        },
        {
          "label": "Oliveira et al. (2021) — Hopliancistrus revision",
          "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0244894"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Vegetable matter, sinking tablets and suitable live/frozen Cyclops, Daphnia and brine shrimp.",
        "Feeding behaviour and method: Omnivorous bottom-forager; place food near sheltered rockwork and caves.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l019': createPlecoResearchDraft({
      "id": "pleco-l019",
      "identification": "Xingu Baryancistrus — Baryancistrus sp. L019, an undescribed trade identification from Rio Xingu near Altamira, Pará, Brazil. Keep separate from L003, L057 and L082; genus-level similarity is not proof of identity.",
      "adultSizeAndFootprint": "Approximately 30 cm total length is reported. Plan for a large adult with broad floor area, substantial filtration and multiple secure retreats.",
      "originAndHabitat": "Rio Xingu near Altamira, Pará, Brazil. Exact microhabitat and seasonal use are poorly documented.",
      "waterAndStability": "Published temperature 25–30°C; pH 6.0–7.2. GH/KH/TDS unknown. Maintain stable warm clean water, ammonia/nitrite 0 and low nitrate.",
      "flowOxygenSubstrate": "Strong filtration, high oxygenation and current with sheltered resting zones. Use smooth rocks, wood and secure caves; leave broad bottom area.",
      "socialBehaviour": "Adults can be highly territorial, especially toward conspecifics and other Baryancistrus. A single adult is lower risk unless caves and feeding stations are abundant.",
      "dietAndHealth": "Mainly vegetarian diet; plant-focused complete sinking foods, courgette and cucumber. Frozen bloodworm, insect larvae and prawn/shrimp foods are supplements, not the staple.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. Not recommended for inexperienced aquarists in specialist references due to size and territoriality. South African legal status unverified.",
      "breeding": "Species-specific captive breeding details are not established; do not infer cave spawning from other Baryancistrus.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Only suitable for a large mature aquarium with robust filtration and ample bottom space. Avoid small tanks and crowded pleco communities."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Formal description; adult size/footprint; GH/KH/TDS.",
        "Lifespan; feeding schedules/portions; breeding/fry.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Baryancistrus sp. L019",
          "url": "https://www.scotcat.com/loricariidae/baryancistrus_sp_l19.htm"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Plant-focused sinking foods, courgette, cucumber and other vegetables; animal foods only as supplements.",
        "Feeding behaviour and method: Vegetarian grazer/forager; place plant foods on the bottom during its active period.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l020': createPlecoResearchDraft({
      "id": "pleco-l020",
      "identification": "Polka-dot Pleco — Spectracanthicus zuanoni Chamon & Rapp Py-Daniel, 2014. L020 and L354 are associated trade identifiers.",
      "adultSizeAndFootprint": "Approximately 12–15 cm total length is reported; do not confuse SL and TL. Provide long footprint, multiple caves and open rock surfaces.",
      "originAndHabitat": "Rio Xingu basin near Altamira and Belo Monte, Pará, Brazil. Nocturnal/crepuscular; rocky backwaters and strong currents; adults shelter under boulders, juveniles beneath rocks.",
      "waterAndStability": "Published temperature 25–30°C; pH 6.0–7.2; one source gives hardness up to about 15 dH. KH/TDS unresolved. Maintain stable warm oxygen-rich water.",
      "flowOxygenSubstrate": "Strong oxygenation; brisk current plus calmer resting areas. Use stable rocks, boulders, wood and multiple crevices; maintain open rock surfaces for grazing.",
      "socialBehaviour": "Group keeping reported where each fish has a secure retreat. Shelter shortage can trigger fights and injuries. Mostly nocturnal and shelters by day.",
      "dietAndHealth": "Omnivorous grazer feeding on periphyton on rock surfaces. Offer aufwuchs-based foods, complete sinking foods and suitable supplementary animal foods; do not rely on algae alone.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. L020 and L354 are associated with the described species. South African legal status unverified.",
      "breeding": "Taxonomic paper does not provide a complete captive breeding protocol; courtship, spawning site, clutch, incubation and fry foods unresolved.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Potentially suitable with peaceful fish tolerant of warm oxygen-rich water if each specimen has a secure retreat. Avoid aggressive bottom-dwellers and crowded layouts."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Lifespan/growth; adult size/footprint; GH/KH/TDS.",
        "Feeding schedules/portions; captive breeding/fry.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "Chamon & Rapp Py-Daniel (2014) — Spectracanthicus revision",
          "url": "https://www.scielo.br/scielo.php?pid=S1679-62252014000100001&script=sci_arttext"
        },
        {
          "label": "Fishkeeper — Spectracanthicus zuanoni L020",
          "url": "https://www.fishkeeper.co.uk/fish/freshwater/catfish/polka-dot-plec-l020"
        },
        {
          "label": "AquaInfo — Spectracanthicus zuanoni L020",
          "url": "https://aquainfo.nl/en/article/spectracanthicus-zuanoni-l020/"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Periphyton/aufwuchs foods, complete sinking foods and suitable supplementary animal foods.",
        "Feeding behaviour and method: Nocturnal grazer; offer sinking foods after lights dim if needed.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l024': createPlecoResearchDraft({
      "id": "pleco-l024",
      "identification": "Red-fin Cactus Pleco — Pseudacanthicus pitanga Chamon, 2015. L024 is the established trade code; LDA118 is also used for this species in current species-reference material. Keep separate from L025 P. pirarara.",
      "adultSizeAndFootprint": "Specialist sources report around 35 cm; other records exceed 40 cm TL. Plan for 35–40+ cm. Adult aquarium recommendations range from 150 to 200 cm length.",
      "originAndHabitat": "Rio Tocantins basin, Pará, Brazil; deep, oxygen-rich water and rocky habitat. Local forms vary in red/orange fin colour; retain provenance.",
      "waterAndStability": "Published temperature 25–30°C; pH 6.0–7.5. GH/KH/TDS unknown. Maintain stable warm water, high oxygen, ammonia/nitrite 0 and low nitrate.",
      "flowOxygenSubstrate": "Strong filtration, high oxygenation and current; large footprint, secure caves, smooth rocks, shaded retreats and open swimming space. Secure heavy décor and use a lid.",
      "socialBehaviour": "Territorial toward its own kind and other large plecos, especially around caves. Often hides by day and forages after dark; single adult is lower risk.",
      "dietAndHealth": "Predominantly carnivorous; natural foods include fish carrion, crustaceans, worms and insect larvae. Offer sinking carnivore foods, shrimp, mussel, krill and Artemia; plants are supplementary.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. Heavily armoured with sharp odontodes; handle carefully. L024 can be confused with L025; confirm code and provenance. South African legal status unverified.",
      "breeding": "Species-specific captive breeding evidence is limited; do not invent cave spawning, clutch or fry details.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Only for a very large mature aquarium with heavy filtration and carefully planned bottom territories. Avoid cramped mixed-pleco setups."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Confirm adult maximum; long-term footprint; GH/KH/TDS.",
        "Lifespan/growth; feeding schedules/portions; breeding/fry.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Pseudacanthicus pitanga",
          "url": "https://www.scotcat.com/loricariidae/pseudacanthicus_pitanga.htm"
        },
        {
          "label": "Fauna Tropica — Pseudacanthicus pitanga L024",
          "url": "https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pitanga-l24/"
        },
        {
          "label": "Fishkeep — Pseudacanthicus pitanga and LDA118",
          "url": "https://fishkeep.ing/species/pseudacanthicus-pitanga/"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Carnivore sinking foods, shrimp, mussel, krill, Artemia and insect larvae; plant matter supplementary.",
        "Feeding behaviour and method: Mostly nocturnal/crepuscular; place food near retreats as lighting dims.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),

  'pleco-l025': createPlecoResearchDraft({
      "id": "pleco-l025",
      "identification": "Scarlet Cactus Pleco — Pseudacanthicus pirarara Chamon & Sousa, 2016. L025 is the established trade code; formally described from the Rio Xingu basin. Keep distinct from L024 P. pitanga.",
      "adultSizeAndFootprint": "More than 40 cm total length is reported; documented standard length about 31 cm. Specialist database recommends around 200 cm aquarium length. Plan for a very large adult and broad floor area.",
      "originAndHabitat": "Rio Xingu, Rio Iriri and Rio Bacajá basins, Pará, Brazil; fast-flowing water with rocky substrate and hiding places.",
      "waterAndStability": "Published temperature 26–30°C; pH about 5.0–7.0. GH/KH/TDS unknown. Maintain stable clean water, high oxygen, ammonia/nitrite 0 and low nitrate.",
      "flowOxygenSubstrate": "Powerful filtration, high oxygen and strong current with calmer shelters; stable rocks, large caves and open swimming space. Secure heavy décor and provide a lid.",
      "socialBehaviour": "Territorial toward other large bottom-dwellers and conspecifics. Individual keeping is lower risk; groups need very large systems and multiple caves.",
      "dietAndHealth": "Carnivorous; quality sinking carnivore foods, shrimp, krill, mussel, Artemia and insect larvae. Not an algae cleaner; remove leftovers promptly.",
      "lifespanGrowthSourcing": "Captive lifespan/growth unknown. Adult exceeds 40 cm TL in specialist sources. Confirm L025 code and Xingu/Iriri provenance. South African legal status unverified.",
      "breeding": "Captive breeding is reported in specialist databases, but species-specific courtship, clutch, incubation and fry protocol not established.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Only for very large mature aquaria with heavy filtration, high oxygen and separated bottom territories. Unsuitable for small or crowded pleco communities."
      },
      "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
      "unresolved": [
        "Lifespan/growth; definitive minimum footprint; GH/KH/TDS.",
        "Feeding schedules/portions; captive breeding/fry.",
        "South African legal status."
      ],
      "sources": [
        {
          "label": "ScotCat — Pseudacanthicus pirarara",
          "url": "https://www.scotcat.com/loricariidae/pseudacanthicus_pirarara.htm"
        },
        {
          "label": "Welsfans — Pseudacanthicus pirarara L025",
          "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=110"
        },
        {
          "label": "Fauna Tropica — Pseudacanthicus pirarara L025",
          "url": "https://www.faunatropica.eu/animals/fish/loricariidae/pseudacanthicus-pirarara-l25/"
        }
      ],
      "feedingNotes": [
        "Adult feeding frequency: A deliberate daily feed is a practical husbandry baseline; no species-specific frequency trial was found.",
        "Juvenile feeding frequency: Offer suitable food daily and monitor body condition and access; no separate validated juvenile schedule was found.",
        "Fry feeding frequency: Species-specific fry frequency and first foods are not established; do not copy a generic pleco schedule.",
        "Suitable food types: Carnivore sinking pellets/tablets, shrimp, krill, mussel, Artemia and insect larvae.",
        "Feeding behaviour and method: Carnivorous bottom-forager; offer sinking food near shelters, often after lights dim.",
        "Portion sizes: No measured species-specific portion is published; begin modestly and adjust to intake and body condition.",
        "Feeding access in community aquariums: Use multiple feeding points where other bottom-dwellers compete and confirm that each fish reaches the food.",
        "Leftover food and removal: Remove uneaten fresh or frozen food promptly, including food trapped in caves or rockwork.",
        "Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or failure to reach food.",
        "Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate, bloating or deteriorating water quality."
      ]
    }),
  'pleco-l026': createPlecoResearchDraft({
    id: "pleco-l026",
    identification: "Snowflake Pleco — Baryancistrus niveatus (Castelnau, 1855), L026. The L-number was initially applied to similar-looking forms before the identity was clarified. Keep this described species distinct from other Baryancistrus trade forms.",
    adultSizeAndFootprint: "About 30 cm total length is reported by specialist catfish references; FishBase records a maximum of 34 cm TL. Plan for a large adult with a long, broad bottom footprint; no single verified minimum volume is established.",
    originAndHabitat: "Brazil, principally the Tocantins and Araguaia systems; broader basin records include Xingu, Tapajós and Trombetas. Found in shallow, fast-flowing water over stony substrate.",
    waterAndStability: "Specialist care sources report approximately 25–29°C and pH 6.0–7.5. FishBase ecological records give cooler values, so treat aquarium temperature guidance as provisional and prioritise stable, well-oxygenated water. GH/KH/TDS targets are not sufficiently established.",
    flowOxygenSubstrate: "Provide strong filtration, high dissolved oxygen and substantial water movement, with stable rockwork and secure retreats. Use a broad, open bottom and avoid stagnant areas.",
    socialBehaviour: "Adults can be strongly territorial, particularly toward other Baryancistrus and similar bottom-dwellers. A single specimen is lower risk; multiple large loricariids need extensive separated territories.",
    dietAndHealth: "Primarily herbivorous/aufwuchs-grazing with a varied diet: quality vegetable-based sinking foods, courgette/cucumber and suitable supplementary frozen foods such as insect larvae or prawns. Do not rely on algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth rate are not established. Confirm the L026 identity and avoid substituting similar-looking Baryancistrus forms. IUCN assessment listed as Vulnerable in FishBase.",
    breeding: "No reliable species-specific captive breeding protocol was confirmed in the reviewed sources. Courtship, spawning site, clutch size, incubation and fry care remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "A large, territorial, high-oxygen fish; unsuitable for small aquariums or inexperienced keepers. Consider only in a large, mature, strongly filtered system with careful bottom-territory planning." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Reliable minimum tank footprint and volume.","Species-specific GH/KH/TDS and preferred temperature; published temperature sources differ.","Captive lifespan, growth curve and breeding/fry protocol.","Age-specific feeding schedules, measured portions and South African legal status."],
    sources: [{"label":"ScotCat — Baryancistrus niveatus","url":"https://www.scotcat.com/loricariidae/baryancistrus_niveatus.htm"},{"label":"FishBase — Baryancistrus niveatus","url":"https://www.fishbase.org/summary/50006"}],
    feedingNotes: ["Adult feeding frequency: A deliberate daily feed is a practical starting point; no species-specific feeding trial establishes an exact schedule.","Juvenile feeding frequency: Provide daily access to appropriately sized foods and adjust to growth and body condition; a separate validated schedule was not found.","Fry feeding frequency: Species-specific first foods and feeding frequency remain undocumented in the reviewed sources.","Suitable food types: Vegetable-based sinking foods, courgette, cucumber and supplementary frozen invertebrate foods such as insect larvae or prawn.","Feeding behaviour and method: Bottom-grazing loricariid; provide food that reaches the bottom and allow undisturbed grazing.","Portion sizes: No measured species-specific ration is published; offer modest portions and adjust to observed intake and body condition.","Feeding access in community aquariums: Territorial adults may defend feeding areas; use separated feeding points and confirm each fish eats.","Leftover food and removal: Remove uneaten fresh or frozen foods promptly and monitor waste load.","Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, poor growth or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, excess waste, bloating or deteriorating water quality."]
  }),
  'pleco-l032': createPlecoResearchDraft({
    id: "pleco-l032",
    identification: "Água Boa Bristlenose — Ancistrus aguaboensis Fisch-Muller, Mazzoni & Weber, 2001, L032. A formally described small Ancistrus from the upper Tocantins basin; it is not simply an unidentified trade Ancistrus.",
    adultSizeAndFootprint: "FishBase records a maximum of 6.7 cm standard length. Some aquarium hobby references report larger figures, so do not use those as a confirmed maximum without checking total-length versus standard-length measurements. No species-specific minimum footprint is firmly established.",
    originAndHabitat: "Known from the upper Rio Tocantins basin in Goiás, Brazil, including the Água Boa stream near Minaçu. The type locality is a small tributary with riffles over rock, gravel and sand.",
    waterAndStability: "Aquarium references commonly report about 25–28°C and pH around 6–7; GH values are inconsistent between sources. Maintain clean, stable, well-filtered water. Species-specific KH and TDS targets are not established.",
    flowOxygenSubstrate: "Provide good filtration, oxygenation and moderate current, with smooth gravel or sand, rockwork, wood and secure small caves. Retain calmer resting areas alongside circulation.",
    socialBehaviour: "Species-specific group-size evidence is limited. Use adequate shelter and monitor male territorial behaviour around caves; do not assume it requires a large shoal.",
    dietAndHealth: "Omnivorous grazer. Offer complete sinking foods, vegetable matter and suitable supplementary foods; provide soft wood as part of the grazing environment. Ensure food is available after lights dim if tankmates are active feeders.",
    lifespanGrowthSourcing: "Captive lifespan and growth rate are not established. FishBase lists the species as Least Concern (2018 assessment); aquarium trade specimens may be confused with other small Tocantins Ancistrus.",
    breeding: "ScotCat describes cave/crevice egg laying with the male guarding the clutch; fry attach within the cave until yolk absorption, then require appropriately tiny first foods. Exact clutch size and incubation duration remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "A small species, but exact water stability, oxygenation, shelter and feeding access still matter. Suitable only with peaceful tankmates and enough caves; confirm the identity rather than relying on a generic bristlenose label." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Conflict between scientific maximum standard length and larger hobby-reported sizes; verify measurement basis.","Reliable minimum tank dimensions, GH/KH/TDS and sex-specific size data.","Captive lifespan, detailed fry schedule and clutch/incubation figures.","South African legal status."],
    sources: [{"label":"FishBase — Ancistrus aguaboensis","url":"https://www.fishbase.se/summary/58428"},{"label":"ScotCat — Ancistrus aguaboensis","url":"https://www.scotcat.com/loricariidae/ancistrus_aguaboensis.htm"}],
    feedingNotes: ["Adult feeding frequency: A small daily feed is a practical baseline; adjust to body condition and the amount of natural grazing available.","Juvenile feeding frequency: Growing juveniles need daily access to small, nutritious foods; no species-specific schedule was confirmed.","Fry feeding frequency: After yolk absorption, provide tiny suitable foods; published species notes mention infusoria, vegetable matter, brine-shrimp nauplii or microworms, but do not establish a validated frequency.","Suitable food types: Complete sinking foods, vegetable matter, suitable small invertebrate foods and soft wood for grazing.","Feeding behaviour and method: Bottom-grazing and surface-browsing; provide food across accessible surfaces and at the bottom.","Portion sizes: No measured species-specific portion is available; use small portions and monitor body condition and water quality.","Feeding access in community aquariums: Ensure faster fish do not consume all food before the bristlenose reaches it; offer food near cover after lights dim if needed.","Leftover food and removal: Remove uneaten vegetables and prepared foods before they decay.","Signs of underfeeding: Thin abdomen, sunken eyes, reduced grazing, poor growth or persistent failure to access food.","Signs of overfeeding: Uneaten food, bloating, excess waste and deteriorating water quality."]
  }),
  'pleco-l039': createPlecoResearchDraft({
    id: "pleco-l039",
    identification: "Black-winged Guyana Pleco — Guyanancistrus niger (Norman, 1926), L039. Former combinations include Hemiancistrus niger, Lasiancistrus niger and Pseudancistrus niger; use the current Guyanancistrus placement.",
    adultSizeAndFootprint: "Around 20 cm is reported in specialist L-number references. A 120–150 cm aquarium length is a hobby reference, not a tested universal minimum; provide a substantial rocky bottom footprint.",
    originAndHabitat: "Oyapock/Oiapoque River on the French Guiana–Brazil border. The species occurs in flowing river habitats and is reported alongside other Guyanancistrus, but can be distinguished by body proportions and odontode characters.",
    waterAndStability: "Hobby references report approximately 24–28°C. Species-specific pH, GH, KH and TDS aquarium limits are not firmly established; maintain clean, oxygen-rich, stable water.",
    flowOxygenSubstrate: "Provide strong current, high oxygen, clean water and stable smooth rocks with crevices. Use robust filtration and leave sheltered resting zones.",
    socialBehaviour: "A river-dwelling loricariid; specific aquarium social-group requirements are poorly documented. Monitor territorial competition at feeding and shelter sites, especially with similar bottom-dwellers.",
    dietAndHealth: "The genus is associated with grazing biofilm on hard surfaces. Offer vegetable-based sinking foods and varied supplemental foods; do not rely on tank algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Verify L039 and the Oyapock provenance; it is distinct from the L041 Guyanancistrus brevispinis allocation.",
    breeding: "Species-specific captive breeding information was not confirmed. Spawning site, clutch, incubation and fry requirements remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "Requires strong current, high oxygen and clean water; unsuitable for a stagnant or lightly filtered aquarium. Compatibility with other bottom-dwellers must be assessed individually." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Exact adult size measurement and verified minimum footprint.","Species-specific temperature/pH/GH/KH/TDS tolerances.","Captive lifespan, breeding and fry care.","Detailed feeding schedule and South African legal status."],
    sources: [{"label":"L-Welse — Guyanancistrus niger L039","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/50"},{"label":"PLOS ONE — Guyanancistrus genus and species reassessment","url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0189789"}],
    feedingNotes: ["Adult feeding frequency: Daily access to suitable grazing and a deliberate supplementary feed is a cautious starting point; exact species-specific frequency is unknown.","Juvenile feeding frequency: Provide daily access to appropriately sized foods and monitor growth; no validated juvenile schedule was located.","Fry feeding frequency: Species-specific first foods and feeding frequency are unknown.","Suitable food types: Biofilm/aufwuchs, vegetable-based sinking foods and suitable supplementary foods; exact dietary proportions are not established.","Feeding behaviour and method: Grazes hard surfaces; provide clean rock surfaces and sinking food near sheltered current breaks.","Portion sizes: No species-specific measured portion is available; adjust to intake and body condition.","Feeding access in community aquariums: Provide multiple feeding surfaces and points so dominant fish cannot exclude it.","Leftover food and removal: Remove uneaten prepared or fresh food promptly.","Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, excess waste, bloating or worsening water quality."]
  }),
  'pleco-l041': createPlecoResearchDraft({
    id: "pleco-l041",
    identification: "Shortspined Wing Pleco — Guyanancistrus brevispinis (Heitmans, Nijssen & Isbrücker, 1983), L041. The L-number is associated with the described species; older combinations include Lasiancistrus brevispinis and Pseudancistrus brevispinis.",
    adultSizeAndFootprint: "Up to about 14.2 cm standard length is recorded. Allow a broad bottom area with fast-flowing, oxygen-rich water; a reliable universal aquarium minimum is not established.",
    originAndHabitat: "Atlantic-draining rivers of Suriname and French Guiana, extending toward the Oyapock border region. Inhabits clear streams and creeks with running water over rocky or sandy bottoms, often near rapids.",
    waterAndStability: "Field observations include roughly 23.7–28.4°C and pH 5.96–7.06 across sampled habitats. These are field observations, not a proven captive target range. Maintain clean, stable, highly oxygenated water.",
    flowOxygenSubstrate: "Needs strong current and high oxygen with smooth rock or sand, open flow paths and sheltered resting pockets. Avoid stagnant aquariums and abrasive substrate.",
    socialBehaviour: "Peaceful in the reviewed specialist account. Species-specific aquarium group size is not established; provide multiple grazing and shelter locations.",
    dietAndHealth: "Primarily grazes vegetable biofilm. Offer vegetable foods such as courgette, cucumber, spinach and lettuce plus complete vegetable sinking wafers. Maintain water quality as the fish needs high oxygen and clean conditions.",
    lifespanGrowthSourcing: "Captive lifespan and growth rate are unknown. The 2018 revision notes that the historical G. brevispinis complex includes geographically structured forms; do not collapse every population into a single unqualified identity without locality evidence.",
    breeding: "Species-specific aquarium breeding protocol was not confirmed. Courtship, spawning site, clutch and fry development remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "Peaceful but specialised for clean, fast-flowing, oxygen-rich water. Not suitable for low-flow or poorly oxygenated tanks; assess current and temperature compatibility carefully." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Minimum tank footprint and suitable flow rate.","Captive lifespan and detailed aquarium breeding/fry data.","Species-specific feeding frequency and portions.","South African legal status and locality identity of traded stock."],
    sources: [{"label":"PLOS ONE — Guyanancistrus brevispinis complex revision","url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0189789"},{"label":"ScotCat — Guyanancistrus brevispinis","url":"https://www.scotcat.com/loricariidae/guyanancistrus_brevispinis.htm"},{"label":"FishBase — Guyanancistrus brevispinis","url":"https://www.fishbase.org/summary/SpeciesSummary.php?id=48198&lang=English"}],
    feedingNotes: ["Adult feeding frequency: Provide daily access to grazing surfaces and a deliberate supplementary feed; no validated exact schedule was located.","Juvenile feeding frequency: Ensure juveniles can graze and reach small prepared foods daily; no species-specific frequency is established.","Fry feeding frequency: Species-specific first foods and feeding frequency remain unknown.","Suitable food types: Biofilm/aufwuchs, courgette, cucumber, spinach, lettuce and complete vegetable-based sinking wafers.","Feeding behaviour and method: Grazes algae and biofilm on rocks and bedrock, particularly in flowing water; supplement with sinking foods.","Portion sizes: No measured ration is published; adjust to observed consumption and body condition.","Feeding access in community aquariums: Provide several grazing surfaces and feeding points so the fish is not excluded by faster tankmates.","Leftover food and removal: Remove uneaten vegetables and wafers before decay.","Signs of underfeeding: Thin abdomen, reduced grazing, sunken eyes or poor growth.","Signs of overfeeding: Persistent leftovers, excess waste and deteriorating water quality."]
  }),
  'pleco-l043': createPlecoResearchDraft({
    id: "pleco-l043",
    identification: "Mana Bristlenose — Ancistrus sp. L043, an undescribed Ancistrus trade form associated with the Mana locality. Do not assign a formal species name without a diagnostic description.",
    adultSizeAndFootprint: "Approximately 12–13 cm is reported in a specialist Ancistrus database, but the source does not establish a sex-specific size difference. Provide a long enough footprint for a bottom-dwelling adult and caves; the published 80 cm tank length is a reference, not a universal minimum.",
    originAndHabitat: "Trade/locality association is the Mana region of French Guiana. Exact collection locality and natural microhabitat need confirmation for individual stock.",
    waterAndStability: "Aquarium reference values: 22–27°C and pH 5.0–7.5; conductivity below 450 μS/cm is listed by one specialist database. Treat these as provisional care references, not a full tolerance study. GH/KH/TDS targets are not established.",
    flowOxygenSubstrate: "Provide clean, well-filtered water, good oxygenation, moderate circulation, smooth substrate, wood and several secure caves. Retain quieter shelter areas.",
    socialBehaviour: "Species-specific social requirements are not established. As with other cave-using Ancistrus, monitor competition around caves and feeding sites; do not assume a large shoal is required.",
    dietAndHealth: "Omnivorous grazer. Provide complete sinking foods, vegetable matter, soft wood and suitable supplementary foods. Ensure adequate feeding access rather than relying on aquarium algae.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. L043 is an undescribed trade form; preserve locality and L-code with the record.",
    breeding: "The specialist database reports captive breeding, but a detailed species-specific clutch, incubation and fry protocol was not available in the reviewed record.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially manageable in a suitable freshwater aquarium, but identity is provisional and full water/space requirements are not established. Provide caves, wood and reliable feeding access." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Formal species identity and exact locality.","Minimum aquarium footprint, female/male size comparison and lifespan.","GH/KH/TDS, detailed feeding schedule and measured portions.","Detailed breeding/fry protocol and South African legal status."],
    sources: [{"label":"Ancistrus.at — Ancistrus sp. L043","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l043/"}],
    feedingNotes: ["Adult feeding frequency: A small daily feed is a practical starting point; adjust for grazing and body condition.","Juvenile feeding frequency: Provide daily access to small prepared foods and grazing surfaces; no species-specific schedule was found.","Fry feeding frequency: A validated L043 first-food and feeding-frequency protocol was not found.","Suitable food types: Complete sinking foods, vegetable matter, soft wood and suitable supplementary foods.","Feeding behaviour and method: Bottom and surface grazer; provide food near caves and across more than one surface.","Portion sizes: No measured species-specific ration is published; begin modestly and adjust to intake.","Feeding access in community aquariums: Offer food where the bristlenose can reach it without competing directly with fast midwater fish.","Leftover food and removal: Remove uneaten vegetables and prepared food promptly.","Signs of underfeeding: Thin abdomen, sunken eyes, reduced grazing or poor growth.","Signs of overfeeding: Leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l045': createPlecoResearchDraft({
    id: "pleco-l045",
    identification: "Cacao Bristlenose — Ancistrus sp. L045, an undescribed trade form identified by its brown base colour and numerous pale dots. Keep the L-code because a formal species-level identification is not established.",
    adultSizeAndFootprint: "Approximately 12–13 cm is reported by a specialist Ancistrus database. No reliable sex-specific size difference is established. Provide a suitable bottom footprint, wood and caves; an 80 cm aquarium length is a published reference only.",
    originAndHabitat: "Reported as a South American Ancistrus trade form; the reviewed specialist profile does not provide a sufficiently precise natural locality to state one confidently.",
    waterAndStability: "One specialist Ancistrus database reports 23–28°C and pH 5.5–7.5, with conductivity below 450 μS/cm. These are provisional aquarium references; GH/KH/TDS tolerances are not established.",
    flowOxygenSubstrate: "Provide clean, well-filtered and oxygenated water, moderate circulation, smooth substrate, wood and secure caves. Maintain both grazing surfaces and calm retreats.",
    socialBehaviour: "Species-specific social group size is unknown. Monitor cave competition and territorial behaviour, especially among adult males or similar bottom-dwellers.",
    dietAndHealth: "Omnivorous grazer. Offer complete sinking foods, vegetable matter, soft wood and suitable supplementary foods; do not rely on algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Preserve the L045 trade identity until the species can be confirmed from reliable diagnostic evidence.",
    breeding: "Captive breeding is rated as possible in the specialist database, but detailed species-specific breeding observations were not supplied; clutch, incubation and fry care remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "A moderate-sized bristlenose-type fish, but the formal identity and several husbandry limits remain uncertain. Use a stable, filtered freshwater aquarium with caves and reliable food access." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Formal taxonomic identity and precise wild locality.","Verified adult size range, minimum footprint and lifespan.","GH/KH/TDS, feeding schedule/portions and detailed breeding/fry protocol.","South African legal status."],
    sources: [{"label":"Ancistrus.at — Ancistrus sp. L045","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l045/"}],
    feedingNotes: ["Adult feeding frequency: A small daily feed is a practical starting point; adjust to grazing availability and body condition.","Juvenile feeding frequency: Provide daily access to suitably small foods and grazing surfaces; a validated L045 schedule is unavailable.","Fry feeding frequency: Species-specific first foods and frequency are not established in the reviewed source.","Suitable food types: Complete sinking foods, vegetable matter, soft wood and suitable supplementary foods.","Feeding behaviour and method: Bottom and surface grazer; place sinking food near shelters and grazing surfaces.","Portion sizes: No measured species-specific portion is published; adjust modestly to consumption and body condition.","Feeding access in community aquariums: Provide a quiet feeding location and check that other bottom-dwellers do not monopolise food.","Leftover food and removal: Remove uneaten vegetables and sinking foods before they decay.","Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or worsening water quality."]
  }),
  'pleco-l050': createPlecoResearchDraft({
    id: "pleco-l050",
    identification: "Spotted Cochliodon Pleco — Hypostomus cf. cochliodon, L050. This remains a provisional identification within the H. cochliodon group, not a confirmed H. cochliodon species record.",
    adultSizeAndFootprint: "Seriously Fish reports approximately 230 mm standard length. Provide a large footprint; a 120 × 45 cm base is a published starting reference, not a guarantee of adequacy for every adult.",
    originAndHabitat: "Exact distribution is unresolved. L050 is associated with the Tocantins system in specialist L-number references; likely habitat includes flowing water and driftwood, but exact collection sites need confirmation.",
    waterAndStability: "Seriously Fish reports 21–24°C, pH 6.3–7.2 and hardness 5–18 dGH. ScotCat reports a warmer temperature range (25–29°C), so sources conflict; do not present one narrow temperature target as settled. Maintain stable, well-oxygenated water.",
    flowOxygenSubstrate: "Provide a large sandy bottom, substantial soft driftwood for grazing, strong filtration, good oxygenation and water movement. Use dimmer areas and robust shelter; plants may be disturbed or eaten.",
    socialBehaviour: "Sources describe the species as relatively non-territorial with other peaceful loricariids, while adult Hypostomus still require ample space. Monitor feeding competition and bioload.",
    dietAndHealth: "Wood-associated grazer with spoon-shaped teeth. Provide suitable soft driftwood, vegetable matter and complete sinking foods; insect larvae can be offered as supplementary food. It produces substantial waste, so filtration and maintenance must match adult size.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Keep the cf. identification and L050 code; do not confuse it with the more widely described H. cochliodon.",
    breeding: "Captive breeding details were not confirmed in the reviewed species-specific sources. Spawning site, clutch, incubation and fry care remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "A large, high-bioload wood-grazing pleco. It needs a large footprint, substantial wood, strong filtration and oxygenation; unsuitable for small community tanks." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Conflicting published temperature recommendations (21–24°C vs 25–29°C).","Exact locality, definitive identification and adult maximum total length.","Lifespan, breeding/fry details and age-specific feeding schedules/portions.","South African legal status."],
    sources: [{"label":"Seriously Fish — Hypostomus cf. cochliodon L050","url":"https://www.seriouslyfish.com/species/hypostomus-cf-cochliodon"},{"label":"ScotCat — Hypostomus sp. L050","url":"https://www.scotcat.com/loricariidae/hypostomus_sp_l50.htm"}],
    feedingNotes: ["Adult feeding frequency: Provide daily access to wood and a deliberate supplementary feed; adjust to intake and body condition.","Juvenile feeding frequency: Growing juveniles need daily access to appropriately sized foods and wood grazing; no validated L050 schedule was located.","Fry feeding frequency: Species-specific first foods and feeding frequency remain unknown.","Suitable food types: Soft driftwood, vegetable foods, complete sinking foods and occasional suitable insect larvae.","Feeding behaviour and method: Grazes wood and other surfaces with spoon-shaped teeth; provide soft wood continuously and sinking foods.","Portion sizes: No measured species-specific ration is published; adjust to consumption and body condition.","Feeding access in community aquariums: Large fish may dominate feeding areas; use multiple feeding points and confirm food intake.","Leftover food and removal: Remove uneaten fresh/frozen foods and decaying vegetables; maintain strong waste export.","Signs of underfeeding: Thin abdomen, sunken eyes, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, excess waste, rising nitrate or bloating."]
  }),
  'pleco-l052': createPlecoResearchDraft({
    id: "pleco-l052",
    identification: "Atabapo Butterfly Pleco — L052, an Orinoco/Atabapo locality form. Trade literature variously calls it *Dekeyseria* sp., *Zonancistrus* sp. or *Peckoltia* sp.; a 2026 Seriously Fish revision includes L052 within *Dekeyseria picta*, while specialist hobby accounts continue to distinguish the locality forms. Keep L052 and its locality provenance explicit; do not merge the catalogue row until the identity conflict is resolved.",
    adultSizeAndFootprint: "Up to about 14 cm total length is reported by Catfish Codex. A separate 15 cm estimate appears in trade references. These are total-length figures, not standard length; no reliable sex-specific size difference is established.",
    originAndHabitat: "Rio Atabapo and upper Orinoco drainage, Venezuela/Colombia. Preserve the L052 locality label; do not substitute the Rio Negro locality associated with L168.",
    waterAndStability: "A blackwater-associated fish. Specialist trade sources advise soft, low-mineral water and low nitrate, but reliable species-specific GH/KH/TDS limits are not consistently documented. Do not treat a single shop parameter set as a validated tolerance range; prioritise stable, clean, well-oxygenated water.",
    flowOxygenSubstrate: "Provide strong filtration, good oxygenation and noticeable water movement with driftwood, roots, smooth rock and sheltered retreats. Maintain calmer pockets behind hardscape while avoiding stagnant zones.",
    socialBehaviour: "Specific social requirements are not firmly established. Males develop longer odontodes on pectoral fins and cheeks. Monitor cave and feeding-site competition; do not impose a group minimum based on a single trade account.",
    dietAndHealth: "Primarily vegetarian grazer/aufwuchs feeder. Offer vegetable-based sinking foods, algae/spirulina wafers, blanched vegetables and occasional small live/frozen invertebrates. Do not rely on aquarium algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established in the reviewed species-specific sources. Preserve the L-number and locality provenance; do not infer a formal species identity from trade labels.",
    breeding: "Specialist sources report possible aquarium breeding in well-filtered, oxygen-rich, low-nitrate soft water, but detailed L052-specific clutch, incubation and fry protocol is not robustly documented. Treat cave spawning and parental care as plausible loricariid guidance only unless directly observed for the stock.",
    communitySuitability: { verdict: "Conditional", reason: "A small-to-medium blackwater loricariid that still needs stable soft water, high oxygen, strong filtration and suitable bottom shelter. Identity and precise chemistry limits remain unsettled; confirm the locality form before mixing it with L168." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Whether L052 is conspecific with L168 or a distinct locality form; published sources conflict.","Precise species-specific temperature, pH, GH/KH/TDS tolerance and minimum footprint.","Verified adult size range and captive lifespan.","Validated age-specific feeding schedule, measured portions and L052-specific fry protocol.","Current South African import and possession status."],
    sources: [{"label":"Catfish Codex — Dekeyseria sp. L52","url":"https://catfishcodex.com/page-one/dekeyseria/dekeyseria-sp-l52/"},{"label":"Seriously Fish — Dekeyseria picta (2026 revision)","url":"https://www.seriouslyfish.com/species/dekeyseria-picta/"},{"label":"AquaInfo — L-number identity and multiple-number explanation","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
    feedingNotes: ["Adult feeding frequency: Provide daily access to suitable grazing and a measured supplementary feed; exact L052-specific frequency is not established.","Juvenile feeding frequency: Ensure juveniles can graze and reach small prepared foods daily; no validated L052 schedule was located.","Fry feeding frequency: No reliable L052-specific first-food and frequency schedule was confirmed.","Suitable food types: Vegetable-based sinking foods, algae/spirulina wafers, blanched vegetables and occasional small live or frozen invertebrates.","Feeding behaviour and method: Grazes surfaces and accepts sinking prepared foods; distribute food near sheltered grazing areas.","Portion sizes: No measured species-specific ration is published; begin with modest portions and adjust to intake and body condition.","Feeding access in community aquariums: Provide more than one feeding point and confirm the pleco is not excluded by faster bottom-dwellers.","Leftover food and removal: Remove uneaten vegetables and prepared foods promptly, especially in soft-water systems where water quality must remain high.","Signs of underfeeding: Progressive thinning, hollow abdomen, sunken eyes, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or rising nitrate."]
  }),
  'pleco-l168': createPlecoResearchDraft({
    id: "pleco-l168",
    identification: "Rio Negro Butterfly Pleco — *Dekeyseria picta* (Kner, 1854), L168; often listed historically as *Dekeyseria brachyura*. Seriously Fish's 2026 revision treats L052 from the Orinoco as the same species, while Catfish Codex continues to distinguish L168 as the higher-contrast Rio Negro locality form. Retain L168 locality provenance and do not collapse the separate catalogue entry until the project resolves how it wants to display locality forms.",
    adultSizeAndFootprint: "Up to about 14 cm standard length is reported by Seriously Fish; Catfish Codex gives about 14 cm total length. These measurements are not directly interchangeable. No reliable sex-specific size difference is established.",
    originAndHabitat: "Rio Negro, Brazil. Occurs in flowing blackwater streams and tributaries with tannin-stained water. Keep this Rio Negro locality distinct in the record from L052's Orinoco/Atabapo provenance.",
    waterAndStability: "Seriously Fish reports 25–28°C, pH 5.6–7.0 and hardness 2–12 dGH. These are aquarium-care recommendations rather than a complete physiological tolerance study. KH/TDS targets are not established. Maintain stable, well-oxygenated water.",
    flowOxygenSubstrate: "Needs strong oxygenation and substantial water movement. Provide driftwood roots and branches, smooth rocks, cover and sheltered resting spaces; avoid cool or poorly oxygenated conditions.",
    socialBehaviour: "Reported as suitable for a peaceful community where tankmates share similar water and flow needs. Mature males develop longer odontodes along the nose and pectoral spines. Specific group-size requirements are not established.",
    dietAndHealth: "Primarily vegetarian. Use fresh vegetables, algae/spirulina wafers and vegetable-based sinking foods; small live or frozen foods such as bloodworm or daphnia may be offered as supplements. Ensure all individuals receive food.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established in the reviewed species-specific sources. Preserve the L-number and locality provenance; do not infer a formal species identity from trade labels.",
    breeding: "Captive breeding is reported but not common. Seriously Fish describes cave spawning in soft, acidic water, with the male tending and fanning eggs; hatching is reported after about 7–10 days. Fry use their yolk quickly and then need constant access to suitable foods and careful water quality. Treat the schedule as a reported species profile, not a guaranteed timetable for every clutch.",
    communitySuitability: { verdict: "Conditional", reason: "A moderate-sized flowing-blackwater pleco requiring high oxygen, strong movement, cover and stable warm water. A peaceful community may work where water needs match, but floor space and feeding access must be considered." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["L052/L168 taxonomic relationship remains disputed across current specialist sources.","Minimum tank volume/footprint beyond the cited 120 × 30 cm base reference.","KH/TDS tolerances, lifespan and validated growth curve.","Fry first-food type, exact feeding frequency and measured portion sizes.","Current South African import and possession status."],
    sources: [{"label":"Seriously Fish — Dekeyseria picta, revised 2026","url":"https://www.seriouslyfish.com/species/dekeyseria-picta/"},{"label":"Catfish Codex — Dekeyseria picta L168","url":"https://catfishcodex.com/page-one/dekeyseria/dekeyseria-picta/"},{"label":"AquaInfo — L-number identity and multiple-number explanation","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
    feedingNotes: ["Adult feeding frequency: Provide daily access to grazing surfaces and a deliberate supplementary feed; no controlled species-specific frequency study is available.","Juvenile feeding frequency: Growing juveniles need daily access to suitably sized vegetable and prepared foods; no validated L168-specific schedule was located.","Fry feeding frequency: After yolk absorption, the reported profile advises constant access to suitable foods; exact first-food and feeding-frequency trials are unavailable.","Suitable food types: Blanched vegetables, algae/spirulina wafers, vegetable-based sinking foods and occasional small live/frozen invertebrates.","Feeding behaviour and method: Primarily grazes surfaces and accepts prepared sinking foods; provide food where it can feed without disturbance.","Portion sizes: No measured species-specific ration is published; offer modest portions and adjust to consumption and body condition.","Feeding access in community aquariums: Provide several grazing and feeding points and check that tankmates do not monopolise food.","Leftover food and removal: Remove uneaten vegetables and prepared foods promptly to protect water quality.","Signs of underfeeding: Thin abdomen, sunken eyes, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l053': createPlecoResearchDraft({
    id: "pleco-l053",
    identification: "Araguari Whiptail — L053, an undescribed loricariid from the Rio Araguari, Amapá, Brazil. Identification is unsettled at genus level: sources variously use *Harttia* sp. and *Cteniloricaria* sp.; the latter has also been treated as a synonym of *Harttia*. One list suggests a possible relationship to L040, but L040 is associated with the Oyapock system and the equivalence is not sufficiently established. Keep L053 separate from L040 and retain the Rio Araguari locality.",
    adultSizeAndFootprint: "Published estimates are approximately 30–35 cm total length. A specialist L-number profile recommends an aquarium at least 150 cm long. This is a large, long-bodied whiptail; provide a broad, unobstructed bottom area and strong current rather than relying on volume alone. No reliable sex-specific size difference is established.",
    originAndHabitat: "Rio Araguari near Ferreira Gomes, Amapá, Brazil. A freshwater loricariid from a river system where strong flow and high oxygen availability are important husbandry considerations. Precise microhabitat and seasonal ecology are not documented in the accessible species-specific references.",
    waterAndStability: "A specialist profile gives 25–28°C. Species-specific pH, GH, KH and TDS limits are not established. Maintain stable, clean water with high dissolved oxygen; do not infer a broad chemistry tolerance from the absence of published limits.",
    flowOxygenSubstrate: "High oxygen demand and strong water movement are specifically emphasised in the specialist L053 account. Use powerful, reliable filtration and circulation, with smooth stones and secure shelters; preserve open flow lanes and avoid stagnant areas. Choose a substrate that will not abrade the underside.",
    socialBehaviour: "Reliable L053-specific group-size and territoriality information is limited. Do not assume it needs a large shoal or is automatically peaceful with other bottom-dwellers. Provide multiple resting and feeding areas and observe competition.",
    dietAndHealth: "Species-specific diet data are limited. Do not label it an algae-only fish or assume it requires wood as food. Offer a varied, sinking loricariid diet while monitoring actual acceptance and body condition; refine the diet when direct species-level feeding evidence is available.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Araguari provenance; do not infer a species name from trade labels.",
    breeding: "No reliable L053-specific aquarium spawning protocol, clutch size, incubation period, parental-care description or fry-rearing schedule was confirmed. Do not copy breeding details from other Harttia or Cteniloricaria species.",
    communitySuitability: { verdict: "Conditional", reason: "A large, high-oxygen, strong-current whiptail needing a long aquarium (published recommendation at least 150 cm). Its exact genus assignment and detailed diet/social requirements remain uncertain; it is not a small community pleco." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Genus assignment: Harttia versus Cteniloricaria; the synonymy is treated differently by sources.","Whether L053 is related or synonymous with L040; evidence is insufficient to merge.","Species-specific pH, GH, KH, TDS and nitrate guidance.","Diet composition, social/group requirements, lifespan and growth rate.","Detailed breeding and fry protocol; South African legal status."],
    sources: [{"label":"L-Welse — Cteniloricaria sp. L053 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/65/cat/49"},{"label":"Welse.net — L-number list 1–100","url":"https://www.welse.net/seiten/l_nummern_liste1bis100.htm"},{"label":"AquaInfo — L-numbers and LDA-numbers (updated 2026)","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"L-Welse — L-number overview","url":"https://l-welse.com/index.php?page=l1"}],
    feedingNotes: ["Adult feeding frequency: A reliable L053-specific feeding schedule has not been published; provide regular access to suitable sinking foods and monitor intake.","Juvenile feeding frequency: No L053-specific juvenile schedule was confirmed; ensure growing fish can access food without competition.","Fry feeding frequency: No L053-specific fry diet or feeding frequency was confirmed.","Suitable food types: Species-specific diet is insufficiently documented; use a varied sinking loricariid diet as provisional husbandry, not a proven L053 formula.","Feeding behaviour and method: Observe whether the fish grazes surfaces or takes prepared foods; do not assume a feeding mode from genus alone.","Portion sizes: No measured L053 ration is available; offer modest portions and adjust to observed intake and condition.","Feeding access in community aquariums: Provide more than one feeding point and check that the long-bodied fish can feed without being displaced.","Leftover food and removal: Remove uneaten food promptly and maintain high water quality and oxygenation.","Signs of underfeeding: Loss of body condition, reduced activity or failure to maintain weight; establish a baseline for the individual fish.","Signs of overfeeding: Persistent leftovers, excess waste, bloating or deterioration in water quality."]
  }),
  'pleco-l054': createPlecoResearchDraft({
    id: "pleco-l054",
    identification: "Rio Araguari Hypostomus — L054, an undescribed *Hypostomus* loricariid from the Rio Araguari near Ferreira Gomes, Amapá, Brazil. No defensible species-level identification was found; retain *Hypostomus* sp. and do not assign it to a named species based on appearance alone.",
    adultSizeAndFootprint: "Specialist L-number records report an adult size greater than 30 cm and recommend an aquarium at least 150 cm long. Treat the size as a lower-bound estimate, not a precise maximum; provide a broad floor area and substantial filtration. No reliable sex-specific size difference is established.",
    originAndHabitat: "Rio Araguari near Ferreira Gomes, Amapá, Brazil. Detailed microhabitat and seasonal habitat use have not been established in the reviewed species-specific sources.",
    waterAndStability: "Published specialist guidance gives 25–29°C. Species-specific pH, GH, KH and TDS ranges are not established. Maintain stable, well-filtered, oxygenated water with ammonia and nitrite at zero and nitrate controlled.",
    flowOxygenSubstrate: "Provide strong filtration appropriate for a potentially large, high-waste fish, with steady circulation and sheltered resting areas. Use a robust hardscape and smooth substrate; leave adequate floor space for adult movement.",
    socialBehaviour: "Species-specific temperament and group-size data are not established. Do not assume that general *Hypostomus* behaviour applies to this undescribed form. Watch for competition around shelters and feeding sites.",
    dietAndHealth: "The L054-specific diet is not established in the accessible references. Do not assume it has the same feeding ecology as every other *Hypostomus*. Offer a varied sinking diet provisionally and observe feeding response and body condition.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Araguari provenance; do not infer a species name from trade labels.",
    breeding: "No reliable L054-specific aquarium breeding information was found. Spawning site, clutch size, incubation, parental care and fry diet remain unknown.",
    communitySuitability: { verdict: "Conditional", reason: "A potentially very large Hypostomus with a published size above 30 cm and 150 cm aquarium recommendation. Detailed behaviour and diet remain poorly documented; plan for adult size rather than juvenile appearance." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Maximum adult size and whether published length is total or standard length.","Species-level identification and precise habitat preferences.","pH, GH, KH, TDS, oxygen and flow tolerances beyond the published temperature guide.","Diet, temperament, group requirements, lifespan and breeding protocol.","South African legal status."],
    sources: [{"label":"Welsfans — Hypostomus L-number database","url":"https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/"},{"label":"AquaInfo — L-numbers and LDA-numbers (updated 2026)","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"Welse.net — L-number list 1–100","url":"https://www.welse.net/seiten/l_nummern_liste1bis100.htm"}],
    feedingNotes: ["Adult feeding frequency: No L054-specific frequency has been confirmed; provide regular access to suitable sinking foods and monitor consumption.","Juvenile feeding frequency: No L054-specific juvenile schedule was found; growing fish need reliable access to food without competition.","Fry feeding frequency: No L054 fry diet or feeding frequency was documented.","Suitable food types: Species-specific diet remains unknown; use a varied sinking loricariid diet provisionally and adjust to observed feeding response.","Feeding behaviour and method: Observe whether the fish grazes, sifts or takes prepared foods; do not infer its exact feeding mode from the genus alone.","Portion sizes: No measured ration is available; start with modest portions and adjust to body condition and waste production.","Feeding access in community aquariums: Use multiple feeding locations and check that the large fish is not excluded by other bottom-dwellers.","Leftover food and removal: Remove uneaten food promptly; large adult loricariids can contribute substantial waste.","Signs of underfeeding: Loss of body condition, reduced activity or failure to maintain weight.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l055': createPlecoResearchDraft({
    id: "pleco-l055",
    identification: "Araguari Peckoltia — L055, an undescribed *Peckoltia* from the Rio Araguari, Amapá, Brazil. Specialist records identify the L-number as *Peckoltia* sp.; older material sometimes marks the genus with a question mark. Keep the genus-level identification and L-code rather than assigning a named species.",
    adultSizeAndFootprint: "Approximately 15 cm total length is reported by the specialist database; older aquarium references give 12–15 cm. A 100 cm aquarium length is the published starting recommendation. No reliable sex-specific size difference is established; stronger odontode development in adult males is reported as a sexing feature, not evidence of a different adult length.",
    originAndHabitat: "Rio Araguari, Amapá, Brazil. Some aquarium records also mention the Rio Oiapoque, but the specialist L-number database associates the L055 entry with Rio Araguari. Preserve the core L055 provenance and note the broader locality report rather than expanding the range as settled fact.",
    waterAndStability: "Published care guidance: 25–29°C and pH 5.5–7.5. GH, KH and TDS limits are not established. Maintain stable, clean, oxygenated water and avoid rapid parameter changes.",
    flowOxygenSubstrate: "Provide reliable filtration, good oxygenation and moderate-to-strong circulation with calmer resting spaces. Supply smooth wood, rockwork and secure caves; keep the substrate clean.",
    socialBehaviour: "Specialist aquarium records describe L055 as peaceful and suitable for a community aquarium, with small-group keeping recommended while individual keeping is also possible. Provide several caves and feeding locations to reduce competition. Adult males develop more pronounced odontodes.",
    dietAndHealth: "A specialist database classifies L055 as omnivorous. Provide a varied sinking diet with vegetable matter and suitable animal-protein foods rather than treating it as exclusively herbivorous. Exact species-specific proportions are not documented.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Araguari provenance; do not infer a species name from trade labels.",
    breeding: "A reliable L055-specific breeding protocol was not confirmed. Cave use is reported at genus level for Peckoltia, but clutch size, incubation, male care and fry-rearing details for L055 remain unverified.",
    communitySuitability: { verdict: "Conditional", reason: "A moderate-sized, reportedly peaceful Peckoltia with published care values and a 100 cm aquarium recommendation. Community suitability still depends on cave availability, bottom-space competition and compatible water needs." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Whether the Rio Oiapoque records refer to the same L055 population or a separate locality record.","Precise GH, KH, TDS and nitrate guidance.","Measured diet proportions, lifespan and growth rate.","L055-specific spawning, egg incubation and fry-rearing details.","South African legal status."],
    sources: [{"label":"Welsfans — Peckoltia sp. L055 profile","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=142"},{"label":"L-Welse — Peckoltia sp. L055 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/67"},{"label":"AquaInfo — L-numbers and LDA-numbers (updated 2026)","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
    feedingNotes: ["Adult feeding frequency: Provide regular daily access to a varied sinking diet; an exact L055-specific schedule has not been published.","Juvenile feeding frequency: Ensure juveniles can reach suitable small sinking foods daily; a validated L055 juvenile schedule is unavailable.","Fry feeding frequency: No L055-specific fry feeding schedule or first-food protocol was confirmed.","Suitable food types: Varied sinking foods with vegetable matter and suitable animal-protein foods; the specialist database classifies L055 as omnivorous.","Feeding behaviour and method: Offer foods on the bottom near sheltered areas and observe which components are accepted.","Portion sizes: No measured L055 ration is published; adjust modest portions to consumption and body condition.","Feeding access in community aquariums: Provide more than one feeding point and enough caves for small groups; check that each fish eats.","Leftover food and removal: Remove uneaten foods promptly to prevent waste accumulation.","Signs of underfeeding: Loss of body condition, reduced activity or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l056': createPlecoResearchDraft({
    id: "pleco-l056",
    identification: "Araguari Guyanancistrus — L056 is an undescribed *Guyanancistrus* from the Rio Araguari near Ferreira Gomes, Amapá, Brazil. The trade name “Rubber Pleco” or “Black Gudgeon Pleco” is frequently misapplied to *Parancistrus aurantiacus*; specialist sources explicitly state that this is incorrect for L056. The existing L056 listing should therefore not use “Rubber Pleco” as its primary common name. Keep the true L056 identity and locality distinct from *Parancistrus aurantiacus*.",
    adultSizeAndFootprint: "Approximately 15 cm total length is reported. A 100 cm aquarium length is the specialist starting recommendation. No reliable sex-specific size difference is established; genus-level sexing features should not be converted into separate size claims.",
    originAndHabitat: "Rio Araguari near Ferreira Gomes, Amapá, Brazil. The original DATZ introduction dates to 1990. It is a freshwater Guyanancistrus, not *Parancistrus aurantiacus*.",
    waterAndStability: "Published care guidance: 25–29°C and pH 6.0–7.5. Species-specific GH, KH and TDS limits are not established. Maintain stable, clean, well-oxygenated water.",
    flowOxygenSubstrate: "Use reliable filtration and good oxygenation with steady circulation and sheltered resting spaces. Provide smooth rockwork and secure caves; retain open swimming and feeding areas.",
    socialBehaviour: "Specialist guidance recommends keeping L056 in small groups, while individual keeping is also possible. Sexing information is limited to genus-level head and pectoral-fin features; avoid assuming exact sex differences without examining mature fish.",
    dietAndHealth: "The specialist database classifies L056 as predominantly herbivorous. Offer suitable vegetable-based sinking foods and algae/periphyton-type foods as the main diet; the exact natural diet and required proportions remain undocumented.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Araguari provenance; do not infer a species name from trade labels.",
    breeding: "The specialist database lists breeding information as unknown. Do not invent cave-spawning, clutch or parental-care details for L056.",
    communitySuitability: { verdict: "Conditional", reason: "A relatively small Guyanancistrus with published 15 cm size, 100 cm aquarium and small-group guidance. Correct identification is important because the commonly repeated Rubber Pleco label is a known trade misidentification." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Exact species identity and whether it has since been formally described.","Precise GH, KH, TDS and nitrate guidance.","Detailed natural diet and measured feeding proportions.","Lifespan, growth curve and validated sexing criteria.","Breeding protocol, conservation status and South African legal status."],
    sources: [{"label":"IG BSSW — Again and again: L56 (trade misidentification)","url":"https://www.ig-bssw.org/again-and-again-l-56/?lang=en"},{"label":"Welsfans — Guyanancistrus sp. L056 profile","url":"https://www.suedamerikafans.de/wels-datenbank/welsart/?art=143"},{"label":"The Scientific Fishkeeper — Plecos and Whiptails guide","url":"https://thescientificfishkeeper.co.uk/2024/07/25/plecos-and-whiptail-catfishes-the-beginners-guide-to-loricariid-catfishes/"},{"label":"AquaInfo — L-numbers and LDA-numbers (updated 2026)","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
    feedingNotes: ["Adult feeding frequency: Provide regular daily access to suitable vegetable-based sinking foods; exact L056-specific frequency has not been tested.","Juvenile feeding frequency: Growing fish should have daily access to suitable small vegetable-based foods; no validated juvenile schedule was found.","Fry feeding frequency: No L056-specific fry feeding frequency or first-food protocol was documented.","Suitable food types: Vegetable-based sinking foods and algae/periphyton-type foods; specialist records classify L056 as predominantly herbivorous.","Feeding behaviour and method: Offer foods on the bottom and near sheltered grazing surfaces; confirm actual acceptance rather than assuming it feeds like other plecos.","Portion sizes: No measured ration is published; adjust portions to consumption and body condition.","Feeding access in community aquariums: For small groups, spread food across several sheltered points and check each individual is feeding.","Leftover food and removal: Remove uneaten foods promptly and keep water quality stable.","Signs of underfeeding: Loss of body condition, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l057': createPlecoResearchDraft({
    id: "pleco-l057",
    identification: "Araguari Baryancistrus — L057, an undescribed *Baryancistrus* from the Rio Araguari, Amapá, Brazil. Retain the genus-level identification; no named species assignment is supported by the reviewed references. Do not confuse it with other Baryancistrus L-numbers from the Xingu or Tocantins.",
    adultSizeAndFootprint: "Specialist L-number records report more than 20 cm total length and recommend an aquarium at least 120 cm long. AquaInfo lists a figure above 30 cm, so the adult-size estimate is unresolved and should be planned conservatively. These figures are not accompanied by a consistent standard-length versus total-length method. No reliable sex-specific size difference is established.",
    originAndHabitat: "Rio Araguari, Amapá, Brazil. This is a distinct locality-coded Baryancistrus, not the Xingu L019 or other Baryancistrus trade forms.",
    waterAndStability: "Published specialist guidance gives 26–30°C. Species-specific pH, GH, KH and TDS limits are not established. Maintain warm, stable, highly oxygenated water and strong biological filtration.",
    flowOxygenSubstrate: "Provide strong filtration and high oxygenation with steady current, stable rockwork and sheltered retreats. Baryancistrus are robust-bodied loricariids; allow adequate adult floor space and avoid stagnant zones.",
    socialBehaviour: "L057-specific social behaviour and group requirements are not established. Provide multiple retreats and feeding sites; monitor territorial competition as the fish matures.",
    dietAndHealth: "No sufficiently specific L057 diet study was found. Do not assume that all Baryancistrus have identical diets. Offer a varied, high-quality sinking loricariid diet and observe acceptance; avoid relying on algae growth alone.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Araguari provenance; do not infer a species name from trade labels.",
    breeding: "The genus is generally described as cavity-spawning, but no reliable L057-specific spawning, clutch, incubation or fry-care account was confirmed. Keep genus-level expectations separate from verified species observations.",
    communitySuitability: { verdict: "Conditional", reason: "A potentially large Baryancistrus requiring warm, oxygen-rich, strongly filtered water and a long aquarium. Published adult-size estimates differ (>20 cm versus >30 cm), so a larger footprint should be planned." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Adult size discrepancy (>20 cm versus >30 cm) and measurement convention.","Species-specific pH, GH, KH, TDS and nitrate ranges.","L057-specific diet, temperament and group requirements.","L057-specific spawning and fry-rearing protocol.","Lifespan, growth curve, conservation and South African legal status."],
    sources: [{"label":"Welsfans — Baryancistrus L-number database","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=baryancistrus"},{"label":"Welsfans — L-number list","url":"https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/"},{"label":"AquaInfo — L-numbers and LDA-numbers (updated 2026)","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"Welse.net — L-number list 1–100","url":"https://www.welse.net/seiten/l_nummern_liste1bis100.htm"}],
    feedingNotes: ["Adult feeding frequency: No L057-specific feeding schedule has been confirmed; provide regular access to a varied sinking diet and monitor intake.","Juvenile feeding frequency: Growing fish need regular access to appropriately sized sinking foods; no validated L057 schedule was found.","Fry feeding frequency: No L057-specific first-food or fry-feeding schedule was confirmed.","Suitable food types: A varied high-quality sinking loricariid diet is a cautious starting point; exact L057 natural diet and proportions remain unverified.","Feeding behaviour and method: Offer food near sheltered bottom areas and observe whether the fish grazes or takes prepared foods.","Portion sizes: No measured L057 ration is available; use modest portions and adjust to consumption and body condition.","Feeding access in community aquariums: Provide more than one feeding location and confirm the fish is not outcompeted by other large bottom-dwellers.","Leftover food and removal: Remove uneaten food promptly and maintain strong filtration.","Signs of underfeeding: Loss of body condition, reduced activity or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l059': createPlecoResearchDraft({
    id: "pleco-l059",
    identification: "Orange-spotted Bristlenose — L059, catalogued as *Ancistrus hoplogenys* (Günther, 1864), Loricariidae. The valid scientific name is recognised, but the aquarium-trade code L059 may cover more than one spotted *Ancistrus* population. The type locality is the Rio Capim, Pará, Brazil; do not assume every fish sold as L059 is an authenticated type-population specimen. Older literature includes the synonyms *Ancistrus punctatus* and *Chaetostomus hoplogenys*.",
    adultSizeAndFootprint: "A recorded maximum of approximately 15.8 cm standard length is reported; this excludes the tail, so total length is greater. A practical starting recommendation is around 120 L for one adult, with about 200 L or more for a small group when cave territories are provided. Use a long footprint, robust filtration and multiple caves. No reliable sex-specific body-size difference is established; males develop prominent branched head tentacles.",
    originAndHabitat: "The formal species was described from the Rio Capim in Pará, eastern Amazon basin, Brazil. The broad distribution historically assigned to *A. hoplogenys* is taxonomically suspect; L059 trade fish have been collected from several basins and may represent a species complex. Habitat notes outside the type region should therefore be treated cautiously. The fish is benthic and associated with hard surfaces, roots, wood and sheltered crevices.",
    waterAndStability: "Species-level care references give approximately 25–28°C, pH 6.0–7.0 and GH around 5–12 dH. Other hobby references give a wider upper temperature limit; use the narrower documented range as a starting point and avoid sudden swings. KH and TDS targets are not established. Maintain zero ammonia and nitrite, low nitrate and stable mineral content.",
    flowOxygenSubstrate: "Provide good filtration, adequate oxygenation and moderate circulation with quieter cave retreats. Use smooth stones, wood and secure caves; offer several separate shelters, especially if more than one adult male is kept. Avoid sharp or abrasive substrate and prevent waste accumulating under hardscape.",
    socialBehaviour: "Generally peaceful towards unrelated community fish, but males can be territorial and compete strongly for preferred caves. A small group may be possible in a sufficiently spacious aquarium with multiple separated shelters and feeding sites; a single specimen or compatible pair is simpler. The L059 trade-code species-complex issue means behaviour may vary among populations.",
    dietAndHealth: "Primarily a biofilm and algae grazer. Use algae wafers or spirulina-based sinking foods and blanched vegetables as the dietary base, with occasional suitable invertebrate foods rather than a protein-heavy staple. Driftwood provides grazing surfaces and shelter, but this species is not a specialised wood-digester. Monitor body condition and remove uneaten food.",
    lifespanGrowthSourcing: "A reliable L059-specific captive lifespan and growth curve were not confirmed. Preserve the L-code and locality where known, because trade fish may not all represent *A. hoplogenys* from the Rio Capim. Current South African import, possession and invasive-species status has not been verified.",
    breeding: "Cave-spawning is consistent with *Ancistrus* biology: the male occupies and defends a tight cavity, fans and guards adhesive eggs, and cares for the clutch after spawning. Aquarist Atlas gives an estimated clutch of 20–60 eggs but explicitly notes that this is not published for an authenticated type population. Trade reports under L059 cannot confidently be assigned to *A. hoplogenys* sensu stricto. Exact incubation and fry schedules for verified L059 are unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "A moderate-sized bristlenose with a useful published care range, but adult males can be territorial around caves and L059 may represent multiple taxa in trade. Provide a long aquarium, robust filtration and enough separated shelters; assess bottom-dweller competition individually." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Whether an individual L059 trade fish is *Ancistrus hoplogenys* from the Rio Capim or another spotted *Ancistrus* population.","Reliable L059-specific adult total length, lifespan and growth curve.","KH and TDS targets and sensitivity to parameter swings.","Authenticated L059 group-size guidance and population-level temperament variation.","Confirmed breeding data for the Rio Capim type population, including clutch, incubation and fry schedule.","Current South African legal status."],
    sources: [{"label":"Aquarist Atlas — Orange-spotted Bristlenose (*Ancistrus hoplogenys*, L059)","url":"https://www.aquaristatlas.com/plecos/ancistrus-hoplogenys/"},{"label":"L-Welse — *Ancistrus hoplogenys* L059 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/66"},{"label":"ScotCat — *Ancistrus hoplogenys* factsheet","url":"https://www.scotcat.com/loricariidae/ancistrus_hoplogenys.htm"},{"label":"FishBase — *Ancistrus hoplogenys* species summary","url":"https://www.fishbase.org/summary/ancistrus-hoplogenys.html"},{"label":"Aquarist Atlas — Terms & reuse","url":"https://www.aquaristatlas.com/terms/"}],
    feedingNotes: ["Adult feeding frequency: No authenticated L059-specific daily schedule was confirmed; provide regular access to suitable vegetable-based sinking foods and observe body condition.","Juvenile feeding frequency: A verified L059 juvenile schedule was not found; ensure smaller fish can access appropriately sized foods without adult competition.","Fry feeding frequency: No authenticated L059 fry-feeding schedule was confirmed; do not assign a precise frequency from unrelated Ancistrus reports.","Suitable food types: Algae wafers, spirulina-based sinking foods, blanched vegetables and occasional suitable invertebrate foods; avoid making protein-rich foods the staple.","Feeding behaviour and method: A biofilm and algae grazer that forages on hard surfaces, wood and sheltered areas, often becoming more active at dusk and overnight.","Portion sizes: No measured L059 ration is available; offer modest portions that are consumed, then adjust to body condition and waste.","Feeding access in community aquariums: Provide more than one feeding point and check that shy individuals are not displaced by larger bottom-dwellers or dominant males.","Leftover food and removal: Remove uneaten vegetables and prepared foods promptly, particularly from cave entrances and low-flow areas.","Signs of underfeeding: Progressive loss of body condition, a persistently hollow abdomen, reduced grazing or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l060': createPlecoResearchDraft({
    id: "pleco-l060",
    identification: "Thread-finned Pleco — L060, *Hypostomus nematopterus* Isbrücker & Nijssen, 1984, Loricariidae. The scientific name is formally recognised and the L-number is consistently associated with this species. The name refers to elongated thread-like extensions of the dorsal and caudal fin rays in mature fish.",
    adultSizeAndFootprint: "A recorded maximum of approximately 10.7 cm standard length is reported, with another reference rounding this to about 11 cm before the tail. A specialist L-number source reports up to 20 cm, but the measurement basis is unclear and is not directly comparable. Plan conservatively with a long aquarium (specialist guidance gives 120 cm) and a broad, clean bottom area; do not treat the smaller standard-length figure as total length.",
    originAndHabitat: "Known from the Oyapock River basin across French Guiana and Amapá, Brazil; the type locality is Alikene Creek, a tributary of the Camopi River. It is a rheophilic bottom-dweller associated with boulders, stones, gravel and sand in fast-flowing, oxygen-rich water. Biofilm-covered rock surfaces are important feeding habitat.",
    waterAndStability: "Published guidance gives 24–28°C and pH 6.5–7.2. GH, KH and TDS targets are not established from species-specific evidence. Keep water clean, stable and well oxygenated; ammonia and nitrite must remain at zero and nitrate low. Avoid warm, stagnant conditions.",
    flowOxygenSubstrate: "A strong-current, high-oxygen setup is important. Use reliable filtration with additional circulation where needed, smooth boulders and rounded stones, open flow lanes and secure crevices. Avoid fine sediment collecting over grazing surfaces and avoid sharp rock edges.",
    socialBehaviour: "Reliable species-specific group size, conspecific aggression and community temperament are not well documented. Do not assume it requires a shoal or is automatically peaceful with other bottom-dwellers. Provide multiple shelters and feeding surfaces and monitor competition.",
    dietAndHealth: "A specialised algae scraper and biofilm grazer that rasps diatoms, algae and microbial films from hard surfaces. Suitable aquarium foods include algae wafers, spirulina tablets and blanched vegetables; meaty foods should not form the staple. Keep grazing surfaces available and maintain strong oxygenation.",
    lifespanGrowthSourcing: "Captive lifespan and validated growth rate are not established. The species is assessed as Endangered (IUCN, 2021) and has a very restricted Oyapock-basin range. It is rare in the aquarium trade and captive-bred stock is not established in the reviewed sources; acquisition should be approached cautiously. Current South African legal status has not been checked.",
    breeding: "No confirmed captive breeding record or species-specific spawning protocol was found. Cave or crevice spawning with male egg care is common in the wider genus, but this remains an unconfirmed expectation for *H. nematopterus*. Clutch size, incubation, fry food and parental care must remain unknown until documented.",
    communitySuitability: { verdict: "Conditional", reason: "A rare, Endangered rheophilic pleco that needs strong current, high oxygen and a carefully matched rocky habitat. Its social compatibility is poorly documented, and its conservation status makes sourcing and acquisition a serious consideration." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. The IUCN Endangered assessment is a conservation status, not a South African legal determination. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Conflicting adult-size reports (>10.7 cm standard length in FishBase versus up to 20 cm in one L-number listing); total-length measurement needs confirmation.","Species-specific GH, KH, TDS and nitrate limits.","Group size, conspecific behaviour and community compatibility.","Captive lifespan, growth curve and confirmed captive-breeding data.","Whether any captive-bred stock exists and current trade provenance.","Current South African legal status."],
    sources: [{"label":"Aquarist Atlas — Thread-finned Pleco (*Hypostomus nematopterus*, L060)","url":"https://www.aquaristatlas.com/plecos/hypostomus-nematopterus/"},{"label":"FishBase — *Hypostomus nematopterus* species summary","url":"https://www.fishbase.org/summary/Hypostomus-nematopterus.html"},{"label":"L-Welse — L-number list and *Hypostomus* L060 entry","url":"https://www.l-welse.com/"},{"label":"IUCN Red List — *Hypostomus nematopterus* assessment (2021)","url":"https://www.iucnredlist.org/"}],
    feedingNotes: ["Adult feeding frequency: No species-specific schedule is published; maintain regular access to algae and biofilm and supplement with sinking foods as needed.","Juvenile feeding frequency: No L060 juvenile schedule was confirmed; ensure growing fish can graze and reach appropriately sized sinking foods.","Fry feeding frequency: No confirmed L060 fry diet or feeding frequency is available.","Suitable food types: Biofilm, diatoms and algae on hard surfaces, supplemented with algae wafers, spirulina tablets and blanched vegetables.","Feeding behaviour and method: A hard-surface scraper and biofilm grazer adapted to feeding on rocks in flowing water.","Portion sizes: No measured ration is available; use modest supplementary portions and monitor grazing, condition and leftovers.","Feeding access in community aquariums: Provide multiple clean grazing surfaces and supplementary feeding points so faster or larger bottom-dwellers cannot exclude it.","Leftover food and removal: Remove uneaten prepared foods promptly; maintain clean, oxygen-rich water and avoid detritus accumulation among rocks.","Signs of underfeeding: Reduced body condition, a hollow abdomen, diminished grazing or poor growth.","Signs of overfeeding: Uneaten wafers or vegetables, excess waste, bloating or declining water quality."]
  }),
  'pleco-l061': createPlecoResearchDraft({
    id: "pleco-l061",
    identification: "Pantanari Peckoltia — L061, an undescribed *Peckoltia* sp. from the Rio Pantanari in Amapá, Brazil, within the Oyapock/Oiapoque drainage. “Pantanari Peckoltia” is a descriptive locality-based catalogue name, not a formally established species common name. Keep the L-code and genus-level identification; do not assign a named *Peckoltia* species without diagnostic evidence.",
    adultSizeAndFootprint: "Approximately 15 cm total length is reported, with a specialist recommendation of an aquarium at least 100 cm long. Provide a broad bottom footprint, secure caves and wood or rockwork, and adequate filtration. No reliable male-versus-female adult-size difference is established.",
    originAndHabitat: "Rio Pantanari (also written Pantanarí), Amapá, Brazil, in the Oyapock/Oiapoque drainage. The available records describe clear-water habitat, but detailed field measurements and microhabitat preferences are limited.",
    waterAndStability: "Published specialist care guidance gives 24–29°C and pH 6.0–7.5. Species-specific GH, KH and TDS targets are not established. Maintain stable, clean, well-oxygenated water and avoid sudden changes.",
    flowOxygenSubstrate: "Provide good biological filtration, steady circulation with sheltered resting areas, and smooth substrate suitable for a bottom-dwelling fish. Include several caves or crevices and wood or rockwork; keep feeding areas accessible and free of trapped waste.",
    socialBehaviour: "Specialist aquarium records describe L061 as suitable for individual keeping or small groups. Do not assume this guarantees compatibility between mature males; provide multiple caves and monitor territorial behaviour. Exact minimum group size and sex-specific behaviour remain poorly documented.",
    dietAndHealth: "Specialist records classify L061 as omnivorous. Offer a varied sinking diet with vegetable matter, biofilm and suitable animal-protein foods; do not treat it as exclusively herbivorous or carnivorous. Exact food proportions and species-specific nutritional studies are not available.",
    lifespanGrowthSourcing: "Captive lifespan, validated growth curve and current South African legal status have not been established in the reviewed sources. Preserve the L-code and Rio Pantanari locality. The available sources do not establish whether all fish traded as L061 represent one population.",
    breeding: "No reliable L061-specific aquarium breeding record or detailed protocol was confirmed. Cave use and paternal care may be typical of *Peckoltia* relatives, but L061-specific spawning site, clutch size, incubation, parental care and fry schedule remain unknown.",
    communitySuitability: { verdict: "Conditional", reason: "A moderate-sized, reportedly peaceful Peckoltia that may be kept singly or in a small group, but exact social behaviour and breeding are poorly documented. Provide a 100 cm or longer aquarium with several caves and avoid excessive competition for bottom space." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["No formally established common name; Pantanari Peckoltia is a descriptive catalogue name.","Species-level identification beyond *Peckoltia* sp.","Exact GH, KH, TDS, nitrate and flow requirements.","Confirmed adult-size measurement method and sex-specific characteristics.","L061-specific diet proportions, lifespan and growth rate.","Confirmed breeding, clutch, incubation and fry-rearing details.","Current South African legal status."],
    sources: [{"label":"Welsfans — *Peckoltia* sp. L061 profile","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=143"},{"label":"AquaFisher — L061 locality and identification notes","url":"https://www.aquafisher.org/"},{"label":"Aquarist Atlas — Terms & reuse","url":"https://www.aquaristatlas.com/terms/"}],
    feedingNotes: ["Adult feeding frequency: No L061-specific schedule was confirmed; provide regular access to a varied sinking diet and monitor body condition.","Juvenile feeding frequency: No L061 juvenile schedule was confirmed; ensure growing fish can access appropriately sized foods without competition.","Fry feeding frequency: No verified L061 fry diet or feeding schedule is available.","Suitable food types: A varied omnivorous sinking diet including vegetable matter, biofilm and suitable animal-protein foods; exact proportions are unknown.","Feeding behaviour and method: Observe whether individuals graze surfaces or actively take prepared foods; provide food in sheltered bottom areas.","Portion sizes: No measured L061 ration is available; use modest portions and adjust to consumption, body condition and waste.","Feeding access in community aquariums: Use more than one feeding point and confirm that smaller or subordinate fish can feed without being displaced.","Leftover food and removal: Remove uneaten foods promptly and maintain stable water quality.","Signs of underfeeding: Loss of body condition, hollow abdomen, reduced activity or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),

  'pleco-l062': createPlecoResearchDraft({
    id: "pleco-l062",
    identification: "Amapá Grande Whiptail — L062, provisionally *Loricaria* sp. The L-Welse registry records the L-number from Rio Amapá Grande, Amapá, Brazil; Aquarist Atlas maps L062 to *Loricaria cataphracta* and notes a PlanetCatfish association with specimens exported from Suriname. The specialist L-Welse entry says the *L. cataphracta* identification is only a possibility and remains unconfirmed. The locality and identity conflict must remain visible; retain genus-level identification and treat the common name as a descriptive label for the Amapá record, not every fish traded as L062.",
    adultSizeAndFootprint: "Approximately 25 cm total length is reported. Specialist guidance recommends at least a 120 cm aquarium with a broad, open fine-sand area; this is not a small whiptail.",
    originAndHabitat: "Recorded from Rio Amapá Grande, Amapá, Brazil. Specialist notes describe shallow sandbanks as its natural habitat; detailed field measurements remain limited.",
    waterAndStability: "Reported range: 24–29°C and pH 6.0–7.0. GH, KH and TDS targets are not established. Maintain stable, clean, oxygenated water, zero ammonia and nitrite, and low nitrate.",
    flowOxygenSubstrate: "Provide generous smooth sand for resting and foraging, steady filtration and good oxygenation. Keep broad open sand patches rather than filling the floor with hardscape.",
    socialBehaviour: "Reported as one of the calmer loricariids. Exact group size and breeding-season territoriality are not documented; avoid crowding the bottom with competing large catfish.",
    dietAndHealth: "Reported to accept varied frozen foods and ordinary prepared dry foods. Offer a varied sinking diet including suitable frozen invertebrates and quality pellets; do not assume it is an algae-only grazer.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established. Preserve the Rio Amapá Grande locality and L062 code. Current South African legal status has not been checked.",
    breeding: "No confirmed L062-specific captive breeding account was found. Spawning site, clutch size, egg care, incubation and fry diet remain unknown.",
    communitySuitability: { verdict: "Conditional", reason: "A calm but relatively large whiptail needing a long aquarium and extensive open sand. Its possible identity as *Loricaria cataphracta* remains unresolved." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified; check current national and provincial requirements.",
    unresolved: ["Whether L062 is *Loricaria cataphracta* or an undescribed *Loricaria* species.","GH, KH, TDS and precise flow preferences.","Group-size requirements and breeding behaviour.","Captive breeding, lifespan and growth data.","Current South African legal status."],
    sources: [{"label":"L-Welse — *Loricaria* sp. L062 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/74"},{"label":"L-Welse — L-number list (L059–L064)","url":"https://l-welse.com/index.php?page=l1"},{"label":"Aquarist Atlas — Cataphract Whiptail (*Loricaria cataphracta*, L062)","url":"https://www.aquaristatlas.com/plecos/loricaria-cataphracta/"},{"label":"Aquarist Atlas — Terms & reuse","url":"https://www.aquaristatlas.com/terms/"}],
    feedingNotes: ["Adult feeding frequency: No L062-specific daily schedule confirmed; provide regular access to a varied sinking diet.","Juvenile feeding frequency: No verified juvenile schedule; offer appropriately sized sinking foods and prevent adult competition.","Fry feeding frequency: No L062-specific fry diet or feeding frequency found.","Suitable food types: Varied frozen invertebrate foods and quality sinking dry foods are reported; exact nutrient proportions remain unknown.","Feeding behaviour and method: A sand-associated bottom forager; place sinking foods on or near open sand.","Portion sizes: No measured ration available; use modest portions and adjust to consumption, condition and waste.","Feeding access in community aquariums: Ensure food reaches the bottom and is not monopolised by faster tankmates.","Leftover food and removal: Remove uneaten frozen and prepared foods promptly, especially from low-flow sand areas.","Signs of underfeeding: Loss of body condition, hollow abdomen, reduced foraging or poor growth.","Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l063': createPlecoResearchDraft({
    id: "pleco-l063",
    identification: "Tocantins Cactus Pleco — L063, *Pseudacanthicus* sp. from Rio Tocantins, Pará, Brazil. The earlier catalogue identification as *Pseudacanthicus cf. serratus* is not supported by the L-number registry and has been removed. This remains a code-identified form; the common name is descriptive.",
    adultSizeAndFootprint: "Approximately 40 cm total length is reported. Aquarium recommendations range from 150 cm to at least 200 cm; use 200 cm as a conservative baseline with substantial width, strong filtration and secure caves.",
    originAndHabitat: "Rio Tocantins, Pará, Brazil. Detailed species-level habitat measurements are limited; do not conflate this form with the named species *Pseudacanthicus serratus*.",
    waterAndStability: "Reported range: 25–29°C and pH 6.0–7.0. GH, KH and TDS are not established. Maintain stable, clean, highly oxygenated water and powerful biological filtration.",
    flowOxygenSubstrate: "Provide strong filtration, good oxygenation, open turning space, robust rockwork and secure caves. Hardscape must not collapse if a large fish pushes or excavates around it.",
    socialBehaviour: "Pseudacanthicus can be highly territorial as adults. Individual keeping is the safer default; multiple large loricariids require a very large aquarium, line-of-sight barriers and separate shelters.",
    dietAndHealth: "Carnivorous genus-level guidance supports frozen invertebrates such as shrimp, mysis and insect larvae, plus quality carnivore pellets. Vegetable matter is supplementary, not the staple.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve for L063 are not established. Specialist sources describe it as rare in regular imports; historical export-list comments are not current legal determinations. South African status is unchecked.",
    breeding: "No reliable L063-specific captive breeding protocol was confirmed. Cave spawning is common in the genus but remains an unverified expectation for L063; clutch, incubation and fry care are unknown.",
    communitySuitability: { verdict: "Conditional", reason: "A large, carnivorous and potentially territorial cactus pleco needing at least a 200 cm long aquarium, powerful filtration and secure caves. Unsuitable for ordinary community tanks." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified; check current national and provincial requirements.",
    unresolved: ["Formal species identity and whether L063 is distinct from named *Pseudacanthicus*.","Adult maximum size beyond approximately 40 cm.","GH, KH, TDS and precise flow requirements.","Captive lifespan, growth and social behaviour.","Confirmed captive breeding and fry-rearing details.","Current export/import and South African legal status."],
    sources: [{"label":"L-Welse — *Pseudacanthicus* sp. L063 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/75"},{"label":"ScotCat — *Pseudacanthicus* sp. L063 factsheet","url":"https://www.scotcat.com/loricariidae/pseudacanthicus_sp_l63.htm"},{"label":"Aquarist Atlas — L-number register","url":"https://www.aquaristatlas.com/plecos/l-numbers/"},{"label":"Aquarist Atlas — Terms & reuse","url":"https://www.aquaristatlas.com/terms/"}],
    feedingNotes: ["Adult feeding frequency: No L063-specific schedule found; provide regular access to a varied carnivorous sinking diet.","Juvenile feeding frequency: No L063 juvenile schedule confirmed; offer suitably sized foods and prevent competition.","Fry feeding frequency: No verified L063 fry diet or feeding frequency available.","Suitable food types: Frozen shrimp, mysis and insect larvae with quality carnivore pellets; plant foods only as a supplement.","Feeding behaviour and method: A bottom-feeding carnivorous cactus pleco; deliver sinking foods near shelters and observe intake.","Portion sizes: No measured ration available; feed modest portions and adjust to condition and waste.","Feeding access in community aquariums: Use separate feeding points so larger bottom-dwellers cannot exclude it.","Leftover food and removal: Remove uneaten meaty foods promptly to protect water quality.","Signs of underfeeding: Loss of body condition, hollow abdomen, reduced feeding response or poor growth.","Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."]
  }),
  'pleco-l064': createPlecoResearchDraft({
    id: "pleco-l064",
    identification: "Giant Tocantins Cactus Pleco — L064, *Pseudacanthicus cf. major* from Rio Tocantins, Pará, Brazil. The “cf.” is important: L064 has been compared with *P. major* but must not be silently merged with formally described L186 *P. major*. Common name is descriptive.",
    adultSizeAndFootprint: "One specialist source reports over 60 cm; another reports over 100 cm total length, an extreme figure needing independent confirmation. Both recommend an aquarium around 300 cm long. Treat this as a very large specialist fish, not a domestic community pleco.",
    originAndHabitat: "Lower Rio Tocantins and Rio Pará near Ilha do Marajó, Pará, Brazil are reported for L064. One specialist database describes clear water. Do not assume it shares every trait of formally described *P. major* L186.",
    waterAndStability: "Reported range: 25–29°C and pH 5.5–7.5. GH, KH and TDS are not established. Maintain powerful filtration, high oxygenation and stable water quality.",
    flowOxygenSubstrate: "Requires an exceptionally large footprint, robust hardscape and secure caves, with enough open floor area for an adult exceeding 60 cm and potentially much larger.",
    socialBehaviour: "Small groups are suggested by one specialist source, while individual keeping is also possible. Given its size and genus-level territoriality, groups should only be considered in a purpose-built very large system with separate caves.",
    dietAndHealth: "Predominantly carnivorous; use suitable sinking animal-protein foods and quality carnivore pellets. It is not an algae-eating pleco; feeding amounts must be matched to adult size and filtration capacity.",
    lifespanGrowthSourcing: "Captive lifespan and validated growth curve are not established. Size reports conflict (>60 cm versus >100 cm total length), but both indicate an exceptionally large fish. South African legal/import status is unchecked.",
    breeding: "No confirmed L064-specific captive breeding record was found. Cave spawning is typical of the genus, but a verified L064 protocol, clutch size, incubation and fry care remain undocumented.",
    communitySuitability: { verdict: "No", reason: "Not suitable for ordinary home or community aquariums. Sources recommend around 300 cm aquarium length and report adult sizes over 60 cm, with one source reporting over 100 cm total length." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified; check current national and provincial requirements.",
    unresolved: ["Whether L064 is conspecific with formally described *Pseudacanthicus major* L186.","Conflicting adult-size reports (>60 cm versus >100 cm total length).","Species-specific GH, KH, TDS and flow tolerances.","Captive lifespan and growth curve.","Verified group compatibility and L064-specific breeding.","Current South African legal/import status."],
    sources: [{"label":"L-Welse — *Pseudacanthicus cf. major* L064 profile","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/76/cat/2"},{"label":"Welsfans — *Pseudacanthicus cf. major* L064 profile","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=150"},{"label":"Aquarist Atlas — *Pseudacanthicus major* L186 profile (comparison only)","url":"https://www.aquaristatlas.com/plecos/pseudacanthicus-major/"},{"label":"Aquarist Atlas — Terms & reuse","url":"https://www.aquaristatlas.com/terms/"}],
    feedingNotes: ["Adult feeding frequency: No L064-specific schedule published; provide regular access to varied carnivorous foods scaled to size.","Juvenile feeding frequency: No L064 juvenile schedule confirmed; offer appropriately sized sinking foods and ensure access.","Fry feeding frequency: No verified L064 fry diet or feeding frequency available.","Suitable food types: Suitable animal-protein foods and quality carnivore pellets; include varied frozen invertebrate foods.","Feeding behaviour and method: Large bottom-feeding carnivore; place sinking foods in accessible areas near shelters and verify intake.","Portion sizes: No measured ration available; scale portions cautiously to body size, appetite, filtration and waste.","Feeding access in community aquariums: In specialist systems, use several feeding stations to prevent exclusion.","Leftover food and removal: Remove uneaten meaty foods promptly and maintain rigorous waste removal.","Signs of underfeeding: Loss of body condition, hollow abdomen, reduced feeding response or poor growth.","Signs of overfeeding: Uneaten food, bloating, excess waste or deteriorating water quality."]
  }),
  'pleco-l065': createPlecoResearchDraft({
    id: "pleco-l065",
    identification: "Blizzard Cactus Pleco — L065, an undescribed *Pseudacanthicus*-like loricariid from the Rio Manacapuru, a tributary of the Rio Negro, Amazonas, Brazil. It remains a code-identified form; do not assign a formal species name. L065 has been compared with L097, L282 and L380, and some authors have suggested they may represent one variable species or related populations, but that relationship is unresolved. Keep all four L-codes separate unless stronger taxonomic evidence supports consolidation.",
    adultSizeAndFootprint: "Published adult reports range from about 20 cm to 25 cm total length, with one database giving approximately 30 cm. A captive account recorded dominant males around 25 cm. Plan for a robust fish around 20–25 cm with a long aquarium; 150 cm is a conservative planning baseline because adults become territorial. Smaller published minimums are not a guarantee for a mature specimen.",
    originAndHabitat: "Rio Manacapuru, Amazonas, Brazil, a tributary of the Rio Negro. A specialist habitat record classifies the water as blackwater. Detailed field observations of the exact collection habitat are limited.",
    waterAndStability: "Published ranges vary: temperature 25–29°C in one specialist factsheet and 25–32°C in another database; pH 5.0–7.2 across sources. GH, KH and TDS are not established by reliable species-specific consensus. A captive breeding account used both 27–28°C and 30°C. Maintain stable, clean, well-oxygenated water rather than treating the broadest published figures as proven tolerance limits.",
    flowOxygenSubstrate: "Use strong biological filtration, high oxygenation and steady circulation, with calmer resting pockets. Provide robust rockwork, wood and several secure caves; leave enough open floor and turning room for a bulky adult. Anchor hardscape safely.",
    socialBehaviour: "Captive groups have been maintained, but adult males can become territorial and compete for caves and breeding access. A keeper reported physical disputes and scraped skin between males. Individual or carefully planned group housing may work; do not assume multiple mature males will coexist peacefully. Provide more than one suitable shelter and line-of-sight barriers.",
    dietAndHealth: "Carnivorous. Offer a varied sinking diet based on quality carnivore pellets and suitable frozen invertebrates such as shrimp, mysis and insect larvae; molluscs may be accepted. Do not rely on algae wafers or vegetable matter as the staple. Remove uneaten animal foods promptly and monitor body condition and waste load.",
    lifespanGrowthSourcing: "Captive lifespan and a validated growth curve are not established. Juveniles may show large pale blotches that become smaller, blur or disappear as the fish matures; colour pattern is highly variable even within a clutch. The form is described as uncommon in the wild-caught trade, with captive-bred lines reported. Confirm the L065 identity and provenance rather than relying on juvenile colour alone. Current South African legal/import status is unchecked.",
    breeding: "Cave-spawning has been documented in captivity. The male guards eggs and wrigglers in a cave. One detailed keeper account recorded a successful spawn of roughly 75 wrigglers, with the male continuing to guard fry after hatching; young absorbed their remaining yolk over about two days and then accepted sinking pellets. A longer cave improved a later spawn. Exact incubation duration, routine clutch size and a standard fry schedule remain unestablished; the account is an individual breeding record, not a guaranteed protocol.",
    communitySuitability: { verdict: "Conditional", reason: "Can be maintained in a carefully planned specialist community, but adult territoriality, cave competition and a substantial footprint must be accounted for. Avoid housing with similarly territorial large loricariids unless the aquarium is exceptionally spacious and has separate retreats." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Whether L065 is distinct from or closely related to L097, L282 and L380; no merge is justified yet.","True maximum adult size: reports range from approximately 20 cm to 30 cm total length.","Reliable GH, KH, TDS and natural flow measurements.","Captive lifespan and long-term growth data.","Sex determination accuracy and the extent of adult male territoriality across different groups.","Exact egg incubation period, typical clutch size and repeatable fry-rearing schedule.","Current South African legal/import status."],
    sources: [
      { label: "ScotCat — *Pseudacanthicus* sp. L065 factsheet", url: "https://www.scotcat.com/loricariidae/pseudacanthicus_sp_l65.htm" },
      { label: "L-Welse — *Pseudacanthicus* sp. L065 database profile", url: "https://www.l-welse.com/reviewpost/showproduct.php?cat=all&product=77" },
      { label: "Welsfans — *Pseudacanthicus* sp. L065 profile", url: "https://www.suedamerikafans.de/wels-datenbank/welsart/?art=153" },
      { label: "White, Andrew — The Blizzard Cactus Cat: Spawning a Spectacular Pleco", url: "https://www.tfhmagazine.com/articles/freshwater/the-blizzard-cactus-cat-spawning-a-spectacular-pleco-full" },
      { label: "Kaluza, Markus — *Pseudacanthicus* L065 or let’s say “50 shades of grey”, Journal of the Catfish Study Group 22(1), 2021", url: "https://www.catfishstudygroup.org/pdf/journal/2021_1.pdf" }
    ],
    feedingNotes: [
      "Adult feeding frequency: No controlled L065 feeding-frequency study was found; offer a deliberate daily meal and adjust to body condition and waste production.",
      "Juvenile feeding frequency: Offer appropriately sized sinking foods daily as a practical baseline; confirm that juveniles feed and are not outcompeted.",
      "Fry feeding frequency: A captive account reports feeding sinking pellets after the yolk sac was absorbed, but does not establish a validated daily frequency; use small, frequent opportunities only as needed and remove residues.",
      "Suitable food types: Quality carnivore pellets and varied frozen invertebrates such as shrimp, mysis and insect larvae; molluscs may be accepted.",
      "Feeding behaviour and method: Bottom-feeding carnivore; deliver sinking food near sheltered areas and observe actual intake, especially in groups.",
      "Portion sizes: No measured species-specific ration is published; start with modest portions and adjust to consumption, body condition and filtration capacity.",
      "Feeding access in community aquariums: Use separate feeding locations where several plecos are kept and check that subordinate fish receive food.",
      "Leftover food and removal: Remove uneaten meaty foods promptly, including food trapped inside caves or behind rockwork.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced feeding response or poor growth.",
      "Signs of overfeeding: Persistent food residues, bloating, excess waste, rising nitrate or declining water quality."
    ]
  }),
  'pleco-l067': createPlecoResearchDraft({
    id: "pleco-l067",
    identification: "Yellow-spotted Stream Pleco — L067, *Pseudancistrus asurini* Silva, Roxo & Oliveira, 2015. This is a formally described species from the Rio Xingu basin. L067 was historically confused or traded under the L017 label, but L017 is now assigned to *Hopliancistrus wolverine*; keep the two canonical entries separate and do not add L017 or LDA15 as aliases of L067. The descriptive common name is used for catalogue clarity.",
    adultSizeAndFootprint: "Approximately 25 cm total length is reported; a documented specimen measured 195.8 mm standard length. A specialist database gives 120 cm as its recommended aquarium length. Provide a long, broad footprint with room for rock shelters and adult movement.",
    originAndHabitat: "Rio Xingu near Altamira and the Rio Iriri, including Cachoeira Grande and Cachoeira do Mucura, Pará, Brazil. It is associated with clear, flowing river habitats. The species was formally described in 2015.",
    waterAndStability: "Specialist records report 26–30°C and pH 5.0–7.0; another aquarium factsheet gives pH 6.0–7.0. GH, KH and TDS are not established by a species-specific consensus. Maintain warm, stable, clean and highly oxygenated water; ammonia and nitrite should remain at zero and nitrate low.",
    flowOxygenSubstrate: "Recreate a well-oxygenated flowing-water environment with strong filtration and current, while retaining sheltered resting areas. Use stable smooth rockwork, caves and secure crevices; keep open floor space and avoid unstable piles that can shift.",
    socialBehaviour: "Small groups are suggested by a specialist database and individual keeping is also possible. Adult males can be territorial, particularly toward other large loricariids. Males develop a broader head and stronger odontodes along the snout edge; this is a shape/ornament difference, not evidence of different adult size. Provide multiple retreats and monitor competition.",
    dietAndHealth: "Predominantly herbivorous aufwuchs grazer. Provide suitable algae/periphyton-based foods, vegetable matter and quality sinking herbivore foods; insect larvae, zooplankton and other animal foods may be taken as part of a varied diet. Do not treat it as exclusively herbivorous or feed it as a carnivorous cactus pleco.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established. The formal description documents the species and its Xingu-basin localities. Trade names such as Yellow-edged Bearded Pleco and Yellow Seam Pleco are used; retain L067 to protect identity. Current South African legal/import status is unchecked.",
    breeding: "Species-specific captive breeding, spawning substrate, clutch size, incubation and fry-rearing details were not verified. Cave use is noted at genus level but should not be presented as a confirmed L067 breeding protocol.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially suitable with robust, appropriately sized fish sharing warm, oxygen-rich flowing-water conditions, but adult males can be territorial toward other large loricariids. Ensure a 120 cm or longer footprint, several retreats and feeding access; do not assume it is peaceful with every pleco." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before import, transport, sale or possession.",
    unresolved: ["Species-specific GH, KH and TDS targets and measured flow conditions.","Captive lifespan and growth curve.","Reliable minimum group size and adult male aggression across different aquarium layouts.","Species-specific breeding, clutch, incubation and fry data.","Detailed nutritional proportions and feeding schedule by life stage.","Current South African legal/import status."],
    sources: [
      { label: "Silva, Roxo & Oliveira (2015) — Two new species of *Pseudancistrus* from the Amazon basin, northern Brazil, ZooKeys 482:21–34", url: "https://doi.org/10.3897/zookeys.482.6909" },
      { label: "Welsfans — *Pseudancistrus asurini* (L067) species and locality record", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=155" },
      { label: "ScotCat — *Pseudancistrus asurini* factsheet", url: "https://www.scotcat.com/loricariidae/pseudancistrus_asurini.htm" },
      { label: "Aquarium World — Gold Nuggets and Snowflakes (L017/L067 distinction)", url: "https://aquariumworld.nz/forums/fish/articles-guides/tropical-freshwater/gold-nuggets-and-snowflakes-baryancistrus-r10/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide regular daily access to a varied plant-rich sinking diet; no controlled L067-specific frequency study was found.",
      "Juvenile feeding frequency: Offer appropriately sized plant-rich foods daily as a practical baseline and monitor growth and body condition.",
      "Fry feeding frequency: No verified L067-specific fry diet or feeding frequency is available.",
      "Suitable food types: Algae and aufwuchs-based foods, vegetable matter and quality sinking herbivore foods; small invertebrate foods may form part of a varied diet.",
      "Feeding behaviour and method: Primarily grazes biofilm and aufwuchs from hard surfaces; supplement natural grazing with deliberate sinking feeds.",
      "Portion sizes: No measured species-specific ration is published; adjust portions to grazing opportunity, intake, body condition and waste.",
      "Feeding access in community aquariums: Provide more than one grazing and feeding area so other bottom-dwellers cannot monopolise food.",
      "Leftover food and removal: Remove uneaten fresh vegetables and prepared foods before they decay; clean trapped food from rockwork.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent vegetable or pellet residues, bloating, excess waste or declining water quality."
    ]
  }),

  'pleco-l068': createPlecoResearchDraft({
    id: "pleco-l068",
    identification: "Cotton-spotted Pleco — L068, *Baryancistrus* sp. Older generic listings call it Ancistrini sp.; specialist L-number databases place it in Baryancistrus. No formal species identity is established.",
    adultSizeAndFootprint: "Specialist records report over 25 cm total length and recommend an aquarium around 150 cm long. Provide a broad footprint and strong filtration.",
    originAndHabitat: "Transamazonica corridor between Altamira and Marabá, Pará, Brazil. Detailed microhabitat measurements are limited.",
    waterAndStability: "Reported 26–30°C and pH 6.0–7.0. GH, KH and TDS are unverified. Maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Use strong filtration, good oxygenation, secure rockwork and large retreats. Preserve open bottom space; precise natural current data are unavailable.",
    socialBehaviour: "Small groups are suggested by one specialist database; individual keeping is also possible. Group tolerance and male territoriality are not well documented.",
    dietAndHealth: "Reported as predominantly herbivorous. Provide algae/aufwuchs foods, vegetable matter and quality sinking herbivore foods.",
    lifespanGrowthSourcing: "Captive lifespan, growth curve and sexing criteria are unknown. Confirm L068 identity and locality; the available database notes very few recorded specimens. South African legal/import status is unchecked.",
    breeding: "No L068-specific captive breeding account was found. Clutch size, incubation, parental care and fry diet remain unknown.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a large, well-filtered aquarium with robust tankmates and adequate bottom space; adult size and uncertain social behaviour make small communities unsuitable." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species identity.","Natural microhabitat and flow.","Captive lifespan and growth.","GH, KH and TDS.","Group size and territoriality.","Breeding and fry care.","South African legal/import status."],
    sources: [
      { label: "Welsfans — Baryancistrus sp. L068 profile", url: "https://www.suedamerikafans.de/wels-datenbank/welsart/?art=156" },
      { label: "L-Welse — L-number index", url: "https://www.l-welse.com/index.php?page=l1" },
      { label: "ScotCat — Ancistrini sp. L068 record", url: "https://www.scotcat.com/loricariidae/ancistrini_sp_l68_1.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to plant-based foods; no L068-specific schedule is published.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth.",
      "Fry feeding frequency: No verified L068 fry schedule is available.",
      "Suitable food types: Algae/aufwuchs foods, vegetable matter and complete sinking herbivore foods.",
      "Feeding behaviour and method: Primarily a bottom grazer; provide grazing surfaces and sinking feeds.",
      "Portion sizes: No measured ration is published; adjust to intake and waste.",
      "Feeding access in community aquariums: Provide multiple grazing and feeding sites.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay.",
      "Signs of underfeeding: Thinning, hollow abdomen, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or deteriorating water."
    ]
  }),
  'pleco-l069': createPlecoResearchDraft({
    id: "pleco-l069",
    identification: "Orange-black Pleco — L069, undescribed Tapajós loricariid. Genus placement is disputed: L-Welse identifies adult specimens as Peckoltia sp., while Welsfans retains Ancistomus sp. Some trade records use broader Ancistrini wording. Keep the species undescribed and record the genus conflict.",
    adultSizeAndFootprint: "About 15 cm total length is reported; specialist guidance recommends an aquarium around 100 cm long.",
    originAndHabitat: "Rio Tapajós near Santarém, Pará, Brazil. Detailed field habitat measurements are limited.",
    waterAndStability: "Reported 26–30°C and pH 6.0–7.0; GH, KH and TDS are not established. Maintain clean, stable, oxygenated water.",
    flowOxygenSubstrate: "Provide good filtration, steady oxygenation, smooth rockwork, wood and caves, with open floor space for foraging.",
    socialBehaviour: "Specialist notes describe it as calm and peaceful. Adult males show stronger odontodes. Minimum group size is not established; provide multiple retreats.",
    dietAndHealth: "Omnivorous; accepts prepared dry foods, frozen/live invertebrates and vegetable foods. Offer a varied sinking diet.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. L-Welse records a pale white/yellow juvenile colour that may become warmer yellow in mature aquarium fish. Confirm locality and adult morphology. South African legal/import status is unchecked.",
    breeding: "No confirmed L069 captive spawn was located. Cave spawning and male brood care are suggested from related Peckoltia, but are not verified for this allocation.",
    communitySuitability: { verdict: "Conditional", reason: "Described as peaceful and potentially suitable for a community aquarium, provided bottom space, caves and feeding access are adequate." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Peckoltia versus Ancistomus genus placement.","Natural microhabitat and water chemistry.","Captive lifespan and growth.","Group size and territoriality.","Species-specific breeding and fry care.","South African legal/import status."],
    sources: [
      { label: "L-Welse — Peckoltia sp. L069 profile", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/81" },
      { label: "Welsfans — Ancistomus/Peckoltia sp. L069 profile", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=157" },
      { label: "Jack Fish Aquarismo — L069 Orange Black Pleco profile", url: "https://jackfishaquarismo.com.br/produto/cascudo-peckoltia-sp-l069-laranja-preto-14-cm/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a varied daily feeding opportunity; no controlled L069 schedule exists.",
      "Juvenile feeding frequency: Offer small sinking foods daily and check reliable intake.",
      "Fry feeding frequency: No verified L069 fry schedule is published.",
      "Suitable food types: Omnivore pellets/tablets, frozen/live invertebrates and vegetable foods.",
      "Feeding behaviour and method: Bottom-foraging omnivore; offer sinking foods near shelters.",
      "Portion sizes: No measured ration is published; adjust to consumption and water quality.",
      "Feeding access in community aquariums: Spread food across multiple bottom-feeding sites.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables promptly.",
      "Signs of underfeeding: Thinning, hollow abdomen or reduced feeding response.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l070': createPlecoResearchDraft({
    id: "pleco-l070",
    identification: "Zombie Pleco — L070, undescribed *Hypancistrus* sp. from the Rio Tapajós near Santarém, Pará, Brazil. Retain the code-based identity; do not assign a formal species name.",
    adultSizeAndFootprint: "Published size estimates range from about 12 cm to 16–18 cm total length. Aquarium recommendations range from 80 to 100 cm long; provide several caves and a broad bottom area.",
    originAndHabitat: "Rio Tapajós near Santarém, Pará, Brazil. A secretive, cave-associated species; exact natural microhabitat is poorly documented.",
    waterAndStability: "Reported 26–30°C and pH 5.5–7.5; one specialist database lists GH 0–20°dH and KH 0–7°dH. These are broad records, not a proven optimum. Keep water warm, clean and oxygen-rich.",
    flowOxygenSubstrate: "Strong biological filtration, high oxygenation and steady circulation with calmer resting pockets. Provide secure caves and rock crevices; wood can provide shelter.",
    socialBehaviour: "Reported as calm with conspecifics in groups, shy and mainly nocturnal. Males develop broader heads and stronger odontodes; cave competition may occur. Avoid mixing Hypancistrus species where hybridisation is a risk.",
    dietAndHealth: "Omnivorous with substantial animal-food acceptance: frozen brine shrimp, mosquito larvae, mussels and quality sinking foods. Juveniles may take more vegetable foods.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Do not identify it from grey colour alone. South African legal/import status is unchecked.",
    breeding: "Cave spawning and male guarding are reported. Provide multiple caves and monitor female safety during cave trapping. Exact clutch size, incubation and fry schedule are not consistently documented.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with peaceful fish that tolerate warm, oxygen-rich water and do not outcompete it for caves or food. Avoid mixing different Hypancistrus species where hybridisation is possible." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["True maximum adult size.","Preferred GH, KH and TDS.","Captive lifespan and growth.","Group size and male cave competition.","Clutch size, incubation and fry schedule.","South African legal/import status."],
    sources: [
      { label: "ScotCat — Hypancistrus sp. L070 factsheet", url: "https://www.scotcat.com/loricariidae/hypancistrus_sp_l70.htm" },
      { label: "L-Welse — Hypancistrus sp. L070 profile", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/82" },
      { label: "Catfish Codex — Hypancistrus sp. L070", url: "https://catfishcodex.com/page-one/hypancistrus/hypancistrus-sp-l70/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer a modest evening meal daily as a practical starting point; adjust to condition and waste.",
      "Juvenile feeding frequency: Offer small sinking foods daily and prevent competition from faster fish.",
      "Fry feeding frequency: Male brood care is reported, but no validated fry schedule was found.",
      "Suitable food types: Frozen brine shrimp, mosquito larvae, mussels and quality sinking foods; some vegetable foods for juveniles.",
      "Feeding behaviour and method: Shy, mainly nocturnal bottom feeder; offer sinking food near caves after lights dim.",
      "Portion sizes: No measured ration is published; use small portions that are consumed.",
      "Feeding access in community aquariums: Provide separate feeding spots near several retreats.",
      "Leftover food and removal: Remove uneaten meaty foods promptly, including cave residues.",
      "Signs of underfeeding: Hollow abdomen, sunken eyes or progressive thinning.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l071': createPlecoResearchDraft({
    id: "pleco-l071",
    identification: "Peppermint Bristlenose — L071, L181 and L249 are treated as one undescribed *Ancistrus* allocation, not three species. Preserve locality provenance: L071 is associated with Tapajós tributaries, L181 with the Negro region and L249 with Trombetas/Cuminá localities. Distinct from *Ancistrus dolichopterus* (L183).",
    adultSizeAndFootprint: "Specialist sources report approximately 25–30 cm total length and recommend a tank at least 120 cm long. This is much larger than many common bristlenose catfish; provide a broad footprint and strong filtration.",
    originAndHabitat: "Middle/lower Amazon tributaries including Tapajós, Tefé, Trombetas and Manacapuru, with locality varying by L-code. Keep provenance attached to specimens.",
    waterAndStability: "Reported approximately 24–29°C and pH 5.0–7.5. Conductivity limits vary; GH, KH and TDS are not established. Maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Good filtration and oxygenation, wood, secure caves and smooth surfaces. Preserve open floor space for a large adult.",
    socialBehaviour: "Adult males develop long facial tentacles; females usually have shorter tentacles around the mouth. Juveniles can resemble L183; fin-ray counts and locality help distinguish them. Provide multiple retreats and monitor adult male territoriality.",
    dietAndHealth: "Omnivorous. Offer vegetable foods, quality sinking tablets/pellets and suitable frozen/live animal foods. Do not rely on algae alone. Check newly imported fish for sunken eyes, hollow abdomen and poor feeding.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not quantified. Juvenile pale fin margins can change with maturity. ScotCat reports L071/L181/L249 as one species; preserve the original code and locality. South African legal/import status is unchecked.",
    breeding: "Ancistrus are cave spawners: female deposits an egg cluster in a male-selected cave, and the male guards eggs and newly hatched fry. A general yolk-sac period of about 4–7 days is reported for Ancistrus, not a measured L071 average. Exact clutch size remains unknown.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a robust community with peaceful, appropriately sized fish, but adult size and cave needs require a long tank, strong filtration and multiple retreats." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Whether all locality forms grouped under L071/L181/L249 are one variable species.","Captive lifespan and growth curve.","Preferred GH, KH and TDS.","Minimum group size and adult male aggression.","L071-specific clutch size and fry development.","South African legal/import status."],
    sources: [
      { label: "ScotCat — Ancistrus sp. L071", url: "https://www.scotcat.com/loricariidae/ancistrus_sp_l71.htm" },
      { label: "Catfish Codex — Ancistrus sp. L071", url: "https://catfishcodex.com/page-one/ancistrus/ancistrus-sp-l71/" },
      { label: "Ancistrus.at — L071 profile", url: "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l071/" },
      { label: "Welsfans — L-number index", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a varied daily feeding opportunity and adjust to body condition and grazing resources.",
      "Juvenile feeding frequency: Offer small sinking foods daily and ensure juveniles are not outcompeted.",
      "Fry feeding frequency: Feed suitable small foods after yolk absorption; L071-specific frequency is not established.",
      "Suitable food types: Vegetable foods, sinking tablets/pellets and suitable frozen/live animal foods.",
      "Feeding behaviour and method: Bottom-feeding omnivore; use sinking foods and observe each fish's intake.",
      "Portion sizes: No measured ration is published; use modest portions and adjust to consumption and waste.",
      "Feeding access in community aquariums: Feed at several locations so subordinate fish can reach food.",
      "Leftover food and removal: Remove uneaten vegetables and animal foods, especially from caves.",
      "Signs of underfeeding: Hollow abdomen, sunken eyes, thinning or failure to grow.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l072': createPlecoResearchDraft({
    id: "pleco-l072",
    identification: "Yellow Prince Tiger Pleco — L072, undescribed *Peckoltia* sp. from the Rio Tocantins near Cametá, Pará, Brazil. Do not assign a formal species name.",
    adultSizeAndFootprint: "Approximately 12 cm total length; specialist guidance recommends around 80 cm aquarium length. Provide open floor area, smooth hardscape and small caves.",
    originAndHabitat: "Rio Tocantins near Cametá, Pará, Brazil; Welsfans classifies the locality as clear water. Detailed microhabitat measurements are limited.",
    waterAndStability: "Reported 25–29°C and pH 5.5–7.5; ScotCat gives pH 6.0–7.5. GH, KH and TDS are unknown. Maintain stable, clean, well-oxygenated water.",
    flowOxygenSubstrate: "Good oxygenation and circulation with sheltered areas; provide smooth rockwork, caves and soft wood as furnishing, not as proof of obligate wood-eating.",
    socialBehaviour: "Described as non-aggressive and suitable for small groups. Males develop odontodes behind gill covers, on pectoral spines, posterior body and upper caudal rays. Exact group size is unknown.",
    dietAndHealth: "Omnivorous; accepts frozen/live foods, tablets, pellets and flake foods. Provide a varied sinking diet.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. No reliable sex-specific adult size difference is established. Confirm identity from L072 and locality. South African legal/import status is unchecked.",
    breeding: "Captive breeding has been reported, but a consistent L072-specific clutch size, incubation or fry schedule is unavailable. Cave spawning and male care are common in Peckoltia but not fully documented for this code.",
    communitySuitability: { verdict: "Yes", reason: "Specialist accounts describe a peaceful small-group fish suitable for community aquaria when caves, oxygenation and feeding access are provided." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species description.","Natural flow and substrate.","Captive lifespan and growth.","Minimum group size.","Detailed breeding and fry-care information.","South African legal/import status."],
    sources: [
      { label: "ScotCat — Peckoltia sp. L072", url: "https://www.scotcat.com/loricariidae/peckoltia_sp_1072.htm" },
      { label: "Welsfans — Peckoltia sp. L072", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=160" },
      { label: "Welsfans — L-number index", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to a varied diet; no controlled L072 schedule is available.",
      "Juvenile feeding frequency: Offer small sinking foods daily and monitor growth.",
      "Fry feeding frequency: No verified L072 fry schedule was found.",
      "Suitable food types: Frozen/live invertebrates, sinking tablets and pellets, flake foods and vegetable matter.",
      "Feeding behaviour and method: Bottom-feeding omnivore; place sinking food near shelters.",
      "Portion sizes: No measured ration is published; start modestly and adjust to intake.",
      "Feeding access in community aquariums: Spread food across multiple bottom-feeding areas.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables promptly.",
      "Signs of underfeeding: Thinning, hollow abdomen, reduced feeding response or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or deteriorating water."
    ]
  }),
  'pleco-l076': createPlecoResearchDraft({
    id: "pleco-l076",
    identification: "Orange-seam Pleco — L076, undescribed orange-fringed loricariid usually listed as *Peckoltia* sp. Specialist sources treat L099 as a colour form of L076, but AA's separate L099 candidate has not yet been reconciled; do not merge or create a second alias until that inventory change is handled. L265 is a similar form from another locality and remains separate.",
    adultSizeAndFootprint: "Reported approximately 12–15 cm total length, with some sources giving 15–18 cm. Aquarium guidance ranges from about 80 to 100 cm long. Provide caves and broad bottom space.",
    originAndHabitat: "Rio do Pará and tributaries in Pará, Brazil; some records mention Rio Anapu/Portel. L265 is associated with the Tapajós/Jamanxim system and must not be merged on appearance alone.",
    waterAndStability: "Reported around 25–30°C and pH approximately 6.0–7.0. GH, KH and TDS are not established. Maintain warm, stable, clean, oxygen-rich water and good movement.",
    flowOxygenSubstrate: "Provide circulation, oxygenation, secure rockwork, wood and caves; leave open floor space and avoid sharp decor.",
    socialBehaviour: "Described as peaceful and often manageable in groups after acclimation. Males develop stronger odontodes along the caudal peduncle. Mainly dusk/night active but may become visible by day. Provide several caves.",
    dietAndHealth: "Omnivorous grazer; offer varied sinking foods, vegetable matter and suitable frozen invertebrates. Wild-caught imports may need careful acclimation and conditioning.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Broad dark flank bars and orange fin margins are characteristic; colour intensity varies. L099 may be a colour form of L076; retain the separate AA candidate until formal reconciliation. South African legal/import status is unchecked.",
    breeding: "Cave spawning with male brood care and captive breeding are reported. Exact clutch size, incubation duration and repeatable fry schedule are not established.",
    communitySuitability: { verdict: "Yes", reason: "Generally peaceful and suitable for a planned community or small group if caves, water movement and feeding access are adequate. Keep L265 separate because locality and identity differ." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species description and genus placement.","L099 candidate consolidation decision.","Precise locality within Rio do Pará system.","Captive lifespan and growth.","GH, KH and TDS.","Clutch size, incubation and fry schedule.","South African legal/import status."],
    sources: [
      { label: "Aquarium Glaser — L076/L099 colour-form interpretation", url: "https://www.aquariumglaser.de/en/fisharchive/peckoltia-sp-l76-2/" },
      { label: "Catfish Codex — Peckoltia sp. L076/L099", url: "https://catfishcodex.com/page-one/peckoltia/peckoltia-sp-l76-l99/" },
      { label: "Welsfans — L-number index", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" },
      { label: "ScotCat — L076 factsheet", url: "https://www.scotcat.com/loricariidae/peckoltia_sp_l76.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to a varied omnivore diet and adjust to condition.",
      "Juvenile feeding frequency: Offer small sinking foods daily and monitor acclimation and intake.",
      "Fry feeding frequency: Cave breeding is reported, but no validated L076 fry schedule was found.",
      "Suitable food types: Sinking omnivore foods, vegetable matter and frozen/live invertebrates.",
      "Feeding behaviour and method: Bottom-foraging grazer; offer sinking foods near caves, especially after lights dim.",
      "Portion sizes: No measured ration is published; use modest portions and adjust to consumption.",
      "Feeding access in community aquariums: Provide multiple feeding points and check smaller fish receive food.",
      "Leftover food and removal: Remove uneaten frozen foods and fresh vegetables promptly.",
      "Signs of underfeeding: Thinning, hollow abdomen, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l077': createPlecoResearchDraft({
    id: "pleco-l077",
    identification: "Bruno Pleco — L077, undescribed *Hypostomus* in the cochliodon group from the Rio Parnaíba basin, Maranhão, Brazil. Sources conflict: some associate L077 with L137/*Hypostomus soniae* from the Tapajós, while other specialist records treat Parnaíba L077 as a separate form. Keep it separate from the existing L137 profile pending resolution.",
    adultSizeAndFootprint: "Some sources report around 30 cm standard length or more than 30 cm total length. Aquarium guidance ranges from a 120 × 45 cm base to 200 cm tank length. Plan conservatively for a large adult and a long aquarium, around 180–200 cm.",
    originAndHabitat: "Rio Parnaíba basin in Maranhão/Piauí, north-eastern Brazil, including the Riachão–Balsas area. Associated with flowing water and driftwood in the cochliodon group. Do not substitute the Tapajós locality of L137.",
    waterAndStability: "Published recommendations conflict: 21–27°C, pH 6.0–7.5 and 3–15°dGH in one account versus 25–30°C and pH 5.5–7.5 in other specialist records. Maintain stable, clean, oxygenated water and avoid extremes.",
    flowOxygenSubstrate: "Provide a large sandy floor, substantial driftwood for grazing, dimmer lighting, good oxygenation and steady movement.",
    socialBehaviour: "Species-specific temperament and group size are poorly documented. Provide large territories and visual barriers; monitor rather than assuming peaceful or aggressive behaviour.",
    dietAndHealth: "Cochliodon-group Hypostomus are wood-grazing specialists. Provide suitable seasoned driftwood plus complete sinking foods and appropriate plant matter; algae wafers alone are not a complete diet.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Do not confuse standard length with total length. L077/L137 identity conflict and locality differences require specimen-level confirmation. South African legal/import status is unchecked.",
    breeding: "No reliable L077-specific captive breeding record was found. Mud-bank spawning is suggested for some related forms but is unconfirmed for this allocation.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a large specialist aquarium with substantial wood, filtration, oxygenation and bottom space. Adult size and uncertain temperament make small communities unsuitable." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Whether Parnaíba L077 is distinct from L137 Hypostomus soniae.","True adult TL versus SL.","Conflicting temperature and hardness recommendations.","Social behaviour and group size.","Diet proportions and captive feeding schedule.","Breeding and fry data.","South African legal/import status."],
    sources: [
      { label: "Seriously Fish — Hypostomus sp. L077/137", url: "https://www.seriouslyfish.com/species/hypostomus-sp" },
      { label: "Welsfans — L077/L078 L-number records", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" },
      { label: "AquaInfo — L-number explanation and L077/L137 interpretation", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" },
      { label: "ScotCat — Hypostomus soniae/L137", url: "https://www.scotcat.com/loricariidae/hypostomus_soniae.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Maintain access to suitable seasoned wood and offer regular daily complete sinking foods.",
      "Juvenile feeding frequency: Keep appropriate wood available and offer small sinking foods daily.",
      "Fry feeding frequency: No verified L077 fry schedule is available.",
      "Suitable food types: Seasoned driftwood, complete sinking foods and suitable plant matter.",
      "Feeding behaviour and method: Wood-grazing bottom feeder; maintain accessible wood surfaces and observe grazing.",
      "Portion sizes: No measured ration is published; adjust prepared food to intake and adult waste load.",
      "Feeding access in community aquariums: Provide multiple wood surfaces and feeding locations.",
      "Leftover food and removal: Remove uneaten prepared foods promptly; replace wood only when deteriorating.",
      "Signs of underfeeding: Hollow abdomen, thinning, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent food residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l078': createPlecoResearchDraft({
    id: "pleco-l078",
    identification: "Velhomonge Pleco — L078, *Hypostomus velhomonge*. Specialist L-number databases identify this as a described species, not an unidentified Hypostomus. It belongs to the Parnaíba basin fauna of Maranhão and Piauí, Brazil.",
    adultSizeAndFootprint: "Specialist records report about 30 cm total length and recommend around 150 cm aquarium length. Provide a broad footprint and strong filtration.",
    originAndHabitat: "Reported from Rio Balsas, Rio Grajaú, Rio Parnaíba, Arroio Muquém, Rio Corrente, Rio Gurguéia and Rio Uruçuí Vermelho in Maranhão and Piauí. Detailed habitat and flow measurements are limited.",
    waterAndStability: "Specialist L-number listings report around 25–30°C. Reliable pH, GH, KH and TDS consensus was not found. Maintain stable, clean and well-oxygenated water.",
    flowOxygenSubstrate: "Provide open bottom space, secure wood and rockwork, strong biological filtration and good oxygenation. Exact substrate and current preferences require better species-specific data.",
    socialBehaviour: "Reliable species-specific group size and temperament were not established. Provide separate shelters and monitor conspecific interactions.",
    dietAndHealth: "Specific diet data are limited. Offer a varied complete sinking diet with plant and animal components; do not label it an obligate wood-eater without stronger species-specific evidence.",
    lifespanGrowthSourcing: "IUCN status is listed as Least Concern in specialist records. Captive lifespan and growth curve are unknown. Keep L078 distinct from L077, another Parnaíba allocation. South African legal/import status is unchecked.",
    breeding: "No reliable L078 captive spawning, clutch, incubation or fry-care record was located.",
    communitySuitability: { verdict: "Conditional", reason: "Only in a large aquarium with strong filtration and adequate floor space; adult size and limited behaviour/diet evidence require careful monitoring." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Species-specific pH, GH, KH and TDS.","Natural habitat, flow and substrate.","Detailed diet.","Captive lifespan and growth.","Social behaviour and compatibility.","Breeding and fry care.","South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus velhomonge/L078 database", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" },
      { label: "L-Welse — L-number index", url: "https://www.l-welse.com/index.php?page=l1" },
      { label: "L-Welse forum — L078 identified as Hypostomus velhomonge", url: "https://www.l-welse.com/forum/showthread.php?t=37102" },
      { label: "AquariumDomain — L078 reference entry", url: "https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide regular daily access to a varied sinking diet; exact frequency is not established.",
      "Juvenile feeding frequency: Offer appropriately sized sinking foods daily and monitor growth.",
      "Fry feeding frequency: No verified L078 fry schedule is available.",
      "Suitable food types: Complete sinking foods with plant and animal components; proportions remain unresolved.",
      "Feeding behaviour and method: Bottom-feeding loricariid; offer sinking foods near shelters.",
      "Portion sizes: No measured ration is published; adjust to intake and filtration.",
      "Feeding access in community aquariums: Provide more than one feeding area.",
      "Leftover food and removal: Remove uneaten food promptly and clean hardscape residues.",
      "Signs of underfeeding: Thinning, hollow abdomen, reduced feeding or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l087': createPlecoResearchDraft({
    id: "pleco-l087",
    identification: "Iron-faced Pleco — L087, undescribed *Hypostomus* sp. from the Rio Xingu near Altamira, Pará, Brazil. Retain the code-based identification; no formal species name was confirmed.",
    adultSizeAndFootprint: "Specialist records report about 25–30 cm total length and recommend at least 150 cm aquarium length. Provide a broad floor area and strong filtration.",
    originAndHabitat: "Rio Xingu near Altamira, Pará, Brazil; specialist records classify the locality as clear water. Detailed depth and flow data are limited.",
    waterAndStability: "Reported 26–30°C, pH 5.5–7.5, KH 0–10°dH and GH 0–20°dH. These are broad ranges, not a single ideal target. Maintain stable, clean, oxygenated water.",
    flowOxygenSubstrate: "Use strong biological filtration and good movement, stable rockwork, wood and several retreats while retaining open bottom space.",
    socialBehaviour: "Described as lively and generally compatible, but increasingly territorial with age. Small groups are suggested by one specialist database; monitor adult interactions and provide separate retreats.",
    dietAndHealth: "Reported as omnivorous and accepting frozen foods, prepared dry foods and vegetables. Some aquarium plants may be eaten or disturbed.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Males may develop longer pectoral and larger pelvic fins; no reliable sex-specific adult body-size difference is established. South African legal/import status is unchecked.",
    breeding: "Specialist database lists breeding as unknown. Do not present mud-bank spawning as confirmed for L087.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially suitable with robust community fish only in a very large aquarium; adult size and increasing territoriality require space, filtration and multiple retreats." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species identity.","Exact maximum size and growth curve.","Preferred water chemistry within reported ranges.","Adult territoriality and group size.","Captive lifespan and breeding biology.","South African legal/import status."],
    sources: [
      { label: "L-Welse — Hypostomus sp. L087 profile", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/2/cat/2" },
      { label: "Welsfans — Hypostomus sp. L087 profile", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=175" },
      { label: "ScotCat — Hypostomus sp. L087 factsheet", url: "https://www.scotcat.com/loricariidae/hypostomus_sp_l87_1.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer a varied daily feeding opportunity; no controlled L087 schedule is available.",
      "Juvenile feeding frequency: Offer appropriately sized sinking foods daily and monitor growth.",
      "Fry feeding frequency: No verified L087 fry schedule is available.",
      "Suitable food types: Quality omnivore sinking foods, frozen foods and suitable vegetables.",
      "Feeding behaviour and method: Bottom-feeding omnivore; deliver sinking foods where it can feed without competition.",
      "Portion sizes: No measured ration is published; adjust to consumption and adult bioload.",
      "Feeding access in community aquariums: Provide multiple feeding areas.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables promptly.",
      "Signs of underfeeding: Thinning, hollow abdomen, reduced feeding or poor growth.",
      "Signs of overfeeding: Persistent residues, bloating, excess waste or declining water quality."
    ]
  }),


  'pleco-l088': createPlecoResearchDraft({
    id: "pleco-l088",
    identification: "Black Rio Negro Ancistrus — L088, an undescribed *Ancistrus* form from the middle Rio Negro basin, Amazonas, Brazil. It is a dark, largely unmarked fish with a characteristic dark spot at the base of the dorsal fin. Keep it distinct from L089 and other honeycomb-patterned Ancistrus.",
    adultSizeAndFootprint: "Reported size is inconsistent: Welsfans gives approximately 20 cm total length, while older specialist husbandry records commonly describe smaller adults. Use a conservative 100–120 cm aquarium footprint until mature specimens and measurements are better documented.",
    originAndHabitat: "Middle Rio Negro basin, Amazonas, Brazil; clear-water drainage. Exact collection microhabitat and seasonal habitat data are limited.",
    waterAndStability: "Welsfans reports 25–29°C and pH 4.5–7.0. These are broad source ranges, not a prescription to run an aquarium at extreme acidity. GH, KH and TDS targets are not sufficiently established; maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Provide strong filtration, high dissolved oxygen, wood, smooth surfaces and secure caves. Maintain open floor area and shaded retreats; do not assume a fast-water specialist current without field evidence.",
    socialBehaviour: "Specialist accounts describe a relatively peaceful Ancistrus that can be kept singly or in small groups. Provide multiple caves and monitor mature males for cave competition.",
    dietAndHealth: "Predominantly vegetarian grazer. Offer aufwuchs, algae-based foods, vegetables and complete sinking herbivore foods; wood should be available as part of the habitat and grazing surface. Do not rely on tank algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not established. Confirm the dark dorsal-base spot and Rio Negro provenance because generic black Ancistrus trade labels are unreliable. South African legal/import status remains unchecked.",
    breeding: "Ancistrus are cave spawners with male egg and fry guarding. L088 has been bred in captivity, but a reliable L088-specific clutch-size and fry-development schedule was not established in the reviewed evidence.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially suitable with peaceful fish of compatible size and water needs, provided the aquarium has adequate floor area, caves, oxygenation and feeding access. Do not treat it as a small generic bristlenose without confirming adult size." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Conflicting adult-size reports.","Exact microhabitat and current preference.","GH, KH and TDS.","L088-specific clutch size, incubation and fry first-food schedule.","Captive lifespan and growth curve.","South African legal/import status."],
    sources: [
      { label: "Welsfans — Ancistrus sp. L088 profile", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=176" },
      { label: "Aquarium Glaser — Black Rio Negro Ancistrus L088", url: "https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/ancistrus_sp_black_rio_negro_l88__en/" },
      { label: "L-Welse — Ancistrus L088 species record", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/100/cat/44" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to suitable plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth and body condition.",
      "Fry feeding frequency: Begin suitable fine foods after yolk absorption; an L088-specific schedule is not established.",
      "Suitable food types: Aufwuchs, algae-based foods, vegetables and complete sinking herbivore foods.",
      "Feeding behaviour and method: Bottom grazer; provide food on several surfaces and at sheltered feeding points.",
      "Portion sizes: No measured L088 ration is published; adjust to observed intake without leaving persistent waste.",
      "Feeding access in community aquariums: Use more than one feeding point so the fish is not displaced by faster tankmates.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before they decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, loss of condition or poor juvenile growth.",
      "Signs of overfeeding: Persistent food residue, bloating, excess faeces or deteriorating water quality."
    ]
  }),
  'pleco-l089': createPlecoResearchDraft({
    id: "pleco-l089",
    identification: "Purus Bristlenose — L089, an undescribed *Ancistrus* form associated with the Rio Purus region of Brazil. Its cream-coloured honeycomb pattern is reported to persist into adulthood, unlike some similar Ancistrus forms whose juvenile pattern darkens. Keep separate from L088 and L111.",
    adultSizeAndFootprint: "Approximately 10–12 cm total length is reported. A 60–80 cm tank length appears in specialist profiles, but a longer footprint is preferable for a group and to provide multiple caves.",
    originAndHabitat: "Rio Purus region, Amazonas, Brazil; fish are reported as shipped through Manaus. Detailed natural habitat and flow measurements remain sparse.",
    waterAndStability: "Reported around 25–29°C and pH 6–8, with conductivity below 450 µS/cm in one specialist profile. Conductivity is not interchangeable with TDS. GH and KH are not established; prioritise stable, clean, oxygenated water.",
    flowOxygenSubstrate: "Provide good biological filtration, high oxygenation, wood, smooth grazing surfaces and caves. Keep the substrate clean and leave enough floor area for access to shelters.",
    socialBehaviour: "Typical Ancistrus cave-oriented behaviour is expected. Small groups may be kept where space and shelter permit, but adult male cave competition should be monitored.",
    dietAndHealth: "Ancistrus are primarily plant/aufwuchs grazers. Offer algae and biofilm, vegetables, wood-associated grazing surfaces and complete sinking herbivore foods. Ensure imported or newly acquired fish are visibly feeding and not hollow-bellied.",
    lifespanGrowthSourcing: "The L-number remains an undescribed form; IUCN status is not evaluated. Captive lifespan and growth curve are not documented. Verify the persistent honeycomb pattern and Rio Purus provenance; South African legal/import status is unchecked.",
    breeding: "No reliable L089-specific captive breeding record was confirmed in the reviewed sources. Ancistrus generally spawn in caves and males guard the eggs; do not assign a species-specific clutch size or fry timetable.",
    communitySuitability: { verdict: "Conditional", reason: "May suit a peaceful community with compatible water needs and calm tankmates, provided several caves and feeding stations are available. Avoid large predatory or highly competitive bottom dwellers." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species identity.","Precise natural habitat and flow.","L089-specific breeding evidence and fry schedule.","Captive lifespan and growth curve.","GH, KH and TDS.","South African legal/import status."],
    sources: [
      { label: "Ancistrus.at — Ancistrus sp. L089 profile", url: "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l089/" },
      { label: "Aquarist Atlas — Purus Bristlenose L089", url: "https://www.aquaristatlas.com/plecos/ancistrus-sp-l089/" },
      { label: "Welsfans — L-number database", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily; check that young fish are not outcompeted.",
      "Fry feeding frequency: No L089-specific frequency or first-food schedule is established.",
      "Suitable food types: Aufwuchs, algae and biofilm, vegetables, wood-associated grazing and complete herbivore foods.",
      "Feeding behaviour and method: Bottom-grazing Ancistrus; place sinking food near sheltered caves and grazing surfaces.",
      "Portion sizes: No measured ration is published; use modest portions and adjust to intake and waste.",
      "Feeding access in community aquariums: Provide multiple feeding points and check the fish's abdomen and activity.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, lethargy or poor juvenile growth.",
      "Signs of overfeeding: Uneaten food, bloating, excessive waste or declining water quality."
    ]
  }),
  'pleco-l099': createPlecoResearchDraft({
    id: "pleco-l099",
    identification: "Peckoltia Pleco L099 — the L-number is widely associated with the lighter-looking form of the Orange-seam Pleco L076 (*Peckoltia* sp.) from the Rio do Pará region. Specialist sources disagree on whether L099 should be maintained as a separate trade form or treated as a colour/state variant of L076. Keep the existing catalogue candidate separate for now; do not merge it or add L099 as an alias until the AA identity decision is formally resolved.",
    adultSizeAndFootprint: "Sources for the L076/L099 complex report approximately 13–15 cm total length. Seriously Fish recommends a 120 × 45 cm base for the combined form; this is a cautious footprint reference, not proof that every L099-labelled fish reaches that size.",
    originAndHabitat: "Associated with the Rio do Pará and tributaries in Pará, Brazil. L099 has been described as a paler colour expression of L076; provenance and appearance should be recorded together.",
    waterAndStability: "Reported 25–29°C, pH approximately 5.5–7.5 and hardness around 1–12 dGH for the L076/L099 complex. KH and TDS are not independently established. Maintain stable, warm, well-oxygenated water.",
    flowOxygenSubstrate: "Use strong filtration and good oxygenation, with smooth rockwork, wood, caves and open bottom space. Provide a stable, clean substrate and avoid stagnant areas.",
    socialBehaviour: "Some sources describe peaceful group keeping; other care summaries rate temperament and community suitability as uncertain. Provide multiple retreats and watch for territorial competition, especially around caves.",
    dietAndHealth: "Omnivorous Peckoltia-type feeding is reported: varied sinking foods, suitable frozen/live foods and vegetable matter. It may graze algae but should not be treated as an algae-only fish.",
    lifespanGrowthSourcing: "Formal species identity and the status of L099 relative to L076 remain unresolved. Adult lifespan and growth curve are not documented. South African legal/import status has not been checked.",
    breeding: "The L076/L099 complex is reported as a cave-spawner with male brood care. No reliable L099-only clutch, incubation or fry schedule was confirmed.",
    communitySuitability: { verdict: "Conditional", reason: "Use a spacious, well-oxygenated aquarium with peaceful tankmates and multiple caves. Because sources disagree on social behaviour and L099 identity, avoid assuming it is interchangeable with every orange-edged pleco." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Whether L099 is a colour/state form of L076 or a separately diagnosable locality form.","Exact adult size of L099 independent of L076.","Natural microhabitat and flow.","Conflicting social/compatibility descriptions.","L099-specific breeding and fry schedule.","South African legal/import status."],
    sources: [
      { label: "Seriously Fish — Peckoltia sp. L076/L099", url: "https://www.seriouslyfish.com/species/peckoltia-sp-l076" },
      { label: "Aquarium Glaser — L076 and L099 colour-form discussion", url: "https://www.aquariumglaser.de/en/fisharchive/peckoltia-sp-l76-2/" },
      { label: "ScotCat — Peckoltia sp. L076/L099", url: "https://www.scotcat.com/loricariidae/peckoltia_sp_l076.htm" },
      { label: "Welsfans — Peckoltia sp. L099", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=187" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer a varied feeding opportunity daily; adjust to grazing and observed intake.",
      "Juvenile feeding frequency: Offer small sinking omnivore foods daily and ensure subordinate juveniles feed.",
      "Fry feeding frequency: No verified L099-specific first-food schedule is available.",
      "Suitable food types: Quality sinking omnivore foods, suitable frozen/live foods and vegetable matter.",
      "Feeding behaviour and method: Bottom-feeding omnivore; distribute sinking foods near separate retreats.",
      "Portion sizes: No measured ration is published; adjust portions to intake and waste.",
      "Feeding access in community aquariums: Use multiple feeding points and observe individual access.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced activity, poor growth or loss of body condition.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or water-quality decline."
    ]
  }),
  'pleco-l100': createPlecoResearchDraft({
    id: "pleco-l100",
    identification: "Powder-spot Bristlenose — L100, an undescribed *Ancistrus* form from the Xingu region near Altamira, Pará, Brazil; LDA075 is recorded as an associated identifier. It is reported to have a very flat body, large sucker mouth, relatively large eyes and tiny pale spots. Do not confuse it with L180 solely from superficial similarity.",
    adultSizeAndFootprint: "Reported around 12–15 cm total length. Specialist recommendations range from approximately 80 cm tank length; provide a broad floor area, caves and strong filtration.",
    originAndHabitat: "Rio Xingu near Altamira, Pará, Brazil. Detailed habitat depth, flow and seasonal conditions are not well documented.",
    waterAndStability: "Reported 26–30°C and pH 5.5–7.5. GH, KH and TDS are not reliably established for this undescribed form. Maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Use good filtration and oxygenation, smooth grazing surfaces, wood and secure caves. Avoid stagnant water and provide shaded retreats.",
    socialBehaviour: "General Ancistrus cave-oriented behaviour is expected; monitor adult males around preferred caves. Do not infer a species-specific group requirement from genus-level husbandry alone.",
    dietAndHealth: "Ancistrus are primarily plant/aufwuchs grazers. Provide algae and biofilm, vegetables and complete sinking herbivore foods; offer varied food rather than relying on algae alone.",
    lifespanGrowthSourcing: "Captive lifespan and growth rate are not established. L100 and LDA075 are associated in specialist records; L180 is similar-looking but not confirmed as the same fish. South African legal/import status is unchecked.",
    breeding: "Ancistrus generally spawn in caves or crevices; the male guards the egg cluster and fry. L100 has no sufficiently detailed species-specific clutch or fry schedule in the reviewed sources.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially suitable with peaceful fish of compatible size and water requirements where cave access, oxygenation and feeding access are adequate. Monitor adult male territoriality." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species description and exact identity.","L100/LDA075 versus L180 relationship.","Natural flow and microhabitat.","GH, KH and TDS.","L100-specific breeding and fry details.","South African legal/import status."],
    sources: [
      { label: "ScotCat — Ancistrus sp. L100", url: "https://www.scotcat.com/loricariidae/ancistrus_sp_l100.htm" },
      { label: "Ancistrus.at — Ancistrus sp. L100 profile", url: "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l100/" },
      { label: "Welsfans — L-number database", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth.",
      "Fry feeding frequency: No verified L100-specific feeding schedule is available.",
      "Suitable food types: Aufwuchs, algae/biofilm, vegetables and complete sinking herbivore foods.",
      "Feeding behaviour and method: Bottom grazer; make food available on surfaces and near sheltered retreats.",
      "Portion sizes: No measured ration is published; adjust to actual intake and waste.",
      "Feeding access in community aquariums: Use multiple feeding sites and check that the fish is not displaced.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing or loss of condition.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or poor water quality."
    ]
  }),
  'pleco-l101': createPlecoResearchDraft({
    id: "pleco-l101",
    identification: "Large-spotted Hypostomus — L101, an undescribed *Hypostomus* from the Rio Araguaia drainage in Goiás/Pará, Brazil. It is not a small Ancistrus-type pleco; retain the Hypostomus identification and L-number.",
    adultSizeAndFootprint: "Welsfans reports over 20 cm total length and recommends an aquarium around 150 cm long. Plan for a large adult and substantial bioload.",
    originAndHabitat: "Rio Araguaia drainage, Goiás and Pará, Brazil; listed as clear-water habitat. Detailed microhabitat and flow measurements are limited.",
    waterAndStability: "Reported 25–29°C and pH 5.5–7.5. GH, KH and TDS are not established for L101. Maintain stable, clean water with strong oxygenation and efficient waste processing.",
    flowOxygenSubstrate: "Provide robust biological filtration, good water movement and oxygenation, stable rockwork, wood and large retreats. Preserve substantial open bottom space.",
    socialBehaviour: "Small groups are suggested by one specialist database, but species-specific social observations are sparse. With its large adult size, monitor territorial interactions and provide multiple retreats.",
    dietAndHealth: "Reported as predominantly vegetarian. Offer aufwuchs, algae-based foods, vegetables and complete sinking herbivore foods. Avoid relying on naturally occurring algae as the sole food source.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are unknown. Male/female size differences are not established; do not publish sex-specific size lines. South African legal/import status is unchecked.",
    breeding: "No reliable L101-specific captive breeding report was confirmed. Do not copy breeding details from other Hypostomus species.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a large, mature aquarium with strong filtration, broad floor area and robust tankmates. Its reported adult size makes it unsuitable for small community tanks." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species identity.","Exact maximum size and growth curve.","Natural flow and substrate details.","GH, KH and TDS.","Social behaviour and group size.","Breeding and fry care.","South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus sp. L101 profile", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=189" },
      { label: "Welsfans — L-number database L101–L200", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=200&db_lnr_von=101" },
      { label: "Welse.net — L-number list L101–L200", url: "https://www.welse.net/seiten/l_nummern_liste101bis200.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth.",
      "Fry feeding frequency: No verified L101-specific fry schedule is available.",
      "Suitable food types: Aufwuchs, algae-based foods, vegetables and complete sinking herbivore foods.",
      "Feeding behaviour and method: Bottom-feeding grazer; provide food across multiple surfaces.",
      "Portion sizes: No measured ration is published; adjust to the large adult's intake and waste output.",
      "Feeding access in community aquariums: Use multiple feeding points and prevent faster tankmates from monopolising food.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, poor growth or loss of body condition.",
      "Signs of overfeeding: Persistent food residue, bloating, excess waste or declining water quality."
    ]
  }),
  'pleco-l103': createPlecoResearchDraft({
    id: "pleco-l103",
    identification: "Giraffe Peckoltia — L103, an undescribed *Peckoltia* sp. reported from near Puerto Ayacucho in Venezuela. Some older L-number lists qualify the genus assignment as uncertain; retain *Peckoltia* sp. provisionally rather than inventing a species name.",
    adultSizeAndFootprint: "ScotCat reports approximately 12 cm total length; Welsfans recommends around 80 cm aquarium length. Provide a broad floor area and secure caves.",
    originAndHabitat: "Orinoco drainage near Puerto Ayacucho, Amazonas, Venezuela. Precise collection site and microhabitat remain uncertain.",
    waterAndStability: "Reported 25–29°C and pH 6.0–7.5. GH, KH and TDS are not reliably established for this L-number. Maintain warm, stable, clean and oxygen-rich water.",
    flowOxygenSubstrate: "Use good filtration and oxygenation, smooth rocks, wood and caves. Provide shaded retreats and open bottom space.",
    socialBehaviour: "Peckoltia are often described as non-aggressive and can be kept in groups, but L103-specific social observations are limited. Provide several caves and monitor territorial behaviour.",
    dietAndHealth: "Omnivorous. Offer varied sinking foods, suitable frozen/live foods, quality prepared foods and vegetable matter. Do not rely on algae alone.",
    lifespanGrowthSourcing: "Formal species identity, lifespan and growth curve are unknown. Verify the characteristic pattern and Venezuelan provenance; South African legal/import status is unchecked.",
    breeding: "Peckoltia are generally cave-spawning loricariids with male brood care, but no L103-specific clutch, incubation or fry schedule was confirmed.",
    communitySuitability: { verdict: "Conditional", reason: "May suit a peaceful community with compatible water needs if there is sufficient bottom space, oxygenation, caves and feeding access. Avoid aggressive or highly competitive bottom dwellers." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal species identity and genus placement.","Exact locality and natural habitat.","GH, KH and TDS.","L103-specific social and breeding evidence.","Captive lifespan and growth curve.","South African legal/import status."],
    sources: [
      { label: "ScotCat — Peckoltia sp. L103", url: "https://www.scotcat.com/loricariidae/peckoltia_sp_l103.htm" },
      { label: "Welsfans — L-number database L101–L200", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=200&db_lnr_von=101" },
      { label: "Welse.net — L-number list L101–L200", url: "https://www.welse.net/seiten/l_nummern_liste101bis200.htm" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer varied food daily; adjust to body condition and observed intake.",
      "Juvenile feeding frequency: Offer small sinking omnivore foods daily and check access.",
      "Fry feeding frequency: No verified L103-specific fry schedule is available.",
      "Suitable food types: Sinking omnivore foods, suitable frozen/live foods and vegetable matter.",
      "Feeding behaviour and method: Bottom-feeding omnivore; place sinking food near separate retreats.",
      "Portion sizes: No measured ration is published; adjust to consumption and waste.",
      "Feeding access in community aquariums: Provide several feeding points so subordinate fish can feed.",
      "Leftover food and removal: Remove uneaten animal foods and vegetables promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced feeding activity or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or water-quality decline."
    ]
  }),
  'pleco-l104': createPlecoResearchDraft({
    id: "pleco-l104",
    identification: "Clown Pleco — L104 is associated with *Panaqolus cf. maccus* from the Orinoco drainage near Puerto Ayacucho, Venezuela. Do not automatically equate L104 with the formally described *Panaqolus maccus* L162/LDA22: specialist databases distinguish the L104 form as cf. maccus, while other older sources group the codes together.",
    adultSizeAndFootprint: "Approximately 6–8 cm total length is reported for the L104 form. A tank at least 60 cm long is cited for permanent keeping; a larger footprint is needed for a group.",
    originAndHabitat: "Orinoco drainage near Puerto Ayacucho, Amazonas, Venezuela; some older accounts also discuss similar Rio Negro forms. Record locality with the fish rather than treating every Clown Pleco trade label as identical.",
    waterAndStability: "Reported around 24–29°C and pH 5.0–7.5; GH up to approximately 20 dGH is reported in one husbandry record. These broad values are not a single ideal target. KH and TDS remain unverified; maintain stable, clean water.",
    flowOxygenSubstrate: "Provide wood for grazing, good filtration, oxygenation, smooth surfaces and several small caves. Sand or fine smooth gravel is suitable; avoid sharp substrate.",
    socialBehaviour: "Described as lively and generally manageable; minor conspecific disputes may occur. Individual keeping is possible; groups need a larger floor area and multiple caves.",
    dietAndHealth: "Wood-associated grazer. Provide suitable aquarium wood, varied sinking foods and vegetable matter. Do not rely on wood alone; offer a nutritionally complete diet.",
    lifespanGrowthSourcing: "Captive lifespan and growth curve are not quantified. L104 is not automatically interchangeable with L105 or L448; specialist sources describe related forms and possible affinity to *Panaqolus maccus*. South African legal/import status is unchecked.",
    breeding: "Cave-spawning behaviour is reported for the L104 complex, with the male guarding the clutch. Exact L104 clutch size, incubation and fry first-food schedule remain uncertain.",
    communitySuitability: { verdict: "Conditional", reason: "Generally peaceful and small, but requires wood, caves and reliable feeding access. Keep with calm fish of compatible water requirements; monitor disputes if several males are housed together." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Relationship between L104, L105, L162/LDA22 and L448.","Formal species identity of L104.","Natural habitat and flow.","KH and TDS.","L104-specific clutch size and fry schedule.","Captive lifespan and South African legal/import status."],
    sources: [
      { label: "ScotCat — Panaqolus maccus / Clown Pleco", url: "https://www.scotcat.com/loricariidae/panaqolus_maccus.htm" },
      { label: "L-Welse — Panaqolus sp. L104", url: "https://l-welse.com/reviewpost/showproduct.php/product/116" },
      { label: "Welsfans — Panaqolus cf. maccus L104 and species group", url: "https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Panaqoco" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer daily access to wood-associated grazing and a complete varied diet.",
      "Juvenile feeding frequency: Offer small sinking foods daily; ensure young fish are not outcompeted.",
      "Fry feeding frequency: No verified L104-specific fry schedule is available.",
      "Suitable food types: Suitable wood, sinking omnivore foods and vegetable matter.",
      "Feeding behaviour and method: Grazes on wood and feeds from the bottom; provide food near retreats.",
      "Portion sizes: No measured ration is published; adjust to consumption and avoid excess wood/food waste.",
      "Feeding access in community aquariums: Provide multiple sheltered feeding sites.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces or declining water quality."
    ]
  }),
  'pleco-l105': createPlecoResearchDraft({
    id: "pleco-l105",
    identification: "Panaqolus Pleco L105 — an undescribed *Panaqolus cf. maccus* form from the Orinoco drainage near Puerto Ayacucho, Venezuela. It is closely related to the L104/L448 clown-pleco complex, but specialist databases retain L105 as a separate L-number form and report only limited specimens. Keep L105 separate from L104 and L162/LDA22 pending a defensible identity decision.",
    adultSizeAndFootprint: "Approximately 6–8 cm total length is reported, but one specialist database notes that only a single animal was recorded. A 60 cm tank length is listed as a baseline; group keeping requires more floor area and caves.",
    originAndHabitat: "Orinoco drainage near Puerto Ayacucho, Amazonas, Venezuela. The exact collection microhabitat is not documented.",
    waterAndStability: "Reported 24–29°C and pH 5.0–7.5; GH up to approximately 20 dGH appears in older L-number husbandry records. Treat these as provisional, not an established ideal. KH and TDS are unknown; maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Provide wood, caves, smooth surfaces and good oxygenation. Sand or fine smooth gravel is suitable. Use strong biological filtration without allowing detritus to accumulate in caves.",
    socialBehaviour: "General Panaqolus reports describe lively, usually manageable fish with occasional minor disputes. L105-specific social evidence is very limited; provide multiple retreats and do not assume group compatibility from the genus alone.",
    dietAndHealth: "Wood-associated grazer; offer suitable wood and a varied complete diet with sinking foods and vegetable matter. Monitor body condition because wood alone is not a complete diet.",
    lifespanGrowthSourcing: "L105 remains undescribed and is not confirmed as identical to L104, L162/LDA22 or L448. Captive lifespan, growth and export status are unknown. South African legal/import status is unchecked.",
    breeding: "No L105-specific captive breeding evidence was confirmed. General Panaqolus cave-spawning behaviour must not be presented as a verified L105 breeding record.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially suitable with peaceful fish of compatible water needs in a well-oxygenated aquarium with wood, caves and secure feeding access. Identity and social evidence remain limited." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Formal identity and relationship to L104/L162/LDA22/L448.","Very limited specimen record and uncertain adult size.","Natural microhabitat and flow.","KH and TDS.","L105-specific social and breeding evidence.","Captive lifespan and South African legal/import status."],
    sources: [
      { label: "Welsfans — Panaqolus cf. maccus L105", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=193" },
      { label: "L-Welse — Panaqolus sp. L105", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/117/cat/all" },
      { label: "Welsfans — Panaqoco species group", url: "https://www.suedamerikafans.de/en/wels-datenbank/arten-gruppe/?artgruppe_name=Panaqoco" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to wood-associated grazing and a varied complete diet.",
      "Juvenile feeding frequency: Offer small sinking foods daily and monitor growth.",
      "Fry feeding frequency: No L105-specific fry feeding schedule is known.",
      "Suitable food types: Suitable wood, sinking omnivore foods and vegetable matter.",
      "Feeding behaviour and method: Bottom and wood grazer; place food near sheltered retreats.",
      "Portion sizes: No measured ration is published; adjust to intake and waste.",
      "Feeding access in community aquariums: Use several feeding locations and check that the fish is feeding.",
      "Leftover food and removal: Remove uneaten prepared foods and vegetables promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, lethargy or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or poor water quality."
    ]
  }),
  'pleco-l106': createPlecoResearchDraft({
    id: "pleco-l106",
    identification: "Spotted Orange-seam Pleco — L106, the described species *Guyanancistrus guahiborum* (originally described as *Hemiancistrus guahiborum*). The species is from the upper/middle Orinoco, especially the Rio Ventuari in Venezuela. Some older literature and hobby sources retain the former genus placement.",
    adultSizeAndFootprint: "Reported approximately 15–16 cm total length. A medium-to-large aquarium with broad floor area, strong filtration and several retreats is appropriate; do not treat it as a tiny pleco.",
    originAndHabitat: "Upper Orinoco drainage, including the Rio Ventuari, Venezuela. The species description records the type locality at raudales Tencua. Detailed aquarium-relevant microhabitat data remain limited.",
    waterAndStability: "Reported 25–29°C and pH approximately 6.0–7.2. Aquarium Glaser recommends the warmer end, around 28–30°C, for Orinoco L-number forms. GH, KH and TDS are not established; maintain stable, warm, oxygen-rich water.",
    flowOxygenSubstrate: "Provide clean, well-filtered water, strong oxygenation and good movement, with stable rocks, smooth grazing surfaces and caves. Leave open floor space.",
    socialBehaviour: "Described as peaceful and relatively undemanding. L106 resembles L122 but has a deeper body; the relationship between these forms remains unresolved. Provide several retreats and monitor adult territoriality.",
    dietAndHealth: "Feeds mainly on aufwuchs; omnivorous with a plant-leaning varied diet. Offer algae/biofilm, vegetables and complete sinking foods, avoiding an excessively protein-heavy routine.",
    lifespanGrowthSourcing: "Described species; IUCN assessment in 2023 is Least Concern. Captive lifespan and growth curve are not established. L106/L122 similarity does not establish synonymy. South African legal/import status is unchecked.",
    breeding: "No reliable captive breeding account was found in the reviewed specialist sources. Do not invent a clutch or fry schedule.",
    communitySuitability: { verdict: "Conditional", reason: "Generally peaceful and potentially suitable with calm, compatible tankmates in a warm, clean, oxygen-rich aquarium. Provide sufficient floor area and retreats; avoid assuming L122 is identical." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["L106/L122 relationship.","Exact natural current and substrate.","GH, KH and TDS.","Captive lifespan and growth curve.","Captive breeding and fry care.","South African legal/import status."],
    sources: [
      { label: "Catfish Codex — Guyanancistrus guahiborum L106", url: "https://catfishcodex.com/page-one/guyanancistrus/guyanancistrus-guahiborum/" },
      { label: "ScotCat — Hemiancistrus guahiborum factsheet and IUCN summary", url: "https://www.scotcat.com/loricariidae/hemiancistrus_guahiborum.htm" },
      { label: "Aquarium Glaser — Guyanancistrus guahiborum L106", url: "https://www.aquariumglaser.de/en/10-catfishes/guyanancistrus-guahiborum-l106-2/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to aufwuchs and a varied complete diet.",
      "Juvenile feeding frequency: Offer small sinking foods daily and monitor growth.",
      "Fry feeding frequency: No L106-specific fry schedule is available.",
      "Suitable food types: Aufwuchs, algae/biofilm, vegetable matter and complete sinking omnivore foods.",
      "Feeding behaviour and method: Bottom grazer; provide grazing surfaces and sinking food.",
      "Portion sizes: No measured ration is published; adjust to observed intake and waste.",
      "Feeding access in community aquariums: Provide multiple feeding points so it can graze without competition.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing or loss of condition.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces or deteriorating water quality."
    ]
  }),
  'pleco-l111': createPlecoResearchDraft({
    id: "pleco-l111",
    identification: "Mosaic Bristlenose — L111, an undescribed *Ancistrus* from Colombia. It develops a mosaic or honeycomb pattern with reddish-brown fin bands; young fish may have a pale caudal edge that changes with age. Keep separate from L088 and L089.",
    adultSizeAndFootprint: "Approximately 10–12 cm total length is reported. Specialist profiles list 60 cm as a minimum tank length; provide more floor area for groups and multiple caves.",
    originAndHabitat: "Colombia; exact collection locality is not securely established. Do not assign a precise river system from the trade code alone.",
    waterAndStability: "Reported 24–28°C and pH 5.5–8.0 across specialist sources. Conductivity below 450 µS/cm appears in one profile but should not be treated as a universal target. GH, KH and TDS are not established; maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Provide strong filtration, oxygenation, smooth surfaces, wood and secure caves. Maintain clean substrate and shaded retreats.",
    socialBehaviour: "General Ancistrus cave-oriented behaviour is expected. Small groups or individual keeping are reported; provide multiple caves and watch adult males for territoriality.",
    dietAndHealth: "Predominantly vegetarian grazer. Offer algae and biofilm, vegetables, wood-associated grazing surfaces and complete sinking herbivore foods. Do not rely on aquarium algae alone.",
    lifespanGrowthSourcing: "IUCN status is not evaluated. Captive lifespan and growth curve are unknown. The honeycomb pattern and fin edging are useful identification clues but should be checked against provenance. South African legal/import status is unchecked.",
    breeding: "Ancistrus are cave spawners with male brood care. L111-specific breeding evidence is limited; no reliable clutch size, incubation or fry first-food schedule was established.",
    communitySuitability: { verdict: "Conditional", reason: "May suit a peaceful community with compatible water needs, provided caves, oxygenation and feeding access are adequate. Avoid aggressive bottom dwellers and monitor cave competition." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified.",
    unresolved: ["Exact wild locality.","Formal species identity.","L111-specific breeding and fry schedule.","Captive lifespan and growth curve.","GH, KH and TDS.","South African legal/import status."],
    sources: [
      { label: "Ancistrus.at — Ancistrus sp. L111 profile", url: "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l111/" },
      { label: "Welsfans — Ancistrus sp. L111", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=199" },
      { label: "Aquarium Glaser — Ancistrus sp. L111", url: "https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/ancistrus_spec_l_111_en/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth.",
      "Fry feeding frequency: No verified L111-specific fry schedule is available.",
      "Suitable food types: Aufwuchs, algae/biofilm, vegetables, wood-associated grazing and complete herbivore foods.",
      "Feeding behaviour and method: Bottom grazer; provide several sheltered feeding locations.",
      "Portion sizes: No measured ration is published; adjust to observed intake and waste.",
      "Feeding access in community aquariums: Provide multiple feeding points and check each fish's condition.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, lethargy or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or declining water quality."
    ]
  }),

  'pleco-l112': createPlecoResearchDraft({
    id: "pleco-l112",
    identification: "Trombetas Hypostomus — L112, an undescribed Hypostomus in the Loricariidae. The specialist L-number record places it in the Rio Trombetas near Cachoeira Porteira, Pará, Brazil, and records the German trade synonym Trombetas-Schilderwels. Keep the identification at genus level; do not assign a described species name from appearance alone.",
    adultSizeAndFootprint: "Reported to exceed 30 cm total length. Welsfans lists a 200 cm aquarium as its planning baseline. This is a large, heavy-bodied fish; prioritise floor area, filtration capacity and swimming room rather than relying on volume alone. No reliable male/female adult-size difference is established.",
    originAndHabitat: "Rio Trombetas near Cachoeira Porteira, Pará, Brazil, in the Amazon basin. The specialist database classifies the locality as clear water. Detailed species-specific microhabitat, seasonal movements and measured current speeds are not available in the reviewed material.",
    waterAndStability: "A specialist L-number record gives 25–29°C and pH 5.0–7.0. Treat these as reported husbandry bounds, not values to chase abruptly. GH, KH and TDS are not established for L112. Maintain stable, clean water with ammonia 0 and nitrite 0, low nitrate and strong gas exchange.",
    flowOxygenSubstrate: "Use very strong biological and mechanical filtration with high oxygenation and good circulation. Provide a broad, open bottom, stable rockwork, large shaded retreats and wood. Secure heavy décor against undermining; avoid sharp substrate and ensure waste can be siphoned from beneath shelters.",
    socialBehaviour: "The specialist record says small groups may be kept and individual keeping is possible, but detailed L112-specific aggression observations are limited. A single adult is the cautious starting point unless the aquarium is exceptionally large and provides multiple separate retreats. Monitor competition around caves and feeding points.",
    dietAndHealth: "The specialist record classifies the diet as mainly omnivorous. Offer a varied sinking diet with substantial plant matter, algae/biofilm and suitable animal-protein foods; do not assume it is a dedicated wood-eater. Large Hypostomus produce substantial waste, so feeding and filtration must be managed together.",
    lifespanGrowthSourcing: "A reliable L112-specific captive lifespan and growth curve were not found. The L-number identifies an undescribed trade form; verify the code and collection provenance because other large Hypostomus can be mislabelled. Current South African import, possession and invasive-species status has not been checked.",
    breeding: "No reliable L112-specific aquarium breeding account, clutch size, incubation period or fry schedule was established. Do not transfer breeding details from other Hypostomus species as if they were confirmed for L112.",
    communitySuitability: { verdict: "Conditional", reason: "Only consider with robust, compatible fish in a very large, mature freshwater aquarium. Adult size above 30 cm, high waste output and the need for substantial floor area rule it out for ordinary community tanks and small aquariums." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Do not infer legality from international trade listings; check current national and provincial requirements before acquisition or movement. Never release aquarium fish into natural waterways.",
    unresolved: ["Formal species identity and diagnostic characters.", "Exact microhabitat, flow and seasonal habitat use.", "GH, KH and TDS.", "Captive lifespan and growth rate.", "L112-specific social behaviour and breeding/fry development.", "Measured feeding portions and age-specific feeding schedules.", "Current South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus sp. L112", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=172" },
      { label: "Welsfans — Hypostomus genus and L-number husbandry table", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Hypostomus" },
      { label: "Aquarium Fish Rescue — L-numbers 101–200", url: "https://fishrescue.wordpress.com/pleco-pages/pleco-l-numbers-101-to-200/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a measured adult ration daily; adjust to body condition and actual intake.",
      "Juvenile feeding frequency: Offer smaller portions daily and monitor growth; an L112-specific juvenile schedule is not published.",
      "Fry feeding frequency: No verified L112 fry schedule or first-food protocol was found.",
      "Suitable food types: Varied sinking omnivore foods, plant-rich wafers, vegetables, aufwuchs/biofilm and occasional suitable animal-protein foods.",
      "Feeding behaviour and method: Feed on the bottom, including after lights dim; distribute food so the fish can reach it without competition.",
      "Portion sizes: No measured L112 ration is published; use small portions that are consumed and adjust against body condition.",
      "Feeding access in community aquariums: Use several widely spaced feeding stations and verify the pleco is actually eating.",
      "Leftover food and removal: Remove uneaten vegetables and sinking foods before they decay; siphon trapped waste from shelters.",
      "Signs of underfeeding: Hollow abdomen, loss of body condition, reduced activity or failure to grow normally.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and rising organic load or deteriorating water quality."
    ]
  }),
  'pleco-l117': createPlecoResearchDraft({
    id: "pleco-l117",
    identification: "Guyana Hypostomus (L117) — an undescribed Hypostomus trade form in the Loricariidae. Specialist records associate L117 with Guyana but state that the exact collection locality is unknown. Keep it distinct from L118 and L119; no evidence reviewed establishes that the three codes are the same fish.",
    adultSizeAndFootprint: "A specialist L-number database reports more than 30 cm total length and a 150 cm aquarium baseline. Because the exact species and locality are unresolved, treat this as a minimum planning reference rather than a guaranteed adult maximum. No reliable sex-specific body-size difference is established.",
    originAndHabitat: "Country-level origin is recorded as Guyana, but the precise river and collection locality are unknown. No defensible species-specific description of water colour, substrate, current or seasonal habitat was found.",
    waterAndStability: "No reliable L117-specific temperature, pH, GH, KH or TDS range was found. Do not copy the values of L118 or L119 simply because all three are Guyanese Hypostomus trade codes. Maintain stable, clean, well-oxygenated freshwater; ammonia 0 and nitrite 0.",
    flowOxygenSubstrate: "Species-specific flow and substrate requirements are not documented. Until locality-level evidence is available, provide strong filtration, good oxygenation, open bottom space, smooth hardscape and secure retreats without claiming a particular current regime is proven.",
    socialBehaviour: "Welsfans indicates small-group keeping may be suitable and individual keeping is possible, but this is a database-level recommendation rather than a detailed behavioural study. Provide multiple shelters if more than one is kept and watch for competition as fish mature.",
    dietAndHealth: "The specialist database classifies the diet as mainly omnivorous; whether plant matter is a major component is unknown. Use a varied sinking omnivore diet and observe actual feeding response. No L117-specific disease or medication sensitivity profile was established.",
    lifespanGrowthSourcing: "A captive lifespan, growth curve and reliable identification guide were not found. Retain L117 as an undescribed trade identity and request locality and supplier provenance where possible. South African legal/import status remains unchecked.",
    breeding: "Breeding is listed as unknown in the specialist database. No reliable L117-specific spawning, egg, parental-care or fry information was found.",
    communitySuitability: { verdict: "Conditional", reason: "The reported adult size above 30 cm and 150 cm tank baseline make this unsuitable for small community aquariums. Consider only in a large, mature system with compatible robust fish, and only when its identity and adult needs are understood." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Exact Guyanese river/locality and natural habitat.", "Species identity and diagnostic features.", "Temperature, pH, GH, KH and TDS.", "Whether the >30 cm size is a confirmed adult measurement.", "L117-specific feeding composition, lifespan, breeding and fry care.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus sp. L117", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=205" },
      { label: "Welsfans — L-numbers 101–200", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=200&db_lnr_von=101" },
      { label: "AquaInfo — L-number reference", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Offer a controlled daily feeding opportunity; exact L117 frequency trials are unavailable.",
      "Juvenile feeding frequency: Small daily meals are a cautious husbandry approach, not an L117-tested schedule.",
      "Fry feeding frequency: Unknown; no L117 fry protocol was located.",
      "Suitable food types: The specialist database describes the genus-level diet as omnivorous; use varied sinking omnivore foods while observing acceptance.",
      "Feeding behaviour and method: Provide food on the substrate and sheltered surfaces; the exact L117 feeding mode is undocumented.",
      "Portion sizes: No measured portion data exist; begin conservatively and adjust to observed consumption and body condition.",
      "Feeding access in community aquariums: Provide a separate feeding location and check that faster fish do not consume the ration first.",
      "Leftover food and removal: Remove uneaten food promptly and keep the substrate clear of trapped organic matter.",
      "Signs of underfeeding: Hollow abdomen, declining body condition, reduced activity or poor growth.",
      "Signs of overfeeding: Uneaten food, bloating, excess waste and deteriorating water quality."
    ]
  }),
  'pleco-l118': createPlecoResearchDraft({
    id: "pleco-l118",
    identification: "Guyana Hypostomus (L118) — an undescribed Hypostomus trade form in the Loricariidae. Specialist records list Guyana as the country of origin but state that the exact locality is unknown. Keep L118 separate from L117 and L119; no confirmed synonymy between these codes was established.",
    adultSizeAndFootprint: "Welsfans reports more than 30 cm total length and a 150 cm aquarium baseline. A separate older hobby-forum post gives a smaller 20 cm estimate and different water values, but it is not strong enough to replace the specialist database figure. Plan conservatively for a large fish. No sex-specific size difference is established.",
    originAndHabitat: "Guyana is the recorded country of origin; the precise river and collection locality are unknown. Habitat type, flow, substrate and seasonal conditions remain unverified.",
    waterAndStability: "The specialist L-number database does not provide a confirmed temperature or chemistry range. An older hobby-forum post reports 22–25°C and pH 6.5–7.2, but its 20 cm size estimate conflicts with the specialist >30 cm record; treat the forum figures as unverified observations, not care targets. GH, KH and TDS are unknown.",
    flowOxygenSubstrate: "No L118-specific current or substrate measurements were found. Provide strong filtration, high oxygenation, stable water and a spacious, open bottom with secure smooth shelters. Do not claim a fast-water or soft-substrate requirement without locality evidence.",
    socialBehaviour: "Welsfans indicates small-group keeping may be possible and individual keeping is also possible. Detailed L118-specific aggression and social observations are not available. Multiple fish need separate retreats and monitoring for competition.",
    dietAndHealth: "The specialist database describes the diet as mainly omnivorous, while the proportion of plant material is unknown. Offer a varied sinking omnivore diet and monitor intake. No species-specific health or medication sensitivity evidence was found.",
    lifespanGrowthSourcing: "No verified captive lifespan, growth curve or diagnostic identification guide was located. The reported size disagreement (20 cm in an old hobby post versus >30 cm in specialist records) remains open; use the larger planning assumption until better evidence appears. South African legal/import status is unchecked.",
    breeding: "Breeding is recorded as unknown in the specialist database. No reliable L118-specific egg, cave, parental-care or fry-development information was found.",
    communitySuitability: { verdict: "Conditional", reason: "The conservative adult-size and tank-footprint reports make L118 unsuitable for small aquariums. It may be considered only in a large, mature freshwater system with compatible robust tankmates and enough bottom space." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Exact Guyanese locality and habitat.", "Species identity and diagnostic features.", "Conflict between the older 20 cm hobby report and specialist >30 cm size.", "Temperature, pH, GH, KH and TDS consensus.", "L118-specific feeding, lifespan, breeding and fry data.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus sp. L118", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=204" },
      { label: "Welsfans — L-numbers 101–200", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=200&db_lnr_von=101" },
      { label: "Aquariofilia.net — older L118 hobby report (conflicting, lower evidence)", url: "https://www.aquariofilia.net/forum/topic/20562-informacao-l118/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a measured daily feeding opportunity; no L118-specific frequency trial is available.",
      "Juvenile feeding frequency: Offer small daily meals as a cautious approach and monitor growth; this is not a verified L118 schedule.",
      "Fry feeding frequency: Unknown; no reliable L118 fry schedule or first-food protocol was found.",
      "Suitable food types: Specialist data describe an omnivorous diet; use varied sinking omnivore foods and observe whether plant or animal foods are preferred.",
      "Feeding behaviour and method: Present food on the bottom and at more than one sheltered location; exact feeding behaviour is undocumented.",
      "Portion sizes: No measured L118 ration is published; adjust small portions to intake and body condition.",
      "Feeding access in community aquariums: Use multiple feeding points and check the pleco is not outcompeted.",
      "Leftover food and removal: Remove uneaten foods promptly and siphon trapped waste.",
      "Signs of underfeeding: Hollow abdomen, reduced condition, low activity or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and declining water quality."
    ]
  }),
  'pleco-l119': createPlecoResearchDraft({
    id: "pleco-l119",
    identification: "Guyana Hypostomus (L119) — an undescribed Hypostomus trade form from Guyana. L-Welse describes the original small specimen as orange-finned, with body spots increasing in size toward the tail, and suggests it may be a local form of Hypostomus plecostomus. That is a hypothesis, not a confirmed species assignment; retain Hypostomus sp. L119.",
    adultSizeAndFootprint: "Specialist records report more than 30 cm total length and a 150 cm aquarium baseline. The original description was based on a juvenile of about 9 cm, so mature size and ontogenetic pattern change should be treated carefully. No reliable male/female body-size difference is established.",
    originAndHabitat: "Recorded from Guyana, with a wider possible distribution discussed for Guyana to French Guiana if the proposed H. plecostomus relationship is correct. The exact L119 collection locality is not established. Do not convert this tentative range into a confirmed distribution.",
    waterAndStability: "L-Welse reports 24–29°C and pH 6.0–7.0. These are published L119 care figures, not experimentally established limits. GH, KH and TDS are not established. Maintain stable, clean, well-oxygenated water and avoid sudden chemistry changes.",
    flowOxygenSubstrate: "A detailed L119 field habitat description is unavailable. Provide strong filtration, good oxygenation, a broad bottom, smooth hardscape and secure caves or shaded retreats. Avoid inferring a specialised high-current requirement from other Hypostomus.",
    socialBehaviour: "Species-specific social evidence is sparse. The specialist L-number database permits individual keeping and recommends small groups for the genus-level record. Provide enough floor space and separate shelters if more than one is kept.",
    dietAndHealth: "No well-supported L119-specific natural diet study was found. A varied omnivorous Hypostomus diet is a cautious provisional approach; include suitable sinking foods and plant matter, then monitor feeding response. Do not describe it as a specialist wood-eater without evidence.",
    lifespanGrowthSourcing: "No reliable captive lifespan or growth curve was located. The proposed relationship to H. plecostomus remains provisional and should not replace the L119 trade identity. Verify the orange fin colour, spotted pattern and provenance; South African legal/import status is unchecked.",
    breeding: "No reliable L119-specific captive breeding, clutch-size, incubation or fry-care record was found. Do not apply general Hypostomus breeding behaviour as confirmed L119 information.",
    communitySuitability: { verdict: "Conditional", reason: "A reported adult size above 30 cm and a 150 cm tank baseline make this unsuitable for small aquariums. Consider only in a large, mature system with robust compatible fish and adequate bottom area." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Whether L119 is a local form of H. plecostomus or a distinct undescribed species.", "Exact collection locality and natural habitat.", "Mature size and pattern changes from juvenile to adult.", "GH, KH and TDS.", "L119-specific diet, lifespan and reproduction.", "South African legal/import status."],
    sources: [
      { label: "L-Welse — Hypostomus sp. L119", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/131" },
      { label: "Welsfans — L-numbers 101–200", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/?db_lnr_bis=200&db_lnr_von=101" },
      { label: "AquaInfo — L-number reference", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a measured daily feeding opportunity; no L119-specific feeding trial is available.",
      "Juvenile feeding frequency: Offer small daily meals while monitoring growth; the original L119 description concerns a juvenile, not a tested feeding schedule.",
      "Fry feeding frequency: Unknown; no L119 fry first-food or frequency data were verified.",
      "Suitable food types: Use varied sinking omnivore foods with plant matter; exact natural diet proportions are unresolved.",
      "Feeding behaviour and method: Feed on the bottom and offer food after lights dim if daytime competition prevents access.",
      "Portion sizes: No measured L119 ration is published; use small portions and adjust to intake and body condition.",
      "Feeding access in community aquariums: Provide more than one feeding point and check the fish is not displaced.",
      "Leftover food and removal: Remove uneaten food before decay and siphon waste from beneath shelters.",
      "Signs of underfeeding: Hollow abdomen, declining body condition, low activity or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and declining water quality."
    ]
  }),
  'pleco-l125': createPlecoResearchDraft({
    id: "pleco-l125",
    identification: "Silver-spot Bristlenose — Ancistrus sp. L125, an undescribed Ancistrus in the Loricariidae. Ancistrus.at describes a small grey fish with fine silvery spots and a pale edge to the caudal fin. AquaInfo and some L-number lists associate L125 with L150, but the current AA inventory keeps the records separate; do not merge them without a dedicated allocation audit.",
    adultSizeAndFootprint: "A specialist Ancistrus profile reports approximately 10–12 cm and a tank length from 60 cm. Provide a longer footprint for groups, multiple caves and stable feeding access. No reliable evidence establishes a distinct male/female adult body-size range; do not add separate sex-specific sizes.",
    originAndHabitat: "L-number references associate L125 with the Orinoco region around Puerto Ayacucho, Venezuela. Precise collection habitat and seasonal ecology are not described in the reviewed species profile. Keep the locality attribution qualified because L-number trade histories can be inconsistent.",
    waterAndStability: "Ancistrus.at reports 24–28°C, pH 6–8 and conductivity below 450 µS/cm. Conductivity is not interchangeable with TDS. GH and KH are not specified. Maintain stable, clean, well-oxygenated water; ammonia 0 and nitrite 0.",
    flowOxygenSubstrate: "Provide good biological filtration, oxygenation, wood and smooth surfaces for grazing, plus secure caves. Maintain open bottom space and avoid sharp décor. A strict L125-specific current or substrate grain-size requirement was not established.",
    socialBehaviour: "The species profile describes L125 as a small Ancistrus but does not provide a detailed social study. Ancistrus may compete for preferred caves, especially mature males; provide more shelters than fish and monitor interactions if keeping a group.",
    dietAndHealth: "Treat as an omnivorous aufwuchs grazer with a plant-forward diet: algae and biofilm, vegetables and complete sinking herbivore foods. Do not rely on tank algae alone. Monitor newly acquired fish for hollow bellies and ensure food reaches them after lights dim.",
    lifespanGrowthSourcing: "IUCN status is listed as Not Evaluated in the specialist Ancistrus profile. Captive lifespan and growth curve are not documented. The silvery spotting and pale caudal edge are useful identification clues. South African legal/import status has not been verified.",
    breeding: "The specialist profile rates breeding as possible but does not provide a reliable L125-specific clutch size, incubation period or fry schedule. General Ancistrus cave spawning and male brood care should be treated as genus-level context, not a verified L125 breeding account.",
    communitySuitability: { verdict: "Conditional", reason: "Its reported 10–12 cm adult size and 60 cm minimum tank length may suit a peaceful freshwater community with adequate floor space, caves and feeding access. Avoid aggressive bottom dwellers and crowded multi-male Ancistrus setups." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Confirm current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Whether L125 and L150 are the same allocation in the current AA register; no merge made here.", "Exact collection locality and natural microhabitat.", "GH, KH and species-specific TDS limits.", "Reliable captive lifespan and growth curve.", "L125-specific clutch, incubation and fry-feeding details.", "South African legal/import status."],
    sources: [
      { label: "Ancistrus.at — Ancistrus sp. L125 / Silver-spot Bristlenose", url: "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l125/" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" },
      { label: "Welsfans — L-number database", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to suitable plant-based foods and grazing surfaces.",
      "Juvenile feeding frequency: Offer small sinking herbivore foods daily and monitor growth and body condition.",
      "Fry feeding frequency: No verified L125-specific fry schedule or first-food protocol was found.",
      "Suitable food types: Aufwuchs, algae/biofilm, vegetables and complete sinking herbivore foods.",
      "Feeding behaviour and method: Bottom grazer; offer food on surfaces and in sheltered locations, including after lights dim.",
      "Portion sizes: No measured L125 ration is published; adjust to actual intake and remove excess.",
      "Feeding access in community aquariums: Provide a separate feeding point so faster fish do not take the entire ration.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before they decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, loss of condition or poor juvenile growth.",
      "Signs of overfeeding: Persistent food residue, bloating, excess waste or deteriorating water quality."
    ]
  }),
  'pleco-l130': createPlecoResearchDraft({
    id: "pleco-l130",
    identification: "Tapajós Hypostomus (L130) — an undescribed Hypostomus trade form from the Rio Tapajós near Pimental, Pará, Brazil. Some trade material calls it Black-spotted Tapajós, but the common name is not consistently established. Specialist L-number records retain Hypostomus sp.; do not assign a described species name.",
    adultSizeAndFootprint: "Published size reports conflict: Welsfans lists more than 30 cm and a 200 cm tank baseline, while one specialist retailer reports about 21 cm and another general page gives about 30 cm. Use the conservative >30 cm / 200 cm planning assumption until better mature-specimen measurements are available. No sex-specific adult-size difference is established.",
    originAndHabitat: "Rio Tapajós near Pimental, Pará, Brazil. The specialist L-number record associates the fish with clear water in the Tapajós basin. Reports describe rocky or gravelly stretches with sand, roots and current, but fine-scale habitat observations remain limited.",
    waterAndStability: "Welsfans lists 26–30°C; the retailer account reports 25–29°C and pH 6.0–7.5. Other L-number references give broader pH ranges. Use 26–29°C as a cautious overlap and treat pH around 6–7.5 as provisional, not a narrow target. GH, KH and TDS are unknown.",
    flowOxygenSubstrate: "Provide strong filtration, high dissolved oxygen and moderate-to-strong circulation with some calmer resting zones. Use smooth rock, gravel or sand, roots and secure shelters. Avoid unstable rock piles and sharp substrate; maintain enough open floor area for a large adult.",
    socialBehaviour: "One detailed trade account describes the fish as generally peaceful toward other species but territorial around shelters toward conspecifics. This is a limited source, not a controlled study. A single adult is the safer default; multiple fish need a very large footprint and separate retreats.",
    dietAndHealth: "The trade account describes a varied diet including plant matter, biofilm, vegetables and occasional higher-protein foods. Do not treat it as algae-only. Feed after lights dim if necessary to reduce competition and remove leftovers because large loricariids add substantial organic waste.",
    lifespanGrowthSourcing: "No reliable captive lifespan or growth curve was found. It is a rare trade form and some listings describe wild-caught origin; verify provenance and acclimate carefully. South African legal/import status remains unchecked.",
    breeding: "No reliable L130-specific aquarium spawning, egg, parental-care or fry-development record was established. Do not borrow a breeding protocol from L137, L138 or L139 without evidence that it applies to L130.",
    communitySuitability: { verdict: "Conditional", reason: "Potentially peaceful toward other fish, but the conservative adult-size estimate, large footprint, oxygen demand and shelter competition make it suitable only for a spacious, mature aquarium with robust compatible tankmates." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Confirm current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Conflict in adult-size reports (about 21 cm versus >30 cm).", "Species identity beyond Hypostomus sp.", "Exact pH and hardness tolerance, GH, KH and TDS.", "Quantified natural diet and exact feeding portions.", "L130-specific lifespan and breeding/fry information.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus genus and L-number husbandry table", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Hypostomus" },
      { label: "L-Welse — Hypostomus sp. L130", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/142/cat/47" },
      { label: "Ton.Fish — Hypostomus sp. L130 (trade profile; size and care claims treated cautiously)", url: "https://tonfish.dygo.net/en/spp/plecos/hypostomus-l-130" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a controlled daily feeding opportunity; adjust portions to body condition and waste load.",
      "Juvenile feeding frequency: Offer small daily meals and monitor growth; no L130-specific juvenile schedule was found.",
      "Fry feeding frequency: No verified L130 fry first-food or feeding schedule was found.",
      "Suitable food types: Varied sinking foods, plant matter, vegetables, biofilm and occasional suitable animal-protein foods.",
      "Feeding behaviour and method: Bottom forager; feeding after lights dim may help reduce competition.",
      "Portion sizes: No measured ration is published; use small portions that are consumed and adjust to body condition.",
      "Feeding access in community aquariums: Provide multiple feeding points and check the fish receives food before tankmates remove it.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly; siphon waste from beneath hardscape.",
      "Signs of underfeeding: Hollow abdomen, loss of condition, reduced foraging or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and rising organic load."
    ]
  }),
  'pleco-l132': createPlecoResearchDraft({
    id: "pleco-l132",
    identification: "Cupari Hypostomus (L132) — an undescribed Hypostomus trade form from the Rio Cupari in the Rio Tapajós basin, Pará, Brazil. The German trade name Cupari-Schilderwels refers to this locality. Keep the identity at genus level and separate from L130; sources describe them as similar but do not establish that they are one species.",
    adultSizeAndFootprint: "Specialist records report more than 30 cm total length and a 200 cm aquarium baseline. This is a large fish; provide a broad footprint and filtration sized for its adult waste output. No reliable male/female size difference is established.",
    originAndHabitat: "Rio Cupari, a tributary in the lower Rio Tapajós basin near Aveiro, Pará, Brazil. Young specimens are reported from bank zones and woody accumulations in smaller tributaries, while larger fish occur in the main river. The source classifies the water as clear water.",
    waterAndStability: "Welsfans reports 26–30°C; L-Welse gives pH 5.5–7.0. GH, KH and TDS are not established. Maintain stable, clean, oxygen-rich water and avoid abrupt pH or temperature changes.",
    flowOxygenSubstrate: "Provide strong filtration and high oxygenation with open swimming and bottom space. Use secure rockwork, roots or wood and shaded retreats; keep décor stable and avoid sharp surfaces. The available habitat note distinguishes smaller tributary margins from the main river but does not quantify flow.",
    socialBehaviour: "L-Welse describes L132 as unusually calm and graceful despite its large size. This is a specialist observation, not a guarantee for every adult. Small-group keeping is listed as possible in the database; provide multiple shelters and monitor conspecific interactions.",
    dietAndHealth: "The genus-level record places this fish among Hypostomus/Cochliodon forms, but a detailed L132-specific diet analysis was not found. Use a varied sinking omnivore diet with plant matter and suitable grazing foods; do not assume it has the exact wood-eating specialisation recorded for some neighbouring Cochliodon forms.",
    lifespanGrowthSourcing: "No reliable captive lifespan or growth curve was found. The L132 trade identity remains undescribed. Keep it separate from L130 and other Tapajós Hypostomus unless taxonomic evidence supports a merge. South African legal/import status is unchecked.",
    breeding: "No reliable L132-specific captive breeding record, clutch size, incubation time or fry-feeding protocol was found.",
    communitySuitability: { verdict: "Conditional", reason: "The reported size above 30 cm and 200 cm aquarium baseline exclude it from ordinary community tanks. Its calm behaviour may permit compatible tankmates, but only in a very large, mature system with adequate floor space and filtration." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Formal species identity and relationship to L130.", "Exact current speed and microhabitat measurements.", "GH, KH and TDS.", "L132-specific diet and wood requirement.", "Captive lifespan, breeding and fry development.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Hypostomus genus and L-number husbandry table", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Hypostomus" },
      { label: "L-Welse — Hypostomus sp. L132", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/144" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide a measured daily feeding opportunity; no L132-specific frequency trial is available.",
      "Juvenile feeding frequency: Offer small daily meals and monitor growth; a specific L132 juvenile schedule is unknown.",
      "Fry feeding frequency: No verified L132 fry schedule or first-food protocol was found.",
      "Suitable food types: Varied sinking omnivore foods with plant matter and suitable grazing foods; precise natural diet proportions are unresolved.",
      "Feeding behaviour and method: Present food on the bottom and at more than one sheltered location.",
      "Portion sizes: No measured L132 ration is published; adjust to intake and body condition without leaving persistent waste.",
      "Feeding access in community aquariums: Use separate feeding stations and verify the fish is not outcompeted.",
      "Leftover food and removal: Remove uneaten food promptly and siphon debris from under wood and rockwork.",
      "Signs of underfeeding: Hollow abdomen, reduced condition, low activity or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces or deteriorating water quality."
    ]
  }),
  'pleco-l138': createPlecoResearchDraft({
    id: "pleco-l138",
    identification: "Red-eyed Cochliodon (L138) — an undescribed Cochliodon/Hypostomus-group loricariid from the Rio Tapajós basin above Itaituba, Pará, Brazil. Specialist L-number sources use both Cochliodon sp. and Hypostomus sp. The trade name Red-eyed Cochliodon is used in specialist discussion, but image-based identification has been confused in some older online records; retain the L138 code and genus-level uncertainty.",
    adultSizeAndFootprint: "Specialist Welsfans data report approximately 30 cm total length and a 120 cm aquarium baseline. Treat 120 cm as a published minimum, not a guarantee of suitability; provide a broad floor area, strong filtration and multiple retreats. No sex-specific adult-size difference is established.",
    originAndHabitat: "Rio Tapajós basin above Itaituba, Pará, Brazil. Specialist records classify the locality as clear water and list it alongside L137 and L139. A Catfish Codex review discusses possible extension toward the Rio Teles Pires but states that the original L138 locality is the Tapajós; do not treat Teles Pires as confirmed.",
    waterAndStability: "Welsfans reports 26–30°C and pH 5.0–7.0. GH, KH and TDS are not established. Maintain stable, clean, well-oxygenated water; these published ranges are guides, not reasons to adjust a stable aquarium abruptly.",
    flowOxygenSubstrate: "The specialist record associates it with clear-water Tapajós habitat. Provide strong filtration, good oxygenation, moderate-to-strong circulation with calmer resting areas, smooth rock and secure caves. Wood and broad grazing surfaces are recommended in the specialist discussion; avoid unstable hardscape.",
    socialBehaviour: "Welsfans lists small-group keeping as possible and individual keeping as an option. A Catfish Codex account describes Cochliodon-group plecos as calm and peaceful, but detailed L138-specific behavioural studies are lacking. Provide multiple retreats and watch for competition.",
    dietAndHealth: "Specialist sources place L138 in the Cochliodon group and describe these forms as wood-associated grazers that also take vegetables and some animal foods. Provide wood as a grazing resource, plant-rich sinking foods and occasional suitable protein. Broad-leaved plants may be grazed; this is a risk rather than a guaranteed behaviour.",
    lifespanGrowthSourcing: "No reliable L138-specific captive lifespan or growth curve was found. Several older web listings have used incorrect photographs for L138, so do not identify a specimen by a copied online image alone. Confirm locality and pattern with specialist references. South African legal/import status remains unchecked.",
    breeding: "The Catfish Codex describes cave spawning with male guarding of eggs and hatchlings for Cochliodon-group plecos, but does not establish a measured L138-specific breeding protocol. Exact clutch size, incubation, fry first food and timing remain unknown.",
    communitySuitability: { verdict: "Conditional", reason: "Reported size around 30 cm and the need for a large, oxygen-rich aquarium make it unsuitable for small community setups. Calm behaviour may allow compatible tankmates, but ensure ample floor space, wood, caves and feeding access." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Whether L138 should be placed in Cochliodon or Hypostomus pending formal revision.", "Exact distribution beyond the recorded upper Tapajós locality.", "GH, KH and TDS.", "L138-specific lifespan and natural diet proportions.", "L138-specific clutch size, incubation and fry schedule.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Cochliodon/Hypostomus sp. L138", url: "https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/" },
      { label: "Catfish Codex — Hypostomus sp. L138 “Teles Pires”", url: "https://catfishcodex.com/page-one/hypostomus/hypostomus-sp-l138-teles-pires/" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to wood-associated grazing and suitable sinking foods.",
      "Juvenile feeding frequency: Offer small daily meals; no L138-specific juvenile schedule is published.",
      "Fry feeding frequency: No verified L138 fry first-food or feeding schedule was found.",
      "Suitable food types: Wood-associated grazing, plant-rich sinking foods, vegetables and occasional suitable animal-protein foods.",
      "Feeding behaviour and method: Bottom grazer; provide wood and sheltered feeding surfaces, with food available after lights dim.",
      "Portion sizes: No measured L138 ration is published; adjust to actual intake and body condition.",
      "Feeding access in community aquariums: Provide more than one feeding location so tankmates cannot monopolise the food.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods; keep wood and caves free of decaying food.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, loss of condition or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste and declining water quality."
    ]
  }),
  'pleco-l139': createPlecoResearchDraft({
    id: "pleco-l139",
    identification: "Tapajós Cochliodon (L139) — an undescribed Cochliodon/Hypostomus-group loricariid from the Rio Tapajós basin upstream of Itaituba, Pará, Brazil. Specialist sources list both Cochliodon sp. and Hypostomus sp.; retain the L139 trade identity and do not assign a described species name.",
    adultSizeAndFootprint: "Welsfans reports more than 30 cm total length and a 200 cm aquarium baseline. A separate L-Welse entry also reports >30 cm and a 150 cm minimum; use the more conservative 200 cm footprint for planning. No sex-specific adult-size difference is established.",
    originAndHabitat: "Upper Rio Tapajós basin upstream of Itaituba, Pará, Brazil. The specialist database classifies the water as clear water and records L139 as sympatric with L137 and L138. Exact microhabitat and seasonal movement are not described in detail.",
    waterAndStability: "Welsfans reports 26–30°C and pH 5.0–7.0. GH, KH and TDS are not established. Maintain clean, stable, oxygen-rich water and avoid sudden changes.",
    flowOxygenSubstrate: "Provide strong filtration, high oxygenation and good circulation with calmer resting areas. Use smooth rocks, secure caves, roots and wood, with enough open bottom space for a large adult. Keep heavy décor stable and avoid sharp substrate.",
    socialBehaviour: "The specialist record indicates small-group keeping may be possible and individual keeping is possible. Detailed L139-specific aggression observations are limited. A single adult is the safer default unless the aquarium is very large and has multiple separated shelters.",
    dietAndHealth: "Welsfans classifies the diet as mainly wood-eating and records plant consumption. Provide wood as a grazing resource, plant-rich sinking foods and vegetables; do not assume wood alone is nutritionally complete. No L139-specific medication sensitivity or disease profile was established.",
    lifespanGrowthSourcing: "A reliable captive lifespan and growth curve were not found. The L139 trade code is associated with the upper Tapajós basin; preserve locality provenance and keep it distinct from L138. South African legal/import status remains unchecked.",
    breeding: "Breeding is recorded as unknown in the specialist L-number database. No reliable L139-specific spawning, egg, parental-care or fry-development information was found.",
    communitySuitability: { verdict: "Conditional", reason: "A reported adult size above 30 cm and 200 cm tank baseline exclude it from small aquariums. Consider only in a large, mature freshwater system with compatible robust fish, high oxygenation and sufficient bottom space." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Formal genus/species placement within Cochliodon/Hypostomus.", "Exact microhabitat and flow measurements.", "GH, KH and TDS.", "L139-specific captive lifespan and growth.", "Breeding, clutch, incubation and fry-care details.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Cochliodon/Hypostomus sp. L139", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=228" },
      { label: "L-Welse — Cochliodon sp. L139", url: "https://www.l-welse.com/reviewpost/showproduct.php/product/153" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to wood-associated grazing and balanced sinking foods.",
      "Juvenile feeding frequency: Offer small daily meals and monitor growth; no L139-specific schedule is published.",
      "Fry feeding frequency: Unknown; no L139 fry first-food or feeding schedule was verified.",
      "Suitable food types: Wood-associated grazing, plant-rich sinking foods, vegetables and occasional suitable animal foods.",
      "Feeding behaviour and method: Bottom grazer; offer food near sheltered retreats and after lights dim if needed.",
      "Portion sizes: No measured L139 ration is published; adjust to observed intake and body condition.",
      "Feeding access in community aquariums: Provide several feeding stations and ensure the fish is not displaced by faster tankmates.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly; siphon organic waste from caves.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, loss of condition or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and deteriorating water quality."
    ]
  }),
  'pleco-l145': createPlecoResearchDraft({
    id: "pleco-l145",
    identification: "Guamá Cochliodon (L145) — an undescribed Cochliodon/Hypostomus-group loricariid associated with the Rio Guamá, Pará, Brazil. Specialist databases use Cochliodon sp. and Hypostomus sp. interchangeably and list the trade synonym Pará-Cochliodonwels. A trade seller uses Hypostomus longiradiatus, but the specialist database does not confirm that formal identification; retain the conservative genus-level identity.",
    adultSizeAndFootprint: "Welsfans reports approximately 30 cm total length and a 120 cm aquarium baseline. A commercial profile reports about 31 cm. Treat 30–31 cm as a provisional adult estimate and provide a broad footprint with strong filtration. No reliable sex-specific adult-size difference is established.",
    originAndHabitat: "Rio Guamá, Pará, Brazil, within the Tocantins–Pará drainage. A published transport-stress study collected fish traded as L145 in the Rio Guamá basin, supporting this locality. Detailed natural flow, substrate and seasonal habitat requirements remain limited.",
    waterAndStability: "Welsfans reports 25–29°C and pH 4.0–7.0. This is a broad published range, not a target to reproduce at its most acidic extreme. GH, KH and TDS are not established. Maintain stable, clean, oxygen-rich water.",
    flowOxygenSubstrate: "Provide strong filtration, high oxygenation, smooth hardscape, secure caves and wood. Keep the bottom accessible for grazing and maintenance. Exact current speed and substrate preference are not quantified in the available species-specific records.",
    socialBehaviour: "Welsfans recommends small-group keeping while noting that individual keeping is possible. Detailed L145-specific aggression observations are limited. Provide multiple retreats and monitor mature fish for shelter competition.",
    dietAndHealth: "Specialist records classify L145 mainly as a wood-eater and note plant consumption. Supply wood as a grazing resource alongside plant-rich sinking foods and vegetables; do not rely on wood alone. A published transport-stress study exists for fish traded as L145, but it does not establish a routine aquarium disease profile.",
    lifespanGrowthSourcing: "No reliable captive lifespan or growth curve was found. A commercial profile uses the name Hypostomus longiradiatus, but the specialist L-number record retains Cochliodon/Hypostomus sp.; do not upgrade the scientific name without taxonomic confirmation. South African legal/import status is unchecked.",
    breeding: "The specialist database lists reproduction as unknown. No reliable L145-specific aquarium spawning, clutch-size, incubation or fry-care protocol was found.",
    communitySuitability: { verdict: "Conditional", reason: "May be considered with compatible robust fish in a large, mature freshwater aquarium. Its approximately 30 cm adult size, wood-associated feeding and oxygen/filtration needs make it unsuitable for small tanks or crowded bottom-dweller communities." },
    southAfricaLegal: "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium specimens.",
    unresolved: ["Whether L145 is correctly placed in Cochliodon or Hypostomus and whether H. longiradiatus is a valid identification.", "Detailed natural habitat and current requirements.", "GH, KH and TDS.", "Captive lifespan and growth curve.", "L145-specific breeding and fry details.", "South African legal/import status."],
    sources: [
      { label: "Welsfans — Cochliodon/Hypostomus sp. L145", url: "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=235" },
      { label: "ResearchGate — transport stress in ornamental Cochliodon sp. L145 and Hypostomus sp. L28", url: "https://www.researchgate.net/publication/312129016_Estresse_de_transporte_em_cascudos_amazonicos_ornamentais_Cochliodon_sp_L145_e_Hypostomus_sp_L28_Loricariidae" },
      { label: "Ton.Fish — Hypostomus longiradiatus L145 (trade identification, not treated as confirmed)", url: "https://tonfish.dygo.net/en/spp/plecos/hypostomus-longiradiatus-l-145" },
      { label: "AquaInfo — L-numbers and LDA-numbers", url: "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/" }
    ],
    feedingNotes: [
      "Adult feeding frequency: Provide daily access to wood-associated grazing and a balanced plant-rich sinking diet.",
      "Juvenile feeding frequency: Offer small daily meals and monitor growth; no L145-specific juvenile schedule is published.",
      "Fry feeding frequency: Unknown; no L145 fry first-food or feeding schedule was verified.",
      "Suitable food types: Wood-associated grazing, plant-rich sinking foods, vegetables and occasional suitable animal-protein foods.",
      "Feeding behaviour and method: Bottom grazer; provide wood and sheltered feeding surfaces.",
      "Portion sizes: No measured L145 ration is published; adjust to observed intake and body condition.",
      "Feeding access in community aquariums: Provide multiple feeding locations and ensure faster fish do not monopolise the food.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods promptly to prevent decay.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, loss of condition or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess faeces and deteriorating water quality."
    ]
  }),


  'pleco-l148': createPlecoResearchDraft({
    "id": "pleco-l148",
    "identification": "L148 Bristlenose Pleco — retained as Ancistrus sp., not a confirmed described species. The code was accidentally allocated twice: an earlier Chaetostoma use was later invalidated, so L148 here refers to the Ancistrus trade form. Sources disagree on locality: L-Welse/AquaInfo associate it with the middle Orinoco near Puerto Ayacucho, Venezuela, while an Ancistrus specialist page calls it the Manacapuru Bristlenose. Preserve this provenance conflict and do not infer a single locality without primary DATZ/specimen confirmation.",
    "adultSizeAndFootprint": "Published estimates range from about 10–12 cm to 12–15 cm total length. Aquarium recommendations range from 80 cm to 100 cm. Use the more conservative 100 cm footprint until identity/locality is resolved. No reliable male/female adult-size difference is established.",
    "originAndHabitat": "The locality is disputed. L-Welse and AquaInfo report tributaries of the middle Orinoco near Puerto Ayacucho, Venezuela; Ancistrus.at uses the name Manacapuru Bristlenose, implying a different locality. Do not combine these as one proven range. Detailed habitat measurements are unavailable.",
    "waterAndStability": "Ancistrus.at reports 25–29°C and pH 5.0–7.5, with conductivity below 450 µS/cm; L-Welse gives similar temperature and a broad pH range. These are reported trade-form values, not a precise target. GH, KH and TDS are unresolved. Maintain stable, clean, well-oxygenated water.",
    "flowOxygenSubstrate": "Provide good filtration, oxygenation, smooth substrate, wood and several secure caves. Keep open routes to shelters and feeding areas. Avoid unstable rockwork and sharp surfaces. Exact flow speed is not documented for this unresolved trade form.",
    "socialBehaviour": "Ancistrus genus guidance supports cave use and can accommodate individual or small-group keeping depending on space and temperament. Provide more than one cave and monitor mature males for territorial competition. Species-specific social trials for L148 are lacking.",
    "dietAndHealth": "Treat as an omnivorous Ancistrus with a plant/biofilm-oriented staple: quality sinking foods, algae/aufwuchs and suitable vegetables, with modest animal-protein variety. Do not rely on aquarium algae alone. No L148-specific disease or medication-sensitivity profile was found.",
    "lifespanGrowthSourcing": "No reliable L148-specific captive lifespan or growth curve was found. The double allocation history and conflicting locality descriptions make supplier provenance and clear photographs important. Current South African import, possession and invasive-species status has not been checked.",
    "breeding": "No sufficiently detailed L148-specific aquarium breeding protocol was verified. Ancistrus commonly use caves with male egg guarding, but clutch size, incubation and fry schedule must not be stated as confirmed for L148.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "Potentially suitable with peaceful fish in a mature aquarium of at least the conservative 100 cm footprint, provided caves and feeding access are available. Identity/locality uncertainty and male territoriality require caution; do not assume compatibility with other cave-spawning loricariids."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current national and provincial requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Resolve Orinoco versus Manacapuru locality using the original description/specimen provenance.",
      "Confirm the invalidated earlier Chaetostoma L148 allocation is excluded from all aliases.",
      "Species-level diagnostic characters and whether the trade form is formally described.",
      "Reliable adult size and minimum footprint.",
      "GH, KH, TDS and exact habitat flow/substrate.",
      "L148-specific breeding, fry and lifespan data.",
      "Current South African legal/import status."
    ],
    "sources": [
      {
        "label": "L-Welse — Ancistrus sp. L148",
        "url": "https://www.l-welse.com/reviewpost/showproduct.php/product/162"
      },
      {
        "label": "AquaInfo — L-numbers and LDA-numbers",
        "url": "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"
      },
      {
        "label": "Ancistrus.at — Ancistrus sp. L148",
        "url": "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l148/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Offer a measured adult ration daily as a practical starting schedule; adjust to body condition and observed grazing. A validated L148-specific frequency trial is unavailable.",
      "Juvenile feeding frequency: Provide small, accessible meals daily while growing; no L148-specific juvenile schedule was verified.",
      "Fry feeding frequency: No L148-specific fry schedule or first-food protocol was found. Do not copy another Ancistrus species' schedule as a confirmed L148 fact.",
      "Suitable food types: Use a complete sinking omnivore staple, plant-rich wafers, soft vegetables and natural biofilm/aufwuchs; offer suitable small animal foods sparingly for variety.",
      "Feeding behaviour and method: Expect bottom and surface grazing, especially around wood and sheltered surfaces; observe actual intake rather than assuming algae is sufficient.",
      "Portion sizes: No measured L148 ration is published. Start with small portions consumed without persistent leftovers and adjust for fish size and condition.",
      "Feeding access in community aquariums: Place food near more than one retreat and ensure faster bottom-dwellers do not monopolise it; check the fish is feeding.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before they decay; siphon trapped debris from caves and wood.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced grazing or poor juvenile growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excessive waste or deteriorating water quality."
    ]
  }),

  'pleco-l149': createPlecoResearchDraft({
    "id": "pleco-l149",
    "identification": "Rusty-edged Bristlenose (L149) — an undescribed Ancistrus trade form in the Loricariidae. Specialist sources describe a small, dark, slender fish with pale round spots and a reddish-brown caudal-fin margin that fades toward the outer edge. Retain L149 as a trade identifier; do not assign a formal species name.",
    "adultSizeAndFootprint": "Specialist references report approximately 10–12 cm total length and a minimum aquarium length around 60 cm. Provide secure caves and enough bottom area for feeding. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "L-Welse/AquaInfo associate L149 with the Orinoco region near Puerto Ayacucho, Venezuela. Fine-scale habitat, current and substrate measurements are not established in the sources reviewed.",
    "waterAndStability": "Specialist husbandry references report 25–29°C and pH approximately 4.5–7.0, with conductivity below 450 µS/cm in one profile. These broad reported values should not be treated as an instruction to use extreme acidity. GH, KH and TDS remain unresolved; stability is more important than chasing endpoints.",
    "flowOxygenSubstrate": "Provide clean, well-oxygenated water, effective filtration, smooth substrate, wood and secure caves. Avoid sharp décor and provide more than one retreat if keeping multiple Ancistrus. Exact current requirements are unknown.",
    "socialBehaviour": "Use the standard Ancistrus cave-territory precautions. Individual keeping is possible; if keeping more than one, provide multiple caves and monitor males for competition. L149-specific group behaviour has not been studied adequately.",
    "dietAndHealth": "Use a varied Ancistrus diet based on plant-rich sinking foods, algae/aufwuchs and suitable vegetables, with occasional small animal foods as variety. Do not treat this fish as an algae-cleaning device. No L149-specific health sensitivity was established.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. The identification is based on a trade code and a characteristic colour pattern; verify that the fish has the reddish caudal edge and round pale spots rather than relying on a seller label. South African legal status remains unchecked.",
    "breeding": "No reliable L149-specific aquarium breeding report or fry protocol was found. Generic Ancistrus cave-spawning behaviour is not proof of a documented L149 breeding result.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "A small Ancistrus may suit a peaceful community aquarium with suitable water, cave access and feeding opportunities. Avoid aggressive tankmates and monitor territorial competition with other cave-dwelling bottom fish."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Formal taxonomic identity and diagnostic confirmation.",
      "Detailed natural habitat, flow and substrate.",
      "GH, KH and TDS.",
      "Reliable captive lifespan and growth curve.",
      "L149-specific breeding, clutch, incubation and fry data.",
      "South African legal/import status."
    ],
    "sources": [
      {
        "label": "Ancistrus.at — Ancistrus sp. L149",
        "url": "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l149/"
      },
      {
        "label": "AquaInfo — L-numbers and LDA-numbers",
        "url": "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Offer a measured daily adult ration and adjust to body condition and actual grazing; no L149-specific trial establishes an exact frequency.",
      "Juvenile feeding frequency: Feed small, appropriately sized portions daily during growth; species-specific juvenile frequency remains unverified.",
      "Fry feeding frequency: No L149-specific fry feeding schedule or first foods were verified.",
      "Suitable food types: Complete sinking omnivore foods, plant-rich wafers, soft vegetables and biofilm/aufwuchs; use small animal foods only as varied supplements.",
      "Feeding behaviour and method: Provide food on the bottom and around wood/caves; confirm the individual is eating rather than relying on algae availability.",
      "Portion sizes: No measured L149 portion is published. Begin with a small ration and adjust to consumption and body condition.",
      "Feeding access in community aquariums: Offer food close to sheltered areas and check subordinate fish are not displaced by faster bottom-feeders.",
      "Leftover food and removal: Remove uneaten vegetables and sinking foods before decay; keep cave entrances and substrate clean.",
      "Signs of underfeeding: Hollow abdomen, progressive thinning, reduced grazing or poor growth.",
      "Signs of overfeeding: Persistent food residue, bloating, excess faeces and declining water quality."
    ]
  }),

  'pleco-l156': createPlecoResearchDraft({
    "id": "pleco-l156",
    "identification": "Cametá Bristlenose (L156) — an undescribed Ancistrus from the Rio Tocantins near Cametá, Pará, Brazil. Specialist descriptions note a slender brown body with a honeycomb-like pattern; juveniles show a pale caudal-fin seam that becomes less prominent with age. Retain the genus-level identification.",
    "adultSizeAndFootprint": "Specialist records report approximately 12–15 cm total length and an aquarium length around 80 cm. No reliable male/female adult-size difference is established.",
    "originAndHabitat": "Rio Tocantins basin near Cametá, Pará, Brazil. Welsfans classifies the source locality as clear water. Fine-scale substrate, flow and seasonal data are limited.",
    "waterAndStability": "Specialist sources report 25–29°C and pH 5.5–7.5, with conductivity below 450 µS/cm in Ancistrus.at. GH, KH and TDS are not established for L156. Maintain stable, clean, well-oxygenated water.",
    "flowOxygenSubstrate": "Use strong biological filtration and good oxygenation, with smooth substrate, wood, secure caves and open feeding areas. The exact current preference is not quantified; avoid stagnant conditions.",
    "socialBehaviour": "Welsfans recommends small groups but notes individual keeping is possible. Provide multiple caves and visual barriers if keeping more than one; monitor mature males for shelter competition. Detailed species-specific behaviour data are limited.",
    "dietAndHealth": "Welsfans classifies L156 as mainly herbivorous. Use a plant-rich sinking staple, vegetables and natural biofilm/aufwuchs; do not assume wood is the sole food. No L156-specific disease or medication sensitivity is documented.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. Confirm the Cametá locality and characteristic juvenile caudal seam where possible. South African import and possession status has not been checked.",
    "breeding": "The specialist database lists breeding as unknown. No L156-specific aquarium spawning or fry-rearing protocol was verified.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "Potentially suitable with peaceful fish in a mature aquarium around the reported 80 cm minimum, provided caves and food access are adequate. Avoid aggressive bottom-dwellers and monitor territorial competition."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Species-level description and diagnostic characters.",
      "Detailed natural habitat, flow and seasonal conditions.",
      "GH, KH and TDS.",
      "Captive lifespan and growth curve.",
      "L156-specific breeding and fry details.",
      "Current South African legal/import status."
    ],
    "sources": [
      {
        "label": "Welsfans — Ancistrus sp. L156",
        "url": "https://www.suedamerikafans.de/wels-datenbank/welsart/?art=246"
      },
      {
        "label": "Ancistrus.at — Ancistrus sp. L156",
        "url": "https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l156/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Provide a measured plant-rich adult ration daily; adjust to grazing and body condition. No L156-specific controlled feeding schedule is published.",
      "Juvenile feeding frequency: Offer small daily meals to growing juveniles and ensure food is available after lights dim if they are shy; exact schedule is unverified.",
      "Fry feeding frequency: No L156-specific fry first-food or frequency protocol was found.",
      "Suitable food types: Plant-rich sinking wafers or pellets, soft vegetables and natural aufwuchs/biofilm; use animal foods only as occasional variety if accepted.",
      "Feeding behaviour and method: Bottom grazer; provide food on open substrate and wood/sheltered surfaces and observe actual intake.",
      "Portion sizes: No measured L156 ration is published; offer small amounts that are consumed and adjust for body condition.",
      "Feeding access in community aquariums: Use more than one feeding point and check that faster catfish do not monopolise the food.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay; siphon debris from under wood and caves.",
      "Signs of underfeeding: Hollow abdomen, reduced grazing, progressive thinning or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality."
    ]
  }),

  'pleco-l159': createPlecoResearchDraft({
    "id": "pleco-l159",
    "identification": "Luzia's Bristlenose (L159) — *Ancistrus luzia* Neuhaus, Britto, Birindelli & Sousa, 2022. The L-number was assigned before the species was formally described. It is a slender species with dark vermiculate lines on a lighter brown-to-grey body; males can develop branched tentacles. Keep L159 as a searchable trade identifier, not a separate species.",
    "adultSizeAndFootprint": "Published sources report approximately 10–12 cm total length. Ancistrus.at gives a 60 cm aquarium baseline; provide caves and adequate bottom area. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Described from the Tapajós and Xingu river basins in Brazil, including records around the Rio Xingu near Altamira. Later species description broadened the known range beyond the original trade locality. Do not assume every fish sold as L159 is correctly identified without diagnostic comparison.",
    "waterAndStability": "Species references report approximately 25–30°C and pH 5.0–7.5; ScotCat gives 26–30°C and pH 5.5–7.5. GH, KH and TDS remain unresolved. Maintain stable, clean, well-oxygenated water.",
    "flowOxygenSubstrate": "Provide strong filtration, good oxygenation, smooth substrate, wood and secure caves. Ancistrus need sheltered spawning/retreat sites; leave open bottom space for grazing and waste removal. Exact flow speed is not established.",
    "socialBehaviour": "A generally manageable Ancistrus when adult size and tank space are appropriate. Provide caves and monitor males for territorial behaviour. Do not mix casually with closely related cave-spawning loricariids where hybridisation or competition is a concern.",
    "dietAndHealth": "Ancistrus luzia is an omnivorous grazer. Offer plant matter and biofilm/aufwuchs alongside complete sinking foods and suitable animal-protein foods. Do not rely on algae alone. No unique L159 medication sensitivity is established.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. The formal description is available and should take precedence over older L-number-only labels. Verify the fish against the published diagnostic characters. Current South African legal/import status remains unchecked.",
    "breeding": "Species-level Ancistrus accounts describe cave spawning, egg clusters and male guarding. ScotCat reports fry begin external feeding after yolk absorption, around four to seven days after hatching, with infusoria, vegetable matter, Artemia nauplii or microworms listed as suitable first foods. Exact L159-specific clutch size and incubation duration remain unresolved.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "A relatively small Ancistrus can suit a peaceful community aquarium with suitable water, cave access and food. Avoid aggressive tankmates and assess bottom-space competition; do not assume compatibility with other Ancistrus males or other cave-spawning plecos."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Species-specific GH, KH and TDS.",
      "Fine-scale habitat flow/substrate and seasonal variation.",
      "Reliable captive lifespan and growth curve.",
      "L159-specific clutch size and incubation duration.",
      "Whether traded specimens are reliably distinguishable from similar Ancistrus forms.",
      "Current South African legal/import status."
    ],
    "sources": [
      {
        "label": "Neotropical Ichthyology — A new species of Ancistrus from Tapajós and Xingu basins (2022)",
        "url": "https://www.scielo.br/scielo.php?lng=en&pid=S1679-62252022000100203&script=sci_arttext&tlng=en"
      },
      {
        "label": "ScotCat — Ancistrus luzia",
        "url": "https://www.scotcat.com/loricariidae/ancistrus_luzia.htm"
      },
      {
        "label": "Catfish Codex — Ancistrus luzia L159",
        "url": "https://catfishcodex.com/page-one/ancistrus/ancistrus-luzia/"
      },
      {
        "label": "Ancistrus.at — Ancistrus luzia",
        "url": "https://www.ancistrus.at/en/ancistrus/ancistrus-luzia-neuhaus-britto-birindelli-sousa-2022/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Provide a measured adult ration daily; adjust to grazing, body condition and the amount of animal food offered. No controlled L159 frequency trial is available.",
      "Juvenile feeding frequency: Offer small daily meals to growing juveniles and ensure plant/biofilm and prepared food are accessible; exact L159 schedule is not established.",
      "Fry feeding frequency: After yolk absorption, offer very small first foods such as infusoria, suitable vegetable matter, Artemia nauplii or microworms. A precise L159 feeding frequency has not been established.",
      "Suitable food types: Complete sinking foods, plant matter, vegetables, biofilm/aufwuchs and suitably sized animal foods such as small invertebrates.",
      "Feeding behaviour and method: Bottom and surface grazer; provide food near caves and wood but observe that each fish reaches it.",
      "Portion sizes: No measured L159 ration is published; use modest portions consumed without persistent leftovers and monitor body condition.",
      "Feeding access in community aquariums: Provide multiple feeding points and check that larger or faster tankmates do not intercept food.",
      "Leftover food and removal: Remove uneaten vegetables and prepared foods before decay; keep cave and substrate areas clean.",
      "Signs of underfeeding: Hollow abdomen, progressive thinning, reduced grazing or poor juvenile growth.",
      "Signs of overfeeding: Persistent food residue, bloating, excess faeces and deteriorating water quality."
    ]
  }),

  'pleco-l147': createPlecoResearchDraft({
    "id": "pleco-l147",
    "identification": "L147 Peckoltia-type Pleco — current specialist taxonomy places the undescribed trade form in *Ancistomus* sp.; older references use *Peckoltia* sp. Retain L147 as the stable trade identifier and record the former placement as a synonym/history, not as a second species. It is associated with tributaries of the middle Río Orinoco and lower Río Meta in Venezuela and Colombia.",
    "adultSizeAndFootprint": "Seriously Fish reports up to 150 mm standard length; Welsfans reports about 20 cm total length. These are different measurement types and should not be treated as contradictory identical metrics. A 120 cm aquarium footprint is reported. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Middle Río Orinoco tributaries in Venezuela and lower Río Meta in Colombia, with some reports extending upriver toward Villavicencio. It inhabits flowing freshwater systems; detailed microhabitat measurements remain limited.",
    "waterAndStability": "Seriously Fish reports 22–30°C, pH 5.0–7.5 and hardness 2–12 dGH. Welsfans gives a narrower 25–29°C and pH 6.0–8.0. Retain the source disagreement; maintain stable water rather than chasing extremes. KH and TDS are unresolved.",
    "flowOxygenSubstrate": "Use a well-oxygenated, clean aquarium with good filtration, smooth stones, wood, caves and broken sight lines. Flowing-stream conditions are indicated, but no measured L147 current speed or exact substrate profile was found.",
    "socialBehaviour": "Seriously Fish recommends a group, while Welsfans says small groups are suitable and individual keeping is possible. Provide enough floor area and multiple retreats; monitor conspecific and interspecific competition around caves.",
    "dietAndHealth": "Welsfans classifies the diet as mainly omnivorous. Offer complete sinking foods and suitable live/frozen invertebrates with plant matter as variety. Do not assume algae alone is adequate. No L147-specific disease or medication sensitivity profile is established.",
    "lifespanGrowthSourcing": "The form remains undescribed. Verify current *Ancistomus* placement and diagnostic characters against the actual fish; older *Peckoltia* labels remain searchable synonyms. Captive lifespan and growth curve are unknown. South African legal/import status has not been checked.",
    "breeding": "Some hobby references report captive breeding, but detailed peer-reviewed L147-specific spawning and fry data are limited. Do not present a generic Peckoltia cave-spawning schedule as confirmed.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "Can be considered with compatible robust community fish in a spacious aquarium around the 120 cm footprint, with current, oxygenation and multiple retreats. Its group recommendation and unknown temperament details require monitoring; avoid crowded bottom-dweller combinations."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Formal species description and accepted nomenclature.",
      "Exact adult maximum with standard length/total length clearly separated.",
      "Fine-scale habitat and flow measurements.",
      "Reconciling source differences in temperature and pH.",
      "KH and TDS.",
      "L147-specific breeding and fry protocol.",
      "Captive lifespan and South African legal/import status."
    ],
    "sources": [
      {
        "label": "Seriously Fish — Ancistomus sp. L147",
        "url": "https://www.seriouslyfish.com/species/ancistomus-sp-l147"
      },
      {
        "label": "Welsfans — Ancistomus/Peckoltia sp. L147",
        "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=237"
      },
      {
        "label": "AquaInfo — L-numbers and LDA-numbers",
        "url": "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Offer a measured daily adult ration; adjust to condition and actual intake. No L147-specific controlled frequency study was found.",
      "Juvenile feeding frequency: Feed small daily meals during growth and confirm that all juveniles reach the food; exact schedule is unverified.",
      "Fry feeding frequency: No reliable L147-specific fry feeding schedule or first-food protocol was verified.",
      "Suitable food types: Complete sinking omnivore foods, suitable live/frozen invertebrates and plant matter as dietary variety.",
      "Feeding behaviour and method: Feed on the bottom and near sheltered rock/wood areas; observe intake because a food item being present does not mean every fish eats.",
      "Portion sizes: No measured L147 ration is published; start with small portions and adjust to body condition and waste output.",
      "Feeding access in community aquariums: Use more than one feeding station and check that faster loricariids do not monopolise food.",
      "Leftover food and removal: Remove uneaten frozen foods and vegetables before decay and siphon trapped debris from rockwork.",
      "Signs of underfeeding: Hollow abdomen, progressive thinning, reduced feeding response or poor growth.",
      "Signs of overfeeding: Uneaten food, bloating, excess waste and declining water quality."
    ]
  }),

  'pleco-l170': createPlecoResearchDraft({
    "id": "pleco-l170",
    "identification": "Abacaxis Peckoltia (L170) — an undescribed *Peckoltia* in the Loricariidae, associated with the Rio Abacaxis, Amazonas, Brazil. Retain the genus-level identification; do not assign a formal species name. LDA61 is listed as a similar catfish by Welsfans but is not established as a synonym of L170.",
    "adultSizeAndFootprint": "Welsfans reports approximately 15 cm total length and a 100 cm aquarium baseline. No reliable male/female adult-size difference is established.",
    "originAndHabitat": "Rio Abacaxis, Amazonas, Brazil, within the Amazon drainage. Exact microhabitat and measured flow are not documented in the available species-specific record.",
    "waterAndStability": "Welsfans reports 26–30°C and pH 6.0–7.5. GH, KH and TDS are unresolved. Maintain stable, clean, well-oxygenated freshwater; do not infer precise chemistry from a broad regional map.",
    "flowOxygenSubstrate": "Provide good filtration, oxygenation, smooth stones, wood and caves, with open bottom space. Peckoltia habitat guidance supports flowing, oxygen-rich water, but an L170-specific current speed and substrate composition are not quantified.",
    "socialBehaviour": "Welsfans recommends small groups and says individual keeping is possible. Provide multiple retreats and monitor competition around caves and food. The suggested similarity to LDA61 is not sufficient evidence to merge identities.",
    "dietAndHealth": "Welsfans classifies L170 as mainly omnivorous. Offer a balanced sinking staple with suitable animal foods and plant matter. No L170-specific disease, medication sensitivity or wood-dependence is established.",
    "lifespanGrowthSourcing": "Captive lifespan, growth curve and formal species identity are unknown. Retain L170 and Rio Abacaxis provenance; avoid using LDA61 as a confirmed alias. South African legal/import status is unchecked.",
    "breeding": "Welsfans lists breeding as unknown. No reliable L170-specific spawning, egg, parental-care or fry protocol was found.",
    "communitySuitability": {
      "verdict": "Conditional",
      "reason": "Potentially suitable with peaceful, compatible fish in a mature aquarium around the reported 100 cm footprint, with adequate caves, oxygenation and feeding access. Avoid crowding the bottom with competing territorial plecos."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Formal species identity and diagnostic characters.",
      "Exact habitat, flow and substrate.",
      "GH, KH and TDS.",
      "LDA61 relationship (not assumed synonym).",
      "Captive lifespan, growth, breeding and fry data.",
      "South African legal/import status."
    ],
    "sources": [
      {
        "label": "Welsfans — Peckoltia sp. L170",
        "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=260"
      },
      {
        "label": "AquaInfo — L-numbers and LDA-numbers",
        "url": "https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Provide a measured daily adult ration; adjust to body condition and observed intake. No L170-specific feeding trial establishes a more exact schedule.",
      "Juvenile feeding frequency: Offer small daily meals during growth and verify subordinate fish can reach them; exact L170 juvenile schedule is unknown.",
      "Fry feeding frequency: No L170-specific fry schedule or first-food protocol was verified.",
      "Suitable food types: Complete sinking omnivore foods, suitable live/frozen invertebrates and plant matter as variety; exact natural prey composition is unknown.",
      "Feeding behaviour and method: Bottom-oriented feeding is expected for this loricariid; distribute food near multiple retreats and observe intake.",
      "Portion sizes: No measured L170 ration is published; use modest portions that are consumed and adjust to body condition and waste.",
      "Feeding access in community aquariums: Place food in multiple locations so larger or faster bottom fish do not exclude it.",
      "Leftover food and removal: Remove uneaten foods before decay and siphon organic waste from caves and hardscape.",
      "Signs of underfeeding: Hollow abdomen, progressive thinning, reduced feeding response or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste and declining water quality."
    ]
  }),

  'pleco-l179': createPlecoResearchDraft({
    "id": "pleco-l179",
    "identification": "Tocantins Cactus Pleco (L179) — an undescribed *Pseudacanthicus* in the Loricariidae, from the Rio Tocantins, Pará, Brazil. Retain L179 as the trade identifier and do not assign a described species name without diagnostic evidence.",
    "adultSizeAndFootprint": "Specialist sources report more than 40 cm total length and a 200 cm aquarium baseline. This is a large, powerful fish; plan for adult body mass, turning space and substantial waste output. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Rio Tocantins, Pará, Brazil; specialist records classify the source as clear water. Detailed microhabitat, seasonal and current measurements are not available.",
    "waterAndStability": "Welsfans reports 25–29°C and pH 6.0–7.0. GH, KH and TDS are unresolved. Maintain stable, clean, strongly oxygenated water with high-capacity filtration.",
    "flowOxygenSubstrate": "Provide very strong filtration, high oxygenation, broad open floor area, robust caves and heavy hardscape secured against movement. Avoid sharp décor and ensure waste can be removed beneath shelters. Exact current speed is not documented.",
    "socialBehaviour": "Welsfans says individual keeping is possible and small groups may be kept, but this should not be interpreted as proof of peaceful adult cohabitation. Large Pseudacanthicus can be powerful and territorial; a single adult is the cautious home-aquarium assumption unless a very large system is designed for multiple fish.",
    "dietAndHealth": "The specialist database classifies L179 as mainly carnivorous. Use a complete carnivore-appropriate sinking staple with suitable animal-protein foods; do not treat it as an algae grazer or wood-eater. Monitor body condition and filtration load.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. The trade identity remains *Pseudacanthicus* sp. L179. Welsfans and L-Welse note Brazilian export-list constraints in older records; these are not a substitute for current legal checks. South African import/possession status is unchecked.",
    "breeding": "Breeding is listed as unknown in the specialist database. No reliable L179-specific aquarium spawning or fry protocol was found.",
    "communitySuitability": {
      "verdict": "No",
      "reason": "Not suitable for ordinary community aquariums. A reported adult size exceeding 40 cm and a 200 cm tank baseline make it a specialist large-aquarium fish with substantial bioload and potential territorial risks."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Species-level identity and diagnostic characters.",
      "Reliable maximum adult size and growth rate.",
      "Fine-scale habitat and current requirements.",
      "GH, KH and TDS.",
      "Captive lifespan and breeding/fry data.",
      "Current Brazilian export and South African import/possession status."
    ],
    "sources": [
      {
        "label": "Welsfans — Pseudacanthicus sp. L179",
        "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=269"
      },
      {
        "label": "L-Welse — Pseudacanthicus sp. L179",
        "url": "https://www.l-welse.com/reviewpost/showproduct.php/product/193/cat/all"
      },
      {
        "label": "Welsfans — Pseudacanthicus genus table",
        "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=51"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Offer a measured daily adult ration as a starting point; adjust to appetite, body condition and the high waste load. No L179-specific frequency trial is available.",
      "Juvenile feeding frequency: Feed small daily meals to growing fish and monitor condition; exact L179 juvenile schedule is not documented.",
      "Fry feeding frequency: No L179-specific fry schedule or first-food protocol was found.",
      "Suitable food types: Complete sinking carnivore foods and suitable animal-protein foods; do not assume algae wafers or vegetables are an adequate staple.",
      "Feeding behaviour and method: Provide food on the bottom in a sheltered location and observe the fish eating; remove competing fish from the feeding point if necessary.",
      "Portion sizes: No measured L179 ration is published. Avoid overfeeding; adjust to actual intake and body condition.",
      "Feeding access in community aquariums: Feed separately or at multiple points where needed; large tankmates may intercept food and create competition.",
      "Leftover food and removal: Remove uneaten meaty foods promptly and siphon waste to protect water quality.",
      "Signs of underfeeding: Hollow abdomen, loss of body mass, reduced feeding response or poor growth.",
      "Signs of overfeeding: Uneaten protein-rich food, bloating, excessive waste and declining water quality."
    ]
  }),

  'pleco-l154': createPlecoResearchDraft({
    "id": "pleco-l154",
    "identification": "Orinoco Sailfin Catfish (L154) — *Pterygoplichthys multiradiatus* (Hancock, 1828), also placed in *Liposarcus* by some specialist databases. Trade synonyms include Orinoco Sailfin Catfish and several historical combinations. The L154 code refers to the Orinoco-basin species; do not confuse it with smaller Ancistrus or Hypostomus plecos.",
    "adultSizeAndFootprint": "Specialist references report approximately 50–60 cm total length; FishBase lists 50 cm TL. Welsfans gives a 200 cm aquarium baseline. No reliable male/female adult-size difference is established.",
    "originAndHabitat": "Native to the Orinoco basin, including the Río Apure in Colombia and Venezuela. Occurs in streams, lakes and weedy or muddy-bottomed canals; benthic and often nocturnal. It has established introduced populations in several regions outside its native range.",
    "waterAndStability": "FishBase reports pH 6.5–7.8 and hardness 4–20 dH; Welsfans gives 24–29°C and pH 6.0–8.0. Treat these as broad reference values, not a target to chase. GH is reported broadly; KH/TDS and exact local temperature variation need better source resolution. Maintain stable, clean, well-oxygenated water.",
    "flowOxygenSubstrate": "Requires a very large footprint, high-capacity filtration and substantial oxygenation. Provide robust shelters and open floor area; secure heavy décor. Its burrowing behaviour in some contexts can undermine banks, so avoid unstable aquascaping.",
    "socialBehaviour": "A large-bodied benthic fish with a substantial bioload. Do not assume it is a peaceful cleaner or suitable companion for small fish. Adult space and territorial interactions require a very large specialist system; a single adult is the cautious planning assumption.",
    "dietAndHealth": "A general detritivore/omnivore that browses benthic algae and aquatic vegetation and also consumes worms, insect larvae and other bottom invertebrates. It is not a substitute for aquarium maintenance. Feed a balanced plant-rich sinking staple with suitable animal foods as variety.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was established in the reviewed sources. FishBase records established introductions in Taiwan and the mainland USA; US Fish and Wildlife's 2026 risk screening also documents a broad history of introductions. This is an invasive-risk warning, not proof of South African establishment. South African legal status must be checked before any acquisition or movement.",
    "breeding": "FishBase describes burrow excavation for egg laying and possible male parental care, with spawning peaking seasonally. Captive L154-specific clutch size, incubation and fry feeding schedule remain unresolved.",
    "communitySuitability": {
      "verdict": "No",
      "reason": "Not suitable for ordinary community aquariums or typical home tanks. Adult size around 50–60 cm and a 200 cm footprint baseline make it a specialist fish; its invasive history also makes responsible containment and legal checks essential."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Because this species has established invasive populations elsewhere, check current national and provincial requirements before acquisition or movement. Never release or transfer unwanted fish to natural waters.",
    "unresolved": [
      "Accepted genus combination across current taxonomic authorities.",
      "Reliable maximum adult size and captive lifespan/growth curve.",
      "Species-specific GH/KH/TDS and habitat flow.",
      "Captive breeding and fry schedule.",
      "Current South African import, possession and invasive-species status.",
      "Whether any South African environmental risk assessment or listing specifically covers this species."
    ],
    "sources": [
      {
        "label": "FishBase — Pterygoplichthys multiradiatus",
        "url": "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Pterygoplichthys&speciesname=multiradiatus"
      },
      {
        "label": "Welsfans — Liposarcus/Pterygoplichthys multiradiatus L154",
        "url": "https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=241"
      },
      {
        "label": "US Fish & Wildlife Service — Ecological Risk Screening Summary (March 2026)",
        "url": "https://www.fws.gov/media/ecological-risk-screening-summary-orinoco-sailfin-catfish-pterygoplichthys-multiradiatus-high"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Offer a measured daily adult ration and monitor body condition; a precise L154 captive schedule is not established.",
      "Juvenile feeding frequency: Provide small daily meals to growing fish and monitor growth; no L154-specific juvenile schedule was verified.",
      "Fry feeding frequency: No L154-specific fry first-food or feeding-frequency protocol was found.",
      "Suitable food types: Plant-rich sinking foods, algae/aufwuchs and aquatic vegetation, supplemented with suitable worms, insect larvae and other invertebrates.",
      "Feeding behaviour and method: Benthic, often nocturnal browser; offer sinking foods after lights dim if needed and confirm actual intake.",
      "Portion sizes: No measured ration is published. Adjust food to body condition and remove excess; large adult size does not justify uncontrolled feeding.",
      "Feeding access in community aquariums: In a specialist system, distribute food across the bottom so smaller or subordinate fish are not excluded; do not keep it with fish it can swallow.",
      "Leftover food and removal: Remove uneaten vegetables and protein foods before decay and maintain rigorous substrate cleaning.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced grazing or poor condition.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste and deteriorating water quality."
    ]
  }),

  'pleco-l166': createPlecoResearchDraft({
    "id": "pleco-l166",
    "identification": "Rio Negro Hypostomus (historical L166) — *Hypostomus carinatus* (Steindachner, 1881). Specialist L-number references state that L166 is now obsolete because the fish was subsequently recognised as the described species *H. carinatus*. Preserve L166 as historical provenance/search metadata, not as a separate undescribed species identity.",
    "adultSizeAndFootprint": "L-Welse reports approximately 30–35 cm total length and a 200 cm aquarium baseline. A museum specimen is recorded at 196.4 mm standard length, which is not the maximum total length. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Records include the Rio Negro, the Amazon near Jatuarana and the Rio Nhamundá in Brazil. A published inventory documents specimens from the lower Rio Nhamundá. Exact habitat preferences and seasonal movement remain incompletely described.",
    "waterAndStability": "L-Welse reports 25–29°C. Reliable species-specific pH, GH, KH and TDS values were not established in the reviewed material. Maintain stable, clean, well-oxygenated freshwater; do not copy genus-wide values as a confirmed species range.",
    "flowOxygenSubstrate": "A large riverine Hypostomus requires powerful filtration, high oxygenation, open floor area and secure heavy hardscape. Provide smooth substrate and large shelters; exact flow and substrate preferences remain insufficiently documented.",
    "socialBehaviour": "Detailed species-specific social behaviour is not established. Given adult size and space requirements, plan for a single adult unless a very large system with separate retreats is available. Monitor territorial interactions and competition at feeding points.",
    "dietAndHealth": "Species-specific diet evidence is limited. Do not assume it is a dedicated algae cleaner or wood-eater. Use a varied sinking omnivore diet while researching gut-content and field observations; observe body condition and waste output.",
    "lifespanGrowthSourcing": "The L166 code is obsolete and should resolve to *Hypostomus carinatus*, not remain a separate species. Captive lifespan and growth curve are unknown. Keep the historical code searchable but do not create another catalogue listing. South African legal/import status is unchecked.",
    "breeding": "No reliable L166/*H. carinatus*-specific aquarium breeding and fry-rearing protocol was found in the reviewed sources.",
    "communitySuitability": {
      "verdict": "No",
      "reason": "Not suitable for ordinary community tanks. A 30–35 cm adult size and approximately 200 cm aquarium baseline make it a specialist large-aquarium fish with substantial bioload."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": [
      "Confirm the canonical app listing and ensure L166 is a historical alias of *Hypostomus carinatus*, not a duplicate record.",
      "Species-specific diet and natural habitat observations.",
      "pH, GH, KH and TDS.",
      "Captive lifespan, growth and breeding/fry data.",
      "Current South African legal/import status."
    ],
    "sources": [
      {
        "label": "L-Welse — Hypostomus carinatus (historical L166)",
        "url": "https://www.l-welse.com/reviewpost/showproduct.php/product/180/cat/47"
      },
      {
        "label": "Collins et al. (2015) — Preliminary inventory of catfishes of the lower Rio Nhamundá",
        "url": "https://bdj.pensoft.net/article/4162/"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: Provide a measured daily adult ration as a practical baseline; exact H. carinatus captive frequency has not been established.",
      "Juvenile feeding frequency: Offer smaller daily meals to growing juveniles and monitor body condition; no species-specific schedule was verified.",
      "Fry feeding frequency: No verified H. carinatus fry first-food or feeding-frequency protocol was found.",
      "Suitable food types: Until species-specific diet evidence is stronger, use a varied complete sinking omnivore food with suitable plant and animal components; do not assume algae or wood alone is sufficient.",
      "Feeding behaviour and method: Offer sinking food across the bottom and observe actual intake; large Hypostomus may dominate feeding points.",
      "Portion sizes: No measured H. carinatus ration is published; adjust portions to body condition, intake and filtration capacity.",
      "Feeding access in community aquariums: Use multiple feeding points and ensure tankmates are not excluded by a large bottom-feeder.",
      "Leftover food and removal: Remove uneaten foods promptly and siphon waste from under hardscape.",
      "Signs of underfeeding: Progressive thinning, hollow abdomen, reduced feeding response or poor growth.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste and deteriorating water quality."
    ]
  }),

  'pleco-l175': createPlecoResearchDraft({
    "id": "pleco-l175",
    "identification": "L175 Pleco — an unresolved Loricariidae trade identity. The AA clearance register provisionally lists *Spectracanthicus* sp., while other L-number references assign L175 to *Oligancistrus* sp. These genus placements conflict; retain the code-only identity until the original DATZ description and diagnostic specimens are reconciled. Do not assign a common species name or merge it with another genus-level record.",
    "adultSizeAndFootprint": "Reliable L175-specific adult size and aquarium footprint were not established from the reviewed evidence. Do not copy size recommendations from other *Spectracanthicus* or *Oligancistrus* species.",
    "originAndHabitat": "The exact collection locality and habitat for the L175 trade form remain unresolved in the sources reviewed. No defensible river or country-level range is assigned here.",
    "waterAndStability": "No reliable L175-specific temperature, pH, GH, KH or TDS data were verified. Do not borrow a genus-wide range while the genus itself is disputed. Maintain stable, clean, well-oxygenated freshwater as a general interim precaution, not a species profile.",
    "flowOxygenSubstrate": "Species-specific flow, substrate, cave and oxygen requirements remain unknown. Avoid presenting a generic loricariid setup as verified husbandry; use secure, smooth retreats only as a cautious interim arrangement.",
    "socialBehaviour": "No reliable L175-specific temperament, social or territorial observations were found. Do not assign a community verdict from the unresolved code alone.",
    "dietAndHealth": "No reliable L175-specific diet or feeding ecology was verified. A generic prepared sinking food may be offered provisionally in captivity, but it does not establish the natural diet. Health and medication sensitivities are unknown.",
    "lifespanGrowthSourcing": "No reliable lifespan, growth curve, formal identity or secure locality was established. The genus conflict between *Spectracanthicus* and *Oligancistrus* is unresolved. Preserve L175 as a research-only trade code and request supplier provenance. South African legal/import status is unchecked.",
    "breeding": "No reliable L175-specific aquarium breeding, egg, parental-care or fry-rearing information was verified.",
    "communitySuitability": {
      "verdict": "Not assessed",
      "reason": "Not assessed because the genus, adult size, water requirements and behaviour are unresolved. Do not use this record to approve stocking or compatibility."
    },
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Do not infer legality from a trade code; check current requirements before acquisition or movement. Never release aquarium fish.",
    "unresolved": [
      "Resolve *Spectracanthicus* versus *Oligancistrus* using the original L175 description and diagnostic specimens.",
      "Confirm locality and natural habitat.",
      "Adult size, aquarium footprint and growth rate.",
      "Temperature, pH, GH, KH and TDS.",
      "Diet, social behaviour, health, breeding and fry care.",
      "Current South African legal/import status."
    ],
    "sources": [
      {
        "label": "Fish Rescue — Pleco L-numbers 101–200 (lists Oligancistrus sp. L175)",
        "url": "https://fishrescue.wordpress.com/pleco-pages/pleco-l-numbers-101-to-200/"
      },
      {
        "label": "Wikipedia L-number table (lists Spectracanthicus sp. L175; secondary reference only)",
        "url": "https://en.wikipedia.org/wiki/L-number"
      }
    ],
    "feedingNotes": [
      "Adult feeding frequency: No species-specific adult schedule is known; if maintained pending identification, offer a small measured ration daily and observe intake.",
      "Juvenile feeding frequency: No L175-specific juvenile schedule is known; do not invent one.",
      "Fry feeding frequency: Unknown; no L175-specific first foods or fry schedule were found.",
      "Suitable food types: Exact diet is unknown. Use an appropriate complete sinking loricariid food provisionally and do not claim a specific herbivore/carnivore classification.",
      "Feeding behaviour and method: Feeding zone and activity pattern are unknown; observe the individual and confirm that food is consumed.",
      "Portion sizes: No measured L175 portion is published; begin conservatively and adjust only from observed intake and body condition.",
      "Feeding access in community aquariums: Because temperament and competition are unknown, do not assume safe access in a mixed bottom-dweller community.",
      "Leftover food and removal: Remove all uneaten food promptly and keep the substrate clean.",
      "Signs of underfeeding: Monitor for progressive thinning, hollow abdomen or loss of condition; these are general warning signs, not L175-specific diagnostic criteria.",
      "Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality; these are general husbandry indicators."
    ]
  }),





'pleco-l292': createPlecoResearchDraft({
  "id":"pleco-l292", "reviewedOn":"2026-12-28",
  "identification":"Aripuanã White-spot Bristlenose — *Ancistrus* sp. L292. A large brown Ancistrus with pale spotting; young fish may show a yellowish caudal-fin margin. L292 is a distinct allocation from L293 despite their shared Aripuanã provenance. No confirmed formal species name or L-number synonym was established.",
  "adultSizeAndFootprint":"Reports range from over 20 cm total length to approximately 20–25 cm. A 120 cm aquarium is given by one specialist account, while another recommends 150 cm; use 150 cm as the conservative baseline for a mature adult, with more floor area for groups. No reliable male-versus-female size difference is established.",
  "originAndHabitat":"Rio Aripuanã upstream of Novo Aripuanã, Amazonas, Brazil, within the Rio Madeira drainage. Clear-water locality. Keep the collection locality attached to the identity; do not confuse the fish with L308, a separate Hypostomus allocation from the same river region.",
  "waterAndStability":"Published references give 25–29°C and pH 5.0–7.0. Conductivity below approximately 450 µS/cm is reported by an Ancistrus specialist. No dependable species-specific GH, KH or TDS target was established. Maintain stable, clean freshwater.",
  "flowOxygenSubstrate":"Provide strong biological filtration, good oxygenation and current without eliminating sheltered resting areas. Use smooth sand or fine gravel, wood, rockwork and several secure caves. A large adult needs substantial bottom area and robust waste processing.",
  "socialBehaviour":"Specialist records allow individual keeping or small groups. Mature males may compete for caves as with other Ancistrus; provide more caves than fish and monitor territory disputes. Do not assume the smaller L293 shares this species identity.",
  "dietAndHealth":"Primarily plant-oriented. Provide a complete plant-based sinking staple, soft vegetables and natural biofilm/aufwuchs; wood and grazing surfaces add structure but should not replace prepared nutrition. Aquarium algae alone is not a complete diet.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Size reports differ slightly, and formal species identity remains undescribed. Preserve Rio Aripuanã provenance. Current South African import, possession and invasive-species status is unverified.",
  "breeding":"Species-specific captive breeding is not documented in the reviewed references. Ancistrus genus-level cave spawning and male brood care should not be presented as a confirmed L292 breeding protocol.",
  "communitySuitability":{"verdict":"Conditional","reason":"Possible with peaceful fish in a large, mature, well-filtered freshwater aquarium. Its large adult size and bottom-area demand make it unsuitable for small community tanks; assess other bottom-dwellers for cave and food competition. Eggs and fry may be eaten by tankmates."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm formal species identity and whether any scientific name has been proposed.","Resolve the 120 cm versus 150 cm aquarium guidance and adult maximum size.","Verify GH, KH, TDS and exact current/oxygen preferences.","Obtain verified L292-specific spawning and fry-rearing records.","Current South African import and possession requirements."],
  "sources":[{"label":"Ancistrus.at — Ancistrus sp. L292","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l292/"},{"label":"Welsfans — Ancistrus sp. L292","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=380"},],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting point; adjust for adult size, body condition and grazing access.","Juvenile feeding frequency: Provide small daily meals suitable for growth and ensure subordinate juveniles reach the food.","Fry feeding frequency: No verified L292 fry schedule or first-food protocol was found.","Suitable food types: Use complete plant-based sinking foods, soft vegetables and biofilm/aufwuchs; do not rely on algae alone.","Feeding behaviour and method: Place food near wood and sheltered grazing areas and observe actual intake, especially after lights dim.","Portion sizes: No measured L292 ration is published. Start modestly and adjust to body condition and leftovers.","Feeding access in community aquariums: Provide several feeding points so larger or dominant fish do not exclude smaller Ancistrus.","Leftover food and removal: Remove uneaten vegetables and prepared foods before decomposition; siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l293': createPlecoResearchDraft({
  "id":"pleco-l293", "reviewedOn":"2026-12-28",
  "identification":"Aripuanã Bristlenose (L293) — *Ancistrus* sp. L293. Welsfans records this as a separate L-number allocation from L292, although both are reported from the Rio Aripuanã upstream of Novo Aripuanã. No synonymy or formal species identification linking L292 and L293 was verified; retain separate records.",
  "adultSizeAndFootprint":"Reported above 15 cm total length, with a 100 cm aquarium recommendation. This is smaller than the published L292 estimates, but the figures do not establish a formal taxonomic distinction. No reliable sex-specific size difference is established.",
  "originAndHabitat":"Rio Aripuanã upstream of Novo Aripuanã, Amazonas, Brazil, in the Rio Madeira drainage. Clear-water locality. Shared locality with L292 is not proof that these two L-number forms are the same species.",
  "waterAndStability":"Published specialist guidance gives 25–29°C and pH 5.0–7.0. Species-specific GH, KH, TDS and conductivity limits were not established. Maintain stable, clean, well-oxygenated freshwater.",
  "flowOxygenSubstrate":"Use effective biological filtration, good oxygenation and moderate circulation with quieter refuges. Provide smooth substrate, wood, rockwork and caves. Retain open bottom area for foraging.",
  "socialBehaviour":"Individual keeping or small groups are reported. Provide several caves and feeding points, and monitor mature males for territorial behaviour. Do not merge this profile with L292 without specimen-level evidence.",
  "dietAndHealth":"Primarily herbivorous/plant-oriented in the available specialist summary. Use a complete plant-based sinking food, suitable vegetables and biofilm/aufwuchs. Remove decomposing food and do not treat algae as a sufficient sole diet.",
  "lifespanGrowthSourcing":"No dependable captive lifespan, growth curve or formal species name was found. The current identity rests on the L293 allocation and Aripuanã locality. Current South African legal status is unverified.",
  "breeding":"No L293-specific captive breeding report was confirmed. Ancistrus cave spawning and male brood care are genus-level expectations only, not verified L293 facts.",
  "communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable with peaceful community fish where the aquarium provides at least the specialist 100 cm baseline, clean stable water and adequate cave/feeding access. Keep larger or aggressive bottom-dwellers under review; protect eggs and fry if spawning occurs."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Determine whether L292 and L293 are distinct species, colour forms or collection allocations using diagnostic specimens.","Confirm adult maximum size and whether 100 cm remains adequate for large adults.","Verify GH, KH, TDS and flow preferences.","Obtain verified L293-specific breeding and fry-care observations.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Ancistrus sp. L293","url":"https://www.suedamerikafans.de/pt-br/wels-datenbank/welsart/?art=383"},{"label":"Welsfans — Ancistrus genus and L-number overview","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung_name=Ancistrus"},],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule and adjust to body condition.","Juvenile feeding frequency: Provide small daily meals and check that growing fish can feed without competition.","Fry feeding frequency: No verified L293 fry schedule or first-food protocol was found.","Suitable food types: Provide complete plant-based sinking foods, suitable vegetables and biofilm/aufwuchs.","Feeding behaviour and method: Place food on the bottom near wood and sheltered grazing areas; confirm that each fish feeds.","Portion sizes: No measured L293 ration is available. Start modestly and adjust to condition and leftovers.","Feeding access in community aquariums: Use multiple feeding points and ensure smaller or subordinate fish are not excluded.","Leftover food and removal: Remove uneaten vegetables and prepared foods before they soften or decompose; siphon trapped waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l302': createPlecoResearchDraft({
  "id":"pleco-l302", "reviewedOn":"2026-12-28",
  "identification":"Schomburgk's Lasiancistrus — *Lasiancistrus schomburgkii* (Günther, 1864), associated with the L302 allocation. Historical combinations include *Chaetostomus schomburgkii*, *Hypostomus pictus* and *Lasiancistrus guapore*. The formal species is much more widely distributed than the original L302 collection locality; do not treat every population as a separate L-number form.",
  "adultSizeAndFootprint":"Specialist aquarium references report about 20 cm total length; FishBase records 14.4 cm standard length. These are different measurements, not conflicting like-for-like figures. A 120 cm aquarium is the specialist baseline. No reliable male/female adult-size difference is established.",
  "originAndHabitat":"The L302 trade form was introduced from Sand Creek in the upper Rupununi River, Guyana. The described species has a broad range through parts of the Amazon, upper Orinoco and Essequibo systems. It is a freshwater benthic loricariid; retain the L302 provenance separately from the full species range.",
  "waterAndStability":"L302 specialist guidance gives 25–29°C and pH 6.0–7.0. FishBase and taxonomic references document a much broader natural distribution; no single GH, KH or TDS target is established. Maintain stable, clean, oxygenated water.",
  "flowOxygenSubstrate":"Provide strong biological filtration, good oxygenation, rockwork and wood with sheltered retreats. The species occurs across varied river systems, so do not prescribe one extreme flow regime for all populations; ensure steady circulation and avoid stagnant bottom zones.",
  "socialBehaviour":"Small groups or individual keeping are reported. Provide several shelters and enough floor area to reduce competition. Males of Lasiancistrus may develop cheek odontodes; do not infer a sex-specific body-size difference from these structures.",
  "dietAndHealth":"An omnivorous aufwuchs and bottom-foraging loricariid. Offer quality sinking foods with vegetable matter and suitable small invertebrate foods. Provide grazing surfaces, but do not rely on algae alone.",
  "lifespanGrowthSourcing":"The described species is assessed as Least Concern in the cited FishBase/Welsfans records. No reliable captive lifespan or growth curve was found. Keep the L302 trade provenance distinct from the species' broader scientific distribution. Current South African legal status is unverified.",
  "breeding":"No dependable L302-specific captive breeding protocol, clutch size or fry schedule was established in the reviewed sources. Do not infer a confirmed breeding protocol from the species' general taxonomic status.",
  "communitySuitability":{"verdict":"Conditional","reason":"Can be considered with peaceful fish of compatible water requirements in a large, mature aquarium with sufficient bottom area and retreats. Monitor competition with other loricariids and ensure all individuals receive food."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm the exact identity and diagnostic features of aquarium-trade L302 specimens against Lasiancistrus schomburgkii.","Verify captive lifespan and species-specific breeding observations.","Establish GH, KH, TDS and population-specific current requirements.","Confirm whether any other trade codes represent the same L302 population.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Lasiancistrus schomburgkii / L302","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=389&infolimit=100"},{"label":"FishBase — Lasiancistrus schomburgkii","url":"https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Lasiancistrus&SpeciesName=schomburgkii&print=&sps="},{"label":"Armbruster — The loricariid catfish genus Lasiancistrus","url":"https://www.scielo.br/j/ni/a/nRMkJRzkxj5dTNZ9k6GMzPx/?ilang=en&lang=en"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting schedule; adjust to condition and grazing opportunities.","Juvenile feeding frequency: Provide small daily meals suitable for growth and ensure access for subordinate fish.","Fry feeding frequency: No L302-specific fry feeding schedule or first-food protocol was verified.","Suitable food types: Use complete sinking omnivore foods, vegetable matter and suitable small live or frozen invertebrates.","Feeding behaviour and method: Offer food across the bottom and on grazing surfaces; observe whether each fish feeds.","Portion sizes: No measured L302 ration is available. Start modestly and adjust to body condition and leftovers.","Feeding access in community aquariums: Provide multiple feeding points and avoid dominant bottom-dwellers monopolising food.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and clean trapped waste from rockwork.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l306': createPlecoResearchDraft({
  "id":"pleco-l306", "reviewedOn":"2026-12-28",
  "identification":"Takutu Tiger Panaqolus — *Panaqolus claustellifer* Tan, de Souza & Armbruster, 2016. L306 and LDA64 are the same described species allocation. The keyhole-like pale markings around the snout support the species name. Do not confuse it with visually similar tiger Panaqolus such as L169.",
  "adultSizeAndFootprint":"Approximately 13 cm total length is reported, with a specialist aquarium baseline of 80 cm. One older hobby source gives a smaller estimate; use 13 cm as the conservative current reference. No reliable sex-specific size difference is established.",
  "originAndHabitat":"Documented from the Takutu/Itacutu and Branco river systems in Brazil and Guyana, with records from tributaries including the Ita, Jauaperi, Anauá and Bem Querer waterfall area. Sand and rocks are reported; the water is classified as whitewater in Welsfans. Do not reduce the locality to the Takutu alone.",
  "waterAndStability":"Specialist guidance gives 25–29°C and pH 5.5–7.5. Captive records vary, and no species-specific GH/TDS consensus is established. A low KH value is reported in one captive record but is not a universal target. Maintain stable, well-oxygenated water.",
  "flowOxygenSubstrate":"Provide good filtration, current and oxygenation, with sand, stable stones and substantial soft driftwood. Wood is a dietary requirement for this wood-eating genus, not merely decoration. Include caves and shaded retreats.",
  "socialBehaviour":"Generally peaceful; individual keeping or small groups are reported. Males may compete over caves and feeding areas. Provide several shelters and monitor adult interactions. Published sexing notes describe broader male heads/stronger odontodes and wider female waists, not a confirmed size dimorphism.",
  "dietAndHealth":"A wood-eating, plant-oriented Panaqolus. Supply suitable soft wood continuously with complete vegetable sinking foods and plant matter. Animal foods should be occasional and limited; excessive protein-rich feeding can contribute to poor condition.",
  "lifespanGrowthSourcing":"The species was formally described in 2016. The 2024 IUCN assessment is Data Deficient, not a threatened-category conclusion. No reliable captive lifespan or growth curve was found. Current South African legal status is unverified.",
  "breeding":"Captive breeding is documented; it is a cave-spawning loricariid with male brood care. Exact routine clutch size, incubation duration and fry first-food schedules vary or are not consistently documented; do not publish a fixed number.",
  "communitySuitability":{"verdict":"Yes","reason":"Generally peaceful and suitable with compatible community fish in a mature, well-filtered freshwater aquarium with wood, oxygenation and enough caves. Monitor competition between males and protect eggs/fry from tankmates."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm locality provenance for individual trade specimens within the wider Branco/Takutu system.","Verify species-specific captive lifespan and growth rate.","Confirm GH, KH and TDS ranges from robust species-specific records.","Document repeatable clutch, incubation and fry-rearing data.","Current South African import and possession requirements."],
  "sources":[{"label":"ScotCat — Panaqolus claustellifer","url":"https://www.scotcat.com/loricariidae/panaqolus_claustellifer.htm"},{"label":"Welsfans — Panaqolus claustellifer L306/LDA64","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=397"},{"label":"Catfish Codex — Panaqolus claustellifer","url":"https://catfishcodex.com/page-one/panaqolus/panaqolus-claustellifer-l306/"},{"label":"Panaqolus.at — Panaqolus claustellifer","url":"https://www.panaqolus.at/fish/panaqolus-claustellifer/?lang=en"}],
  "feedingNotes":["Adult feeding frequency: Offer daily access to suitable soft wood and a deliberate daily plant-based sinking meal; adjust to condition and waste.","Juvenile feeding frequency: Provide daily access to soft wood and small, frequent-enough plant-based foods to support growth.","Fry feeding frequency: Captive breeding is known, but a verified L306-specific fry schedule and first-food protocol were not found.","Suitable food types: Soft driftwood, complete vegetable sinking foods and suitable plant matter; animal foods only sparingly.","Feeding behaviour and method: Place wood and sinking foods in sheltered bottom areas and check that subordinate fish can graze.","Portion sizes: No measured ration is published. Keep wood available, offer modest prepared portions and monitor body condition.","Feeding access in community aquariums: Provide more than one grazing/feeding location and prevent faster fish from monopolising food.","Leftover food and removal: Remove uneaten prepared foods and vegetables before decomposition; maintain clean wood and substrate.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or persistent lack of grazing.","Signs of overfeeding: Persistent prepared-food leftovers, bloating, excess waste or deteriorating water quality; excess animal food is especially inappropriate."]
}),

'pleco-l308': createPlecoResearchDraft({
  "id":"pleco-l308", "reviewedOn":"2026-12-28",
  "identification":"Aripuanã Hypostomus — *Hypostomus* sp. L308. Welsfans and L-Welse place this form in the Rio Aripuanã upstream of Novo Aripuanã, Amazonas, Brazil. L308 is separate from L292 and L293 Ancistrus despite shared drainage. L-Welse documents that an earlier L289 number was mistakenly used for this Hypostomus before L308 was assigned; that historical numbering error does not make it the current L289 Ancistrus.",
  "adultSizeAndFootprint":"Reported above 30 cm total length. Specialist guidance recommends at least 150 cm aquarium length; a larger footprint is prudent for a large, robust Hypostomus. No reliable male/female size difference is established.",
  "originAndHabitat":"Rio Aripuanã south of Novo Aripuanã, Amazonas, Brazil, within the Rio Madeira drainage. Clear-water locality. Historical records describe the number being misapplied to another fish before the L308 allocation was corrected.",
  "waterAndStability":"Specialist records give 25–29°C and pH 5.0–7.0. No dependable species-specific GH, KH or TDS target was established. Maintain stable, clean water and strong biological filtration.",
  "flowOxygenSubstrate":"Provide a large open bottom, smooth sand or rounded stones, strong filtration and good oxygenation. Use robust hardscape and sheltered areas that cannot be displaced by a large fish. Plan for substantial adult waste production.",
  "socialBehaviour":"Small groups are suggested by one specialist database, while individual keeping is possible. Because the adult size is large, group housing needs substantial floor area and separate retreats. Monitor competition rather than assuming a group is automatically suitable.",
  "dietAndHealth":"Reported as an omnivore. Offer a varied sinking diet with plant matter and suitable animal foods; do not treat it as an algae-cleaning service. Remove leftovers and maintain strong filtration.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. The L289-to-L308 historical numbering error is important: the current L289 is an Ancistrus allocation and must remain separate. Current South African legal status is unverified.",
  "breeding":"No dependable L308-specific captive breeding, clutch size, incubation or fry-care account was found. Do not infer a breeding protocol from genus-level Hypostomus records.",
  "communitySuitability":{"verdict":"Conditional","reason":"Only consider with robust, compatible fish in a very large specialist aquarium. Its reported size above 30 cm, bottom footprint and waste load make it unsuitable for ordinary small community tanks; smaller fish may be at risk."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Verify adult maximum size and whether the 150 cm baseline is adequate for very large adults.","Confirm species identity and diagnostic characters from specimens.","Establish GH, KH, TDS, natural diet and current requirements.","Obtain reliable captive breeding and lifespan records.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Hypostomus sp. L308","url":"https://www.suedamerikafans.de/pt-br/wels-datenbank/welsart/?art=393"},{"label":"L-Welse — Hypostomus sp. L308 and historical L289 numbering correction","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/323/cat/all"},{"label":"Welsfans — Hypostomus genus and L-number overview","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=26"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting point and adjust to adult condition and waste output.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure young fish can reach the food.","Fry feeding frequency: No verified L308 fry schedule or first-food protocol was found.","Suitable food types: Use varied complete sinking foods with vegetable matter and suitable animal foods as appropriate.","Feeding behaviour and method: Distribute food over the bottom and observe actual intake; do not assume grazing alone meets needs.","Portion sizes: No measured L308 ration is available. Adjust portions to body condition, adult size and leftovers.","Feeding access in community aquariums: Provide multiple feeding stations and ensure the large fish does not monopolise the bottom.","Leftover food and removal: Remove uneaten prepared/frozen foods promptly and siphon waste from hardscape and substrate.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l309': createPlecoResearchDraft({
  "id":"pleco-l309", "reviewedOn":"2026-12-28",
  "identification":"Tapajós Ancistrus (L309) — *Ancistrus* sp. L309, an undescribed species from the Rio Tapajós upstream of São Luís/Pimental, Pará, Brazil. It has a relatively flat body and variable blotched/spotty pattern; historical trade names include Bigmouth Bristlenose and Green Spot Ancistrus. Do not confuse it with the unrelated L213/L370 Tapajós Ancistrus allocation.",
  "adultSizeAndFootprint":"Approximately 10–12 cm total length is reported, with a 60 cm aquarium baseline for an individual or pair. Larger groups need additional floor area and caves. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Rio Tapajós upstream of São Luís/Pimental, Pará, Brazil. Specialist records describe clear water, strong flow and rocky substrate. Preserve the precise locality; the shared Tapajós basin does not make this the same fish as L213/L370.",
  "waterAndStability":"Published guidance gives 26–30°C and pH 5.0–7.0. GH, KH and TDS are not established. Keep warm, clean, oxygen-rich water and avoid abrupt parameter changes.",
  "flowOxygenSubstrate":"Use strong filtration, steady current and high oxygenation. Provide smooth rockwork, wood, shaded retreats and secure caves. A stream-style setup is suitable; ensure resting areas are available outside the strongest current.",
  "socialBehaviour":"Individual keeping or small groups are reported. Males develop more pronounced head tentacles/odontodes; this is a secondary sexual feature, not evidence of a reliable size difference. Provide several caves and monitor adult males.",
  "dietAndHealth":"Specialist records describe a plant-oriented Ancistrus, although captive accounts note it can be more demanding than common bristlenose forms. Provide complete plant-based sinking foods, vegetables and biofilm/aufwuchs. Do not rely on algae alone.",
  "lifespanGrowthSourcing":"No reliable captive lifespan or growth curve was found. Pattern is variable and can be misidentified in trade. The current South African import, possession and invasive-species status is unverified.",
  "breeding":"No reliable L309-specific breeding protocol, clutch size or fry schedule was established in the reviewed sources. General Ancistrus cave-spawning expectations should not be mistaken for confirmed L309 breeding records.",
  "communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable with peaceful fish that tolerate warm, highly oxygenated, flowing water. Its specialised current and temperature needs, plus competition among bottom-dwellers, make compatibility dependent on the whole aquarium."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm diagnostic characters and trade identity for L309 specimens.","Verify GH, KH, TDS and oxygen/current requirements from species-specific studies.","Establish L309-specific captive breeding, egg and fry-care details.","Verify captive lifespan and long-term growth.","Current South African import and possession requirements."],
  "sources":[{"label":"Aquarium Glaser — Ancistrus sp. L309","url":"https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/ancistrus_sp_l309_en/"},{"label":"Welsfans — Ancistrus sp. L309","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=399"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily plant-based feeding as a practical starting point; adjust to condition.","Juvenile feeding frequency: Provide small daily meals and monitor growth and food access.","Fry feeding frequency: No verified L309 fry schedule or first-food protocol was found.","Suitable food types: Use complete plant-based sinking foods, vegetables and biofilm/aufwuchs; add suitable variety without overfeeding.","Feeding behaviour and method: Place foods near sheltered rock and wood and observe actual intake in the current.","Portion sizes: No measured L309 ration is available. Start modestly and adjust to body condition and leftovers.","Feeding access in community aquariums: Use several feeding points and ensure faster fish do not take all food.","Leftover food and removal: Remove uneaten vegetables and prepared foods promptly and siphon waste from rocks.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l310': createPlecoResearchDraft({
  "id":"pleco-l310", "reviewedOn":"2026-12-28",
  "identification":"Cuiabá Cochliodon Pleco (L310) — the L-number literature is inconsistent. L-Welse and Welsfans place L310 as *Cochliodon* sp. from Bahia, while ScotCat associates L310 with *Hypostomus cochliodon* and LDA051, whose described distribution is in the Paraguay/middle Paraná region. The current catalogue's *Hypostomus cochliodon* assignment is therefore provisional; do not merge LDA051 or claim a confirmed species identity until locality and specimens are reconciled.",
  "adultSizeAndFootprint":"Specialist L310 records report approximately 30 cm total length and a 150 cm aquarium baseline. This is consistent with a large, robust wood-grazing loricariid. No reliable male/female size difference is established.",
  "originAndHabitat":"The L-number allocation is recorded from Bahia, Brazil, with exact collection locality uncertain in Welsfans. Other L-number references place L310 in the Cuiabá drainage, creating a provenance conflict. Keep both reports visible and do not invent a precise locality.",
  "waterAndStability":"L310 specialist guidance gives 25–29°C and pH 6.0–7.5. ScotCat's *H. cochliodon* account gives 20–27°C and pH 6.0–7.5 for the described species; because identity is unresolved, do not collapse these into a single asserted species range. GH, KH and TDS are unverified.",
  "flowOxygenSubstrate":"Provide strong biological filtration, good oxygenation, a large bottom footprint and stable wood/rock structures. Include substantial soft wood for grazing and caves/retreats. Keep open areas for a large adult to turn and forage.",
  "socialBehaviour":"Welsfans reports small groups or individual keeping for the L310 trade form. Monitor competition around wood and caves. No verified L310-specific sexing or social study was found.",
  "dietAndHealth":"The L310 allocation is described as a wood-eater/Cochliodon-type fish. Provide suitable soft wood continuously, plus complete sinking foods and plant matter; insect larvae may be offered as supplementary variety. Do not feed an animal-heavy diet as the staple.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. There is an important source conflict over whether L310 is a Bahia/Cuiabá trade Cochliodon or the described *Hypostomus cochliodon* allocation associated with LDA051. Keep the uncertainty in the profile and preserve collection provenance. South African legal status is unverified.",
  "breeding":"No reliable L310-specific captive breeding protocol, clutch size, incubation duration or fry-rearing schedule was found. Do not infer a breeding protocol from the broader Cochliodon group.",
  "communitySuitability":{"verdict":"Conditional","reason":"Only consider with robust, compatible fish in a large, mature aquarium with ample wood, bottom space and filtration. Its large adult size and uncertain identity prevent a blanket community recommendation; small fish and invertebrates may be vulnerable depending on adult size."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve L310's Bahia versus Cuiabá locality discrepancy.","Determine whether L310 is *Cochliodon* sp. or *Hypostomus cochliodon* using diagnostic specimens.","Confirm whether LDA051 is truly synonymous with L310; no alias merge made in this batch.","Verify adult maximum size, water chemistry and wood requirements.","Obtain captive breeding/lifespan evidence and check current South African legal status."],
  "sources":[{"label":"Welsfans — Cochliodon sp./Hypostomus sp. L310","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=401"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"},{"label":"ScotCat — Hypostomus cochliodon / L310 / LDA051","url":"https://www.scotcat.com/loricariidae/hypostomus_cochliodon.htm"},{"label":"Welsfans — Hypostomus genus L-number overview","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsgattung/?gattung=26"}],
  "feedingNotes":["Adult feeding frequency: Keep suitable soft wood continuously available and offer a deliberate daily plant/wood-based meal as a starting point.","Juvenile feeding frequency: Provide daily access to suitable wood and small complete sinking foods; adjust for growth.","Fry feeding frequency: No verified L310 fry schedule or first-food protocol was found.","Suitable food types: Soft wood, complete sinking foods, plant matter and occasional insect larvae as supplementary foods.","Feeding behaviour and method: Place wood and foods in accessible bottom areas and observe grazing and prepared-food intake.","Portion sizes: No measured L310 ration is available. Adjust to body condition, wood grazing and uneaten prepared food.","Feeding access in community aquariums: Provide multiple feeding stations and sufficient wood so tankmates cannot monopolise the food.","Leftover food and removal: Remove uneaten prepared and animal foods promptly; siphon waste around wood and caves.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent prepared-food leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l311': createPlecoResearchDraft({
  "id":"pleco-l311", "reviewedOn":"2026-12-28",
  "identification":"Salvador Hypostomus (L311) — *Hypostomus* sp. L311, recorded from the Salvador/Bahia region of Brazil. Welsfans treats it as an undescribed Hypostomus. Aquarium Glaser has suggested a possible resemblance/relationship to *Hypostomus roseopunctatus*, but explicitly says the identity is unclear because the described species' known southern distribution is far from Bahia. Keep L311 separate and provisional.",
  "adultSizeAndFootprint":"Welsfans reports over 30 cm total length and a 200 cm aquarium baseline. Aquarium Glaser's *H. roseopunctatus* comparison reports about 25 cm, but this is not a verified L311 size. Use the larger L311-specific estimate for planning. No reliable sex-specific size difference is established.",
  "originAndHabitat":"Associated with the Salvador/Bahia region, Brazil; exact locality is not known. The L311 provenance is not equivalent to the documented southern range of *H. roseopunctatus* in Paraguay and the La Plata/Uruguay drainage.",
  "waterAndStability":"L311-specific specialist guidance gives 25–29°C. No reliable L311-specific pH, GH, KH or TDS consensus was found in the reviewed source. Do not substitute the parameters of *H. roseopunctatus* until identity is resolved; maintain stable, clean, well-oxygenated freshwater.",
  "flowOxygenSubstrate":"Provide a large aquarium with strong biological filtration, good oxygenation, stable rockwork and open bottom space. Use a layout that allows a large Hypostomus to turn and forage. Exact L311-specific flow and substrate preferences remain unresolved.",
  "socialBehaviour":"Welsfans suggests small groups or individual keeping. Adult size and space requirements are substantial; do not crowd several large fish into a standard community aquarium. Monitor feeding competition and territorial interactions.",
  "dietAndHealth":"Welsfans classifies the L311 form as omnivorous. Offer a varied sinking diet with vegetable matter and suitable animal foods; do not assume it is a strict wood-eater or algae-only grazer. Remove leftovers promptly.",
  "lifespanGrowthSourcing":"No dependable L311 captive lifespan or growth curve was found. Aquarium Glaser's proposed *H. roseopunctatus* link is explicitly uncertain and conflicts with the known geographic distribution of that species. Preserve L311 as an undescribed Bahia form until evidence resolves the identity. South African legal status is unverified.",
  "breeding":"No dependable L311-specific captive breeding, clutch size, incubation or fry-care account was established. Do not infer a breeding protocol from the possible *H. roseopunctatus* comparison.",
  "communitySuitability":{"verdict":"Conditional","reason":"Only consider in a very large specialist aquarium with robust compatible fish and strong filtration. The reported adult size above 30 cm and 200 cm tank baseline make it unsuitable for ordinary community tanks; smaller tankmates may be vulnerable."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve L311 identity and its possible but unproven relationship to *Hypostomus roseopunctatus*.","Confirm exact collection locality in Bahia.","Verify pH, GH, KH, TDS, flow and substrate preferences.","Obtain L311-specific breeding, lifespan and captive growth records.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Hypostomus sp. L311","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=402"},{"label":"Aquarium Glaser — Hypostomus roseopunctatus / L311 identity discussion","url":"https://www.aquariumglaser.de/en/10-catfishes/hypostomus-roseopunctatus-l311-2/"},{"label":"ScotCat — Hypostomus sp. L311","url":"https://www.scotcat.com/loricariidae/hypostomus_sp_l311_5.htm"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting point and adjust to body condition and waste.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure young fish reach the food.","Fry feeding frequency: No verified L311 fry schedule or first-food protocol was found.","Suitable food types: Provide varied complete sinking foods with plant matter and suitable animal foods.","Feeding behaviour and method: Distribute food across the bottom and observe actual intake; do not assume grazing alone is sufficient.","Portion sizes: No measured L311 ration is available. Adjust to adult condition, leftovers and filtration capacity.","Feeding access in community aquariums: Provide several feeding points and prevent dominant large fish from excluding others.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from the substrate.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l312': createPlecoResearchDraft({
  "id":"pleco-l312", "reviewedOn":"2026-12-28",
  "identification":"Colombian Lasiancistrus (L312 / LDA71) — *Lasiancistrus caucanus* Eigenmann, 1912. Welsfans explicitly links L312 and LDA71 to this described species and lists *Lasiancistrus volcanensis* as a synonym. This is a supported alias merge; keep the public common name primary and scientific identity in profile details.",
  "adultSizeAndFootprint":"Approximately 22 cm total length is reported; documented standard length is 190.4 mm. Specialist guidance recommends a 120 cm aquarium. These measurements should not be conflated. No reliable male/female adult-size difference is established.",
  "originAndHabitat":"Native to Colombia and Panama, with records from the Magdalena and Cauca drainages and additional Pacific-slope rivers including the Tuira system. The L312 trade allocation is commonly associated with the Magdalena basin; retain the broader documented distribution without inventing a single collection site.",
  "waterAndStability":"Specialist guidance gives 24–28°C and pH 6.0–8.0. GH, KH and TDS are not established as precise species-specific aquarium targets. Maintain stable, clean, well-oxygenated freshwater.",
  "flowOxygenSubstrate":"Provide good filtration, oxygenation and steady circulation, with smooth substrate, rockwork, wood and shaded retreats. Maintain open bottom area for a fish around 22 cm total length.",
  "socialBehaviour":"Small groups or individual keeping are reported. Lasiancistrus may show sex-related head/odontode differences, but no reliable sex-specific body-size difference is established. Provide multiple shelters and monitor competition.",
  "dietAndHealth":"Primarily vegetarian/aufwuchs-oriented. Offer plant-based sinking foods, suitable vegetables and grazing surfaces as part of a complete diet. Do not rely on algae alone; remove uneaten vegetables before decay.",
  "lifespanGrowthSourcing":"The species was described by Eigenmann in 1912. The L312/LDA71 link and synonym *Lasiancistrus volcanensis* are supported by specialist taxonomic records. No reliable captive lifespan or growth curve was found. Current South African legal status is unverified.",
  "breeding":"Specialist records indicate breeding is known, but no reliable L312-specific clutch size, incubation duration or fry first-food schedule was verified. Do not invent these values.",
  "communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable with peaceful fish in a mature freshwater aquarium with sufficient floor space and appropriate water conditions. Assess other bottom-dwellers for feeding and shelter competition; protect eggs and fry if breeding occurs."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm which L312 trade populations correspond to the documented Magdalena versus Pacific-slope records.","Verify GH, KH, TDS and flow preferences from species-specific husbandry evidence.","Obtain detailed captive breeding, clutch and fry-care observations.","Verify captive lifespan and growth curve.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Lasiancistrus caucanus L312/LDA71","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=403&infolimit=100"},{"label":"Eigenmann (1912) — original species description, cited in Welsfans taxonomic record","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=403"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily plant-based feeding as a practical starting schedule; adjust to body condition.","Juvenile feeding frequency: Provide small daily meals and ensure juveniles can graze and reach prepared foods.","Fry feeding frequency: Breeding is recorded, but no verified L312-specific fry schedule or first-food protocol was found.","Suitable food types: Use complete plant-based sinking foods, suitable vegetables and biofilm/aufwuchs.","Feeding behaviour and method: Place foods on the bottom and near grazing surfaces; observe actual intake.","Portion sizes: No measured L312 ration is available. Start modestly and adjust to body condition and leftovers.","Feeding access in community aquariums: Use multiple feeding points and prevent larger bottom-dwellers from excluding this fish.","Leftover food and removal: Remove uneaten vegetables and prepared foods before decomposition and siphon waste.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),

'pleco-l314': createPlecoResearchDraft({
  "id":"pleco-l314", "reviewedOn":"2026-12-28",
  "identification":"Curuá-Una Vampire Pleco (L314 / LDA56) — *Leporacanthicus* sp., an undescribed species from the Rio Curuá-Una, Pará, Brazil. Welsfans links L314 and LDA56. It is not *Leporacanthicus joselimai* (L264), despite the overlapping trade name Sultan Pleco; L263 and L264 are similar-looking but distinct forms.",
  "adultSizeAndFootprint":"Published estimates range from about 20 cm to 25 cm total length. Welsfans recommends a 120 cm aquarium; Fauna Tropica gives the upper 25 cm estimate. Plan for the larger figure and a substantial bottom footprint. No reliable male/female size difference is established; reported head shape and odontode differences are not a measured size difference.",
  "originAndHabitat":"Rio Curuá-Una, Pará, Brazil. Clear-water locality with moderate current and low conductivity described by specialist trade references. Maintain clean, oxygenated water and stable rockwork/caves.",
  "waterAndStability":"Published guidance gives 26–30°C and pH 5.0–7.0. GH, KH and TDS are not established. Avoid abrupt parameter changes and maintain strong filtration.",
  "flowOxygenSubstrate":"Provide strong biological filtration, good oxygenation and moderate to strong circulation, with caves, rockwork and open bottom space. Keep caves stable and ensure more than one retreat is available.",
  "socialBehaviour":"Leporacanthicus can be territorial, particularly toward males of the same species or genus. Specialist reports describe aggression capable of causing fin, eye and skin injuries. Individual keeping is possible; group housing requires ample space and multiple caves with close monitoring.",
  "dietAndHealth":"Primarily carnivorous. Use a varied sinking diet with suitable shrimp, mussel, shellfish and other appropriate invertebrate foods, plus complete carnivore pellets. Small amounts of vegetable foods may be accepted but should not displace the main diet. Remove animal-food leftovers promptly.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. L314/LDA56 is supported as one allocation. Do not merge it with L264 or L263 based on common names or appearance. Current South African legal status is unverified.",
  "breeding":"Welsfans lists breeding as unknown. No reliable L314-specific captive spawning, clutch, incubation or fry-rearing protocol was found. Do not infer breeding success from other Leporacanthicus species.",
  "communitySuitability":{"verdict":"Conditional","reason":"May be kept with robust, compatible fish in a large specialist aquarium, but territorial aggression and carnivorous feeding make it unsuitable for small, peaceful or shrimp-focused community tanks. Small fish and invertebrates may be at risk."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current official requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm formal species description and diagnostic characters.","Resolve 20 cm versus 25 cm adult-size estimates.","Verify L314-specific GH, KH, TDS and flow preferences.","Obtain captive breeding and fry-rearing records.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Leporacanthicus sp. L314/LDA56","url":"https://www.suedamerikafans.de/wels-datenbank/welsart/?art=405"},{"label":"Fauna Tropica — Leporacanthicus sp. L314","url":"https://www.faunatropica.eu/animals/fish/loricariidae/leporacanthicus-sp-l314/"},{"label":"L-Welse — L-number index 301–400","url":"https://l-welse.com/index.php?page=l4"},{"label":"AquaInfo — L-number reference and L314","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily carnivore feeding as a practical starting schedule; adjust to condition and waste.","Juvenile feeding frequency: Provide small daily meals suitable for growth and ensure juveniles reach food without competition.","Fry feeding frequency: No verified L314 fry schedule or first-food protocol was found.","Suitable food types: Use suitable shrimp, mussel, shellfish and other invertebrate foods with complete sinking carnivore pellets.","Feeding behaviour and method: Feed near caves or sheltered bottom areas and observe actual intake, especially in shared tanks.","Portion sizes: No measured L314 ration is available. Start modestly and adjust to condition and leftovers.","Feeding access in community aquariums: Use separate feeding stations and ensure subordinate fish can reach food without provoking aggression.","Leftover food and removal: Remove uneaten animal foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent animal-food leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
}),


};


type CorySpeciesReview = {id:string;name:string;scientific:string;distribution:string;size:string;physical?:string;aquariumSize?:string;water:string;identity:string;social:string;breeding:string;sources:{label:string;url:string}[]};
const corySpeciesReviews: CorySpeciesReview[] = [{"id":"hoplisoma-axelrodi","name":"Axelrod’s Cory","scientific":"Hoplisoma axelrodi (Rössel, 1962); formerly Corydoras axelrodi","distribution":"Río Meta drainage, Colombia; precise localities remain limited.","size":"Approximately 4.2–5.0 cm standard length.","physical":"Body markings vary from one to three dark lateral stripes, with the principal stripe running around the middle of the body. Mature females may appear broader-bodied, especially when carrying eggs; this body-shape observation does not establish a different adult size.","aquariumSize":"Published aquarium recommendations differ: one gives a 60 cm tank length and another suggests 80 litres for a group of eight. Neither is a verified universal minimum. Provide an elongated footprint sized for the adult group and its filtration.","water":"Common-ground care guidance: Temperature 22–25°C; pH 6.5–7.0; GH approximately 2–12 dGH. KH: no defensible species-specific consensus found; maintain stable carbonate buffering rather than chasing an invented target. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with H. loxozonum and C/CW-numbered lookalikes traded as “deckeri”; trade names alone are not reliable for identification. C and CW are aquarium-hobby catalogue codes used to track lookalike or not-yet-formally-identified fish; they are not formal species names.","social":"Peaceful, gregarious; keep 4–6 minimum, preferably 6+ same species where footprint allows.","breeding":"Egg-layer. Females carry 2–4 eggs between the pelvic fins during fertilisation, then attach the sticky eggs to a surface; repeated cycles may produce around 100 eggs. Further fry details unresolved.","sources":[{"label":"Seriously Fish — Axelrod’s Cory: physical characteristics, aquarium size and water parameters","url":"https://www.seriouslyfish.com/species/hoplisoma-axelrodi/"},{"label":"AquaInfo — Axelrod’s Cory aquarium care and tank length","url":"https://aquainfo.nl/en/article/hoplisoma-axelrodi/"},{"label":"Fishipedia — Axelrod’s Cory aquarium recommendations","url":"https://www.fishi-pedia.com/fishes/corydoras-axelrodi/"},{"label":"ScotCat — Hoplisoma axelrodi factsheet: sex-specific size and water range","url":"https://www.scotcat.com/factsheets/hoplisoma_axelrodi.htm"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/12160"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-metae","name":"Bandit Cory","scientific":"Hoplisoma metae (Eigenmann, 1914); formerly Corydoras metae","distribution":"Upper Río Meta and tributaries, eastern Colombia.","size":"Approximately 4.8–5.0 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH 5–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Oblique dark posterior body bar ends at caudal-fin base without splitting; also called masked or Meta Cory.","social":"Peaceful, gregarious; maintain 4–6 or more of same species.","breeding":"Egg-layer; can be bred similarly to related Corydoradinae; species-specific fry timings not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-metae/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Hoplisoma&speciesname=metae"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"scleromystax-barbatus","name":"Bearded Cory","scientific":"Scleromystax barbatus (Quoy & Gaimard, 1824); formerly Corydoras barbatus","distribution":"Coastal drainages of southeastern Brazil, Rio de Janeiro to Santa Catarina; freshwater streams and ponds.","size":"Approximately 9.0–10.0 cm standard length.","water":"Common-ground care guidance: Temperature 20–24°C; pH 6.5–7.0; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Large-bodied Corydoradinae. Needs substantial floor area; plan group composition and cover carefully.","social":"Group-living, but multiple males should not be kept in small aquaria; plan sex composition and cover carefully.","breeding":"Egg-layer. Cooler, oxygenated water changes may stimulate spawning; eggs on glass, fine plants or spawning mops; incubation 3–4 days reported; fry need tiny live foods and excellent water quality.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/scleromystax-barbatus/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/Scleromystax-barbatus"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-aenea","name":"Bronze Cory","scientific":"Osteogaster aenea (Gill, 1858); formerly Corydoras aeneus","distribution":"Type locality Trinidad; wider South American range is taxonomically uncertain and may represent a complex of similar species.","size":"Approximately 7.5 cm standard length.","water":"Common-ground care guidance: Temperature 23–27°C; pH 6.0–7.5; GH approximately 4–15 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Commercial “bronze Cory”, “schultzei” and “venezuelanus” names may be misapplied; most trade fish are farmed but lineage identity is unclear. Do not treat colour names as separate species.","social":"Peaceful, social; keep a same-species group, preferably 6+ if space and filtration permit.","breeding":"Captive breeding common in farmed bronze-coloured stocks, but commercial lineage identity often uncertain; avoid assigning detailed species-specific breeding protocol to unidentified strains.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-aenea/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"brochis-splendens","name":"Emerald Cory","scientific":"Brochis splendens (Castelnau, 1855); formerly Corydoras splendens","distribution":"Amazon basin in Brazil, Peru, Ecuador and Colombia; type locality Río Tocantins.","size":"Approximately 8.0–9.9 cm standard length.","water":"Common-ground care guidance: Temperature 22–28°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–15 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Aggregates in tributaries, backwaters, oxbows and marginal lakes. Juveniles may be sold as hi-fin Cory; 10–12 dorsal-fin rays help distinguish it from related Brochis.","social":"Peaceful and group-living; provide generous usable bottom area for adult size and bioload.","breeding":"Egg-layer; detailed species-specific incubation and fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-splendens/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-sp-cw010","name":"Gold Laser / Orange Laser Cory CW010","scientific":"Osteogaster sp. CW010; undescribed/unnamed taxon. Common and trade names include Gold Laser Cory, Orange Laser Cory and Peru Orange Stripe Cory.","distribution":"Reported from Pucallpa, Peru; CW010 is an aquarium-trade identification code, not a formal species name. Orange Laser and Peru Orange Stripe are commonly used names for this same CW010 fish, not evidence of separate species.","size":"Approximately 6.0–7.5 cm adult length; the measurement basis varies and a standard-length maximum is not confirmed.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH not established by enough independent species-specific sources. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"CW010 is the formal aquarium-trade code for this undescribed taxon. Gold Laser, Orange Laser and Peru Orange Stripe are common/trade names used for CW010; apparent gold, orange or bronze tone can shift with lighting, viewing angle and substrate. Do not create separate species identities or care rules for these names. Distinguish CW010 from CW014 and CW023 by verified specimen pattern and provenance; colour tone alone is insufficient.","social":"Group with conspecifics; precise field-based group number not found; use general Corydoradinae social guidance cautiously.","breeding":"No species-specific breeding and fry data verified; do not copy another species’ incubation time.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-julii","name":"Julii Cory","scientific":"Hoplisoma julii (Steindachner, 1906); formerly Corydoras julii","distribution":"Coastal river systems south of the Amazon delta in northeastern Brazil (Piauí, Maranhão, Pará and Amapá).","size":"Approximately 5.5 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with H. trilineatum; H. julii usually has many distinct small head spots, while H. trilineatum often has vermiform markings, but patterns overlap. Collection locality matters.","social":"Peaceful, gregarious; same-species group, preferably 6+ where space allows.","breeding":"Egg-layer; breeding similar to related Corydoradinae; detailed species-specific fry data not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-julii/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"corydoras-septentrionalis","name":"Northern Cory","scientific":"Corydoras septentrionalis Gosline, 1940","distribution":"Orinoco River basin, South America.","size":"Approximately 4.9 cm standard length.","water":"Common-ground care guidance: Temperature 22–25°C (observed spawning reference, not a tolerance range); pH 7.0–7.4 (observed spawning reference); GH 8–9 dGH (observed spawning reference). KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"The species is associated with spring habitats that have current. Retain Corydoras septentrionalis as the current record name; do not auto-assign Hoplisoma.","social":"Species-specific group-size evidence not found; display general Corydoradinae group guidance as general, not species-specific.","breeding":"Species-specific breeding and fry details not verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/46227"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-oiapoquense","name":"Oiapoque Cory","scientific":"Hoplisoma oiapoquense (Nijssen, 1972); formerly Corydoras oiapoquensis","distribution":"Oyapock River basin, Brazil and French Guiana; recorded upstream of the first rapids. Habitat and range are unusually localised.","size":"Approximately 4.5 cm standard length.","water":"Common-ground care guidance: Temperature 23–25°C; pH 6.0–7.2; GH reports span 2–25 dH; no narrower defensible consensus. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Valid as Hoplisoma oiapoquense (Nijssen, 1972). It is also recorded under the common name flag-tailed panda Cory; distribution is restricted to the Oyapock basin and upstream of first rapids. IUCN status: Least Concern in an assessment dated 26 September 2020; check the current assessment before treating this as up to date.","social":"General Corydoradinae group-living advice only; species-specific count not verified.","breeding":"No species-specific breeding details verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/"},{"label":"Taxonomic reference","url":"https://www.scotcat.com/callichthyidae/hoplisoma_oiapoquense.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-cw023","name":"Orange Stripe Cory CW023","scientific":"Osteogaster sp. CW023; undescribed/unnamed taxon","distribution":"Reported from Peru; detailed locality needs confirmation.","size":"","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.2; GH not established by enough independent species-specific sources. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"May prove a variant of O. aenea and may be same as CW014 from a different locality; keep identity provisional.","social":"Peaceful; conspecific group with sufficient bottom area; specific group count not documented.","breeding":"No detailed CW023 breeding evidence verified; do not copy incubation figures from other species.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw023.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-panda","name":"Panda Cory","scientific":"Hoplisoma panda; formerly Corydoras panda","distribution":"Peru; commonly associated with upper Amazon region.","size":"Approximately 5.0 cm standard length.","water":"Common-ground care guidance: Temperature 22–25°C; pH 6.5–7.4; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Pale body with dark eye mask and caudal-peduncle marking. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and group-living; same-species group, preferably 6+ where space permits.","breeding":"Captive breeding documented; related Corydoras conditioning practices described, but species-specific fry details need verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-panda"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-paleatum","name":"Peppered Cory","scientific":"Hoplisoma paleatum; formerly Corydoras paleatus","distribution":"Southern Brazil, Uruguay, Paraguay and Argentina; rivers, tributaries, pools and small lakes.","size":"Approximately 7.0 cm standard length.","water":"Common-ground care guidance: Temperature 22–23°C (conservative overlap; cooler source discrepancy noted separately); pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH. A cooler published range of 18–23°C conflicts with the 22–26°C range used as the main care reference. Keep the lower figure separate rather than blending it into the normal shared care target. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Commonly farmed for trade; wild specimens may be more vividly coloured. Sandy substrate supports natural foraging; poorly maintained gravel can damage barbels.","social":"Peaceful, gregarious; same-species group, preferably 6+ with adequate floor area.","breeding":"Egg-layer; captive breeding known, but species-specific incubation/fry schedule not verified in current sources.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-paleatum/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"gastrodermus-pygmaeus","name":"Pygmy Cory","scientific":"Gastrodermus pygmaeus; formerly Corydoras pygmaeus","distribution":"Appears endemic to Rio Madeira basin, Brazil.","size":"Reported maximums span approximately 2.1–3.0 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.4–7.5; GH soft to moderately hard; approximately 4–8 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Unlike most Corydoradinae, often swims in midwater. Tiny mouth; ensure food particle size suits it.","social":"Highly social; Keep at least 6, preferably 10 or more. Avoid predatory tankmates.","breeding":"Can be bred; fry require extra care because of their very small size and need tiny first foods.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-pygmaeus"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-rabauti","name":"Rabaut’s Cory","scientific":"Osteogaster rabauti; formerly Corydoras rabauti","distribution":"Known mainly from Río Javari along Brazil–Peru border; possible Colombia occurrence uncertain. Records suggest floodplain lakes, oxbows and river habitats.","size":"Reported maximums span approximately 5.0–6.5 cm standard length.","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.2; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with O. zygata: O. rabauti’s broad dark upper stripe extends onto lower caudal peduncle; O. zygata stripe remains upper-side. Albino form sometimes available.","social":"Peaceful and group-living; same-species group with open bottom footprint.","breeding":"Egg-layer; fry raising requires excellent water quality; precise incubation/first-food evidence still needs confirmation.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-rabauti"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-simile","name":"Similis Cory (Smudge Spot Cory)","scientific":"Hoplisoma simile; formerly Corydoras similis","distribution":"Rio Madeira basin, Brazil; small tributaries, creeks, pools and flooded forest.","size":"Reported maximums span approximately 3.8–6.0 cm standard length.","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.0; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Can be confused with Gastrodermus guapore, H. caudimaculatum, C. ourastigma and Brochis spectabilis; compare snout and caudal-peduncle blotch.","social":"Peaceful and group-living; same-species group, preferably 6+ where possible.","breeding":"Egg-layer at subfamily level; species-specific incubation and fry timings not confirmed.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-simile"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"brochis-arcuata","name":"Skunk Cory (C020)","scientific":"Brochis arcuata; formerly Corydoras arcuatus","distribution":"Upper Amazon in Brazil, Peru, Ecuador and Colombia.","size":"Reported maximums span approximately 4.8–5.5 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Also called arched Cory/C020. Similar H. urucu differs in snout shape and stripe ending; C. narcissus and CW036 are larger lookalikes.","social":"Peaceful, group-living; same-species group and adequate floor area.","breeding":"Species-specific incubation/fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-arcuata"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-sterbai","name":"Sterbai’s Cory","scientific":"Hoplisoma sterbai; formerly Corydoras sterbai","distribution":"Bolivia and Brazil.","size":"Reported maximums span approximately 6.5–6.8 cm standard length.","water":"Common-ground care guidance: Temperature 24–26°C; pH 6.5–7.5; GH approximately 5–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Light spots on dark head. Most aquarium-trade fish are commercially farmed. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and gregarious; same-species group and clean, open bottom area.","breeding":"Considered relatively easy to spawn; conditioning and cooler, oxygenated water changes described; exact fry schedule needs dedicated verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-sterbai"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"gastrodermus-hastatus","name":"Tail-spot Pygmy Cory","scientific":"Gastrodermus hastatus; formerly Corydoras hastatus","distribution":"Wide Amazon and Río Paraguay basin distribution: Brazil, Bolivia, Paraguay and northeastern Argentina; the type locality is near Parintins, Amazonas, Brazil. Mostly found in shallow marginal channels, backwaters, swamps, floodplain lakes and smaller tributaries.","size":"Reported maximums span approximately 2.4–3.2 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Small-bodied species; do not infer a tiny aquarium footprint from body size alone.","social":"Maintain a substantial same-species group; open water and surface cover; tiny size does not remove bioload/space needs.","breeding":"Species-specific fry details need confirmation; first foods must be suitably tiny.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-hastatus/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-trilineatum","name":"Three-lined Cory","scientific":"Hoplisoma trilineatum; formerly Corydoras trilineatus","distribution":"Amazon basin in Colombia, Peru and Brazil; coastal rivers of Suriname; small tributaries, creeks, pools and flooded forest.","size":"Reported maximums span approximately 5.5–6.1 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH soft to moderately hard; approximately 4–12 dGH. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia: 0; nitrite: 0; nitrate: keep low, ideally no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often sold as Julii Cory; many fish labelled H. julii are H. trilineatum. Head pattern can help but overlaps; provenance important.","social":"Peaceful, hardy, group-living; Keep at least six.","breeding":"One of the easier Corydoradinae to spawn; cooler water changes and increased oxygenation/current may stimulate spawning. Exact incubation/fry data require separate verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-trilineatum/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"corydoras-elisae","name":"Two-point Cory (listing identity unresolved)","scientific":"Corydoras ellisae Gosline, 1940 is a junior synonym of Corydoras aurofrenatus according to FishBase.","distribution":"If record refers to C. aurofrenatus, use accepted species account; do not infer locality from synonym alone.","size":"","water":"No species-specific water values assigned until identity reconciled.","identity":"C. ellisae as synonym of C. aurofrenatus (Goldhead Cory). Common name “Two-point Cory” and supplied specimen identity need verification; do not silently rename listing.","social":"General Corydoradinae group guidance only until identity confirmed.","breeding":"No species-specific breeding data assigned until identity resolved.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Nomenclature/SynonymSummary.php?GSID=4845&GenusName=Corydoras&ID=112117&SpecCode=48825&SpeciesName=ellisae&SynonymsRef=123578"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.se/summary/Corydoras-ellisae"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]}];
for (const review of corySpeciesReviews) {
  const base = createCorydoradinaeResearchProfile(review.id);
  FISH_RESEARCH_PROFILES[review.id] = {
    ...base, id:review.id, status:'researched-draft', reviewedOn:'2026-12-26',
    identification: review.name + ' — ' + review.scientific + '. ' + review.identity,
    adultSizeAndFootprint: review.size,
    originAndHabitat: review.distribution,
    waterAndStability: review.water,
    dietAndHealth: 'Beginner food suggestions only: offer appropriately sized sinking prepared foods as a staple, with suitable small live or frozen invertebrate foods for variety. These are food types, not required products or brands. Ensure every fish gets food; Corydoradinae are not aquarium cleaners and must not rely on leftovers.',
    socialBehaviour: review.social,
    breeding: review.breeding,
    communitySuitability: {verdict:'Conditional',reason:'Generally peaceful Corydoradinae, but tankmate approval depends on adult size, behaviour, overlapping water needs, floor-space competition and feeding access. Assess predation on eggs, fry and shrimplets separately from adult community compatibility.'},
    southAfricaLegal: legalPending,
    unresolved: ['Species-specific minimum aquarium footprint and adult bioload','Species-specific KH and TDS evidence','Captive lifespan and growth curve','Verified wild-caught versus captive-bred trade status','Species-specific fry incubation and first-food schedule where not established','Current South African import and possession requirements'],
    appliedResearchNotes: (() => {
      const retainedBaseNotes = (base.appliedResearchNotes || [])
        .filter(note => note.section !== '4. Water parameters')
        .map(note => {
          if (note.section === '2. Physical characteristics') {
            const notes = note.notes.filter(item => {
              const colon = item.indexOf(':');
              const label = (colon > 0 ? item.slice(0, colon) : item).toLowerCase();
              return !/(adult size|maximum recorded adult size)/.test(label);
            });
            return { ...note, notes };
          }
          if (note.section === '3. Aquarium size and environment' && review.aquariumSize) {
            const notes = note.notes.filter(item => {
              const colon = item.indexOf(':');
              const label = (colon > 0 ? item.slice(0, colon) : item).toLowerCase();
              return !/(aquarium size|aquarium volume|aquarium dimensions|footprint|minimum aquarium)/.test(label);
            });
            return { ...note, notes };
          }
          return { ...note, notes: [...note.notes] };
        })
        .filter(note => note.notes.length > 0);
      const hasBaseSection = (section: string) => retainedBaseNotes.some(note => note.section === section && note.notes.length > 0);
      const appendSection = (section: string, notes: string[]) => {
        const usefulNotes = notes.filter(note => Boolean(note && note.trim()));
        if (!usefulNotes.length) return;
        const existing = retainedBaseNotes.find(note => note.section === section);
        if (existing) existing.notes.push(...usefulNotes);
        else retainedBaseNotes.push({ section, notes: usefulNotes });
      };
      if (!hasBaseSection('1. Fish identification')) {
        appendSection('1. Fish identification', ['Common name: '+review.name+'.','Scientific name: '+review.scientific+'.','Natural distribution: '+review.distribution,review.identity]);
      }
      appendSection('2. Physical characteristics', [
        ...(review.physical ? ['Body shape and distinguishing features: '+review.physical] : [])
      ]);
      if (review.aquariumSize) appendSection('3. Aquarium size and environment', ['Species-specific aquarium size: '+review.aquariumSize]);
      appendSection('4. Water parameters', [review.water]);
      if (!hasBaseSection('7. Behaviour and temperament')) appendSection('7. Behaviour and temperament', [review.social]);
      if (!hasBaseSection('8. Tankmates and compatibility')) appendSection('8. Tankmates and compatibility', ['Assess adult community compatibility separately from risk to eggs, fry and shrimplets; do not use a blanket incompatible label without a specific predation, aggression, water or competition reason.']);
      if (!hasBaseSection('9. Breeding and reproduction')) appendSection('9. Breeding and reproduction', [review.breeding]);
      return retainedBaseNotes;
    })(),
    sources:review.sources
  };
}

FISH_RESEARCH_PROFILES['pleco-l180'] = createPlecoResearchDraft({
    "id": "pleco-l180",
    "identification": "Ancistrus Pleco (L180) — an undescribed Ancistrus trade form from the Rio Lageado/Ribeirão Lajeado, a tributary of the Rio Tocantins in Brazil. Keep the L180 code because similar spotted Ancistrus forms can be confused; do not assign a species name.",
    "adultSizeAndFootprint": "Reported around 10–15 cm total length. Specialist records list an 80 cm aquarium baseline, but a longer, wider footprint is preferable for a mature fish or group. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Recorded from the Rio Lageado in the Rio Tocantins drainage, Maranhão/Pará, Brazil. Available records describe clear water; fine-scale habitat and seasonal measurements remain limited.",
    "waterAndStability": "Published care ranges include approximately 23–29°C and pH 5.5–7.5; GH, KH and TDS are not securely established for this exact trade form. Prioritise stable, clean, well-oxygenated water.",
    "flowOxygenSubstrate": "Use effective filtration and good oxygenation without assuming a high-velocity torrent is required. Provide smooth substrate, wood, shaded retreats and close-fitting caves. Keep open areas accessible for feeding and waste removal.",
    "socialBehaviour": "Ancistrus are generally territorial around caves, particularly mature males. Individual keeping is possible; small groups need multiple shelters and enough floor area. Sex ratios and group-size thresholds for L180 are not established.",
    "dietAndHealth": "Primarily plant-oriented/omnivorous grazing. Offer a complete sinking herbivore/omnivore staple, suitable vegetables and biofilm/aufwuchs; include occasional suitable animal foods as variety rather than the staple. Do not rely on tank algae alone.",
    "lifespanGrowthSourcing": "No reliable L180-specific captive lifespan or growth curve was found. Similar-looking Ancistrus can be mislabelled; retain the L-number and request locality/breeder provenance where possible. Current South African legal status is unverified.",
    "breeding": "Ancistrus are cave-spawners: the female deposits adhesive eggs in a sheltered cavity and the male generally guards and fans them. This is genus-level guidance; a verified L180-specific clutch size, incubation time and fry schedule were not located.",
    "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable with peaceful fish that tolerate the same stable conditions, provided bottom space and food access are adequate. Avoid aggressive fish and competing territorial bottom-dwellers; assess each tankmate individually."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Species-level identity and whether historical L180 labels cover more than one similar Ancistrus form.","Verified adult-size range and captive lifespan.","Species-specific GH, KH and TDS.","L180-specific spawning, incubation and fry-care measurements.","Current South African import and possession requirements."],
    "sources": [{"label":"Welsfans — Ancistrus sp. L180","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=254"},{"label":"ScotCat — Ancistrus sp. Rio Tocantins","url":"https://www.scotcat.com/loricariidae/ancistrus_sp_rio_tocantins.htm"},{"label":"Aquarist Atlas — Ancistrus sp. L180","url":"https://www.aquaristatlas.com/plecos/ancistrus-sp-l180/"},{"label":"Ancistrus.at — Ancistrus sp. L180","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l180/"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l183'] = createPlecoResearchDraft({
    "id": "pleco-l183",
    "identification": "Starlight Bristlenose Catfish (L183) — *Ancistrus dolichopterus* (Kner, 1854). Keep L183 as the trade identifier. Do not confuse it with ordinary bristlenose fish historically mislabelled with this scientific name, or with L120/L182 locality forms.",
    "adultSizeAndFootprint": "Seriously Fish reports up to 200 mm standard length; other specialist references describe fish exceeding 25 cm total length. These measurements are not interchangeable. A broad footprint around 120 × 45 cm is a specialist reference; plan for the larger adult reports rather than juvenile shop size. No reliable sex-specific body-size difference is established.",
    "originAndHabitat": "Most credible modern accounts place the species in the middle/lower Rio Negro region of Brazil, in blackwater streams. Older range claims are inconsistent and may reflect historical misidentification.",
    "waterAndStability": "A species profile reports 26–30°C, pH 5.0–7.0 and GH 1–10 dGH. Other accounts give a somewhat cooler/wider range. Maintain stable, soft, acidic water; KH and TDS targets are not securely established.",
    "flowOxygenSubstrate": "Provide clean, well-oxygenated water, roots, wood and multiple secure retreats. A blackwater-style layout with subdued lighting and leaf litter can reflect its habitat. Maintain enough circulation for oxygenation without stripping away all sheltered areas.",
    "socialBehaviour": "Can be territorial toward conspecifics and similarly shaped bottom-dwellers. A compatible pair may be possible in a sufficiently large, structured aquarium, but do not assume a group is peaceful. Provide separate caves and feeding points.",
    "dietAndHealth": "Do not treat it as a vegetable-only algae cleaner. Provide a varied, complete sinking diet with suitable invertebrate foods; its natural blackwater environment is not especially rich in plant/algal growth. Observe actual intake and body condition.",
    "lifespanGrowthSourcing": "No dependable species-specific captive lifespan or growth curve was found. Wild imports may arrive in poor condition; verify identity and source, and quarantine carefully. Current South African legal status is unverified.",
    "breeding": "Cave-spawning Ancistrus; breeding is reported in aquaria under soft, acidic, well-oxygenated conditions. Male cave guarding is expected from genus biology. Exact L183 egg count, incubation and first-food schedule remain unverified.",
    "communitySuitability": {"verdict":"Conditional","reason":"Can suit a carefully planned peaceful soft-water community, but adult size, territorial behaviour and stable blackwater-type conditions make it unsuitable for casual small-tank stocking. Avoid aggressive or dominant bottom feeders."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Reconcile adult total-length reports with standard-length measurements.","Confirm locality provenance for traded specimens.","Species-specific captive lifespan and growth rate.","Verified L183 fry incubation and first-food schedule.","Current South African import and possession requirements."],
    "sources": [{"label":"Seriously Fish — Ancistrus dolichopterus","url":"https://www.seriouslyfish.com/species/ancistrus-dolichopterus"},{"label":"Catfish Codex — Ancistrus dolichopterus L183","url":"https://catfishcodex.com/page-one/ancistrus/ancistrus-dolichopterus/"},{"label":"Practical Fishkeeping — Bristly subjects for the aquarium","url":"https://www.practicalfishkeeping.co.uk/features/bristly-subjects-for-the-aquarium"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l187b'] = createPlecoResearchDraft({
    "id": "pleco-l187b",
    "identification": "Blonde Rubbernose Bulldog Pleco (L187b / L444) — *Chaetostoma formosae* Ballen, 2011. L187b and L444 are treated as one canonical trade identity. Older sources use *C. cf. thomsoni* or other provisional labels; retain the formal species identification while recording the historical confusion.",
    "adultSizeAndFootprint": "Approximately 10–10.5 cm standard length in the species treatment, with hobby references commonly reporting around 10–12 cm. A specialist footprint reference is about 120 × 30 cm. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Native to piedmont tributaries of the upper Rio Meta and Guaviare basins in eastern Colombia, Orinoco drainage. Associated with flowing, oxygen-rich streams.",
    "waterAndStability": "Published temperature recommendations conflict: some specialist summaries give 20–24°C, while other L-number sources give 22–27°C. pH reports span roughly 6.0–7.8 and GH 8–25 dGH in one species profile. Do not average these into a false precise target; confirm provenance and avoid sudden changes.",
    "flowOxygenSubstrate": "A strong, continuous current and high dissolved oxygen are important. One specialist profile recommends substantial turnover (8–12 times per hour); this is a source-specific setup reference, not a universal guarantee. Use smooth stones/rock surfaces, secure shelters and excellent mechanical filtration.",
    "socialBehaviour": "A stream-adapted bottom-dweller; detailed species-specific social data are limited. Keep singly or provide enough separated resting/feeding sites to prevent persistent competition. Do not assume it needs a shoal.",
    "dietAndHealth": "Graze biofilm and aufwuchs on hard surfaces. Supplement with a complete quality sinking food and suitable vegetable/algal foods; do not rely on aquarium algae alone. Maintain clean, oxygen-rich water and avoid excessive organic build-up.",
    "lifespanGrowthSourcing": "The species is assessed as Vulnerable in the cited 2021 IUCN assessment, with habitat threats including land-use change, sedimentation and urban effluent. No reliable captive lifespan or growth curve was found. South African legal status is unverified.",
    "breeding": "Captive spawning reports are uncommon; eggs are reported on the roof of a cave with male defence. Exact incubation, clutch size and fry first-food schedule remain undocumented in the sources reviewed.",
    "communitySuitability": {"verdict":"Conditional","reason":"Possible with peaceful fish that tolerate cooler, highly oxygenated flowing water. Avoid slow-water or warm-water species with incompatible needs, aggressive fish, and bottom-dwellers that compete for the same rock surfaces and food."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. The species' Vulnerable assessment is a conservation concern, not a substitute for checking trade legality and source documentation.",
    "unresolved": ["Resolve the conflicting published temperature ranges for the exact source population.","Confirm species-specific feeding proportions and captive lifespan.","Incubation duration, clutch size and fry first foods.","Current South African import/possession requirements and responsible sourcing."],
    "sources": [{"label":"Seriously Fish — Chaetostoma formosae","url":"https://www.seriouslyfish.com/species/chaetostoma-cf-thomsoni"},{"label":"ScotCat — Chaetostoma formosae","url":"https://www.scotcat.com/loricariidae/chaetostoma_formosae.htm"},{"label":"Welsfans — L187b/L444 identity and L-number record","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=1295"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l188'] = createPlecoResearchDraft({
    "id": "pleco-l188",
    "identification": "Light Rubbernose Pleco (L188) — *Chaetostoma nudirostre* (Lütken, 1874). The species is formally described; the older spelling *Chaetostomus nudirostris* occurs in historical literature. L188 is its aquarium-trade identifier.",
    "adultSizeAndFootprint": "Aquarist Atlas reports about 12.6 cm total length; older L-number references commonly give 10–12 cm. No verified universal minimum tank footprint was found; provide a long, broad, rock-oriented aquarium with open flow lanes and multiple grazing surfaces. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Type locality and principal range are associated with Venezuela's Lake Valencia basin. It is a stream-associated Chaetostoma adapted to current-swept rocky habitat; precise population-level distribution needs confirmation.",
    "waterAndStability": "A specialist species account reports 20–26°C, pH 6.5–7.5 and hard water tolerance. Do not treat this as a universal target for every locality; GH/KH/TDS details and seasonal variation are limited. Maintain stable, highly oxygenated water.",
    "flowOxygenSubstrate": "Provide strong, well-distributed current, high oxygenation and smooth rock surfaces for grazing. Avoid sharp gravel and stagnant pockets. Secure stones and décor, and leave enough open area for the fish to move between feeding surfaces.",
    "socialBehaviour": "Species-specific group requirements are not established. Provide multiple separated resting and feeding surfaces; monitor for territorial competition among similar bottom-dwellers. Do not infer a shoaling requirement from the genus name.",
    "dietAndHealth": "A biofilm/periphyton grazer. Offer a complete sinking herbivore food and suitable algae/vegetable foods as supplements. Do not rely on algae alone; ensure adequate intake and remove uneaten food promptly.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. Verify the naked-snouted Chaetostoma identification rather than relying only on the trade label. Current South African legal status is unverified.",
    "breeding": "Aquarist Atlas reports adhesive eggs deposited on the underside of a flat rock in fast current. This is a secondary husbandry report; male guarding, incubation duration and fry first-food schedule need species-specific confirmation.",
    "communitySuitability": {"verdict":"Conditional","reason":"Suitable only with peaceful tankmates that tolerate cooler, hard, highly oxygenated flowing water. Warm-water community fish and species that monopolise rock surfaces or food may be poor matches."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Confirm full natural range beyond the Lake Valencia basin.","Species-specific minimum footprint and current requirement.","GH/KH/TDS and seasonal water variation.","Breeding observations, male care and fry schedule.","Current South African import and possession requirements."],
    "sources": [{"label":"Aquarist Atlas — Chaetostoma nudirostre (L188)","url":"https://www.aquaristatlas.com/plecos/chaetostoma-nudirostre/"},{"label":"Catalog of Fishes — taxonomic name validation","url":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatmain.asp"},{"label":"Welsfans — L-number database","url":"https://www.suedamerikafans.de/en/wels-datenbank/"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l189'] = createPlecoResearchDraft({
    "id": "pleco-l189",
    "identification": "Banded Pancake Pleco (L189) — retain L189 as the primary trade identifier, but species identity is unresolved. Sources disagree: some aquarium listings use *Pseudolithoxus kelsorum*, while older L-number references assign L189 to an unidentified Ancistrini sp. from the Puerto Ayacucho region. Do not publish either binomial as confirmed without specimen-level evidence.",
    "adultSizeAndFootprint": "Published size claims are inconsistent and cannot safely be attached to a single confirmed identity. A 15 cm estimate appears in one L-number reference for the Ancistrini interpretation, while the Pseudolithoxus trade identification has not been independently established here. Do not use a precise adult-size or minimum-tank claim until identity is confirmed.",
    "originAndHabitat": "The older L-number reference associates L189 with Venezuela, Amazonas region, around Puerto Ayacucho. The Pseudolithoxus kelsorum trade assignment may refer to a different identity; locality and habitat therefore remain unresolved.",
    "waterAndStability": "No defensible L189-specific temperature, pH, GH, KH or TDS range can be assigned while the identity conflict remains open. Avoid copying values from other Pseudolithoxus or Ancistrini species.",
    "flowOxygenSubstrate": "Exact habitat requirements are not confirmed. Until identity is resolved, use conservative general loricariid husbandry only as temporary care, not as a species recommendation: clean, oxygenated water, secure cover and safe substrate.",
    "socialBehaviour": "Species-specific temperament and social structure are unknown. Do not label it peaceful, territorial or group-living from an uncertain trade identity.",
    "dietAndHealth": "A species-specific natural diet is not established. Provide a complete, appropriate sinking loricariid diet while confirming identity; do not assume it is an algae-only grazer or wood-eater.",
    "lifespanGrowthSourcing": "The current trade name may be attached to different fishes. Request original locality and breeder/importer provenance and compare diagnostic photographs before treating a specimen as L189. Lifespan, growth and conservation status remain unverified. South African legal status is unverified.",
    "breeding": "No reliable L189-specific spawning, egg, parental-care or fry information was established.",
    "communitySuitability": {"verdict":"Not assessed","reason":"Identity is unresolved, so adult size, water requirements and behaviour cannot be reliably matched to tankmates. Do not use this entry as compatibility or stocking approval."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Resolve the actual taxon and check current requirements before acquisition or movement.",
    "unresolved": ["Resolve L189's conflict between unidentified Ancistrini and the Pseudolithoxus kelsorum trade assignment.","Confirm diagnostic characters and locality provenance.","Adult size, footprint and water parameters.","Diet, behaviour, breeding and lifespan.","Conservation and South African legal status."],
    "sources": [{"label":"AquaInfo — L-number explanation and L189 entry","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"Upscale Aquatics — L189 trade identification as Pseudolithoxus kelsorum","url":"https://tropicalfishcompany.com/collections/plecostomus-pleco/products/banded-pancake-pleco-l189"},{"label":"L-number overview — cross-reference only","url":"https://en.wikipedia.org/wiki/L-number"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l190'] = createPlecoResearchDraft({
    "id": "pleco-l190",
    "identification": "Royal Pleco (L190) — generally identified as *Panaque nigrolineatus* (Peters, 1877), but some specialist sources retain *cf.* because Orinoco-basin trade populations may not all be taxonomically identical. Do not confuse it with L191, the Dull-eyed Royal Pleco.",
    "adultSizeAndFootprint": "Reports reach approximately 50 cm total length; some aquarium references give 40–45 cm. A large aquarium with a broad footprint is essential; published minimum volumes vary widely and should not be treated as a guarantee. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Orinoco basin in Colombia and Venezuela, including records around the Meta and Guárico/Portuguesa systems. Occurs in flowing river habitats and uses submerged wood and rocky structure.",
    "waterAndStability": "Published recommendations commonly fall around 23–29°C and pH 6.0–7.5. Some trade references give narrower ranges. GH/KH/TDS are not consistently documented; maintain stable water and strong oxygenation rather than chasing a number.",
    "flowOxygenSubstrate": "Requires robust filtration, high oxygenation and a large, open floor area. Provide substantial driftwood as both habitat and a dietary component, with secure caves and heavy décor. Expect a high waste load.",
    "socialBehaviour": "Generally peaceful toward many midwater fish but can be territorial toward conspecifics and similarly shaped bottom-dwellers. A single adult is the cautious assumption unless a very large system has multiple separated territories.",
    "dietAndHealth": "A wood-ingesting Panaque. Continuous access to suitable driftwood is essential, supplemented with a complete plant-rich sinking diet and suitable vegetables. Do not rely on algae wafers alone or feed a meat-heavy diet as the staple.",
    "lifespanGrowthSourcing": "No robust species-specific captive lifespan estimate was established. Trade fish labelled L190 may vary by locality; retain provenance and verify the eye/pattern characters. South African legal status is unverified.",
    "breeding": "Reliable species-specific aquarium breeding and fry-rearing information was not confirmed in the sources reviewed. Do not copy breeding details from other Royal Pleco codes.",
    "communitySuitability": {"verdict":"Conditional","reason":"Only for large, well-filtered aquariums with tankmates that tolerate its water conditions and do not compete aggressively for bottom space. Adult size, wood requirement, waste load and territoriality rule it out of ordinary small community tanks."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Confirm whether all L190 trade populations represent Panaque nigrolineatus.","Standard-length versus total-length maximum measurements.","GH/KH/TDS and detailed habitat-flow data.","Captive lifespan and verified breeding/fry protocol.","Current South African import and possession requirements."],
    "sources": [{"label":"ScotCat — Panaque nigrolineatus","url":"https://www.scotcat.com/factsheets/panaque_nigrolineatus.htm"},{"label":"Tropical Fish Hobbyist — Royal Plecos","url":"https://www.tfhmagazine.com/articles/freshwater/royal-plecos-full-article"},{"label":"Glass & Gill — L190 Royal Pleco guide","url":"https://www.glassandgill.co.za/blogs/plecos/l190-royal-pleco-complete-care-guide"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l191'] = createPlecoResearchDraft({
    "id": "pleco-l191",
    "identification": "Dull-eyed Royal Pleco (L191) — an undescribed *Panaque* trade form, often called Broken-line Royal Pleco. Some sellers use *Panaque cf. nigrolineatus*, but the identity should remain *Panaque* sp. L191 unless a taxonomic source confirms otherwise. Keep it distinct from L190.",
    "adultSizeAndFootprint": "Specialist sources report more than 40 cm total length; other trade references give around 50 cm. Plan for a very large fish and a broad footprint rather than relying on juvenile size. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Reported from the Rio Caguán/Rio Caquetá region of Colombia; other trade sources associate L191 with the Meta/Orinoco region. Locality disagreement remains unresolved and should be retained in the profile.",
    "waterAndStability": "Trade and specialist references commonly give about 24–29°C and pH 6.0–7.5, but exact locality-specific chemistry is not well documented. GH/KH/TDS remain unresolved. Maintain stable, highly oxygenated water.",
    "flowOxygenSubstrate": "Provide substantial driftwood, strong filtration, high oxygenation and enough open floor area for a large-bodied fish. Secure heavy wood and rocks; remove accumulated waste from beneath shelters.",
    "socialBehaviour": "Generally tolerant of many midwater tankmates but may become territorial toward other large bottom-dwellers or similar Panaque. A single adult is the cautious plan unless a very large aquarium has separate territories.",
    "dietAndHealth": "Wood is an essential dietary component. Supplement with complete plant-based sinking foods and suitable vegetables; do not treat it as a conventional algae cleaner. Monitor body condition because wood alone does not provide a complete diet.",
    "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. Trade locality and species assignment vary; request provenance and distinguish broken body stripes/duller eyes from L190. South African legal status is unverified.",
    "breeding": "No reliable L191-specific captive breeding, egg incubation or fry-rearing protocol was established.",
    "communitySuitability": {"verdict":"Conditional","reason":"Only for very large aquariums with strong filtration and compatible tankmates. Its adult size, wood requirement, heavy waste production and possible territoriality make it unsuitable for ordinary community tanks."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Conflicting locality records (Rio Caguán/Caquetá versus Meta/Orinoco).","Formal species-level identity and relation to Panaque nigrolineatus.","Reliable maximum adult size and growth rate.","GH/KH/TDS, lifespan and breeding/fry data.","Current South African import and possession requirements."],
    "sources": [{"label":"AquadeepNL — Panaque sp. L191","url":"https://aquadeep.sherwinpirs.com/panaque-sp-l191"},{"label":"Glass & Gill — L191 Dull-eyed Royal Pleco guide","url":"https://www.glassandgill.co.za/blogs/plecos/l191-royal-pleco-guide"},{"label":"Seriously Fish — L191 trade identity context","url":"https://www.seriouslyfish.com/species/"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l192'] = createPlecoResearchDraft({
    "id": "pleco-l192",
    "identification": "Hypostomus Pleco (L192) — an undescribed *Hypostomus* species from the Rio Guárico/Guariquito region of Venezuela. Keep the L192 code as the identity; do not assign a binomial.",
    "adultSizeAndFootprint": "L-Welse reports more than 30 cm total length and a 200 cm aquarium baseline. Treat it as a large-growing fish requiring substantial floor area and filtration. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Reported from the Rio Guárico and Rio Guariquito in Venezuela. Detailed habitat, substrate and flow data are limited in the specialist L-number record.",
    "waterAndStability": "L-Welse lists approximately 26–30°C. Reliable L192-specific pH, GH, KH and TDS values were not found. Maintain stable, clean and well-oxygenated water; do not copy parameters from unrelated Hypostomus species.",
    "flowOxygenSubstrate": "Plan for a large-bodied bottom-dweller with strong filtration, good oxygenation, secure shelter and ample open floor space. Exact current speed and substrate preference remain undocumented.",
    "socialBehaviour": "Species-specific social behaviour is poorly documented. Avoid assuming group compatibility; a single adult is the cautious planning assumption until adult interactions are better evidenced.",
    "dietAndHealth": "A species-specific diet was not verified. Provide a complete sinking omnivore/herbivore staple appropriate to Hypostomus, with suitable vegetable and aufwuchs foods, and observe actual intake. Do not rely on tank algae or detritus.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. Preserve L192 and Venezuelan locality provenance; avoid a guessed scientific name. Current South African legal status is unverified.",
    "breeding": "No reliable L192-specific spawning, egg, parental-care or fry-rearing details were found.",
    "communitySuitability": {"verdict":"Conditional","reason":"Only potentially suitable for a very large aquarium with compatible robust tankmates. Adult size above 30 cm, uncertain behaviour and substantial bioload make it unsuitable for small or lightly filtered community tanks."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Species-level taxonomy and diagnostic identification.","Verified adult size, growth and lifespan.","pH, GH, KH, TDS and habitat-flow data.","Diet, social behaviour and breeding details.","Current South African import and possession requirements."],
    "sources": [{"label":"L-Welse — Hypostomus sp. L192","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/206/cat/500"},{"label":"AquaInfo — L-number reference including L192","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l193'] = createPlecoResearchDraft({
    "id": "pleco-l193",
    "identification": "Velour Pleco (L193) — *Acanthicus* sp. aff. *hystrix*, an undescribed Orinoco-basin form. Retain the L193 identifier and the provisional affinis notation; do not silently merge it with L155, L407 or described *Acanthicus hystrix*.",
    "adultSizeAndFootprint": "Welsfans reports approximately 120 cm total length and a 300 cm aquarium baseline. This is an exceptionally large specialist fish; the figures are specialist database estimates and should be verified against the exact population, but they clearly rule out ordinary home community tanks. No reliable sex-specific size difference is established.",
    "originAndHabitat": "Reported across Orinoco tributaries in Colombia and Venezuela, including Apure, Guaviare, Caura, Guárico and Orituco systems. Welsfans classifies the water as whitewater; fine-scale habitat data remain limited.",
    "waterAndStability": "Welsfans reports 25–29°C and pH 6.0–8.0. GH, KH and TDS are not established. Maintain stable, highly oxygenated water with industrial-scale filtration appropriate to the eventual adult size.",
    "flowOxygenSubstrate": "Requires an exceptionally large footprint, strong circulation/oxygenation, robust secure hardscape and extensive shelter. Plan for the adult fish's turning radius and enormous waste load; a domestic aquarium is not a realistic long-term home.",
    "socialBehaviour": "Specialist records say individual keeping is possible and small groups may be kept, but this does not establish safe adult cohabitation in ordinary tanks. Adult size and strength create major territorial and welfare risks.",
    "dietAndHealth": "Welsfans classifies the diet as omnivorous and notes plant consumption. Use a varied, complete sinking diet with suitable plant and animal components; do not assume it is exclusively carnivorous or an algae cleaner.",
    "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. The relationship to other Acanthicus forms remains taxonomically provisional. Source only with verifiable provenance and an appropriate specialist facility; South African legal status is unverified.",
    "breeding": "No verified L193-specific captive breeding or fry-care protocol was found.",
    "communitySuitability": {"verdict":"No","reason":"Not suitable for ordinary home or community aquariums. The reported 120 cm adult size and 300 cm tank baseline place it in specialist public/very large-system territory."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Given its extreme adult size, legal and welfare feasibility must be established before any acquisition; never release aquarium fish.",
    "unresolved": ["Confirm adult-size estimate and whether 120 cm applies to this exact L193 population.","Resolve relationship to L155, L407 and Acanthicus hystrix.","Detailed habitat, diet and water chemistry.","Captive lifespan and breeding/fry information.","Current South African import and possession requirements."],
    "sources": [{"label":"Welsfans — Acanthicus sp. aff. hystrix L193","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=270"},{"label":"Il Mio Acquario — Acanthicus and L-number context","url":"https://www.ilmioacquario.it/acqua-dolce/pesci/loricariidae/acanthicus/"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l196'] = createPlecoResearchDraft({
    "id": "pleco-l196",
    "identification": "Fatamorgana Pleco (L196) — *Pterygoplichthys lituratus* (Kner, 1854), also historically placed in *Glyptoperichthys* or *Ancistrus* combinations. Keep L196 as the trade identifier; do not confuse it with the much smaller bristlenose forms.",
    "adultSizeAndFootprint": "Hobby references report up to approximately 37 cm total length. A 120 cm aquarium length is quoted by one care source, but a larger and broader adult setup is prudent for a fish of this size and bioload. No reliable sex-specific adult-size difference is established.",
    "originAndHabitat": "Reported from the Rio Guaporé/Mato Grosso region of Brazil within the Amazon basin. Exact range and habitat variation need confirmation from taxonomic sources.",
    "waterAndStability": "One care source reports 22–28°C, pH 6.0–7.5 and GH 5–20 dGH. Treat these as provisional husbandry references rather than a fully verified species range; KH and TDS are unresolved.",
    "flowOxygenSubstrate": "Provide strong filtration, high oxygenation, open bottom area, robust shelters and secure décor. Expect substantial waste production as the fish grows. Keep the substrate and feeding areas accessible for maintenance.",
    "socialBehaviour": "Large sailfin-type loricariids can compete for space and become territorial toward other loricariids, particularly males. A single adult is the cautious assumption; do not infer that a suggested group ratio is universally safe.",
    "dietAndHealth": "Omnivorous grazer/forager. Offer a complete sinking staple, suitable vegetable matter and occasional animal foods in balanced proportions. Do not rely on algae in the aquarium to meet nutritional needs; remove leftovers and monitor body condition.",
    "lifespanGrowthSourcing": "A hobby source suggests a potential lifespan around ten years, but this is not a robust species-specific estimate. Growth rate and maximum adult size need stronger confirmation. South African legal status is unverified.",
    "breeding": "The species is described as egg-laying, but a reliable L196-specific aquarium spawning and fry-care protocol was not established. Do not invent clutch size or incubation time.",
    "communitySuitability": {"verdict":"Conditional","reason":"Only for a large, strongly filtered aquarium with robust, compatible tankmates. Adult size, waste load and possible conflict with other bottom-dwellers make it unsuitable for small community tanks."},
    "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
    "unresolved": ["Confirm accepted current taxonomy and complete native range.","Verify adult size, growth rate and suitable minimum footprint.","Species-specific water stability and chemistry tolerances.","Captive lifespan and breeding/fry details.","Current South African import and possession requirements."],
    "sources": [{"label":"J&K Aquatics — Pterygoplichthys lituratus / L196","url":"https://jnk-aquatics.co.uk/products/livestock/alligator-pleco-pterygoplichthys-lituratus"},{"label":"FishBase — Pterygoplichthys lituratus taxonomic record","url":"https://www.fishbase.se/summary/Pterygoplichthys-lituratus"}],
    "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide reliable small daily meals for growing fish, adjusting particle size and total ration to growth and condition. No species-specific juvenile schedule was verified.","Fry feeding frequency: No verified species-specific fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use the complete diet and food types described in the profile; avoid relying on aquarium algae, leftovers or a single food item as the sole diet.","Feeding behaviour and method: Place food where the fish naturally feeds and observe actual intake; adjust placement and timing if tankmates intercept it.","Portion sizes: No measured species-specific ration is available. Start modestly, observe consumption and body condition, and adjust without leaving persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point where competition occurs and confirm that subordinate or shy individuals actually eat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
  });

FISH_RESEARCH_PROFILES['pleco-l197'] = createPlecoResearchDraft({
  "id": "pleco-l197",
  "identification": "Non-spot Pleco (L197) — retain L197 as the identity of a provisional Ancistrini trade form. The register's Spectracanthicus cf. immaculatus label is not secure: specialist records instead place L197 in Ancistrini and describe a silver-grey pineapple form. Do not assign a confirmed species name or merge it with L269; sources say the two may be related, but that remains unresolved.",
  "adultSizeAndFootprint": "Specialist records report approximately 15 cm total length and a 100 cm aquarium baseline. Treat this as a planning estimate rather than a verified maximum for every locality form. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Trade and database records associate L197 with several lower Amazon tributaries and clear-water systems in Brazil, including Xingu, Jari, Tapajós, Madeira, Purus, Trombetas and Tocantins. This broad and inconsistent locality set may reflect historical trade mixing; exact collection provenance is important.",
  "waterAndStability": "A specialist database gives approximately 25–30°C and pH 5.5–7.5. GH, KH and TDS are not securely established for the L197 form. Maintain clean, stable, well-oxygenated water and avoid treating the broad trade range as a precise optimum.",
  "flowOxygenSubstrate": "Provide a mature, strongly filtered aquarium with good oxygenation, shaded retreats, caves and secure wood or rockwork. Leave open bottom space and multiple shelter options; exact current preference and substrate association are poorly documented.",
  "socialBehaviour": "Specialist records recommend small groups, while individual maintenance is also reported as possible. Territorial behaviour and compatibility may vary with sex, space and shelter. Provide several separated retreats and feeding points; do not assume that L269 has identical behaviour.",
  "dietAndHealth": "Reported as omnivorous. Use a varied complete sinking diet with suitable plant matter and animal/invertebrate foods rather than relying on algae or one food type. Monitor body condition and remove uneaten food; detailed species-specific nutritional studies are unavailable.",
  "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. L197 identity and geographic provenance remain uncertain, and the relationship to L269 is unresolved. Request locality and breeder/import provenance; current South African legal status is unverified.",
  "breeding": "No dependable L197-specific captive spawning, egg, parental-care or fry-rearing protocol was established. Do not transfer L269 breeding reports to L197 without confirming the fish's identity.",
  "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable only in a mature, adequately sized and well-filtered aquarium with peaceful tankmates. Adult size, uncertain locality identity and limited species-specific behavioural data mean it should not be treated as a proven beginner or nano-community fish."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Resolve L197's placement: Ancistrini sp. versus the register's provisional Spectracanthicus cf. immaculatus label.","Confirm the geographic origin of the actual L197 trade population and whether multiple forms are being sold under the code.","Resolve its relationship, if any, to L269 without merging the listings prematurely.","Verify maximum adult size, lifespan, water chemistry and breeding/fry details.","Current South African import and possession requirements."],
  "sources": [{"label":"Welsfans — Ancistrini sp. L197","url":"https://www.suedamerikafans.de/pt-br/wels-datenbank/welsart/?art=283"},{"label":"ScotCat — Loricariidae Ident-A-Cat","url":"https://www.scotcat.com/help/ident_a_cat/loricariidae.htm"},{"label":"Catfish Codex — Spectracanthicus immaculatus L269 comparison","url":"https://catfishcodex.com/page-one/spectracanthicus/spectracanthicus-immaculatus-l269/"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust the total ration to body condition, appetite and water quality. This is not a verified L197-specific feeding trial.","Juvenile feeding frequency: Provide small, reliable daily meals for growing fish and adjust particle size and ration to growth. No L197-specific juvenile schedule was verified.","Fry feeding frequency: No verified L197 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Offer a varied complete sinking omnivore diet with suitable plant matter and animal/invertebrate foods; do not rely on algae alone.","Feeding behaviour and method: Place food near sheltered bottom areas and observe actual intake; provide more than one feeding point if tankmates compete.","Portion sizes: No measured L197-specific ration is available. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.","Feeding access in community aquariums: Confirm that each fish reaches food; use separated feeding locations where dominant individuals monopolise a retreat.","Leftover food and removal: Remove uneaten prepared or frozen foods promptly and siphon trapped waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l198'] = createPlecoResearchDraft({
  "id": "pleco-l198",
  "identification": "Copper Pleco (L198) — an undescribed Ancistrini trade form from Brazil. Retain the L198 code; no accepted species-level binomial or secure genus assignment was established. The common trade name is not a taxonomic identification.",
  "adultSizeAndFootprint": "One specialist database reports more than 20 cm total length and a 120 cm aquarium baseline, while some trade descriptions give only 10–13 cm. The larger specialist estimate is the safer planning assumption until the exact L198 population is confirmed. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Specialist records associate L198 with the Rio Pará/Amazonas region near Macapá in Amapá, Brazil. The locality and river-system interpretation should be retained as reported rather than generalised to all Amazonian Ancistrini.",
  "waterAndStability": "A specialist database reports approximately 25–29°C and pH 5.5–7.5. GH, KH and TDS are not established. Maintain stable, clean and well-oxygenated water; do not rely on generic vendor ranges as species-specific tolerance data.",
  "flowOxygenSubstrate": "Plan for a potentially large-growing bottom-dweller with strong filtration, high oxygenation, secure caves and substantial floor area. Provide wood and shaded retreats, while leaving access for maintenance and feeding. Exact habitat flow and substrate preference remain unresolved.",
  "socialBehaviour": "A specialist database suggests small groups can be kept and that solitary maintenance is possible, but detailed L198-specific interaction studies are lacking. Provide multiple separated shelters and monitor territorial behaviour as fish mature.",
  "dietAndHealth": "A specialist record notes plant consumption, but a complete L198-specific diet has not been documented. Offer a varied complete sinking omnivore/herbivore diet with suitable vegetable and biofilm foods; do not rely on aquarium algae alone.",
  "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. The substantial disagreement in reported adult size makes verified L198 identity and locality particularly important. Current South African legal status is unverified.",
  "breeding": "No dependable L198-specific captive spawning, egg, parental-care or fry-rearing protocol was found.",
  "communitySuitability": {"verdict":"Conditional","reason":"Only potentially suitable for a large, mature aquarium with robust filtration and compatible tankmates. The larger reported adult size and limited species-specific husbandry evidence make small community tanks inappropriate."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm the exact L198 taxonomic placement and whether the copper trade name refers to one population.","Resolve the conflicting adult-size reports (approximately 10–13 cm versus more than 20 cm).","Verify detailed habitat, diet, social behaviour, water chemistry and breeding.","Confirm captive lifespan and growth rate.","Current South African import and possession requirements."],
  "sources": [{"label":"Welsfans — Ancistrini sp. L198","url":"https://www.suedamerikafans.de/pt-br/wels-datenbank/welsart/?art=288"},{"label":"ScotCat — Loricariidae Ident-A-Cat","url":"https://www.scotcat.com/help/ident_a_cat/loricariidae.htm"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule and adjust to body condition, food type and water quality; no L198-specific schedule has been verified.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and adjust the ration as the fish develops; no L198-specific juvenile schedule is established.","Fry feeding frequency: No verified L198 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Use a complete sinking omnivore/herbivore staple with suitable vegetable and biofilm foods; the precise plant-to-animal balance is not established.","Feeding behaviour and method: Feed near sheltered bottom areas and observe whether each fish reaches the food; adjust placement if tankmates intercept it.","Portion sizes: No measured L198-specific ration is available. Start modestly, monitor body condition and remove persistent leftovers.","Feeding access in community aquariums: Provide multiple feeding points and confirm that subordinate fish are not excluded from food.","Leftover food and removal: Remove uneaten prepared foods promptly and siphon waste from caves, wood and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l199'] = createPlecoResearchDraft({
  "id": "pleco-l199",
  "identification": "Hypancistrus Furunculus Pleco (L199) — *Hypancistrus furunculus* Armbruster, Lujan & Taphorn, 2007. The L199 code is associated with the described species. It is an upper Orinoco fish; do not confuse it with the similarly named Zebra Pleco L046 or other striped Hypancistrus.",
  "adultSizeAndFootprint": "Specialist references report approximately 12–13 cm total length, with some care sources giving a smaller average. Provide a long, well-oxygenated aquarium with ample floor area and caves rather than planning around juvenile trade size. No reliable sex-specific adult-size difference is established.",
  "originAndHabitat": "The type locality is the upper Orinoco in Amazonas, Venezuela, near the Rio Atabapo/Orinoco region. It is associated with flowing, oxygen-rich water; detailed microhabitat and seasonal measurements remain limited.",
  "waterAndStability": "Published temperature guidance conflicts: specialist factsheets give approximately 24–27°C, while aquarium references commonly recommend 27–30°C. pH is generally reported around 6.0–7.5. Keep water clean, stable, soft to moderately mineralised and strongly oxygenated; GH, KH and TDS targets are not securely established.",
  "flowOxygenSubstrate": "Provide strong filtration, high dissolved oxygen, water movement, rockwork, driftwood and close-fitting caves. Keep cave entrances appropriate to fish size and maintain open access for feeding and cleaning. Avoid stagnant areas and excessive organic accumulation.",
  "socialBehaviour": "Generally withdrawn and less competitive than many robust bottom-dwellers. Males may contest caves, and cave-spawning interactions can injure females if they become trapped. Provide multiple suitable caves and monitor courtship and feeding access.",
  "dietAndHealth": "Hypancistrus are predominantly animal-food-oriented omnivores/carnivores. Offer a varied sinking diet including suitable invertebrate foods and quality prepared foods; do not rely on algae wafers or vegetables as the sole staple. Ensure timid fish are actually eating.",
  "lifespanGrowthSourcing": "No dependable species-specific captive lifespan or growth curve was found. It is a relatively uncommon upper-Orinoco species; verify the L199 identity and source locality because similar striped Hypancistrus are easily confused. Current South African legal status is unverified.",
  "breeding": "A cave-spawning species in which the male guards and fans eggs in a suitable cave. Reports describe male cave guarding, but a dependable L199-specific clutch size, incubation period and fry first-food schedule were not established. Monitor females during spawning because cave confinement can cause injury.",
  "communitySuitability": {"verdict":"Conditional","reason":"Suitable only with peaceful, non-competitive tankmates that tolerate warm, clean, highly oxygenated water. Avoid boisterous bottom-feeders and food competitors; protect access to caves and sinking foods."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Resolve the temperature guidance difference between 24–27°C and 27–30°C for captive maintenance.","Verify adult size and long-term growth in captivity.","Species-specific GH, KH, TDS and flow measurements.","Reliable captive lifespan and fry-rearing details.","Current South African import and possession requirements."],
  "sources": [{"label":"ScotCat — Hypancistrus furunculus factsheet","url":"https://www.scotcat.com/factsheets/hypancistrus_furunculus.htm"},{"label":"Catfish Codex — Hypancistrus furunculus L199","url":"https://catfishcodex.com/page-one/hypancistrus/hypancistrus-furunculus/"},{"label":"Aquascape — L199 species and aquarium guide","url":"https://www.aquascape.de/en/products/l199-zebra-wels-hypancistrus-furunculus"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust total ration to body condition and water quality. This is not a verified L199-specific feeding trial.","Juvenile feeding frequency: Provide small daily meals suitable for growth and ensure timid juveniles reach the food; no verified L199-specific juvenile schedule was found.","Fry feeding frequency: No verified L199 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Offer a varied sinking diet with suitable crustaceans, insect larvae and other invertebrate foods plus quality prepared foods; do not use algae wafers as the sole staple.","Feeding behaviour and method: Feed after lights dim if needed and place food near sheltered retreats; observe actual intake because the species can be withdrawn and easily outcompeted.","Portion sizes: No measured L199-specific ration is available. Begin with modest portions, observe consumption and body condition, and adjust gradually.","Feeding access in community aquariums: Use more than one sheltered feeding point and avoid keeping it with dominant bottom-feeders that monopolise food.","Leftover food and removal: Remove uneaten animal foods promptly and clean trapped waste from caves and rockwork.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l202'] = createPlecoResearchDraft({
  "id": "pleco-l202",
  "identification": "Short-lined Peckoltia (L202) — *Peckoltia lineola* Armbruster, 2008. LDA57 and LDA79 are associated with this variable species and should remain searchable aliases, not separate species profiles. Pattern variation can cause confusion with other Orinoco Peckoltia and Ancistomus forms.",
  "adultSizeAndFootprint": "Specialist references report approximately 12–15 cm total length. Provide a mature aquarium with a generous bottom footprint and caves; a 100 cm tank length is a published specialist baseline. No reliable sex-specific adult-size difference is established.",
  "originAndHabitat": "Reported from the Orinoco drainage, including the Rio Guaviare and Rio Inírida in Colombia and Rio Ventuari in Venezuela. Fine-scale habitat preferences and seasonal water measurements are incompletely documented.",
  "waterAndStability": "Published care references commonly give approximately 25–29°C and pH 5.0–7.5, with some narrower recommendations. GH, KH and TDS are not securely established. Maintain clean, stable water with good oxygenation and movement.",
  "flowOxygenSubstrate": "Provide good filtration, moderate to strong water movement, well-oxygenated water, caves and other secure retreats. Use smooth substrate and hardscape with enough open floor area for feeding and maintenance.",
  "socialBehaviour": "Generally peaceful for a Peckoltia, but mature males may defend caves. Small groups may be maintained where the footprint and number of shelters are adequate. Keep more than one cave and avoid forcing multiple fish into one retreat.",
  "dietAndHealth": "An omnivore requiring a varied diet. Offer quality sinking foods, suitable invertebrate foods and plant matter rather than a single staple. Monitor body condition and ensure food reaches the bottom before faster tankmates consume it.",
  "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. L202, LDA57 and LDA79 are treated as the same variable *P. lineola* allocation by specialist accounts; retain locality and trade-code provenance. Current South African legal status is unverified.",
  "breeding": "Cave-spawning; specialist accounts report clutches of approximately 10–50 eggs with the male guarding the eggs in a tight cave. This is a reported range, not a guaranteed clutch size. A verified L202 fry first-food schedule and incubation duration were not found.",
  "communitySuitability": {"verdict":"Conditional","reason":"Can suit a peaceful community with compatible water conditions and adequate bottom space. Avoid aggressive or dominant bottom-dwellers and protect cave access during breeding; juveniles and eggs may be vulnerable to opportunistic tankmates."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm fine-scale habitat and native water chemistry.","Verify captive lifespan and growth curve.","Establish L202-specific GH, KH, TDS and long-term temperature tolerance.","Confirm incubation duration and fry feeding schedule.","Current South African import and possession requirements."],
  "sources": [{"label":"Catfish Codex — Peckoltia lineola L202","url":"https://catfishcodex.com/page-one/peckoltia/peckoltia-lineola-l202/"},{"label":"L-Welse — Peckoltia lineola L202","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/217/si/da"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition, food type and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure juveniles can access the food; no verified L202-specific juvenile schedule was found.","Fry feeding frequency: No verified L202 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Provide a varied omnivore diet using quality sinking foods, suitable invertebrate foods and plant matter.","Feeding behaviour and method: Place sinking foods near caves and sheltered bottom areas; observe actual intake and vary placement if fish compete.","Portion sizes: No measured L202-specific ration is available. Start modestly, monitor body condition and remove persistent leftovers.","Feeding access in community aquariums: Provide several feeding points and ensure subordinate individuals are not excluded by territorial cave holders or faster tankmates.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l203'] = createPlecoResearchDraft({
  "id": "pleco-l203",
  "identification": "Titanic Pleco (L203) — *Panaque schaeferi* Lujan, Hidalgo & Stewart, 2010. LDA65 and the earlier juvenile trade code L90c are associated with this species. The assignment of all juvenile L90c fish to adult *P. schaeferi* has been described as an assumption in trade literature; preserve that provenance rather than treating every L90c as automatically confirmed.",
  "adultSizeAndFootprint": "The formal species account reports approximately 60 cm standard length; hobby sources report about 50–60 cm total length, while some databases quote 75 cm or more. These measurements and estimates are not directly interchangeable. It is an exceptionally large, heavy-bodied wood-eating pleco requiring a very large specialist system and substantial turning space. No reliable sex-specific size difference is established.",
  "originAndHabitat": "The species is described from the Aguaytía/Santa Ana drainage in the upper Ucayali basin of Peru, with a broader upper-Amazon distribution reported across Peru, Brazil and Ecuador. It is associated with large river channels; detailed aquarium-relevant microhabitat data remain limited.",
  "waterAndStability": "Specialist references report approximately 24–29°C and pH 6.0–7.5; other care sources give narrower or cooler ranges. GH, KH and TDS targets are poorly documented. Maintain stable, clean, highly oxygenated water and filtration sized for an enormous adult bioload.",
  "flowOxygenSubstrate": "Requires a very large footprint, powerful mechanical and biological filtration, strong oxygenation, robust hardscape and substantial driftwood. Wood is not optional enrichment: it is central to the feeding ecology. Secure heavy décor against movement by a large fish and provide broad unobstructed routes.",
  "socialBehaviour": "Often described as peaceful toward suitably sized tankmates, but its adult mass, feeding needs and space requirements make ordinary community compatibility unrealistic. Plan around a single adult unless an expert facility has demonstrated adequate space and resource separation.",
  "dietAndHealth": "A specialised wood-eater that scrapes and ingests wood fibres and associated biofilm. Provide substantial suitable driftwood continuously, alongside a balanced complete diet and suitable vegetable-based supplements. Do not assume algae wafers or vegetables can replace wood; monitor body condition and waste load.",
  "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. Adult size and long-term housing demands are extreme. Verify the identity and locality of juveniles sold as L203/L90c and do not purchase without a credible long-term facility plan. Current South African legal status is unverified.",
  "breeding": "No dependable captive breeding, egg, parental-care or fry-rearing protocol for L203/*P. schaeferi* was established in the sources reviewed.",
  "communitySuitability": {"verdict":"No","reason":"Not suitable for ordinary home community aquariums. The reported 60 cm standard-length adult size, specialised wood-based diet and exceptional waste and footprint demands require a very large specialist system."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Given its extreme adult size, legal and welfare feasibility must be established before acquisition; never release aquarium fish.",
  "unresolved": ["Resolve reported 60 cm standard length versus 50–75 cm+ total-length claims and distinguish measurement types.","Confirm which L90c juvenile trade forms are correctly assigned to *Panaque schaeferi*.","Detailed captive growth, lifespan and long-term nutritional requirements.","Reliable captive breeding and fry-rearing information.","Current South African import and possession requirements."],
  "sources": [{"label":"Eschmeyer's Catalog of Fishes — Panaque schaeferi","url":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=71689"},{"label":"ScotCat — Panaque schaeferi","url":"https://www.scotcat.com/loricariidae/panaque_schaeferi.htm"},{"label":"Aquarium Glaser — Panaque schaeferi L203/L90c","url":"https://www.aquariumglaser.de/en/10-catfishes/panaque-schaeferi-l203-l90c-2/"},{"label":"FishBase — Panaque schaeferi","url":"https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Panaque&SpeciesName=schaeferi&pda=1&sps="}],
  "feedingNotes": ["Adult feeding frequency: Maintain continuous access to suitable driftwood and offer a deliberate supplementary feeding daily as a practical starting schedule; adjust supplements to body condition and water quality. This is not a verified species-specific feeding trial.","Juvenile feeding frequency: Ensure juveniles have continuous access to suitable wood and provide small supplementary meals daily while growing; no verified L203-specific juvenile schedule was found.","Fry feeding frequency: No verified L203 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Suitable driftwood and its associated biofilm are central; supplement with a balanced complete sinking diet and suitable vegetable matter. Do not substitute vegetables or algae wafers for wood.","Feeding behaviour and method: Provide several accessible wood surfaces and place supplementary foods where the fish can reach them without competition.","Portion sizes: No measured L203 supplementary ration is available. Adjust additions to body condition, wood consumption, leftovers and water quality.","Feeding access in community aquariums: Ensure the large fish has uninterrupted access to adequate wood and food; its size and feeding demand can exclude smaller bottom-dwellers.","Leftover food and removal: Remove uneaten prepared foods promptly and maintain rigorous waste removal because a very large wood-eater creates a substantial bioload.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or failure to rasp and use available food.","Signs of overfeeding: Persistent prepared-food leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l205'] = createPlecoResearchDraft({
  "id": "pleco-l205",
  "identification": "Peckoltia Pleco (L205) — retain *Peckoltia* sp. L205 as the safest identity. It is similar in appearance to *Peckoltia brevis* but is not established as that species. LDA78 is associated with *P. brevis*, not a confirmed synonym for L205; do not merge them.",
  "adultSizeAndFootprint": "Specialist sources report approximately 12–15 cm total length. One database lists an 80 cm aquarium baseline, but a longer footprint is preferable for a mature fish and compatible bottom-dwellers. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Reported from the middle-to-upper Rio Ucayali drainage in Peru. Detailed microhabitat, substrate and seasonal flow records are limited.",
  "waterAndStability": "Published guidance commonly gives approximately 25–29°C, with some sources extending the range to 30°C, and pH about 5.5–7.5. GH, KH and TDS are incompletely documented. Maintain stable, clean water with good oxygenation.",
  "flowOxygenSubstrate": "Provide good filtration and oxygenation, smooth substrate, secure caves and wood or rock retreats. Maintain open bottom area and avoid stagnant pockets; exact current speed is not established.",
  "socialBehaviour": "Generally described as peaceful and calm. It may be maintained with compatible bottom-dwellers if there is sufficient floor space and shelter. Do not assume all Peckoltia forms tolerate crowding or cave competition equally.",
  "dietAndHealth": "Omnivorous. Offer a varied diet of quality sinking foods, suitable frozen/live invertebrate foods and plant matter. Do not rely on algae or leftover food as the staple; confirm that the fish feeds after faster tankmates have eaten.",
  "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. L205 is frequently compared with *P. brevis*, but specialist descriptions retain it as a separate code-identified form. Verify the L-number and Ucayali provenance. Current South African legal status is unverified.",
  "breeding": "No dependable L205-specific captive spawning or fry-rearing protocol was established. Peckoltia are generally cave-spawning catfish, but genus-level expectations should not be presented as a confirmed L205 breeding record.",
  "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable with peaceful community fish and compatible bottom-dwellers in a mature aquarium with enough caves and floor space. Avoid aggressive tankmates and excessive competition for sinking foods."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm exact species identity and relationship, if any, to *Peckoltia brevis*.","Verify adult-size range and preferred aquarium footprint.","Species-specific GH, KH, TDS and flow requirements.","Reliable L205-specific captive breeding, fry care and lifespan data.","Current South African import and possession requirements."],
  "sources": [{"label":"ScotCat — Peckoltia sp. L205","url":"https://www.scotcat.com/loricariidae/peckoltia_sp_l205.htm"},{"label":"L-Welse — Peckoltia sp. L205","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/220/cat/all"},{"label":"Welsfans — Peckoltia brevis (LDA78) comparison","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=999"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition, food type and water quality. This is not a verified L205-specific feeding trial.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure juveniles reach the food; no L205-specific juvenile schedule was verified.","Fry feeding frequency: No verified L205 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Offer a varied omnivore diet with quality sinking foods, suitable live/frozen invertebrates and plant matter.","Feeding behaviour and method: Place food on the bottom near sheltered areas and observe actual intake; adjust timing and placement if tankmates intercept it.","Portion sizes: No measured L205-specific ration is available. Start modestly, monitor body condition and remove persistent leftovers.","Feeding access in community aquariums: Use more than one feeding point and ensure peaceful bottom-dwellers are not outcompeted by larger or faster fish.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l206'] = createPlecoResearchDraft({
  "id": "pleco-l206",
  "identification": "Ucayali Tiger Panaque (L206 / LDA26) — specialist catfish references place this fish in *Panaqolus* sp., not *Panaque*. Retain L206 and LDA26 as the same trade allocation; do not confuse it with the separate L226 Iquitos Tiger Pleco or other tiger-patterned Panaque.",
  "adultSizeAndFootprint": "ScotCat reports approximately 8 cm total length, while some broader L-number summaries give around 12 cm. Plan for a small but active wood-eating bottom-dweller and retain the size discrepancy. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Reported from the middle-to-upper Ucayali drainage in Peru. Fine-scale habitat, substrate and current measurements are limited.",
  "waterAndStability": "Specialist guidance commonly gives approximately 25–29°C and pH 6.0–7.5. GH, KH and TDS are not securely established. Maintain stable, clean, well-oxygenated water.",
  "flowOxygenSubstrate": "Provide good filtration and oxygenation, smooth substrate, sheltered retreats and suitable driftwood. Wood is an important part of the feeding environment. It may consume or damage live plants, so do not assume a planted aquascape will remain intact.",
  "socialBehaviour": "Described as peaceful. Male features include broader heads and stronger odontodes, but reliable sex-specific size differences are not established. Provide adequate wood and shelter so individuals are not forced to compete for a single resource.",
  "dietAndHealth": "A wood-eating Panaqolus. Provide suitable driftwood continuously, supplemented with a balanced sinking diet and appropriate vegetable foods. Do not rely on algae wafers alone. Monitor plant damage and body condition.",
  "lifespanGrowthSourcing": "No reliable captive lifespan or growth curve was found. Published adult-size references differ between approximately 8 and 12 cm. Preserve L206/LDA26 provenance and distinguish it from L226. Current South African legal status is unverified.",
  "breeding": "No dependable L206-specific captive spawning, egg, parental-care or fry-rearing protocol was established.",
  "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable with peaceful fish in a mature, well-oxygenated aquarium, provided there is suitable wood, bottom shelter and feeding access. It may damage live plants and should not be treated as a planted-tank-safe algae cleaner."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm accepted genus placement and current taxonomic status.","Resolve 8 cm versus approximately 12 cm adult-size reports.","Verify exact wood and supplementary dietary requirements.","Species-specific water chemistry, lifespan and captive breeding details.","Current South African import and possession requirements."],
  "sources": [{"label":"ScotCat — Panaqolus sp. L206","url":"https://www.scotcat.com/loricariidae/panaqolus_sp_l206.htm"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"Aquarist Atlas — L-number pleco reference","url":"https://www.aquaristatlas.com/plecos/l-numbers/"}],
  "feedingNotes": ["Adult feeding frequency: Keep suitable driftwood available continuously and offer a supplementary feeding daily as a practical starting schedule; adjust to condition and water quality. This is not a verified L206-specific feeding trial.","Juvenile feeding frequency: Maintain continuous access to suitable wood and provide small supplementary meals daily while growing; no L206-specific juvenile schedule was verified.","Fry feeding frequency: No verified L206 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Suitable driftwood and associated biofilm are important; supplement with a balanced sinking diet and appropriate vegetable foods.","Feeding behaviour and method: Provide several accessible wood surfaces and place supplementary foods where the fish can reach them without competition.","Portion sizes: No measured L206-specific supplementary ration is available. Adjust to body condition, wood use, leftovers and water quality.","Feeding access in community aquariums: Ensure each fish has access to wood and sinking foods; use multiple feeding points where other bottom-dwellers compete.","Leftover food and removal: Remove uneaten prepared foods promptly and siphon waste from beneath wood and shelters.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or failure to use available wood and foods.","Signs of overfeeding: Persistent prepared-food leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l208'] = createPlecoResearchDraft({
  "id": "pleco-l208",
  "identification": "Ancistrini Pleco (L208) — the code is consistently associated in specialist accounts with *Ancistomus* sp. L208 from Rondônia, Brazil, although some broad L-number lists retain the higher-level Ancistrini label. Keep the catalogue's common name and L208 code; use *Ancistomus* sp. as the best-supported provisional genus, not a species binomial.",
  "adultSizeAndFootprint": "Specialist records report around 15–20 cm total length; a successful breeder's group reached just over 15 cm. Provide a long aquarium with a substantial cave footprint; a documented breeding setup used 120 × 40 cm floor dimensions, but this is not a universal minimum. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Collected from the Rio Jaciparaná, a whitewater tributary of the Rio Madeira near Porto Velho in Rondônia, Brazil. A field account recorded approximately 28°C, pH 6.9 and very low conductivity at the collection site.",
  "waterAndStability": "A documented breeding group was maintained around 28°C and pH 6.9, with very low GH/KH and low conductivity. This is one successful breeder's setup, not a proven full tolerance range. Maintain stable, clean, well-oxygenated water; avoid abrupt chemistry changes.",
  "flowOxygenSubstrate": "Provide good filtration and supplemental aeration, smooth fine gravel or sand, several long close-fitting caves and wood retreats. A dedicated breeding setup used five caves around 18 cm long. Keep shelters separated and water quality high.",
  "socialBehaviour": "A specialist breeder maintained a small group of two males and one female and obtained captive offspring. This demonstrates that group maintenance can work with sufficient space and caves, but does not establish universal group ratios. Monitor male competition and cave ownership.",
  "dietAndHealth": "A documented captive group accepted complete catfish foods and sinking tablets, with frozen foods offered periodically; the keeper reported that vegetables were refused. Provide a balanced complete diet and observe acceptance rather than assuming all Ancistomus are strongly herbivorous.",
  "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. Imports are uncommon and provenance matters. The L208 image-label history has been confused with L207 in older material, so confirm the actual L208 identity and locality. Current South African legal status is unverified.",
  "breeding": "Captive breeding has been reported. A group of two males and one female spawned within months in a cave-based setup. The available account provides a successful setup and water conditions but does not establish a repeatable clutch size, incubation period or fry first-food schedule.",
  "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable with peaceful fish in a mature, well-filtered aquarium with adequate floor area and multiple caves. Breeding groups need shelter separation; avoid aggressive or highly competitive bottom-dwellers."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm whether all L208 trade fish belong to the Rio Jaciparaná population.","Verify adult maximum size and long-term growth.","Establish a species-specific water tolerance range beyond one successful breeding setup.","Document egg number, incubation, parental care duration and fry first foods.","Current South African import and possession requirements."],
  "sources": [{"label":"Welsfans — Ancistomus sp. L208 breeding account","url":"https://www.suedamerikafans.de/en/ancistomus-sp-l208/"},{"label":"Catfish Study Group — L208 spawning account","url":"https://www.catfishstudygroup.org/pdf/journal/2016_1.pdf#page=13"},{"label":"L-Welse — Ancistomus sp. L208","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/223/cat/35"},{"label":"ScotCat — Loricariidae Ident-A-Cat","url":"https://www.scotcat.com/help/ident_a_cat/loricariidae.htm"}],
  "feedingNotes": ["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting schedule; adjust to body condition and water quality. This is not a verified L208-specific feeding trial.","Juvenile feeding frequency: Provide small daily meals suitable for growth and observe actual acceptance; no L208-specific juvenile schedule was verified.","Fry feeding frequency: No verified L208 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: A documented captive group accepted complete catfish foods, sinking tablets and periodic frozen foods; vegetable acceptance was not observed in that account. Offer a balanced diet and monitor acceptance.","Feeding behaviour and method: Place sinking foods near cave exits after lights dim if needed and observe that each fish emerges and feeds.","Portion sizes: No measured L208-specific ration is available. Start modestly, monitor consumption and body condition, and remove uneaten food.","Feeding access in community aquariums: Use multiple feeding locations so cave-holding fish and subordinate individuals can feed without conflict.","Leftover food and removal: Remove uneaten frozen and prepared foods promptly and clean waste from caves and substrate.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to emerge for food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l209'] = createPlecoResearchDraft({
  "id": "pleco-l209",
  "identification": "Peckoltia Pleco (L209) — retain *Peckoltia* sp. L209 as the identity; no confirmed species-level binomial was established. It is a Rondônia/Madeira-region trade form and should not be confused with L205 or the L211/L295 allocation.",
  "adultSizeAndFootprint": "Specialist sources report approximately 13–14 cm total length, with older summaries giving 10–12 cm. An 80 cm aquarium baseline is listed by one specialist database; a longer footprint is preferable for a mature fish or group. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Reported from Rondônia, Brazil, in the Rio Madeira basin. Some older sources identify the origin more broadly as Rondônia, while later specialist accounts point to the Madeira system. Fine-scale habitat data remain limited.",
  "waterAndStability": "Published guidance commonly gives approximately 25–29°C and pH 6.0–8.0; older specialist references give a narrower pH range. GH, KH and TDS are not established. Maintain stable, clean, well-oxygenated water.",
  "flowOxygenSubstrate": "Provide good filtration and oxygenation, smooth substrate, wood and multiple caves. Keep sheltered bottom areas accessible for feeding and maintenance. Exact flow and substrate preferences are not fully documented.",
  "socialBehaviour": "Specialist databases describe it as peaceful and report that small groups can be maintained; individual keeping is also possible. Provide several caves and separated feeding points, and monitor mature males around shelters.",
  "dietAndHealth": "Omnivorous. Offer quality sinking foods with suitable frozen/live invertebrates and plant matter. It is not a specialist wood-eater; provide wood as habitat rather than treating it as the whole diet. Observe actual intake and body condition.",
  "lifespanGrowthSourcing": "No dependable captive lifespan or growth curve was found. Captive breeding has been reported, and the L209 trade identity is associated with the Madeira/Rondônia region. Verify provenance because similar Peckoltia are easily mixed in trade. Current South African legal status is unverified.",
  "breeding": "Captive breeding has been reported in specialist accounts. Peckoltia are cave-spawning catfish, but a verified L209 clutch size, incubation duration and fry first-food schedule were not established in the sources reviewed.",
  "communitySuitability": {"verdict":"Conditional","reason":"Potentially suitable with peaceful community fish and compatible bottom-dwellers in a mature aquarium with enough caves and feeding access. Avoid aggressive tankmates and excessive competition for the bottom."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Confirm fine-scale locality within the Rio Madeira basin and whether all trade fish represent one population.","Verify adult-size range and long-term growth.","Species-specific GH, KH, TDS and flow requirements.","Reliable captive breeding details, incubation, fry care and lifespan.","Current South African import and possession requirements."],
  "sources": [{"label":"ScotCat — Peckoltia sp. L209","url":"https://www.scotcat.com/loricariidae/peckoltia_sp_l209.htm"},{"label":"Welsfans — Peckoltia sp. L209","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=300"},{"label":"Aquarium Glaser — Peckoltia sp. Red Tiger L209","url":"https://www.aquariumglaser.de/en/10-catfishes/10b-catfishes-suckermouths-plecos-and-l-numbers/peckoltia-sp-red-tiger-l209-2/"}],
  "feedingNotes": ["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition, food type and water quality. This is not a verified L209-specific feeding trial.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and confirm juveniles reach the food; no L209-specific juvenile schedule was verified.","Fry feeding frequency: No verified L209 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: Provide a varied omnivore diet with quality sinking foods, suitable frozen/live invertebrates and plant matter.","Feeding behaviour and method: Place sinking foods near caves and sheltered bottom areas; observe actual intake and adjust placement where tankmates compete.","Portion sizes: No measured L209-specific ration is available. Start modestly, monitor body condition and remove persistent leftovers.","Feeding access in community aquariums: Provide multiple feeding points and ensure group members and subordinate fish are not excluded by cave holders.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l210'] = createPlecoResearchDraft({
  "id": "pleco-l210",
  "identification": "Ancistrini Pleco (L210) — retain L210 as an undescribed Ancistrini trade form. Some specialist identification resources place L210 in *Ancistomus*, while L-number databases retain Ancistrini sp.; no confirmed species-level name is justified. Do not merge it with L208 merely because some sources place both in Ancistomus.",
  "adultSizeAndFootprint": "Older L-number summaries report approximately 15 cm total length, but a reliable measured adult range and tank footprint were not established. Plan conservatively for a medium-sized bottom-dweller with ample floor space and filtration. No reliable sex-specific size difference is established.",
  "originAndHabitat": "Older L-number references associate L210 with Rondônia, Brazil. Fine-scale river locality and habitat descriptions are scarce, and some older trade records may have mixed L208 and L210 imagery or labels.",
  "waterAndStability": "No dependable L210-specific temperature, pH, GH, KH or TDS range was established in the sources reviewed. Do not copy the L208 breeding values or generic Ancistomus ranges as confirmed L210 requirements. Maintain stable, clean, well-oxygenated water.",
  "flowOxygenSubstrate": "Species-specific habitat details are lacking. Provide strong biological filtration, good oxygenation, smooth substrate, secure caves and shaded retreats as a cautious loricariid setup; adjust current and décor when better locality evidence becomes available.",
  "socialBehaviour": "Reliable L210-specific social and territorial observations are lacking. Do not assume the small-group guidance reported for L197 or L209 applies to L210. Start with adequate shelter separation and monitor interactions.",
  "dietAndHealth": "A species-specific diet was not verified. Offer a varied complete sinking omnivore diet appropriate for an undescribed Ancistrini and observe actual food acceptance; do not assume it is a wood specialist or algae-only grazer.",
  "lifespanGrowthSourcing": "No reliable L210-specific captive lifespan, growth curve or detailed captive history was found. Preserve the code and request clear photographs and locality provenance; verify that stock is not mislabelled L208. Current South African legal status is unverified.",
  "breeding": "No dependable L210-specific captive spawning, egg, parental-care or fry-rearing protocol was found.",
  "communitySuitability": {"verdict":"Not assessed","reason":"There is insufficient L210-specific evidence about adult size, behaviour and environmental needs to give a responsible community-suitability verdict. Do not treat this as approval for stocking."},
  "southAfricaLegal": "Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved": ["Resolve Ancistrini sp. versus *Ancistomus* sp. placement using reliable diagnostic evidence.","Confirm whether L210 trade labels and photographs have been confused with L208.","Verify adult size, natural range and habitat.","Establish water parameters, diet, social behaviour, lifespan and captive breeding.","Current South African import and possession requirements."],
  "sources": [{"label":"ScotCat — Ancistomus sp. L210","url":"https://www.scotcat.com/loricariidae/ancistomus_sp_l210_1.htm"},{"label":"ScotCat — Loricariidae Ident-A-Cat","url":"https://www.scotcat.com/help/ident_a_cat/loricariidae.htm"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes": ["Adult feeding frequency: No L210-specific feeding schedule was found; one deliberate daily feeding is a cautious practical starting point only, to be adjusted to body condition and water quality.","Juvenile feeding frequency: No L210-specific juvenile schedule was found; provide small, reliable meals appropriate to growth and confirm actual intake.","Fry feeding frequency: No verified L210 fry feeding schedule or first-food protocol was found; do not invent one.","Suitable food types: No L210-specific diet was verified. Offer a varied complete sinking omnivore staple appropriate to loricariid catfish and observe acceptance; do not assume wood dependence or herbivory.","Feeding behaviour and method: Place food near sheltered bottom areas and observe actual feeding; adapt placement once the fish's behaviour is established.","Portion sizes: No measured L210-specific ration is available. Start modestly, observe body condition and remove persistent leftovers.","Feeding access in community aquariums: Until behaviour is better established, provide more than one feeding point and ensure the fish is not excluded by tankmates.","Leftover food and removal: Remove uneaten prepared foods promptly and siphon trapped waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});


for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_02)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_03)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_04)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_05)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_06)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_07)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_08)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_09)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

for (const [id, draft] of Object.entries(BRACKISH_FISH_RESEARCH_BATCH_10)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}

export const FISH_RESEARCH_BATCH_001_IDS = [
  'nimbochromis-venustus','toxotes-jaculatrix','toxotes-microlepis','toxotes-chatareus',
  'enteromius-fasciolatus','dawkinsia-assimilis','amatolacypris-trevelyani','puntius-titteya',
  'desmopuntius-endecanalis','eirmotus-octozona','dawkinsia-filamentosa','desmopuntius-pentazona',
  'haludaria-fasciata','enteromius-unitaeniatus','puntigrus-tetrazona','betta-splendens',
  'herotilapia-multispinosa','anomalochromis-thomasi','apistogramma-agassizii','pterophyllum-altum'
];


// Pleco research batch L211–L290 — 28 December 2026.
// Ten existing canonical records researched; L/LDA aliases remain on their existing catalogue identities.
FISH_RESEARCH_PROFILES['pleco-l211'] = createPlecoResearchDraft({
  "id":"pleco-l211",
  "identification":"Rondônia Tiger Peckoltia — *Peckoltia* sp. L211, with L295 retained as the same established trade allocation. Specialist references differ on the precise collection locality: L211 is associated with the Rio Jaci-Paraná, while the L295 account associates fish with the Rio Aripuanã. Preserve both locality reports as provenance uncertainty; do not treat them as two species or silently choose one locality.",
  "adultSizeAndFootprint":"Published adult estimates range from about 10–12 cm to approximately 14 cm total length. Plan for a medium-sized bottom-dweller with a broad footprint; specialist listings give 80 cm as a minimum starting length for a pair, with more space for a group. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Trade references associate L211 with the Rio Jaci-Paraná in Rondônia and L295 with the Rio Aripuanã in Amazonas, both within the Madeira drainage. The exact relationship between these locality records is not fully resolved. White-water/rubble habitat is reported for L295; avoid presenting one microhabitat as confirmed for every fish sold under the merged code.",
  "waterAndStability":"Published guidance commonly gives 25–29°C and pH approximately 5.5–8.0, with some sources narrower. GH, KH and TDS are not reliably established. Maintain stable, clean, well-oxygenated water rather than chasing a single number.",
  "flowOxygenSubstrate":"Provide strong biological filtration, good oxygenation, smooth gravel or sand, wood and multiple caves. Separate shelters and visual barriers help reduce competition around retreats. Exact flow preference is not sufficiently documented.",
  "socialBehaviour":"Generally described as peaceful but potentially territorial around shelters. Individual keeping is possible; small groups are reported, provided the aquarium has enough floor area, caves and feeding points. Monitor mature males and avoid forcing several fish into one refuge.",
  "dietAndHealth":"Omnivorous. Offer a varied sinking diet with quality prepared foods, suitable frozen/live invertebrates and plant matter. Do not assume it is a specialist wood-eater or algae-only grazer. Observe actual intake and maintain good waste removal.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Verify the L-number and collection/breeder provenance because L211 and L295 source records give different localities. Current South African import, possession and invasive-species status is unverified.",
  "breeding":"Peckoltia are generally cave-spawning loricariids with male egg guarding, but no dependable L211/L295-specific clutch size, incubation period or fry-rearing protocol was verified. A specialist database records breeding as unknown/uncertain; do not present genus-level expectations as a confirmed L211 breeding result.",
  "communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable with peaceful midwater fish in a mature, well-filtered aquarium with enough floor space and separate caves. Bottom-dwelling competitors may be challenged for shelters and food; breeding success would increase risks to eggs and fry of small tankmates."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve the Rio Jaci-Paraná versus Rio Aripuanã locality difference between L211 and L295 source accounts.","Confirm adult maximum size and preferred aquarium footprint.","Verify species-specific GH, KH, TDS and flow requirements.","Establish L211-specific spawning, egg, incubation and fry-care details.","Confirm captive lifespan and current South African legal status."],
  "sources":[{"label":"Welsfans — Peckoltia sp. L211","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=302"},{"label":"Welsfans — Peckoltia sp. L295","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=386"},{"label":"L-Welse — Peckoltia sp. L295 / L211","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/310/cat/2"},{"label":"Welse.net — L-number list 201–300","url":"https://www.welse.net/seiten/l_nummern_liste201bis300.htm"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting point; adjust to body condition and water quality. No L211-specific feeding trial was found.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and confirm juveniles reach the food; no L211-specific schedule was verified.","Fry feeding frequency: No verified L211 fry schedule or first-food protocol was found; do not invent one.","Suitable food types: Use a varied omnivore diet with quality sinking foods, suitable frozen/live invertebrates and plant matter.","Feeding behaviour and method: Place sinking foods near sheltered bottom areas and observe actual intake; vary feeding points if cave holders dominate.","Portion sizes: No measured L211-specific ration is available. Start modestly, monitor body condition and remove persistent leftovers.","Feeding access in community aquariums: Use multiple feeding points and ensure subordinate fish are not excluded by cave holders or faster tankmates.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l213'] = createPlecoResearchDraft({
  "id":"pleco-l213",
  "identification":"Tapajós Ancistrus — *Ancistrus* sp. L213; L370 is an established equivalent code and remains a searchable alias. The fish is a small white-spotted bristlenose from Pimental on the Rio Tapajós, Pará, Brazil. Mature males develop prominent snout tentacles; females may show a smaller tentacle fringe.",
  "adultSizeAndFootprint":"Published estimates are approximately 9–12 cm total length. A 60 cm aquarium is listed for a pair; use a larger footprint, around 80 cm or more, for a group and provide separated territories. No reliable male/female body-size difference is established.",
  "originAndHabitat":"Reported from Pimental on the Rio Tapajós in Pará, Brazil. Fine-scale microhabitat information is limited. Provide stable freshwater conditions and sheltered bottom areas; do not infer exact wild chemistry from the river name alone.",
  "waterAndStability":"Published aquarium guidance commonly gives 26–30°C and pH about 5.0–7.5; GH reports are broad and conductivity under 450 µS/cm is reported by a specialist bristlenose reference. KH and TDS targets are not established. Avoid abrupt chemistry changes.",
  "flowOxygenSubstrate":"Use effective biological filtration, good oxygenation, sand or fine gravel, wood, caves and visual barriers. Create distinct territories with roots or slate, particularly when keeping more than one adult.",
  "socialBehaviour":"Usually described as peaceful and suitable for a community aquarium. Mature males may compete for caves. A pair can be kept in a modest footprint; groups need more space and several shelters and feeding points.",
  "dietAndHealth":"Omnivorous with a strong plant-food component. Offer quality sinking vegetable tablets, vegetables such as courgette, and suitable supplementary animal foods. Do not rely on algae in the aquarium as the sole diet.",
  "lifespanGrowthSourcing":"No dependable species-specific captive lifespan or growth curve was found. Confirm the L213/L370 identity because other small Ancistrus can be confused in trade. Current South African legal status is unverified.",
  "breeding":"Cave-spawning. The female deposits a cluster of eggs in a male-selected and cleaned cave; the male guards the eggs. A specialist account reports fry remain attached in the cave while using the yolk sac for roughly 4–7 days, after which small foods such as infusoria, vegetable matter, brine-shrimp nauplii or microworms are reported. Treat this as a published husbandry account, not a guaranteed timetable.",
  "communitySuitability":{"verdict":"Yes","reason":"Generally suitable with peaceful community fish when the aquarium has stable water, good filtration and adequate bottom space. Protect breeding caves and remember that fry may be eaten by tankmates unless given secure cover or raised separately."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm a reliable captive lifespan and growth curve.","Species-specific KH and TDS requirements.","Verify whether reported fry timing and first foods are consistent across captive spawns.","Determine practical group-size limits for adult males.","Current South African import and possession requirements."],
  "sources":[{"label":"ScotCat — Ancistrus sp. L213 / L370","url":"https://www.scotcat.com/loricariidae/ancistrus_sp_l213.htm"},{"label":"L-Welse — Ancistrus sp. L213","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/228"},{"label":"Ancistrus.at — Ancistrus sp. L213","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l213/"},{"label":"Welse.net — L-number list 201–300","url":"https://www.welse.net/seiten/l_nummern_liste201bis300.htm"}],
  "feedingNotes":["Adult feeding frequency: Offer a measured daily feeding as a practical starting point; adjust to body condition and water quality.","Juvenile feeding frequency: Offer small daily meals appropriate to growth and ensure young fish can reach the food.","Fry feeding frequency: After the yolk sac is absorbed, provide very small suitable foods several times daily as a cautious rearing practice; the exact L213-specific schedule is not established.","Suitable food types: Use quality vegetable sinking tablets, blanched vegetables and modest supplementary animal foods.","Feeding behaviour and method: Feed on the bottom near wood and shelters; observe that each fish reaches the food rather than assuming algae is sufficient.","Portion sizes: No measured L213-specific ration is available. Start modestly and adjust to body condition and leftovers.","Feeding access in community aquariums: Provide more than one feeding point and ensure subordinate Ancistrus can feed without leaving shelter.","Leftover food and removal: Remove uneaten vegetables and prepared foods before they decompose; siphon waste from caves and wood.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l218'] = createPlecoResearchDraft({
  "id":"pleco-l218",
  "identification":"Trombetas Rapids Peckoltia — *Peckoltia kahxi* Dopazo, Araújo, Akama & Wosiacki, 2026. L218 and L247 are the same described species and remain aliases on one canonical record. The description is based on morphological and molecular evidence from the Rio Trombetas basin; retain the newly described binomial in profile details, not as the public catalogue heading.",
  "adultSizeAndFootprint":"Published size is approximately 12 cm total length, with earlier trade accounts giving 12–15 cm. Older specialist husbandry guidance recommends at least a 100 cm aquarium for a pair or small group. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Described from the Rio Trombetas basin in Pará, Brazil, including the Cachoeira Porteira region and rapids/waterfalls of the Mapuera and Trombetas river system. The description records a mottled body without sharply defined head spots, a partly naked abdomen with lateral plate clusters, and four body saddles.",
  "waterAndStability":"Published aquarium recommendations are approximately 25–30°C and pH 5.5–7.5 in older care accounts; the 2026 species factsheet gives 26–30°C and pH 6.0–7.2. Use stable, clean, well-oxygenated water. GH, KH and TDS are not established as species-specific targets.",
  "flowOxygenSubstrate":"The natural range includes rapids and waterfalls, but the species has been reported across both quieter and strongly flowing parts of the Trombetas system. Provide strong filtration and good oxygenation with rockwork, caves and shaded retreats; avoid assuming every captive fish requires extreme current.",
  "socialBehaviour":"Older captive reports describe a calm, compatible species that can be maintained in groups and is not notably aggressive toward other catfish or open-water fish. Provide enough caves and feeding points; individual behaviour can vary.",
  "dietAndHealth":"Omnivorous. Offer quality sinking foods, frozen/live invertebrates and vegetable foods. Do not rely on a single food type. Maintain clean water because uneaten frozen foods and waste can collect around caves.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Verify the species using the 2026 diagnostic description rather than relying only on the old L-number or trade pattern. The species is not evaluated by IUCN in the reviewed factsheet. Current South African legal status is unverified.",
  "breeding":"Captive breeding was reported before the formal species description. A breeder account reports a large first clutch of about 200 eggs around 4.5 mm in diameter, with fry raised on Artemia and prepared tablets. This is one documented breeding account, not a normal clutch expectation; a reliable incubation duration and standard fry schedule remain unverified.",
  "communitySuitability":{"verdict":"Yes","reason":"Generally suitable with peaceful community fish and compatible bottom-dwellers in a mature, well-oxygenated aquarium with caves and feeding access. During breeding, protect eggs and fry from other fish and avoid cave competition."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm adult maximum size and long-term growth.","Species-specific GH, KH and TDS preferences.","Verify the range of flow conditions tolerated in captive aquariums.","Confirm repeatability of the single reported clutch size and fry-rearing account.","Current South African import and possession requirements."],
  "sources":[{"label":"ScotCat — *Peckoltia kahxi*","url":"https://www.scotcat.com/loricariidae/peckoltia_kahxi.htm"},{"label":"Neotropical Ichthyology — *Peckoltia kahxi* species description (2026)","url":"https://www.ni.bio.br/content/v24n3/1982-0224-2026-0053/1982-0224-ni-24-03-e260053.pdf"},{"label":"L-Welse — Peckoltia sp. L218 / L247","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/233"},{"label":"Welse.net — L-number list 201–300","url":"https://www.welse.net/seiten/l_nummern_liste201bis300.htm"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition and water quality.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure juveniles reach the food.","Fry feeding frequency: No validated L218-specific frequency is established; the reported breeder used Artemia and prepared tablets after the yolk-sac stage, with portions adjusted to fry size.","Suitable food types: Provide quality sinking omnivore foods, frozen/live invertebrates and vegetable matter.","Feeding behaviour and method: Place food near caves and sheltered bottom areas; observe actual intake, particularly in groups.","Portion sizes: No measured species-specific ration is available. Start modestly, monitor condition and remove persistent leftovers.","Feeding access in community aquariums: Use several feeding points so subordinate fish can feed without competing with cave holders.","Leftover food and removal: Remove uneaten frozen and prepared foods promptly and siphon waste from rockwork and caves.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l221'] = createPlecoResearchDraft({
  "id":"pleco-l221",
  "identification":"Paru Flathead Pleco — *Guyanancistrus* sp. L221, with L223 as the same established trade identity. Older references used *Pseudancistrus*; specialist sources now place the form in *Guyanancistrus*. It is associated with the Rio Paru in Pará, Brazil. Do not confuse it with the distinct L220 Pseudancistrus.",
  "adultSizeAndFootprint":"Approximately 15 cm total length is reported. Specialist aquarium references range from 100 to 120 cm minimum tank length; use the larger footprint for a group and provide a broad bottom area. No reliable sex-specific size difference is established.",
  "originAndHabitat":"Reported from the Rio Paru, Pará, Brazil, in clear-water habitat. The species is rarely imported, and detailed microhabitat observations are limited. Provide clean, well-oxygenated water and rocky shelters without inventing a precise wild chemistry target.",
  "waterAndStability":"Published guidance gives approximately 25–29°C and pH 5.5–7.5. GH, KH and TDS are not established. Maintain stable water and strong biological filtration.",
  "flowOxygenSubstrate":"Use smooth sand or fine gravel with stable rockwork, wood and caves. Provide good water movement and oxygenation, while ensuring calm sheltered resting areas and several separated retreats.",
  "socialBehaviour":"Described as relatively calm and compatible, but capable of holding its ground. Small groups are reported as possible; individual keeping is also possible. Provide ample floor space and shelters to limit competition.",
  "dietAndHealth":"Primarily herbivorous/vegetarian in specialist database summaries. Offer vegetable matter, biofilm and suitable plant-based sinking foods. A varied complete diet is preferable to relying on algae alone; monitor body condition and waste.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. The species is uncommon in trade, so confirm the L221/L223 identity and Rio Paru provenance. Current South African legal status is unverified.",
  "breeding":"No verified captive breeding protocol or species-specific clutch data was located. Specialist accounts infer cave-spawning from related Guyanancistrus, but this remains an inference rather than a confirmed L221/L223 breeding record.",
  "communitySuitability":{"verdict":"Conditional","reason":"Potentially suitable with peaceful fish sharing similar clean, well-oxygenated freshwater conditions. Its adult size, bottom-space needs and rarity make it a poor choice for small community tanks; monitor competition with other bottom-dwellers."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm adult size and minimum footprint from captive records.","Verify species-specific flow, GH, KH and TDS preferences.","Establish detailed natural diet and captive nutritional balance.","Obtain confirmed L221/L223 breeding observations and fry-care details.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Guyanancistrus sp. L221","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=312"},{"label":"Welsfans — Guyanancistrus sp. L223","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=314"},{"label":"L-Welse — Guyanancistrus sp. L223 / L221","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/238"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting point and adjust to body condition; no L221-specific trial was found.","Juvenile feeding frequency: Provide small daily meals suitable for growth and ensure juveniles can reach the food.","Fry feeding frequency: No verified L221/L223 fry schedule or first-food protocol was found.","Suitable food types: Prioritise plant-based sinking foods, vegetables and suitable biofilm foods; do not assume algae alone is sufficient.","Feeding behaviour and method: Feed on the bottom near sheltered rockwork and observe intake, especially if kept in a group.","Portion sizes: No measured L221-specific ration is available. Start modestly and adjust to condition and leftovers.","Feeding access in community aquariums: Provide multiple feeding stations and prevent faster bottom-dwellers from monopolising plant foods.","Leftover food and removal: Remove uneaten vegetables and prepared foods before decomposition; siphon waste from rockwork.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l224'] = createPlecoResearchDraft({
  "id":"pleco-l224",
  "identification":"Cuiabá Hypostomus — *Hypostomus* sp. L224, an incompletely resolved trade form associated with the Cuiabá region/basin of Mato Grosso, Brazil. Keep the code-based identification; do not assign a species name from appearance alone. It is distinct from L233, now described as *Hypostomus fuscomaculatus*, and is not its juvenile form.",
  "adultSizeAndFootprint":"Specialist L-number references report a fish exceeding 30 cm total length and recommend an aquarium around 150 cm long. Treat this as a conservative starting point because reliable measured adult series are lacking. No sex-specific body-size difference is established.",
  "originAndHabitat":"Older L-number accounts associate L224 with the Rio Cuiabá basin in Mato Grosso, while later specialist databases say the exact origin is uncertain and list Goiás-region records. Preserve this locality conflict rather than presenting a precise collection site as settled. Clear-water habitat is reported in one database.",
  "waterAndStability":"Published guidance is broad, approximately pH 5.5–7.5; a dependable L224-specific temperature, GH, KH or TDS range was not established. Maintain stable, clean, well-oxygenated freshwater and avoid copying L233 values as if they were confirmed for L224.",
  "flowOxygenSubstrate":"Provide a large footprint, strong biological filtration, good oxygenation, stable hardscape and sheltered areas. Smooth sand or gravel and sturdy caves/wood are reasonable husbandry provisions, but exact L224 microhabitat preferences remain unverified.",
  "socialBehaviour":"Specialist sources suggest individual keeping or small groups may be possible. Detailed L224-specific behaviour and aggression observations are scarce; provide generous floor space and separate retreats and monitor conspecific interactions.",
  "dietAndHealth":"Reported as omnivorous at genus/trade-reference level. Offer a varied complete sinking diet with vegetable matter and suitable animal foods. Large Hypostomus can produce substantial waste; maintain robust filtration and avoid overfeeding.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Confirm the identity and provenance because L224 has historically been confused with L233 and other Cuiabá Hypostomus. Current South African legal status is unverified.",
  "breeding":"No reliable L224-specific captive spawning, egg, parental-care or fry-rearing report was found. Do not infer breeding details from L233 or from the genus alone.",
  "communitySuitability":{"verdict":"Not assessed","reason":"There is insufficient L224-specific evidence about identity, adult requirements and temperament to approve routine community stocking. Its reported large adult size and uncertain taxonomy require specialist planning."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve the precise taxonomic identity and collection locality of L224.","Verify the adult size and recommended footprint with measured specimens.","Establish temperature, GH, KH, TDS, flow and diet requirements.","Obtain reliable social and captive breeding observations.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Hypostomus sp. L224","url":"https://www.suedamerikafans.de/pt-br/wels-datenbank/welsart/?art=315"},{"label":"Welse.net — L-number list 201–300","url":"https://www.welse.net/seiten/l_nummern_liste201bis300.htm"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"},{"label":"Neotropical Ichthyology — dark-saddled Hypostomus from Rio Cuiabá (2010)","url":"https://www.scielo.br/j/ni/a/jgvrs355wrWH8kCRTbsqGkG/"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a cautious starting point; adjust to body condition, adult size and water quality.","Juvenile feeding frequency: Provide small daily meals appropriate to growth; no L224-specific juvenile schedule was verified.","Fry feeding frequency: No verified L224 fry feeding schedule or first-food protocol was found.","Suitable food types: Offer a varied omnivore diet with complete sinking foods, vegetable matter and suitable animal foods; exact proportions are unknown.","Feeding behaviour and method: Distribute food across the bottom and observe actual intake; do not assume algae or biofilm alone meets needs.","Portion sizes: No measured L224-specific ration is available. Start modestly and monitor body condition and water quality.","Feeding access in community aquariums: Use several feeding points and ensure the large bottom-dweller is not outcompeted or monopolising food.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and siphon waste from the large aquarium footprint.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l233'] = createPlecoResearchDraft({
  "id":"pleco-l233",
  "identification":"Large-spotted Hypostomus — *Hypostomus fuscomaculatus* Zawadzki & da Silva, 2022. L233 and LDA009/LDA09 are the established identifiers for this described species. Its large, widely spaced dark blotches are diagnostic in life. It was historically confused with L224, but the 2022 species description and later specialist records confirm they are not the same fish.",
  "adultSizeAndFootprint":"Approximately 30 cm total length is reported. Specialist care guidance recommends a large, well-filtered aquarium around 180 cm or longer. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Native to the upper Rio Paraguay basin in Mato Grosso, Brazil. The type locality is the Rio Salobra, Rio Paraguay basin, municipality of Nobres. The species has also been recorded in the Cuiabá and Manso systems. It is not the same as the separate L224 form.",
  "waterAndStability":"Published care references give approximately 20–28°C and pH 6.0–8.0. These are broad reported tolerances, not a reason to make abrupt changes. GH, KH and TDS are not established as species-specific aquarium targets.",
  "flowOxygenSubstrate":"Use a large, open-bottom footprint with strong biological filtration and regular maintenance. Provide robust shelters and stable hardscape. Hypostomus can produce considerable waste, so filtration and oxygenation are essential.",
  "socialBehaviour":"Species-specific social observations are limited. Do not assume it is peaceful with every bottom-dweller; provide ample floor space and shelters and monitor adult territorial interactions.",
  "dietAndHealth":"Omnivorous, with reported acceptance of green/vegetable foods, prepared tablets and frozen foods. Offer a varied complete sinking diet and remove leftovers promptly. Maintain high water quality because large Hypostomus are messy eaters.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. The species was formally described in 2022 from fish previously traded as L233. IUCN status was listed as Not Evaluated in the reviewed species account. Current South African legal status is unverified.",
  "breeding":"No dependable species-specific aquarium breeding, clutch size, incubation or fry-rearing protocol was established in the sources reviewed.",
  "communitySuitability":{"verdict":"Conditional","reason":"Only consider with robust, peaceful tankmates in a very large, mature, heavily filtered aquarium. Adult size and waste production make it unsuitable for small community tanks; breeding or territorial bottom-dwellers increase risks."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Verify maximum adult size and growth rate in captivity.","Establish species-specific GH, KH, TDS and flow preferences.","Document social behaviour and captive breeding.","Confirm current conservation assessment and South African legal status."],
  "sources":[{"label":"Neotropical Ichthyology — *Hypostomus fuscomaculatus* (2022)","url":"https://www.pfeil-verlag.de/wp-content/uploads/2022/04/IEF-1176-www.pdf"},{"label":"ScotCat — *Hypostomus fuscomaculatus*","url":"https://www.scotcat.com/loricariidae/hypostomus_fuscomaculatus.htm"},{"label":"Welsfans — *Hypostomus fuscomaculatus* L233 / LDA09","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=324"},{"label":"Welse.net — L-number list 201–300","url":"https://www.welse.net/seiten/l_nummern_liste201bis300.htm"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting point and adjust to body condition and water quality.","Juvenile feeding frequency: Provide small daily meals appropriate to growth; no species-specific juvenile schedule was verified.","Fry feeding frequency: No verified L233 fry schedule or first-food protocol was found.","Suitable food types: Use varied omnivore foods including vegetable matter, complete sinking tablets and suitable frozen foods.","Feeding behaviour and method: Place sinking foods across the bottom and observe intake; large tankmates can monopolise food.","Portion sizes: No measured L233-specific ration is available. Start modestly, monitor body condition and remove leftovers.","Feeding access in community aquariums: Provide multiple feeding stations and ensure the fish has access without excluding smaller bottom-dwellers.","Leftover food and removal: Remove uneaten frozen and prepared foods promptly and siphon waste; maintain strong filtration.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l240'] = createPlecoResearchDraft({
  "id":"pleco-l240",
  "identification":"Orinoco Vampire Pleco — *Leporacanthicus cf. galaxias* L240/L241, retained as one canonical trade-form profile with both codes searchable. Specialist sources describe similar forms from the upper Orinoco; L240 and L241 show reported differences in body profile, spot size and fin margins, but sources differ on whether these are separate forms or variation within one species. Do not assign a formal binomial.",
  "adultSizeAndFootprint":"L240 is commonly reported around 25 cm total length, while L241 sources report up to approximately 30 cm. Plan for a large adult and an aquarium at least 150 cm long with a broad base. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Associated with the upper Rio Orinoco/Ventuari region of Venezuela. Reported habitat includes rapids and fast-flowing streams with rock crevices and driftwood. Strong current and high dissolved oxygen are important features of the natural environment.",
  "waterAndStability":"Published ranges are approximately 25–29°C and pH 6.0–7.5, with slight source variation. GH, KH and TDS are not established. Maintain stable, clean, well-oxygenated water and avoid abrupt chemistry changes.",
  "flowOxygenSubstrate":"Provide powerful filtration, high oxygenation, substantial water movement, smooth rocks, driftwood and multiple secure retreats. Use visual barriers and separate caves if keeping more than one large individual.",
  "socialBehaviour":"Can be highly territorial, especially toward males of the same species or genus. Dominance disputes may cause fin, eye and skin injuries. A large footprint, separate shelters and careful observation are essential.",
  "dietAndHealth":"Carnivorous/invertebrate-feeding tendency. Offer suitable frozen or fresh crustaceans, shrimp, mussel, snail and other invertebrate foods, alongside complete sinking carnivore foods. Some vegetable foods may be accepted but should not replace the main diet.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Confirm whether stock is L240 or L241 and retain locality/photo provenance; pattern differences alone do not prove a separate species. Current South African legal status is unverified.",
  "breeding":"Leporacanthicus are cave-spawning catfish and captive breeding has been reported for some forms, but reliable L240/L241-specific clutch size, incubation and fry-rearing details were not established in the sources reviewed. Provide appropriate caves but do not promise breeding success.",
  "communitySuitability":{"verdict":"Conditional","reason":"Suitable only for a large, mature aquarium with robust peaceful tankmates that tolerate strong current and are not small enough to be prey. Avoid similar-sized territorial bottom-dwellers and monitor predation risk to shrimp and snails."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve whether L240 and L241 are one variable species or distinct geographic forms.","Verify maximum adult size and long-term captive growth.","Establish species-specific GH, KH and TDS requirements.","Document L240/L241-specific breeding, clutch size and fry foods.","Current South African import and possession requirements."],
  "sources":[{"label":"Seriously Fish — *Leporacanthicus galaxias* and related L-number forms","url":"https://www.seriouslyfish.com/species/leporacanthicus-galaxias/"},{"label":"ScotCat — *Leporacanthicus* sp. L240","url":"https://www.scotcat.com/loricariidae/leporacanthicus_sp_l240.htm"},{"label":"ScotCat — *Leporacanthicus* sp. L241","url":"https://www.scotcat.com/loricariidae/leporacanthicus_sp_l241.htm"},{"label":"Fauna Tropica — *Leporacanthicus* sp. L240/L241","url":"https://www.faunatropica.eu/animals/fish/loricariidae/leporacanthicus-sp-l240-l241/"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition and waste production.","Juvenile feeding frequency: Provide small daily meals suitable for growth; no L240/L241-specific juvenile schedule was verified.","Fry feeding frequency: No verified L240/L241 fry schedule or first-food protocol was found.","Suitable food types: Prioritise suitable frozen/live crustaceans and invertebrates, including shrimp, mussel and snail, with complete sinking carnivore foods.","Feeding behaviour and method: Feed near sheltered rockwork after lights dim if necessary and confirm that each fish reaches the food.","Portion sizes: No measured species-specific ration is available. Start modestly and adjust to condition and leftovers.","Feeding access in community aquariums: Use separate feeding stations and avoid keeping with dominant bottom-dwellers that monopolise meaty foods.","Leftover food and removal: Remove uneaten animal foods promptly and siphon waste from caves and rockwork.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l265'] = createPlecoResearchDraft({
  "id":"pleco-l265",
  "identification":"Orange-fringed Tapajós Peckoltia — *Peckoltia* sp. L265, with LDA84 as its linked second code. The genus placement remains provisional; some authors have suggested a relationship with *Ancistomus snethlagae*, but no formal reassignment is justified. Distinguish it from the similar orange-fringed L076 and L099 forms by code and locality.",
  "adultSizeAndFootprint":"Approximately 12–15 cm total length is reported. Specialist references recommend about 100 cm aquarium length for a pair, with a larger footprint for a group. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Reported from the Rio Tapajós and Rio Jamanxim in Pará, Brazil. The habitat is described as clear water. The body typically shows four broad dark bars, dark-edged plates and orange margins on the dorsal and caudal fins.",
  "waterAndStability":"Published guidance gives approximately 26–30°C and pH 5.0–7.0. GH, KH and TDS are not established. Provide stable, warm, clean water and high oxygenation.",
  "flowOxygenSubstrate":"Provide strong filtration, good current and oxygenation, rockwork, wood and several caves. Ensure shelters have stable entrances and that group members can occupy separate retreats.",
  "socialBehaviour":"Generally described as peaceful and suitable for small groups. Males develop more pronounced odontodes, particularly around spawning condition. Provide enough floor space and caves to avoid unnecessary competition.",
  "dietAndHealth":"An unspecialised omnivore. It readily accepts frozen animal foods but should also receive vegetable matter and quality sinking foods. Do not rely on animal foods alone; remove leftovers promptly.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. L265/LDA84 is one allocation. L076 and L099 are similar orange-fringed forms from different localities and remain separate records. Current South African legal status is unverified.",
  "breeding":"Reported as a cave-spawning species with male brood care. A specialist importer describes it as a typical cave breeder, but reliable L265-specific clutch size, incubation duration and fry first-food details were not found.",
  "communitySuitability":{"verdict":"Yes","reason":"Generally suitable with peaceful community fish and compatible bottom-dwellers when kept in a mature, warm, well-oxygenated aquarium with several caves. Protect eggs and fry during breeding and provide multiple feeding points."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Confirm the accepted genus through formal taxonomic study.","Verify adult maximum size and captive lifespan.","Establish species-specific GH, KH and TDS preferences.","Confirm L265-specific spawning and fry development.","Current South African import and possession requirements."],
  "sources":[{"label":"Aquarium Glaser — Peckoltia sp. L265/LDA84","url":"https://www.aquariumglaser.de/en/10-catfishes/peckoltia-sp-l265-lda84-2/"},{"label":"Welsfans — Peckoltia sp. L265/LDA84","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=356"},{"label":"ScotCat — Peckoltia sp. L265","url":"https://www.scotcat.com/loricariidae/peckoltia_sp_l265.htm"},{"label":"L-Welse — Peckoltia sp. L265","url":"https://www.l-welse.com/reviewpost/showproduct.php/product/280"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting schedule; adjust to body condition and water quality.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure juveniles reach the food.","Fry feeding frequency: No verified L265 fry schedule or first-food protocol was found.","Suitable food types: Use varied omnivore foods including frozen/live invertebrates, vegetable matter and quality sinking tablets.","Feeding behaviour and method: Place food near caves and sheltered bottom areas and observe actual intake in groups.","Portion sizes: No measured L265-specific ration is available. Start modestly and adjust to condition and leftovers.","Feeding access in community aquariums: Provide several feeding points and ensure subordinate fish can reach both plant and animal foods.","Leftover food and removal: Remove uneaten frozen and prepared foods promptly and siphon waste from caves and hardscape.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l289'] = createPlecoResearchDraft({
  "id":"pleco-l289",
  "identification":"Curuá-Una Bristlenose — *Ancistrus* sp. L289, with L485 retained as the linked trade identity. The fish is a small, dark bristlenose with pale body and fin spots and a sloping caudal-fin margin. One specialist author notes that L485 may show somewhat different body proportions, but treats such variation as potentially occurring within one river population; keep the existing canonical merge while retaining the caveat.",
  "adultSizeAndFootprint":"Approximately 10–12 cm total length is reported. Specialist records list a 60 cm aquarium as a starting point for an individual or pair; groups require more floor space and separate caves. No reliable sex-specific body-size difference is established.",
  "originAndHabitat":"Associated with the Rio Curuá-Una in Pará, Brazil. A specialist database records specimens under stones over rocky substrate. Exact differences between L289 and L485 source populations are not fully resolved.",
  "waterAndStability":"Published guidance commonly gives 25–30°C and pH 5.5–7.5; conductivity below approximately 450 µS/cm is reported by a specialist bristlenose reference. GH, KH and TDS are not established. Maintain stable, clean water.",
  "flowOxygenSubstrate":"Use good biological filtration and oxygenation, smooth sand or fine gravel, stable rockwork, wood and caves. Provide shaded retreats and multiple shelters if keeping more than one adult.",
  "socialBehaviour":"Small groups are reported as possible, and individual keeping is also suitable. As with other Ancistrus, mature males may defend caves. Provide separate retreats and monitor interactions as fish mature.",
  "dietAndHealth":"Primarily vegetarian in specialist database summaries. Offer plant-based sinking foods, vegetables and biofilm foods as part of a complete diet. Do not assume aquarium algae alone is sufficient.",
  "lifespanGrowthSourcing":"No dependable captive lifespan or growth curve was found. Confirm the L289/L485 identity and preserve breeder/locality provenance; avoid treating a deformed dorsal fin in one specimen as a standard diagnostic feature. Current South African legal status is unverified.",
  "breeding":"No dependable L289/L485-specific captive breeding protocol, clutch size or fry schedule was established. Ancistrus are generally cave-spawners with male brood care, but this remains genus-level guidance until species-specific observations are documented.",
  "communitySuitability":{"verdict":"Yes","reason":"Generally suitable with peaceful community fish in a mature freshwater aquarium with good filtration, plant-based foods and enough bottom space. Protect eggs and fry if breeding occurs, as community fish may consume them."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve whether L289 and L485 represent one variable population or distinguishable locality forms.","Confirm adult size, growth and captive lifespan.","Establish species-specific GH, KH, TDS and flow requirements.","Obtain verified breeding, egg and fry-care observations.","Current South African import and possession requirements."],
  "sources":[{"label":"Welsfans — Ancistrus sp. L289","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=374"},{"label":"Ancistrus.at — Ancistrus sp. L485 / L289","url":"https://www.ancistrus.at/en/ancistrus/ancistrus-sp-l485/"},{"label":"AquaInfo — L-number and LDA-number reference","url":"https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/"}],
  "feedingNotes":["Adult feeding frequency: Offer a deliberate daily feeding as a practical starting point and adjust to body condition.","Juvenile feeding frequency: Provide small daily meals appropriate to growth and ensure juveniles reach the food.","Fry feeding frequency: No verified L289/L485 fry schedule or first-food protocol was found.","Suitable food types: Prioritise plant-based sinking foods, vegetables and biofilm foods as part of a complete diet.","Feeding behaviour and method: Feed near wood and sheltered bottom areas; observe actual intake rather than relying on visible algae.","Portion sizes: No measured L289-specific ration is available. Start modestly and monitor body condition and leftovers.","Feeding access in community aquariums: Use multiple feeding points so subordinate fish are not excluded from food or caves.","Leftover food and removal: Remove uneaten vegetables and prepared foods before decomposition; siphon waste from shelters.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});

FISH_RESEARCH_PROFILES['pleco-l290'] = createPlecoResearchDraft({
  "id":"pleco-l290",
  "identification":"Longhead Pleco — *Aphanotorulus horridus* (Kner, 1854), with L290 and L291 treated as one species allocation; L291 is reported as the juvenile trade code. Older literature used *Squaliforma horrida* and *Hypostomus horridus*, but current taxonomic catalogues recognise *Aphanotorulus horridus*. Do not automatically merge L108, which has appeared as a provisional *cf. horrida* form.",
  "adultSizeAndFootprint":"Published size estimates conflict: a specialist species account reports about 35 cm total length, FishBase reports a maximum standard length of 35.5 cm, while one Welsfans record gives approximately 65 cm total length. Treat the larger value as an unresolved upper report and plan for a very large adult; specialist guidance lists about 200 cm aquarium length. No reliable sex-specific size difference is established.",
  "originAndHabitat":"Widely distributed in the Amazon basin, including records from the Rio Madeira, Aripuanã, Guaporé/Iténez, Napo, Marañón, Ucayali and other tributaries across parts of Bolivia, Brazil, Colombia and Peru. The L290/L291 trade allocation originated from the Rio Aripuanã area. Provide a spacious freshwater river-style environment.",
  "waterAndStability":"Published aquarium guidance commonly gives 25–29°C and pH 5.0–7.5, with source variation. GH, KH and TDS are not established as species-specific targets. Maintain stable, well-oxygenated water and strong biological filtration.",
  "flowOxygenSubstrate":"Provide a very large footprint, fine sand, robust filtration and oxygenation, stable rockwork and substantial open bottom area. The species is a large benthic fish and can produce a heavy waste load; plan filtration and maintenance accordingly.",
  "socialBehaviour":"Species-specific captive social observations are limited. Do not assume that small-group advice for smaller loricariids applies to this large species. Provide ample floor space and separate retreats and monitor adult interactions.",
  "dietAndHealth":"Omnivorous and reported to accept a wide range of prepared, frozen and live foods. Offer a varied sinking diet with vegetable and animal components. Avoid excessive feeding and maintain rigorous waste removal.",
  "lifespanGrowthSourcing":"Aphanotorulus horridus is assessed as Least Concern in the 2023 IUCN account cited by ScotCat. No dependable captive lifespan or growth curve was found. Verify identity because historical names include *Squaliforma horrida* and *Hypostomus horridus*. Current South African legal status is unverified.",
  "breeding":"No dependable L290/L291-specific captive breeding protocol, clutch size, incubation duration or fry-rearing schedule was established in the sources reviewed.",
  "communitySuitability":{"verdict":"Not assessed","reason":"Its very large potential adult size and uncertain upper size reports make it inappropriate to approve for routine community stocking without a specialist-scale aquarium and confirmed identity. Small fish and invertebrates may be at risk depending on size and diet."},
  "southAfricaLegal":"Current South African import, possession, transport and invasive-species status has not been verified. Check current requirements before acquisition or movement; never release aquarium fish.",
  "unresolved":["Resolve the conflicting adult-size reports, including the 35 cm versus 65 cm total-length estimates.","Confirm whether all L290/L291 trade specimens are correctly identified as Aphanotorulus horridus.","Verify species-specific GH, KH, TDS and flow preferences.","Obtain captive growth, lifespan and breeding records.","Current South African import and possession requirements."],
  "sources":[{"label":"Eschmeyer's Catalog of Fishes — *Aphanotorulus horridus*","url":"https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=5128"},{"label":"ScotCat — *Aphanotorulus horridus* / L290 and L291","url":"https://www.scotcat.com/loricariidae/aphanotorulus_horridus.htm"},{"label":"Welsfans — *Aphanotorulus horridus* L290","url":"https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=381"},{"label":"FishBase — *Aphanotorulus horridus*","url":"https://www.fishbase.org/summary/48914"},{"label":"Ray & Armbruster (2016) — revision of *Isorineloricaria* and *Aphanotorulus*","url":"https://www.mapress.com/zt/article/view/zootaxa.4072.5.1"}],
  "feedingNotes":["Adult feeding frequency: Offer one deliberate daily feeding as a practical starting point; adjust to adult condition, food type and water quality.","Juvenile feeding frequency: Provide small daily meals appropriate to growth; no L290-specific juvenile schedule was verified.","Fry feeding frequency: No verified L290/L291 fry schedule or first-food protocol was found.","Suitable food types: Provide varied sinking foods with vegetable matter and suitable frozen/live animal foods.","Feeding behaviour and method: Distribute food across the bottom and observe actual intake; large fish require reliable access without competition.","Portion sizes: No measured L290-specific ration is available. Adjust to body condition, leftovers and the substantial waste load.","Feeding access in community aquariums: Ensure the fish can access adequate food without excluding smaller bottom-dwellers; do not keep with prey-sized livestock.","Leftover food and removal: Remove uneaten prepared and frozen foods promptly and maintain rigorous substrate cleaning and filtration.","Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.","Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality."]
});


// Freshwater fish research batch 01 — six existing canonical catalogue identities, researched 28 December 2026.
for (const [id, draft] of Object.entries(FRESHWATER_FISH_RESEARCH_BATCH_01)) {
  FISH_RESEARCH_PROFILES[id] = { ...createPendingFishResearchProfile(id), ...draft, id };
}
