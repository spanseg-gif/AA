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
  { id: 'natural-diet', label: 'Natural diet and feeding type', matches: ['natural diet', 'feeding type', 'dietary classification'] },
  { id: 'prepared-staple', label: 'Suitable prepared staple foods', matches: ['prepared staple foods', 'suitable prepared foods', 'commercial food'] },
  { id: 'live-foods', label: 'Suitable live foods', matches: ['live foods', 'live food'] },
  { id: 'frozen-foods', label: 'Suitable frozen foods', matches: ['frozen foods', 'frozen food'] },
  { id: 'plant-matter', label: 'Vegetable and plant matter', matches: ['vegetable and plant matter', 'plant matter'] },
  { id: 'adult-frequency', label: 'Adult feeding frequency', matches: ['adult feeding frequency', 'adult maintenance feeding schedule'] },
  { id: 'juvenile-frequency', label: 'Juvenile feeding frequency', matches: ['juvenile feeding frequency', 'juvenile feeding schedule'] },
  { id: 'fry-frequency', label: 'Fry feeding frequency and first foods', matches: ['fry feeding frequency', 'fry feeding schedule', 'first foods'] },
  { id: 'breeding-recovery', label: 'Breeding and recovery feeding', matches: ['breeding and recovery feeding', 'conditioning diet', 'breeding preparation'] },
  { id: 'portion-sizes', label: 'Portion sizes', matches: ['portion size', 'portion sizes', 'portion guidance'] },
  { id: 'leftovers', label: 'Feeding duration and leftovers', matches: ['feeding duration and leftovers', 'leftover food', 'uneaten food', 'food removal'] },
  { id: 'food-preparation', label: 'Food size and preparation', matches: ['food size and preparation', 'food preparation'] },
  { id: 'delivery-behaviour', label: 'Feeding location, delivery and behaviour', matches: ['feeding zone and delivery', 'feeding location', 'feeding behaviour'] },
  { id: 'feeding-time', label: 'Feeding time and behaviour', matches: ['feeding time and behaviour', 'daytime feeding', 'dusk feeding', 'night feeding'] },
  { id: 'variety', label: 'Food variety and rotation', matches: ['food variety and rotation', 'food rotation'] },
  { id: 'nutrition', label: 'Nutritional balance', matches: ['nutritional balance', 'nutrition'] },
  { id: 'feeding-access', label: 'Ensuring every fish gets food', matches: ['community feeding access', 'feeding access'] },
  { id: 'underfeeding', label: 'Signs of inadequate feeding and feeding difficulty', matches: ['signs of inadequate feeding', 'underfeeding', 'feeding difficulty'] },
  { id: 'overfeeding', label: 'Signs of overfeeding', matches: ['signs of overfeeding', 'overfeeding'] },
  { id: 'cautions', label: 'Species-specific feeding cautions', matches: ['species-specific feeding cautions', 'feeding cautions'] },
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
    'Natural diet',
    'Dietary classification and feeding guild',
    'Suitable aquarium foods',
    'Suitable commercial and prepared foods — food format, size and how to offer it (for example flakes, micro-pellets, floating or sinking pellets, tablets or wafers)',
    'Live food requirements or options',
    'Frozen food requirements or options',
    'Vegetable and plant-matter requirements',
    'Adult maintenance feeding schedule — give a clear number of feeds per day or an evidence-supported alternative; distinguish routine maintenance from conditioning, breeding or recovery schedules',
    'Fry feeding schedule — state when feeding should begin after hatching/yolk-sac absorption, the number of feeds per day and suitable first foods',
    'Juvenile feeding schedule — explain whether growing juveniles need more frequent feeds or different food sizes than adults',
    'Breeding and recovery feeding — describe any evidence-supported increase, change in food variety or special schedule for conditioning, spawning or recovery; do not assume every fish needs extra feeds',
    'Portion size — give a practical amount or method for judging portions for the individual fish/group; account for food density, fish size, group size and competition rather than inventing a universal wafer or pellet count',
    'Feeding duration and leftovers — state the expected feeding window where evidence supports one, how to check that food is eaten, and when to remove uneaten food',
    'Food size and preparation — match pellet, granule, flake, tablet, wafer, live and frozen food size/texture to the fish’s mouth and life stage; include crushing, soaking or thawing where useful',
    'Feeding zone and delivery — explain whether food should sink, remain suspended or float, where to place it, and whether more than one feeding point is needed',
    'Feeding time and behaviour — record species-specific daytime, dusk, night, surface, midwater, bottom, grazing or active-foraging patterns; do not assume all Corydoradinae feed identically',
    'Food variety and rotation — distinguish staple foods from supplementary live/frozen foods and explain a sensible rotation without implying that every optional food is essential',
    'Natural diet and nutritional balance — identify documented natural prey/plant matter and any species-specific protein, fibre, algae or other nutritional needs',
    'Community feeding access — explain how to prevent faster or dominant tankmates from taking the food and how to confirm shy, slow or bottom-dwelling individuals receive their share',
    'Signs of inadequate feeding or feeding difficulty — include relevant body-condition changes, hollow belly, weight loss, food refusal, weak growth or repeated exclusion from meals',
    'Signs of overfeeding — include persistent leftovers, bloating where relevant, excess faeces/organic waste, dirty substrate and worsening water quality',
    'Species-specific feeding cautions — identify foods, sizes, feeding methods or schedules that are unsuitable, and clearly separate verified requirements from optional suggestions'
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
  adultSizeAndFootprint: 'There is no single aquarium volume or footprint that suits every Corydoras. Choose the species first, then size the aquarium for its adult body size, activity, same-species group, filtration and bioload. Corydoras spend much of their time moving and feeding along the bottom, so usable floor area and open foraging routes matter at least as much as litres. Long rectangular tanks generally provide more useful bottom area than tall tanks of similar volume. Do not use a retailer’s generic 60 L+ figure as a universal minimum.',
  flowOxygenSubstrate: 'Corydoras breathe primarily through their gills and can supplement oxygen uptake by gulping atmospheric air. The air passes through a thin-walled, highly vascularised posterior intestine where gas exchange occurs; residual gas is expelled through the vent. This is intestinal air breathing, not labyrinth breathing: Corydoras do not possess a labyrinth organ. Occasional brief surface gulps can be normal. Repeated or prolonged surfacing, several fish gasping together, rapid gill movement or lingering at the surface warrants checks of temperature, dissolved oxygen and surface movement, ammonia, nitrite and possible gill irritation or disease. Provide smooth fine sand or smooth rounded gravel; avoid sharp or abrasive substrate. Keep open areas for foraging and turning, with plants, wood and shaded retreats nearby. Do not crowd the usable floor with hardscape.',
  socialBehaviour: 'Corydoras are social, group-living catfish. Keep at least four together; six or more of the same species is a stronger practical starting point for many commonly kept species. Eight to ten or more may be beneficial where adult size, floor area, filtration and feeding capacity allow. Tiny shoaling species such as pygmaeus and hastatus may benefit from larger same-species groups. A mixed collection of single Corydoras species is not a reliable substitute for a proper same-species group. Never increase numbers beyond what the aquarium can safely support.',
  dietAndHealth: 'Corydoras are bottom-foraging omnivores that search the substrate for small food items. They are not algae-eating cleaners and must not be expected to survive on leftovers. Provide a deliberate, varied diet that reaches the bottom in suitable pieces, including quality sinking foods and appropriate frozen or live foods. Spread food across more than one accessible area when needed so faster tankmates or dominant individuals do not monopolise it. Monitor body condition and ensure every fish is feeding.',
  appliedResearchNotes: [
    { section: '3. Aquarium size and environment', notes: [
      'Suggested minimum aquarium volume, with assumptions: No single litre minimum applies to all Corydoras. Select the species and group first; assess adult size, activity, floor dimensions, filtration and bioload. A retailer’s generic 60 L+ listing is not a universal minimum.',
      'Recommended aquarium dimensions — length, width and height: Use a long, suitably wide footprint with enough open bottom area for the adult group. A tall tank can provide litres without providing equivalent usable floor space.',
      'Required swimming space and usable footprint: Leave open substrate and clear routes for the group to forage and move together; increase usable floor area as group size or adult body size increases.',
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
      'Natural diet and feeding type: Corydoras are bottom-foraging omnivores. Their natural food includes small benthic invertebrates and other edible organic material found in or on the substrate. Their exact diet varies by species and habitat; do not assume every species has identical food preferences.',
      'Suitable prepared staple foods: Use a complete, nutritionally balanced sinking micro-pellet, granule or small sinking tablet as the routine staple. Choose a product that reaches the bottom and is small enough for the fish to swallow. Do not rely on leftovers, algae or a general community flake as the only food.',
      'Live foods: Suitable live foods can include appropriately sized cultured worms and small aquatic invertebrates, such as microworms for tiny fry and other suitable live prey for larger fish. Use clean, trustworthy cultures and match prey size to the fish. Live food is a useful supplement or conditioning food, not a compulsory daily requirement for every adult.',
      'Frozen foods: Suitable frozen foods may include appropriately sized bloodworms, brine shrimp and other small aquatic invertebrates. Thaw frozen food before feeding and offer portions the fish can finish. Frozen foods add variety but should not automatically replace a complete staple diet.',
      'Vegetable and plant matter: Do not assume Corydoras need vegetables or algae wafers as a staple. They are omnivorous bottom-foragers, but plant matter is not established as a universal requirement for the group. Use a prepared food with balanced nutrition; add vegetable-based foods only where the individual species or product composition makes them appropriate.',
      'Adult feeding frequency: For healthy adult Corydoras in routine maintenance, one deliberate feed per day is a sound starting schedule. A second smaller feed may help where competition, body condition or the individual species requires it; divide the daily ration rather than automatically doubling the total. Do not leave adults unfed for a week or longer as a routine schedule, and do not feed repeatedly throughout the day without a specific reason.',
      'Juvenile feeding frequency: Growing juveniles need consistent access to appropriately small, nutritious food. A daily sinking staple is a practical baseline supported by available Corydoras husbandry evidence; adjust portion and food size as they grow. If a juvenile is thin, growing poorly or competing unsuccessfully, review access and consider dividing its daily ration into two smaller feeds rather than assuming all juveniles need the same higher frequency.',
      'Fry feeding frequency and first foods: Newly hatched fry can use their yolk sacs for approximately the first 1–2 days, so feeding usually begins after yolk absorption. Start with two very small feeds per day using powdered prepared food, suitably sized thawed baby brine shrimp or live microworms. Some specialist fry protocols use two to three feeds daily; increase to three only if the fry take the food readily and water quality can be kept stable. Food must be small enough to swallow.',
      'Breeding and recovery feeding: Before spawning, condition mature fish with a varied selection of complete prepared foods and suitable live or frozen invertebrate foods. This is a temporary conditioning approach, not the normal adult maintenance schedule. After spawning or illness, adjust feeding to appetite and condition; do not automatically increase portions if the fish are not eating.',
      'Portion sizes: There is no reliable universal number of pellets, wafers or tablets per Corydoras. Begin with a modest portion that reaches the bottom, spread it across the group and adjust to the number and size of fish, food density, competition and body condition. Check that individuals are maintaining healthy body shape without becoming thin or excessively rounded.',
      'Feeding duration and leftovers: Watch the fish while they feed and check the substrate afterwards. Food should be eaten during the feeding period; bottom-feeding fish may take longer than fast surface feeders, so do not remove food while they are actively eating. Remove remaining prepared or frozen food before it decays or is left overnight. Check the tank after feeding, and remove uneaten fry food daily.',
      'Food size and preparation: Match food particle size to mouth size and life stage. Use small granules or micro-pellets for adults and juveniles, crush or pulverise suitable prepared food for tiny fry, thaw frozen foods before offering them, and avoid hard or oversized pieces that fish cannot swallow. Tablets and wafers should soften enough for the fish to graze without creating persistent leftovers.',
      'Feeding zone and delivery: Most Corydoras forage on the bottom, so their staple food must sink and remain accessible on the substrate. Place food in open foraging areas rather than only at the surface. In a community tank, use more than one feeding point when needed so dominant fish cannot monopolise the entire ration.',
      'Feeding time and behaviour: Observe the individual species rather than assuming every Corydoras feeds at the same time. Many are readily seen foraging during the day, while some become more active around dusk or at night. If a species is shy or mainly active after lights-out, offer part of its ration when it is naturally active and confirm that the fish actually eats.',
      'Food variety and rotation: Keep a complete prepared sinking food as the reliable staple. Rotate suitable live and frozen invertebrate foods as supplements rather than offering the same treat every day or relying on a single food type. Variety should improve nutritional balance without increasing the total daily ration unnecessarily.',
      'Nutritional balance: Choose a complete food intended for omnivorous bottom-feeding fish, with appropriate protein, fats, vitamins and minerals. Supplementary foods should complement rather than displace the staple. A fish becoming thin despite eating may need a review of food quality, competition, parasites or health, not simply larger portions.',
      'Community feeding access: Corydoras must receive their own food; they are not sustained by scraps that happen to reach the bottom. Spread sinking food over several places if tankmates crowd one spot. Watch slower, smaller or timid individuals and check body condition over time. Fast midwater fish may intercept food before it reaches the substrate.',
      'Signs of inadequate feeding or feeding difficulty: Watch for a hollow-looking abdomen, progressive thinning, loss of body condition, poor growth in juveniles, repeated food refusal or one fish consistently missing meals. Check whether food reaches the correct zone and whether tankmates outcompete it. Persistent appetite loss can indicate illness or water-quality stress rather than simply an insufficient ration.',
      'Signs of overfeeding: Persistent uneaten food, food trapped in the substrate, excess waste, bloating where relevant, dirty substrate or deteriorating water quality suggest portions or feeding frequency may be too high. Reduce the amount, remove leftovers and review the filtration and maintenance routine rather than allowing extra food to accumulate.',
      'Species-specific feeding cautions: Corydoras are not algae cleaners or a clean-up crew and must receive deliberate feeding. Very small species and fry need much finer food than larger adults. Do not copy a feeding frequency, food size or nocturnal schedule from one species to every Corydoras; use species-specific evidence where available and leave unsupported requirements unstated.'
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
      'Important species-specific warnings: Pygmaeus and hastatus are small and may use midwater; their tiny adult size does not make them safe with predatory tankmates or exempt them from group, food-size and filtration needs.',
      'Important species-specific warnings: Glass & Gill lists Black Venezuela as Osteogaster aenea complex and notes the older trade name “schultzei”. Treat “Black Venezuela” as a trade colour designation, not a separate confirmed species without specimen-level evidence. Orange Venezuela is also a trade label; the listing alone does not establish a scientific identity.'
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
      { section: '6. Feeding and nutrition', notes: ['Suitable aquarium foods: quality sinking pellets/tablets, with suitable live or frozen Daphnia, Artemia and bloodworm for variety.'] },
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
    lifespanGrowthSourcing: 'the species care guide reports that aquarium fish sold under the bronze Cory name are almost all commercially farmed, but the taxonomic identity of some farmed stocks is uncertain. Ask suppliers for provenance and do not assume every fish labelled C. aeneus is wild O. aenea.',
    breeding: 'Oviparous egg-layer; O. aenea has been widely bred in captivity and is used in published husbandry protocols. Corydoradinae typically use a T-position during spawning and attach adhesive eggs to surfaces. Species-specific egg counts, incubation duration and fry schedule should not be stated without a source tied to the stock/line.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful and suitable with compatible peaceful fish when temperature, water quality, floor area and feeding access are appropriate. Avoid predatory or aggressive tankmates. Adult shrimp may coexist in some setups, but shrimplets, eggs and fry are vulnerable to opportunistic feeding.' },
    unresolved: ['Resolve the taxonomic identity of individual trade stocks','Species-specific KH and TDS','Reliable captive lifespan and growth curve','Detailed species-specific incubation and fry-rearing schedule','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Bronze Cory.', 'Scientific name: Osteogaster aenea (Gill, 1858); formerly Corydoras aeneus.', 'Taxonomic warning: the historical wide range attributed to C. aeneus likely includes similar but distinct taxa; trade labels such as schultzei or venezuelanus may be misapplied.', 'Wild-caught or captive-bred status: most aquarium trade fish sold as bronze Corys are commercially farmed; exact identity/provenance may be uncertain.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: about 7.5 cm standard length in the species care guide and the species database.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide gives an 80 × 30 cm base reference; adjust for group size, filtration, feeding and usable floor area.'] },
      { section: '4. Water parameters', notes: ['Temperature — source overlap: 25–27°C; the species care guide reports 21–27°C, while a the species database field-guide entry reports 25–28°C.', 'pH — common reported range: 6.0–8.0.', 'GH (general hardness): 5–15 dGH is the overlap of the species care guide (2–15 dGH) and the species database (5–19 dH).', 'KH (carbonate hardness): species-specific target not established by the reviewed sources.', 'TDS (total dissolved solids): species-specific target not established by the reviewed sources.'] },
      { section: '6. Feeding and nutrition', notes: ['Dietary classification and feeding guild: omnivorous bottom-forager; provide a deliberate varied diet rather than relying on leftovers.'] },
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
    lifespanGrowthSourcing: 'the species care guide reports that virtually all aquarium-trade specimens are commercially farmed. Wild-caught and captive-bred fish may differ in adaptation to aquarium conditions; request provenance rather than assuming origin.',
    breeding: 'Oviparous egg-layer. the species care guide describes breeding similarly to other Corydoras: condition with varied foods, use a higher male ratio (around two males per female), then a large cooler-water change with increased oxygenation and flow when females are full of eggs. Exact incubation and fry schedule remain unresolved for this profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with small, calm fish that share its cooler temperature preference. Avoid long-term warm-water communities and predatory or boisterous tankmates. Assess bottom-space and food competition; adult shrimp may coexist, while shrimplets and eggs can be eaten.' },
    unresolved: ['Species-specific KH and TDS','Exact captive lifespan and growth curve','Species-specific egg incubation and fry first-food schedule','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Panda Cory.', 'Scientific name: Hoplisoma panda; formerly Corydoras panda.', 'Natural distribution: upper Amazon basin, Peru.', 'Natural habitat: clearwater and blackwater streams and tributaries, often over sand; seasonal meltwater can lower wild temperatures.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 50 mm standard length.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: 45 × 30 cm base is the the species care guide small-group reference; increase floor area for a larger group and maintain open foraging space.'] },
      { section: '4. Water parameters', notes: ['Temperature — captive-care reference: 22–25°C. Do not turn the approximately 19°C seasonal wild-water observation into an abrupt cooling instruction.', 'pH — reported range: 6.0–7.4.', 'GH (general hardness): 1–12 dGH.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '6. Feeding and nutrition', notes: ['Suitable commercial and prepared foods: quality sinking pellets or tablets; supplement with Daphnia, Artemia and bloodworm in suitable live or frozen forms.'] },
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
    lifespanGrowthSourcing: 'Most aquarium-trade fish are captive-bred; wild-caught specimens may show stronger colour. Ask for provenance. A reliable species-specific captive lifespan and growth curve were not established in the reviewed sources.',
    breeding: 'Oviparous egg-layer. Breeds in the general Corydoras manner; exact species-specific egg count and incubation schedule were not established here. Do not publish a fixed number without a species-specific breeding record.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and suitable with calm fish that share its relatively cooler temperature range. Avoid keeping it long-term in warmer tropical communities that require higher temperatures. Assess floor-space and feeding competition; small offspring of shrimp and fish may be eaten.' },
    unresolved: ['Resolve lower-temperature source discrepancy by population/locality','Species-specific KH and TDS','Captive lifespan and growth curve','Exact incubation and fry schedule','Medication sensitivities','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Peppered Cory.', 'Scientific name: Hoplisoma paleatum; formerly Corydoras paleatus.', 'Natural distribution: southern Brazil, Uruguay, Paraguay and Argentina.', 'Natural habitat: rivers, tributaries, pools and small lakes.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 70 mm standard length.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide gives a 61 × 38 cm base reference; maintain open bottom area for a group.'] },
      { section: '4. Water parameters', notes: ['Temperature — current the species care guide reference: 22–26°C; lower values reported by older sources should remain source-specific until population context is verified.', 'pH — 6.0–7.0.', 'GH (general hardness): 0–12 dGH in the species care guide.', 'KH (carbonate hardness): species-specific target not established.', 'TDS (total dissolved solids): species-specific target not established.'] },
      { section: '6. Feeding and nutrition', notes: ['Natural diet: opportunistic omnivore; wild gut analyses report worms, crustaceans, plant matter and other zoobenthos.', 'Suitable aquarium foods: varied sinking prepared foods plus small live or frozen invertebrate foods.'] },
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
      { section: '9. Breeding and reproduction', notes: ['Egg-laying method: female carries 2–4 eggs between pelvic fins during fertilisation, then attaches adhesive eggs to a surface; the cycle repeats. About 100 eggs are reported in the cited the species database account.', 'Egg incubation and fry first foods: species-specific timing and first-food schedule remain unresolved.'] }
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
      { section: '9. Breeding and reproduction', notes: ['Species-specific breeding method, egg count, incubation and fry first foods remain unresolved; do not copy G. pygmaeus figures.'] }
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
      { section: '6. Feeding and nutrition', notes: ['Suitable aquarium foods: varied sinking dried foods and suitably sized live/frozen invertebrate foods such as chironomid larvae.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable aquarium foods: quality flake, sinking tablets, frozen bloodworm and suitable live whiteworms or grindal worms.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable aquarium foods: flake, granular and tablet foods; frozen Daphnia and bloodworm; live Daphnia, Cyclops and Grindal worms.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable aquarium foods: granular foods, sinking tablets, quality flake and frozen bloodworm.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Natural diet: insect larvae, worms and small crustaceans.', 'Dietary classification and feeding guild: omnivorous bottom-forager.', 'Suitable commercial and prepared foods: quality sinking granules or small pellets as a staple; suitable sinking tablets can add variety. Match food size to the fish.', 'Live food options: appropriately sized live invertebrates such as Daphnia or microworms can add variety; newly hatched Artemia is suitable for appropriately sized fry.', 'Frozen food options: suitable frozen bloodworm, Daphnia or other small invertebrates can be offered as variety; thaw before feeding.', 'Adult feeding frequency: one deliberate feed per day is supported for routine adult maintenance by a published Corydoras husbandry protocol. This is a practical starting schedule, not a reason to underfeed fish that are losing condition or being outcompeted.', 'Breeding conditioning: the published husbandry protocol used twice-daily feeding in association with spawning; treat this as a conditioning approach, not the routine adult schedule.', 'Fry feeding schedule: allow 1–2 days after hatching for yolk-sac absorption, then offer tiny powdered prepared food, thawed baby brine shrimp or microworms twice daily as a documented Corydoras rearing method; Emerald-specific fry trials were not located.', 'Portion size and feeding duration: offer only what the group can consume promptly; adjust to the number and body size of fish and verify that food reaches the bottom. Remove uneaten food daily rather than allowing it to decay.', 'Feeding behaviour and community access: feed sinking foods across more than one area when necessary and watch the whole group so faster tankmates or dominant fish do not take every portion.', 'Signs of inadequate feeding: hollow belly, loss of body condition, poor growth or repeated failure to reach food.', 'Signs of overfeeding: persistent leftovers, accumulating waste, dirty substrate or deteriorating water quality.'] },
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
    adultSizeAndFootprint: 'the species database reports 3.26 cm standard length; the species factsheet reports males around 3.5 cm and females around 4.0 cm. These are different measurement bases. A species-specific minimum footprint was not established; provide a planted, open-bottom aquarium for a same-species group of six or more.',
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
      { section: '2. Physical characteristics', notes: ['Adult size: the species database 3.26 cm standard length; the species factsheet reports males 3.5 cm and females 4.0 cm. Measurement bases differ.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable foods: flake, granular and tablet foods; frozen bloodworm and Daphnia; suitable live Daphnia, Cyclops and Grindal worms.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable foods: varied granular foods, sinking tablets, frozen bloodworm and quality flake.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable foods: varied granular foods, sinking tablets, quality flake and frozen bloodworm; offer appropriate live foods for variety.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable foods: quality flake and tablet foods, with occasional suitable frozen or live foods.'] },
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
      { section: '6. Feeding and nutrition', notes: ['Suitable foods: quality flake and tablet foods, with occasional suitable frozen or live foods.'] },
      { section: '11. Special considerations', notes: ['Keep CW023 separate from CW010 Gold Laser/Orange Laser; confirm identity code rather than relying on colour or common-name wording.'] }
    ],
    sources: [{ label: 'ScotCat — Osteogaster sp. CW023', url: 'https://www.scotcat.com/callichthyidae/osteogaster_sp_cw023.htm' }]
  },
  'scleromystax-barbatus': {
    status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Bearded Cory — Scleromystax barbatus (Quoy & Gaimard, 1824), formerly Corydoras barbatus. This is a distinct genus within Corydoradinae, not a Hoplisoma species. Mature males develop beard-like odontodes on the cheeks and can be strongly territorial toward other males.',
    adultSizeAndFootprint: 'the species care guide records up to 100 mm standard length and recommends a 120 × 45 cm aquarium base. the species factsheet reports males around 10 cm and females around 9.5 cm. This is one of the largest Corydoradinae; do not use small Corydoras tank examples.',
    originAndHabitat: 'Coastal drainages of southeastern Brazil from Rio de Janeiro to Santa Catarina. Found in freshwater small flowing tributary streams and still ponds over sand or fine pebbles, often with mud. It is not a brackish species despite coastal distribution.',
    waterAndStability: 'Temperature: 19–24°C is the overlap supported by the species factsheet (19–24°C), the species account (18–24°C) and the aquarium publication (16–24°C). pH: 6.5–7.2 is supported by the species factsheet; the aquarium publication gives a broader 5.5–7.5. the species database gives a broad pH 6–8 and GH 2–25 dH. KH and TDS not established. Avoid chronic warm tropical conditions; provide clean, well-oxygenated water.',
    dietAndHealth: 'Omnivorous bottom forager with a strong animal-food component; natural foods include worms, insect larvae, small crustaceans and detrital material. Offer suitable frozen/live foods such as Artemia and mosquito larvae alongside quality sinking granules, flakes and tablets. Do not rely on leftovers.',
    socialBehaviour: 'Large, active Corydoradinae. Mature males can be aggressively territorial toward each other and may fight, sometimes causing serious injury. Do not keep multiple males together in a small aquarium. Sex and adult group composition require planning; a generic Corydoras group-size rule is not adequate for this species.',
    breeding: 'Oviparous egg-layer. the species database describes a distinctive spawning sequence in which the female rests on a pectoral fin and fans with the other while eggs enter the pelvic-fin basket and are fertilised. Exact egg number, incubation and fry schedule need further source review.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only in a large, cooler-water community with peaceful fish that do not compete for bottom space. Adult males can be territorial toward one another; plan sex composition and space carefully. Avoid small prey-sized tankmates and monitor shrimp offspring risk.' },
    unresolved: ['Reliable male/female tank group composition','Exact territorial behaviour and injury-prevention husbandry','Species-specific GH, KH and TDS','Egg count, incubation and fry-rearing schedule','Captive lifespan and sourcing proportions','Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Bearded Cory; also called Banded Cory or Checkerboard Cory.', 'Scientific name: Scleromystax barbatus (Quoy & Gaimard, 1824); formerly Corydoras barbatus.', 'Natural distribution: coastal drainages from Rio de Janeiro to Santa Catarina, southeastern Brazil.', 'Sexual differences: mature males develop beard-like cheek odontodes.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: 100 mm standard length in the species care guide.', 'Adult size — male: approximately 10 cm reported by the species factsheet.', 'Adult size — female: approximately 9.5 cm reported by the species factsheet.'] },
      { section: '3. Aquarium size and environment', notes: ['Recommended aquarium dimensions — length and width: the species care guide recommends a 120 × 45 cm base; this is a large species requiring substantially more floor area than small Corydoras.', 'Natural substrate: sand or fine pebbles, often with mud; replicate smooth foraging surfaces.'] },
      { section: '4. Water parameters', notes: ['Temperature — common overlap: 19–24°C (the species factsheet 19–24°C; the species account 18–24°C; the aquarium publication 16–24°C).', 'pH — the species factsheet 6.5–7.2; broader sources include 5.5–7.5 and the species database 6.0–8.0.', 'GH: the species database gives a broad 2–25 dH; no narrower consensus established.', 'KH and TDS: species-specific values not established.'] },
      { section: '7. Behaviour and temperament', notes: ['Territorial behaviour: mature males can be aggressively territorial toward other males; do not keep multiple males in a small aquarium.'] },
      { section: '8. Tankmates and compatibility', notes: ['Conditionally suitable tankmates: peaceful fish suited to cooler water and a large aquarium; avoid small prey-sized fish and bottom-space competitors.'] },
      { section: '9. Breeding and reproduction', notes: ['Breeding behaviour: the species database describes the female resting on one pectoral fin and fanning with the other as eggs enter the pelvic-fin basket for fertilisation. Exact incubation and fry schedule unresolved.'] },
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
  const groupNotes = isAspidoras ? [] : CORYDORADINAE_GROUP_RESEARCH.appliedResearchNotes.map(section => ({ section: section.section, notes: [...section.notes] }));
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

export const FISH_RESEARCH_PROFILES: Record<string, FishResearchProfile> = {
  'aspidoras-raimundi': createCorydoradinaeResearchProfile('aspidoras-raimundi'),
  'corydoras-adolfoi': {
    ...createCorydoradinaeResearchProfile('corydoras-adolfoi'),
    id: 'corydoras-adolfoi', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Adolfo’s Cory — Hoplisoma adolfoi (Burgess, 1982), formerly Corydoras adolfoi. Family Callichthyidae, subfamily Corydoradinae. Native to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Often confused with Hoplisoma duplicareum; colour pattern alone may not reliably separate them.',
    adultSizeAndFootprint: 'the species care guide records up to 60 mm standard length; the species database reports 5.7 cm standard length for male/unsexed specimens; the species factsheet gives approximately 5.5 cm for males and 6 cm for females. Treat about 5.5–6 cm as a practical adult-length guide, noting measurement differences. A reliable species-specific minimum aquarium footprint was not established; plan a suitable open bottom area for a same-species group rather than inventing a litre minimum.',
    originAndHabitat: 'Apparently highly localised to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Inhabits pristine blackwater tributaries and flooded forest; natural water is typically tea-coloured, very soft, low-conductivity and acidic.',
    waterAndStability: 'Common-ground care guidance: temperature 22–26°C; pH approximately 6.0–7.0; soft water, with GH around 1–8 dGH as a practical overlap rather than a strict biological limit. Source-specific broader values are retained separately where they differ. KH: no defensible species-specific target found; keep buffering stable. TDS: 95–105 ppm is a published successful captive-rearing protocol using a specific remineraliser; practical captive reference, not a universal species limit. A wild CW097 aeneus-lineage site was reported at 17 ppm TDS, pH 5.5 and near-zero hardness, showing locality variation. The protocol’s GH was about 4–5 dGH. KH: no reliable species-specific consensus; keep buffering stable. Ammonia 0 and nitrite 0; keep nitrate low (no more than 20 mg/L above source-water baseline).',
    flowOxygenSubstrate: 'Use gentle filtration, good oxygenation, fine sand (preferred) or clean smooth rounded gravel, driftwood, leaf litter and sheltered cover. Avoid sharp substrate and excessive current. Corydoras breathe mainly through gills and supplement oxygen uptake by gulping air for intestinal gas exchange; they do not have a labyrinth organ. Occasional brief gulps can be normal; repeated surfacing or group gasping requires immediate water-quality and oxygen checks.',
    socialBehaviour: 'Peaceful, gregarious and bottom-oriented. Keep at least 4–6 together. Beginner guidance: aim for six or more of the same species when footprint, filtration and feeding capacity allow. Females tend to be larger and broader-bodied, especially when gravid; juveniles are difficult to sex.',
    dietAndHealth: 'Foraging omnivore. Beginner food suggestions: suitable small sinking foods as a dependable staple, with appropriately sized frozen or live invertebrate foods as optional variety. Examples include small insect larvae and crustaceans. These are food-type suggestions, not required brands or products. Do not rely on leftovers or describe the fish as an aquarium cleaner. Maintain excellent water quality.',
    lifespanGrowthSourcing: 'A dependable species-specific captive lifespan, growth curve and trade proportions of wild-caught versus captive-bred fish were not established. Ask for provenance. Handle carefully: stiff pectoral-fin spines can puncture skin and cause painful injuries.',
    breeding: 'Oviparous egg-layer. the species care guide describes breeding similarly to other Corydoras. A suggested breeder group ratio is about two males per female. Cooler-water changes with increased oxygenation and flow may stimulate spawning, but this is not a guaranteed protocol. Eggs are commonly placed on aquarium glass; fine-leaved plants or spawning mops can be offered. Remove adults or eggs after spawning. Reported incubation is about 3–4 days; after yolk absorption, fry can take very small live foods such as microworms or newly hatched Artemia. Fry raising requires excellent water quality.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful with small, non-aggressive fish that share its soft-water and temperature needs. Avoid predatory or boisterous tankmates and assess bottom-feeding competition. Adult shrimp may coexist depending on species and conditions; shrimplets, eggs and fry may be eaten.' },
    southAfricaLegal: 'South African import, possession and invasive-species status has not yet been checked against current official schedules for this species.',
    unresolved: ['Reliable species-specific minimum aquarium footprint and group bioload', 'Resolve published temperature and pH conflicts against locality-specific evidence', 'Species-specific KH and TDS guidance', 'Captive lifespan and growth curve', 'Verified captive-bred versus wild-caught trade proportions', 'Detailed fry survival and grow-out protocol', 'Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Adolfo’s Cory.', 'Scientific name: Hoplisoma adolfoi (Burgess, 1982); formerly Corydoras adolfoi.', 'Family: Callichthyidae; subfamily: Corydoradinae.', 'Natural distribution: Upper Rio Negro near São Gabriel da Cachoeira, Brazil; other locality reports need confirmation.', 'Natural habitat: Very soft, low-conductivity blackwater tributaries and flooded forest.', 'Wild-caught or captive-bred status: Trade proportions not verified; ask for provenance.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm reported by the species factsheet; the species database reports 5.7 cm standard length for male/unsexed specimens.', 'Adult size — female: approximately 6 cm reported by the species factsheet; females tend to be larger and broader-bodied.', 'Maximum recorded adult size: the species care guide reports 60 mm standard length; standard length and total length are not interchangeable.', 'Sexual differences: mature females are generally broader and rounder, especially when gravid; juveniles are difficult to sex.', 'Expected lifespan in captivity: no sufficiently reliable species-specific figure confirmed.'] },
      { section: '3. Aquarium size and environment', notes: ['Suggested minimum aquarium volume, with assumptions: no reliable species-specific minimum confirmed; do not invent a litre figure.', 'Recommended aquarium dimensions — length, width and height: exact dimensions unresolved; prioritise a long, open bottom footprint for a group.', 'Required swimming space and usable footprint: leave clear substrate for group foraging and movement.', 'Suitable aquarium setup: soft-water, blackwater-influenced layout with gentle filtration, cover and open sand.', 'Water flow and current requirements: gentle filtration; avoid excessive current.', 'Oxygenation and surface movement requirements: maintain good oxygenation and surface movement without excessive flow.'] },
      { section: '4. Water parameters', notes: ['Temperature — preferred and tolerated range: the species care guide 20–26°C; the species database 22–26°C; older the species factsheet guidance is warmer. Conservative reference: 22–26°C, subject to source/locality.', 'pH — preferred and tolerated range: the species care guide 4.0–7.0; the species database gives a broader range. Wild habitat is acidic; favour stable soft acidic-to-neutral water.', 'GH (general hardness): the species care guide 1–5 dGH; wild habitat is very soft.', 'KH (carbonate hardness): no reliable species-specific target confirmed.', 'TDS (total dissolved solids): no reliable species-specific target confirmed; wild habitat is low conductivity.', 'Ammonia and nitrite: keep at 0 / undetectable.', 'Nitrate: keep low and avoid chronic accumulation.', 'Water stability requirements: avoid abrupt parameter swings; match source water and acclimate carefully.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Recommended substrate: fine sand.', 'Suitable substrate alternatives: smooth rounded gravel kept scrupulously clean.', 'Unsuitable or potentially harmful substrate: sharp or abrasive substrate.', 'Bottom-dwelling and foraging requirements: provide open bottom area for natural foraging.', 'Wood, rock, cave and shelter requirements: driftwood branches, leaf litter and sheltered cover.'] },
      { section: '6. Feeding and nutrition', notes: ['Natural diet: foraging omnivore taking small food items.', 'Dietary classification and feeding guild: omnivorous bottom forager.', 'Suitable aquarium foods: small sinking foods as a staple; offer variety.', 'Live food requirements or options: small live invertebrates, such as microworms or newly hatched Artemia, are options, especially for fry.', 'Frozen food requirements or options: suitably sized frozen invertebrate foods can add variety.', 'Feeding frequency and portion guidance: feed portions that reach the bottom and are eaten; monitor body condition and ensure all fish feed.', 'Feeding competition and feeding behaviour: do not rely on leftovers or algae-cleaning behaviour.'] },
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
    lifespanGrowthSourcing: 'Mostly commercially farmed according to Seriously Fish, including ornamental strains. Ask for captive-bred provenance; do not assume a colour strain is wild-type. Growth and lifespan remain unresolved.',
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
    lifespanGrowthSourcing: 'Adult standard length documented. Wild-caught/captive-bred trade proportions and lifespan need further research; ask for provenance if locality forms are relevant.',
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
  }
};


type CorySpeciesReview = {id:string;name:string;scientific:string;distribution:string;size:string;physical?:string;aquariumSize?:string;water:string;identity:string;social:string;breeding:string;sources:{label:string;url:string}[]};
const corySpeciesReviews: CorySpeciesReview[] = [{"id":"hoplisoma-axelrodi","name":"Axelrod’s Cory","scientific":"Hoplisoma axelrodi (Rössel, 1962); formerly Corydoras axelrodi","distribution":"Río Meta drainage, Colombia; precise localities remain limited.","size":"50 mm standard length. A separate record lists 4.2 cm standard length; retain the difference as a source-specific discrepancy.","physical":"Body markings vary from one to three dark lateral stripes; the principal stripe runs around the middle of the body. Females tend to be larger and broader-bodied than males, especially when carrying eggs. Approximate sex-specific lengths reported elsewhere are 4.5 cm for males and 5.0 cm for females.","aquariumSize":"No minimum aquarium size or base dimensions are listed in the main species account. Other care references differ, with one suggesting a 60 cm tank length and another suggesting 80 litres for a group of eight. Neither figure should be presented as a confirmed universal minimum; assess a long, open footprint, group size, adult body size, filtration and bioload together.","water":"Common-ground care guidance: Temperature 22–25°C; pH 6.5–7.0; GH approximately 2–12 dGH. KH: no defensible species-specific consensus found; maintain stable carbonate buffering rather than chasing an invented target. TDS: no reliable species-specific target has been established. Ammonia and nitrite: 0. Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with H. loxozonum and C/CW-numbered lookalikes traded as “deckeri”; trade names alone are not reliable for identification. C and CW are aquarium-hobby catalogue codes used to track lookalike or not-yet-formally-identified fish; they are not formal species names.","social":"Peaceful, gregarious; keep 4–6 minimum, preferably 6+ same species where footprint allows.","breeding":"Egg-layer. Females carry 2–4 eggs between the pelvic fins during fertilisation, then attach the sticky eggs to a surface; repeated cycles may produce around 100 eggs. Further fry details unresolved.","sources":[{"label":"Seriously Fish — Axelrod’s Cory: physical characteristics, aquarium size and water parameters","url":"https://www.seriouslyfish.com/species/hoplisoma-axelrodi/"},{"label":"AquaInfo — Axelrod’s Cory aquarium care and tank length","url":"https://aquainfo.nl/en/article/hoplisoma-axelrodi/"},{"label":"Fishipedia — Axelrod’s Cory aquarium recommendations","url":"https://www.fishi-pedia.com/fishes/corydoras-axelrodi/"},{"label":"ScotCat — Hoplisoma axelrodi factsheet: sex-specific size and water range","url":"https://www.scotcat.com/factsheets/hoplisoma_axelrodi.htm"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/12160"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-metae","name":"Bandit Cory","scientific":"Hoplisoma metae (Eigenmann, 1914); formerly Corydoras metae","distribution":"Upper Río Meta and tributaries, eastern Colombia.","size":"50 mm standard length; 4.8 cm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH 5–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Oblique dark posterior body bar ends at caudal-fin base without splitting; also called masked or Meta Cory.","social":"Peaceful, gregarious; maintain 4–6 or more of same species.","breeding":"Egg-layer; can be bred similarly to related Corydoradinae; species-specific fry timings not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-metae/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Hoplisoma&speciesname=metae"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"scleromystax-barbatus","name":"Bearded Cory","scientific":"Scleromystax barbatus (Quoy & Gaimard, 1824); formerly Corydoras barbatus","distribution":"Coastal drainages of southeastern Brazil, Rio de Janeiro to Santa Catarina; freshwater streams and ponds.","size":"90–100 mm standard length; 9.8 cm standard length.","water":"Common-ground care guidance: Temperature 20–24°C; pH 6.5–7.0; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Large-bodied Corydoradinae; males have facial bristles and are aggressively territorial toward other males. Needs substantial floor area; source recommends 120 × 45 cm base.","social":"Group-living, but multiple males should not be kept in small aquaria; plan sex composition and cover carefully.","breeding":"Egg-layer. Cooler, oxygenated water changes may stimulate spawning; eggs on glass, fine plants or spawning mops; incubation 3–4 days reported; fry need tiny live foods and excellent water quality.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/scleromystax-barbatus/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/Scleromystax-barbatus"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-aenea","name":"Bronze Cory","scientific":"Osteogaster aenea (Gill, 1858); formerly Corydoras aeneus","distribution":"Type locality Trinidad; wider South American range is taxonomically uncertain and may represent a complex of similar species.","size":"75 mm standard length.","water":"Common-ground care guidance: Temperature 23–27°C; pH 6.0–7.5; GH approximately 4–15 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Commercial “bronze Cory”, “schultzei” and “venezuelanus” names may be misapplied; most trade fish are farmed but lineage identity is unclear. Do not treat colour names as separate species.","social":"Peaceful, social; keep a same-species group, preferably 6+ if space and filtration permit.","breeding":"Captive breeding common in farmed bronze-coloured stocks, but commercial lineage identity often uncertain; avoid assigning detailed species-specific breeding protocol to unidentified strains.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-aenea/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"brochis-splendens","name":"Emerald Cory","scientific":"Brochis splendens (Castelnau, 1855); formerly Corydoras splendens","distribution":"Amazon basin in Brazil, Peru, Ecuador and Colombia; type locality Río Tocantins.","size":"80 mm standard length; large-bodied species.","water":"Common-ground care guidance: Temperature 22–28°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–15 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Aggregates in tributaries, backwaters, oxbows and marginal lakes. Juveniles may be sold as hi-fin Cory; 10–12 dorsal-fin rays help distinguish it from related Brochis.","social":"Peaceful and group-living; provide generous usable bottom area for adult size and bioload.","breeding":"Egg-layer; detailed species-specific incubation and fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-splendens/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-sp-cw010","name":"Gold Laser / Orange Laser Cory CW010","scientific":"Osteogaster sp. CW010; undescribed/unnamed taxon. Common and trade names include Gold Laser Cory, Orange Laser Cory and Peru Orange Stripe Cory.","distribution":"Reported from Pucallpa, Peru; CW010 is an aquarium-trade identification code, not a formal species name. Orange Laser and Peru Orange Stripe are commonly used names for this same CW010 fish, not evidence of separate species.","size":"ScotCat reports males about 5.5 cm and females about 6.0 cm; hobby references commonly describe adults around 6–7.5 cm, but the measurement basis and upper figure vary. Treat 5.5–6.0 cm as the sourced sex-specific report, not a guaranteed maximum.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"CW010 is the formal aquarium-trade code for this undescribed taxon. Gold Laser, Orange Laser and Peru Orange Stripe are common/trade names used for CW010; apparent gold, orange or bronze tone can shift with lighting, viewing angle and substrate. Do not create separate species identities or care rules for these names. Distinguish CW010 from CW014 and CW023 by verified specimen pattern and provenance; colour tone alone is insufficient.","social":"Group with conspecifics; precise field-based group number not found; use general Corydoradinae social guidance cautiously.","breeding":"No species-specific breeding and fry data verified; do not copy another species’ incubation time.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-julii","name":"Julii Cory","scientific":"Hoplisoma julii (Steindachner, 1906); formerly Corydoras julii","distribution":"Coastal river systems south of the Amazon delta in northeastern Brazil (Piauí, Maranhão, Pará and Amapá).","size":"55 mm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with H. trilineatum; H. julii usually has many distinct small head spots, while H. trilineatum often has vermiform markings, but patterns overlap. Collection locality matters.","social":"Peaceful, gregarious; same-species group, preferably 6+ where space allows.","breeding":"Egg-layer; breeding similar to related Corydoradinae; detailed species-specific fry data not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-julii/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"corydoras-septentrionalis","name":"Northern Cory","scientific":"Corydoras septentrionalis Gosline, 1940","distribution":"Orinoco River basin, South America.","size":"4.9 cm standard length.","water":"Common-ground care guidance: Temperature 22–25°C (observed spawning reference, not a tolerance range); pH 7.0–7.4 (observed spawning reference); GH 8–9 dGH (observed spawning reference).  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"The species is associated with spring habitats that have current. Retain Corydoras septentrionalis as the current record name; do not auto-assign Hoplisoma.","social":"Species-specific group-size evidence not found; display general Corydoradinae group guidance as general, not species-specific.","breeding":"Species-specific breeding and fry details not verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/46227"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-oiapoquense","name":"Oiapoque Cory","scientific":"Hoplisoma oiapoquense (Nijssen, 1972); formerly Corydoras oiapoquensis","distribution":"Oyapock River basin, Brazil and French Guiana; recorded upstream of the first rapids. Habitat and range are unusually localised.","size":"4.5 cm standard length; ScotCat reports males about 5.0 cm and females about 5.5 cm.","water":"Common-ground care guidance: Temperature 23–25°C; pH 6.0–7.2; GH reports span 2–25 dH; no narrower defensible consensus.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Valid as Hoplisoma oiapoquense (Nijssen, 1972). It is also recorded under the common name flag-tailed panda Cory; distribution is restricted to the Oyapock basin and upstream of first rapids. IUCN status: Least Concern in an assessment dated 26 September 2020; check the current assessment before treating this as up to date.","social":"General Corydoradinae group-living advice only; species-specific count not verified.","breeding":"No species-specific breeding details verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/"},{"label":"Taxonomic reference","url":"https://www.scotcat.com/callichthyidae/hoplisoma_oiapoquense.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"orange-laser-cory-trade","name":"Orange Laser Cory (CW010 trade-name alias)","scientific":"Osteogaster sp. CW010; the Orange Laser name is a common/trade name for the same CW010 taxon also called Gold Laser Cory or Peru Orange Stripe Cory. This is an alias record, not a separate species.","distribution":"Same identity and reported origin as Gold Laser Cory CW010: Pucallpa, Peru. Keep the alias searchable, but do not count or present it as a separate biological species.","size":"Use the CW010 figures: ScotCat reports males about 5.5 cm and females about 6.0 cm; hobby references commonly describe adults around 6–7.5 cm, with measurement basis varying.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"This record exists only so searches for “Orange Laser Cory” resolve to CW010. Gold Laser, Orange Laser and Peru Orange Stripe are common/trade names used for CW010. Reflective stripe colour can look yellow-gold or orange-bronze under different lighting, angles and substrates; this alone does not establish a different fish. CW014 and CW023 remain separate CW-coded taxa/listings unless specimen evidence proves otherwise.","social":"Apply the same CW010 care profile: peaceful, social Corydoradinae; maintain a same-species group, preferably 6 or more where aquarium footprint, filtration and feeding capacity permit. Provide smooth fine sand or other non-abrasive substrate, gentle-to-moderate flow with good oxygenation, and open bottom foraging space.","breeding":"Use the CW010 breeding evidence only; no separate Orange Laser breeding protocol is warranted because this is an alias, not a distinct taxon.","sources":[{"label":"ScotCat — CW010 / Gold Laser Cory, including Orange Laser trade name","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-cw023","name":"Orange Stripe Cory CW023","scientific":"Osteogaster sp. CW023; undescribed/unnamed taxon","distribution":"Reported from Peru; detailed locality needs confirmation.","size":"ScotCat reports males about 5.5 cm and females about 6.0 cm; not independently confirmed maximum.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"May prove a variant of O. aenea and may be same as CW014 from a different locality; keep identity provisional.","social":"Peaceful; conspecific group with sufficient bottom area; specific group count not documented.","breeding":"No detailed CW023 breeding evidence verified; do not copy incubation figures from other species.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw023.htm"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-panda","name":"Panda Cory","scientific":"Hoplisoma panda; formerly Corydoras panda","distribution":"Peru; commonly associated with upper Amazon region.","size":"50 mm standard length.","water":"Common-ground care guidance: Temperature 22–25°C; pH 6.5–7.4; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Pale body with dark eye mask and caudal-peduncle marking. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and group-living; same-species group, preferably 6+ where space permits.","breeding":"Captive breeding documented; related Corydoras conditioning practices described, but species-specific fry details need verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-panda"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-paleatum","name":"Peppered Cory","scientific":"Hoplisoma paleatum; formerly Corydoras paleatus","distribution":"Southern Brazil, Uruguay, Paraguay and Argentina; rivers, tributaries, pools and small lakes.","size":"70 mm standard length.","water":"Common-ground care guidance: Temperature 22–23°C (conservative overlap; cooler source discrepancy noted separately); pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  A cooler published range of 18–23°C conflicts with the 22–26°C range used as the main care reference. Keep the lower figure separate rather than blending it into the normal shared care target. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Commonly farmed for trade; wild specimens may be more vividly coloured. Sandy substrate supports natural foraging; poorly maintained gravel can damage barbels.","social":"Peaceful, gregarious; same-species group, preferably 6+ with adequate floor area.","breeding":"Egg-layer; captive breeding known, but species-specific incubation/fry schedule not verified in current sources.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-paleatum/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"gastrodermus-pygmaeus","name":"Pygmy Cory","scientific":"Gastrodermus pygmaeus; formerly Corydoras pygmaeus","distribution":"Appears endemic to Rio Madeira basin, Brazil.","size":"30 mm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.4–7.5; GH soft to moderately hard; approximately 4–8 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Unlike most Corydoradinae, often swims in midwater. Tiny mouth; ensure food particle size suits it.","social":"Highly social; Keep at least 6, preferably 10 or more. Avoid predatory tankmates.","breeding":"Can be bred; fry require extra care because of their very small size and need tiny first foods.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-pygmaeus"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"osteogaster-rabauti","name":"Rabaut’s Cory","scientific":"Osteogaster rabauti; formerly Corydoras rabauti","distribution":"Known mainly from Río Javari along Brazil–Peru border; possible Colombia occurrence uncertain. Records suggest floodplain lakes, oxbows and river habitats.","size":"65 mm standard length.","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.2; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often confused with O. zygata: O. rabauti’s broad dark upper stripe extends onto lower caudal peduncle; O. zygata stripe remains upper-side. Albino form sometimes available.","social":"Peaceful and group-living; same-species group with open bottom footprint.","breeding":"Egg-layer; fry raising requires excellent water quality; precise incubation/first-food evidence still needs confirmation.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-rabauti"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-simile","name":"Similis Cory (Smudge Spot Cory)","scientific":"Hoplisoma simile; formerly Corydoras similis","distribution":"Rio Madeira basin, Brazil; small tributaries, creeks, pools and flooded forest.","size":"60 mm standard length.","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.0; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Can be confused with Gastrodermus guapore, H. caudimaculatum, C. ourastigma and Brochis spectabilis; compare snout and caudal-peduncle blotch.","social":"Peaceful and group-living; same-species group, preferably 6+ where possible.","breeding":"Egg-layer at subfamily level; species-specific incubation and fry timings not confirmed.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-simile"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"brochis-arcuata","name":"Skunk Cory (C020)","scientific":"Brochis arcuata; formerly Corydoras arcuatus","distribution":"Upper Amazon in Brazil, Peru, Ecuador and Colombia.","size":"55 mm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Also called arched Cory/C020. Similar H. urucu differs in snout shape and stripe ending; C. narcissus and CW036 are larger lookalikes.","social":"Peaceful, group-living; same-species group and adequate floor area.","breeding":"Species-specific incubation/fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-arcuata"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-sterbai","name":"Sterbai’s Cory","scientific":"Hoplisoma sterbai; formerly Corydoras sterbai","distribution":"Bolivia and Brazil.","size":"65 mm standard length.","water":"Common-ground care guidance: Temperature 24–26°C; pH 6.5–7.5; GH approximately 5–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Light spots on dark head. Most aquarium-trade fish are commercially farmed. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and gregarious; same-species group and clean, open bottom area.","breeding":"Considered relatively easy to spawn; conditioning and cooler, oxygenated water changes described; exact fry schedule needs dedicated verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-sterbai"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"gastrodermus-hastatus","name":"Tail-spot Pygmy Cory","scientific":"Gastrodermus hastatus; formerly Corydoras hastatus","distribution":"Wide Amazon and Río Paraguay basin distribution: Brazil, Bolivia, Paraguay and northeastern Argentina; the type locality is near Parintins, Amazonas, Brazil. Mostly found in shallow marginal channels, backwaters, swamps, floodplain lakes and smaller tributaries.","size":"32 mm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Small-bodied species; do not infer a tiny aquarium footprint from body size alone.","social":"Maintain a substantial same-species group; open water and surface cover; tiny size does not remove bioload/space needs.","breeding":"Species-specific fry details need confirmation; first foods must be suitably tiny.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-hastatus/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"hoplisoma-trilineatum","name":"Three-lined Cory","scientific":"Hoplisoma trilineatum; formerly Corydoras trilineatus","distribution":"Amazon basin in Colombia, Peru and Brazil; coastal rivers of Suriname; small tributaries, creeks, pools and flooded forest.","size":"55 mm standard length.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no reliable species-specific target has been established. Ammonia 0 and nitrite 0; keep nitrate low Nitrate: keep low, aiming for no more than 20 mg/L above the source-water baseline.. Where independent species-specific evidence is limited, treat the published range as provisional rather than as a confirmed multi-source consensus.","identity":"Often sold as Julii Cory; many fish labelled H. julii are H. trilineatum. Head pattern can help but overlaps; provenance important.","social":"Peaceful, hardy, group-living; Keep at least six.","breeding":"One of the easier Corydoradinae to spawn; cooler water changes and increased oxygenation/current may stimulate spawning. Exact incubation/fry data require separate verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-trilineatum/"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]},{"id":"corydoras-elisae","name":"Two-point Cory (listing identity unresolved)","scientific":"Corydoras ellisae Gosline, 1940 is a junior synonym of Corydoras aurofrenatus according to FishBase.","distribution":"If record refers to C. aurofrenatus, use accepted species account; do not infer locality from synonym alone.","size":"No size assigned until catalogue identity reconciled to verified specimen.","water":"No species-specific water values assigned until identity reconciled.","identity":"C. ellisae as synonym of C. aurofrenatus (Goldhead Cory). Common name “Two-point Cory” and supplied specimen identity need verification; do not silently rename listing.","social":"General Corydoradinae group guidance only until identity confirmed.","breeding":"No species-specific breeding data assigned until identity resolved.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Nomenclature/SynonymSummary.php?GSID=4845&GenusName=Corydoras&ID=112117&SpecCode=48825&SpeciesName=ellisae&SynonymsRef=123578"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.se/summary/Corydoras-ellisae"},{"label":"Landelijk InformatieCentrum Gezelschapsdieren (LICG) — Armour catfish species water-parameter table (May 2022)","url":"https://www.licg.nl/media/5236/pantsermeervallen_bijsluiter5_3apr.pdf"},{"label":"Ornamental Aquatic Trade Association (OATA) — Freshwater catfish general water-quality guidance","url":"https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/"},{"label":"Comprehensive Corydoras husbandry protocol (peer-reviewed)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/"}]}];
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
    appliedResearchNotes: [
      ...(base.appliedResearchNotes || []).filter(note => note.section !== '4. Water parameters'),
      {section:'1. Fish identification',notes:['Common name: '+review.name+'.','Scientific name: '+review.scientific+'.','Natural distribution: '+review.distribution,review.identity]},
      {section:'2. Physical characteristics',notes:['Adult size and measurement: '+review.size,...(review.physical ? ['Body shape and distinguishing features: '+review.physical] : [])]},
      {section:'3. Aquarium size and environment',notes:[...(review.aquariumSize ? ['Species-specific aquarium size: '+review.aquariumSize] : [])]},
      {section:'4. Water parameters',notes:[review.water]},
      {section:'7. Behaviour and temperament',notes:[review.social]},
      {section:'8. Tankmates and compatibility',notes:['Assess adult community compatibility separately from risk to eggs, fry and shrimplets; do not use a blanket incompatible label without a specific predation, aggression, water or competition reason.']},
      {section:'9. Breeding and reproduction',notes:[review.breeding]},
      {section:'11. Special considerations',notes:[]}
    ],
    sources:review.sources
  };
}

export const FISH_RESEARCH_BATCH_001_IDS = [
  'nimbochromis-venustus','toxotes-jaculatrix','toxotes-microlepis','toxotes-chatareus',
  'enteromius-fasciolatus','dawkinsia-assimilis','amatolacypris-trevelyani','puntius-titteya',
  'desmopuntius-endecanalis','eirmotus-octozona','dawkinsia-filamentosa','desmopuntius-pentazona',
  'haludaria-fasciata','enteromius-unitaeniatus','puntigrus-tetrazona','betta-splendens',
  'herotilapia-multispinosa','anomalochromis-thomasi','apistogramma-agassizii','pterophyllum-altum'
];
