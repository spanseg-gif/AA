import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;

const feeding = [
  'Adult feeding frequency: No species-specific captive schedule was verified. One small, measured evening feeding daily is a practical starting point only; adjust to body condition and uneaten food.',
  'Juvenile feeding frequency: No verified juvenile schedule was found. Offer small, suitably sized meals daily during active growth and confirm that food reaches the fish.',
  'Fry feeding frequency: Captive breeding and fry-rearing schedules are not documented in the sources reviewed.',
  'Suitable food types: Benthic invertebrates are the documented natural food category. Aquarium foods reported include bloodworm, brine shrimp and finely chopped seafood; offer appropriately sized sinking foods.',
  'Feeding behaviour and method: A bottom-feeding, cryptic sole. It feeds mainly in the evening according to aquarium trade observations; use target feeding to place food directly on the sand near the fish.',
  'Portion sizes: No measured species-specific ration is available. Begin with a small portion that is consumed promptly and adjust using body condition and observed intake.',
  'Feeding access in community aquariums: Slow feeding makes it vulnerable to being outcompeted. Choose calm, non-competitive tankmates and ensure the sole receives food before faster fish remove it.',
  'Leftover food and removal: Remove uneaten meaty food promptly from the sand and siphon trapped organic waste without disturbing the fish unnecessarily.',
  'Signs of underfeeding: Progressive thinning, poor body condition, reduced activity or repeated failure to locate food; check competition and health as well as ration size.',
  'Signs of overfeeding: Persistent food remains, excess organic debris, fouled sand or declining water quality. Do not leave meaty foods to decay in the substrate.'
];

const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({
  id,
  status: 'research-incomplete',
  ...data,
});

const genericFeeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.',
  'Juvenile feeding frequency: No species-specific juvenile schedule was verified; offer appropriately sized small meals daily during active growth and monitor condition.',
  'Fry feeding frequency: Captive fry schedule and first foods are not established in the sources reviewed.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration is established. Offer modest portions, observe consumption and adjust.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten meaty foods promptly and siphon trapped organic waste before decomposition.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food; assess health and competition too.',
  'Signs of overfeeding: Persistent leftovers, bloating where relevant, excess waste, fouled substrate or deteriorating water quality.'
];

export const BRACKISH_FISH_RESEARCH_BATCH_04: Record<string, Draft> = {
  'brachirus-panoides': profile('brachirus-panoides', {
    reviewedOn: '2026-12-27',
    identification: 'Indian Tongue Sole — Brachirus panoides (Bleeker, 1851), a true sole in the family Soleidae. Aquarium trade names include Freshwater Sole, False Freshwater Sole, False Pan Sole and Tonguefish. Older combinations include Euryglossa panoides and Synaptura panoides; retain these as search aliases, not separate catalogue entries.',
    adultSizeAndFootprint: 'Maximum recorded length is about 20 cm total length. It is a flat, bottom-dwelling fish, so usable floor area matters more than tank height. A specialist atlas recommends a large aquarium in the 151–341 L class, with a typical example around 284 L and a 122 × 46 cm base. Treat this as a conservative specialist recommendation, not a scientifically validated minimum.',
    originAndHabitat: 'Recorded from Thailand to Indonesia. It lives on the bottom in estuaries and lower river reaches, including freshwater-influenced river mouths. Adults are commonly reported from river mouths; juveniles have been collected in freshwater. Do not assume every specimen has been collected at the same salinity.',
    waterAndStability: 'Euryhaline, with freshwater and brackish habitat records. Aquarium specialist guidance favours a slight salt addition for long-term keeping, while juvenile specimens have been collected in pure freshwater. No reliable species-specific SG, ppt, temperature, pH or hardness target was established in the reviewed sources. Do not copy a general brackish range or prescribe a fixed salinity without confirming collection history and acclimation.',
    flowOxygenSubstrate: 'Provide a broad, open bottom with fine, soft sand that the fish can rest on or partly bury in. Maintain clean, well-filtered, well-oxygenated water. Its natural habitat includes estuary bottoms and lower river channels; a precise aquarium current target is not established, so avoid assuming it requires strong flow.',
    socialBehaviour: 'A cryptic, slow-moving bottom fish. Aquarium observations describe it as peaceful, but it is a slow feeder and can lose food to fast tankmates. A minimum group size and conspecific social requirements are not documented; do not invent a shoal requirement.',
    dietAndHealth: 'Natural diet is benthic invertebrates. Aquarium feeding reports include bloodworm, brine shrimp and finely chopped seafood. Feed sinking foods near the fish, preferably when activity increases in the evening, and confirm that it is actually eating. Species-specific disease patterns and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum recorded length is approximately 20 cm TL. Captive lifespan, growth rate and captive-breeding availability were not verified. Trade labels can be broad; confirm the specimen against Brachirus panoides rather than assuming every fish sold as “freshwater sole” is this species.',
    breeding: 'Courtship, spawning, eggs, larval development and captive breeding are not documented in the sources reviewed. Do not infer a breeding protocol from other soles or flatfish.',
    communitySuitability: {
      verdict: 'Conditional',
      reason: 'Potentially suitable only with calm tankmates that will not outcompete a slow, bottom-feeding fish and with a broad soft-sand footprint. Avoid fast, boisterous feeders and small benthic invertebrates that may be taken as food. Match salinity to the specimen’s collection and acclimation history; do not treat freshwater trade acclimation as proof that all adults should be kept permanently in freshwater.'
    },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species requirements have not been verified against official schedules. Check before acquisition or movement; never release aquarium fish.',
    unresolved: [
      'Verify the exact salinity and acclimation history of individual traded specimens; no universal SG or ppt target is established.',
      'Confirm species-specific temperature, pH, GH and KH ranges from primary field data.',
      'Establish a defensible minimum footprint and adult bioload recommendation; the large-tank figure is a specialist recommendation only.',
      'Verify captive lifespan, growth rate, sex differences and health sensitivities.',
      'Research species-specific reproductive biology and whether captive breeding has ever been documented.',
      'Check current South African import, possession and invasive-species requirements.'
    ],
    sources: [
      { label: 'FishBase — Brachirus panoides', url: 'https://www.fishbase.se/summary/Brachirus_panoides.html' },
      { label: 'Aquarist Atlas — Brachirus panoides', url: 'https://www.aquaristatlas.com/oddballs/brachirus-panoides/' },
      { label: 'Aquarium Glaser — Euryglossa panoides', url: 'https://www.aquariumglaser.de/en/26-flatfishes/euryglossa_panoides_en/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Brachirus panoides', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=57489' },
      { label: 'Wazeer’s Aquariums — Freshwater Sole', url: 'https://www.wazeersaquariums.co.za/tropical/brackish-water-fish/monos-archers-assorted/sole-fish' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult maximum is approximately 20 cm TL. Prioritise a broad sand-covered footprint; a specialist recommendation is 151–341 L, with a typical example around 284 L and a 122 × 46 cm base. This is not a validated minimum.'] },
      { section: '4. Water parameters', notes: ['Naturally euryhaline; recorded in freshwater and brackish lower rivers/estuaries. Juveniles have been collected in freshwater, while adult river-mouth records support a slight salt addition as a long-term option. No exact SG/ppt or species-specific temperature/pH/hardness range is verified.'] },
      { section: '6. Feeding and nutrition', notes: feeding },
      { section: '9. Breeding and reproduction', notes: ['No verified species-specific courtship, spawning, egg, larval or captive-breeding information was found. Keep these fields unresolved rather than borrowing from other flatfish.'] }
    ]
  })


  'allenbatrachus-grunniens': profile('allenbatrachus-grunniens', {
    reviewedOn: '2026-12-27',
    identification: 'Grunting Toadfish — Allenbatrachus grunniens (Linnaeus, 1758). Also called Grunting Frogfish. Older combinations include Cottus grunniens; retain taxonomic synonyms as search terms only.',
    adultSizeAndFootprint: 'Maximum recorded length is about 30 cm total length. A large bottom footprint and robust filtration are needed for an ambush predator of this size. A specialist atlas places it in the 151–341 L class; treat that as a broad recommendation, not a validated minimum.',
    originAndHabitat: 'Indo-West Pacific, including the Gulf of Thailand and Mekong delta. A bottom-dwelling fish of muddy estuaries and coastal waters; records include brackish and marine habitats. It is euryhaline and can tolerate freshwater in captivity, but that tolerance does not make freshwater its preferred natural habitat.',
    waterAndStability: 'FishBase reports brackish and marine habitat, with pH 7.8–8.5 and tropical temperature records around 23–28°C. Aquarium specialist advice recommends adding salt for long-term keeping, with one source giving 5–15 g/L. This is source-specific guidance, not a universal SG target; verify units and acclimation history before applying it. No reliable GH/KH target was found.',
    flowOxygenSubstrate: 'A bottom ambush predator associated with muddy estuary bottoms. Provide stable, clean water, a broad bottom area and secure shelter. A precise aquarium flow target and substrate grain size are not established; avoid sharp décor that could injure the fish during maintenance.',
    socialBehaviour: 'A sedentary predator. Aquarium trade observations describe it as peaceful toward conspecifics and fish too large to swallow, but small fish are prey. Do not infer a group requirement; no verified captive group minimum was found.',
    dietAndHealth: 'Carnivorous ambush predator with a broad mouth; suitable foods should be appropriately sized meaty prey. Species-specific nutritional ratios and captive health sensitivities remain unverified. Dorsal and likely opercular spines are venomous and can cause painful injuries; use tools rather than bare hands when handling.',
    lifespanGrowthSourcing: 'Maximum recorded size is about 30 cm TL. Captive lifespan, growth rate and captive-bred availability remain unverified. South African legal/import status has not been checked.',
    breeding: 'Toadfish males are known to call and guard eggs attached to shelter surfaces, but a species-specific captive spawning and fry-rearing protocol for A. grunniens was not established in the reviewed sources. Do not present family-level behaviour as a confirmed aquarium breeding guide.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for an experienced keeper with a large, species-appropriate brackish or marine setup. It may coexist with robust fish too large to swallow, but small tankmates are prey and venomous spines create a handling hazard. Not suitable for a routine community aquarium.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify exact long-term captive salinity target and acclimation schedule.','Confirm minimum footprint, shelter design and flow needs.','Research complete captive diet, lifespan, disease risks and medication sensitivities.','Verify species-specific courtship, egg care and fry-rearing details.','Check current South African legal/import and invasive-species status.'],
    sources: [
      { label: 'FishBase — Allenbatrachus grunniens', url: 'https://www.fishbase.org/summary/Allenbatrachus-grunniens.html' },
      { label: 'Aquarist Atlas — Grunting Toadfish', url: 'https://www.aquaristatlas.com/oddballs/allenbatrachus-grunniens/' },
      { label: 'Aquarium Glaser — Allenbatrachus grunniens', url: 'https://www.aquariumglaser.de/en/16-toadfishes/allenbatrachus-grunniens-2/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Allenbatrachus grunniens', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=57022' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult maximum is about 30 cm TL. Use a large bottom footprint and secure shelter; the specialist 151–341 L category is not a validated minimum.'] },
      { section: '4. Water parameters', notes: ['Natural habitat is brackish/marine estuaries and coastal mud bottoms. FishBase records pH 7.8–8.5 and tropical temperature records around 23–28°C. One aquarium source recommends 5–15 g/L salt; confirm suitability for the individual fish and do not treat this as a universal SG target.'] },
      { section: '6. Feeding and nutrition', notes: genericFeeding('Appropriately sized meaty animal prey; detailed species-specific nutrient balance remains unverified.', 'Ambush-feeding predator; offer food where the fish can take it without competition and confirm ingestion.', 'Avoid small fish and invertebrates that may be taken as prey; tankmates must be too large to swallow and compatible with salinity.') },
      { section: '11. Special considerations', notes: ['Dorsal and likely opercular spines are venomous; punctures can be painful and may trigger allergic reactions. Avoid bare-hand handling.'] }
    ]
  }),
  'monodactylus-kottelati': profile('monodactylus-kottelati', {
    reviewedOn: '2026-12-27',
    identification: "Kottelat's Moony — Monodactylus kottelati Pethiyagoda, 1991. A small member of the moonyfish family. Do not confuse with Silver Moony or African Moony; this is a distinct accepted species.",
    adultSizeAndFootprint: 'Maximum recorded size is about 7.8 cm standard length. A specialist atlas places it in a medium aquarium class (57–151 L) and gives a typical example around 110 L; this is a broad recommendation, not a validated minimum. Provide open swimming space and do not size it like the much larger Silver or African Moony.',
    originAndHabitat: 'Known from Sri Lanka and eastern India, with the type locality at Puttalam Lagoon in Sri Lanka. FishBase records brackish and marine habitat and describes it as mainly coastal; the Atlas also reports freshwater occurrence. The freshwater claim is not corroborated by the FishBase environment summary reviewed here.',
    waterAndStability: 'Brackish and marine conditions are supported by the available species records. No dependable species-specific SG, ppt, temperature, pH or hardness target was verified. Do not copy the ranges for Silver Moony or African Moony to this species.',
    flowOxygenSubstrate: 'A small coastal/neritic shoaling fish. Provide clean, stable, well-oxygenated water and unobstructed swimming room. Detailed substrate, current and cover preferences remain unresolved.',
    socialBehaviour: 'Moonyfishes are generally shoaling, but a species-specific aquarium group minimum for M. kottelati was not established. Do not invent a number; observe social behaviour and avoid keeping it with predatory or much larger fish.',
    dietAndHealth: 'Species-specific diet and feeding trials were not documented in the sources reviewed. Use a varied, appropriately sized omnivorous marine/brackish fish diet only as a cautious husbandry starting point, and verify acceptance. Do not assume a precise feeding schedule or nutritional ratio.',
    lifespanGrowthSourcing: 'Maximum size is about 7.8 cm SL. Captive lifespan, growth curve and trade availability are poorly documented; it is reportedly traded occasionally from Thailand. IUCN status is Not Evaluated.',
    breeding: 'Captive spawning, eggs, larvae and parental care were not documented in the sources reviewed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only in a stable brackish/coastal-style aquarium with appropriately small, peaceful tankmates and enough open swimming room. Species-specific social and feeding requirements are poorly documented, so stocking compatibility should remain provisional.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve the freshwater occurrence claim against primary locality records.','Verify species-specific salinity, temperature, pH, hardness and flow requirements.','Establish captive diet, feeding behaviour, group size and lifespan.','Research reproductive biology and captive breeding.','Check current South African legal/import and invasive-species status.'],
    sources: [
      { label: 'FishBase — Monodactylus kottelati', url: 'https://www.fishbase.my/FieldGuide/FieldGuideSummary.php?GenusName=Monodactylus&SpeciesName=kottelati' },
      { label: "Aquarist Atlas — Kottelat's Moony", url: 'https://www.aquaristatlas.com/oddballs/monodactylus-kottelati/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Monodactylus kottelati', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=5809' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum recorded size is 7.8 cm SL. A medium aquarium category is suggested by the specialist atlas, but the exact minimum and group footprint remain unverified.'] },
      { section: '4. Water parameters', notes: ['FishBase records brackish and marine habitat; the species is mainly coastal. Atlas also reports freshwater occurrence, but that is not corroborated by the FishBase summary reviewed. No exact captive SG/ppt range is established.'] },
      { section: '6. Feeding and nutrition', notes: genericFeeding('Species-specific diet is not documented. A varied, appropriately sized brackish/marine omnivore diet is only a cautious starting point pending better evidence.', 'Offer small foods in the water column and observe acceptance; the exact natural feeding mode is unresolved.', 'Use small peaceful tankmates and monitor that all individuals feed; avoid predatory fish that could consume this small moony.') },
      { section: '9. Breeding and reproduction', notes: ['No species-specific spawning, egg, larval or captive-breeding information was verified.'] }
    ]
  }),
  'cynoglossus-puncticeps': profile('cynoglossus-puncticeps', {
    reviewedOn: '2026-12-27',
    identification: 'Speckled Tonguesole — Cynoglossus puncticeps (Richardson, 1846), a tonguefish in Cynoglossidae. Historical synonyms include Cynoglossus brevis and Plagusia puncticeps; retain them as search aliases, not separate species.',
    adultSizeAndFootprint: 'Maximum recorded size is about 35 cm standard length, so total length is greater. A specialist atlas places it in an extra-large aquarium class (341–662 L), with a typical example around 473 L and a long footprint. This is a broad recommendation rather than a verified minimum.',
    originAndHabitat: 'Indo-West Pacific, from India east through the Malay Archipelago and South China Sea to the Philippines, northwest Australia and New Guinea. Found on sandy and muddy continental-shelf bottoms and in lower flowing rivers and estuaries. FishBase records freshwater, brackish and marine environments.',
    waterAndStability: 'Naturally occurs across freshwater, brackish and marine environments, including estuaries and lower rivers. No reliable species-specific captive SG/ppt, temperature, pH or hardness target was established. Match conditions to collection history and do not assume a fixed salinity requirement from broad habitat labels.',
    flowOxygenSubstrate: 'A demersal flatfish associated with sand and mud. Provide a large, unobstructed bottom with soft sand and stable, well-oxygenated water. Avoid sharp substrate. Species-specific current and lighting requirements remain unverified.',
    socialBehaviour: 'A cryptic bottom predator. Small benthic animals and fish may be at risk; no reliable captive group or conspecific behaviour data were found. It is not an ordinary community fish.',
    dietAndHealth: 'Feeds mainly on benthic invertebrates in the wild. Species-specific captive diet trials and health sensitivities remain poorly documented. Offer appropriately sized sinking meaty foods and verify acceptance before relying on a routine.',
    lifespanGrowthSourcing: 'Maximum recorded size is about 35 cm SL. Captive lifespan, growth rate and routine ornamental trade suitability are not established; the Atlas notes a trade listing but no husbandry details from the supplier.',
    breeding: 'Species-specific courtship, eggs, larvae and captive breeding were not documented in the reviewed sources.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for an ordinary home community aquarium. It reaches a large adult size, requires a specialist soft-bottom system and has poorly documented captive husbandry. Small benthic tankmates may be prey.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify precise captive salinity and transition requirements.','Confirm adult total length, minimum footprint and appropriate substrate depth.','Research species-specific feeding, captive lifespan and health sensitivities.','Verify reproduction and larval requirements.','Check South African import, possession and invasive-species status.'],
    sources: [
      { label: 'FishBase — Cynoglossus puncticeps', url: 'https://www.fishbase.org/summary/4807' },
      { label: 'Aquarist Atlas — Speckled Tonguesole', url: 'https://www.aquaristatlas.com/oddballs/cynoglossus-puncticeps/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Cynoglossus puncticeps', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4279' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum recorded size is 35 cm SL. A long, soft-bottom specialist aquarium is required; the 341–662 L category is a broad recommendation, not a proven minimum.'] },
      { section: '4. Water parameters', notes: ['FishBase records freshwater, brackish and marine environments. Wild records include continental shelf, lower flowing rivers and estuaries. No single captive salinity target is supported.'] },
      { section: '6. Feeding and nutrition', notes: genericFeeding('Benthic invertebrates are the documented main natural food. Captive foods and nutrient ratios remain insufficiently studied.', 'A bottom-feeding predator; deliver suitable sinking foods to the sand and verify feeding.', 'Do not house with small bottom fish or invertebrates that may be taken as prey; ensure the sole is not outcompeted.') },
      { section: '9. Breeding and reproduction', notes: ['Species-specific reproductive and captive-breeding details were not found.'] }
    ]
  }),
  'datnioides-polota': profile('datnioides-polota', {
    reviewedOn: '2026-12-27',
    identification: 'Four-barred Tigerfish — Datnioides polota (Hamilton, 1822). Also called Indian Tigerfish, Datnoid and Silver Tiger Perch. Older combinations include Coius polota and Datnioides polata; keep these as search aliases.',
    adultSizeAndFootprint: 'Maximum recorded size is about 30 cm standard length. A specialist aquarium source gives a minimum base of 180 × 60 cm and approximately 648 L; this is a serious large-aquarium requirement, not a small brackish community fish.',
    originAndHabitat: 'Recorded from India to Indonesia and New Guinea. It occurs in brackish water at large river mouths and coastal lagoons, and also in freshwater lakes and rivers above tidal influence. The presence of freshwater populations does not remove its natural brackish habitat association.',
    waterAndStability: 'FishBase records freshwater and brackish habitats and a tropical temperature range around 22–26°C. Specialist aquarium guidance recommends a brackish regime with marine salt added; one source describes about 10–20% seawater strength. No exact universal SG target was established. Maintain stable salinity and avoid rapid changes.',
    flowOxygenSubstrate: 'Provide a very large, well-filtered aquarium with substantial swimming room. Juveniles benefit from structured cover such as branches or mangrove-root-like décor; adults appreciate some surface cover. Strong filtration is needed for a predatory fish with a substantial bioload.',
    socialBehaviour: 'Predatory perch that may consume fish and crustaceans. No reliable species-specific group minimum or conspecific aggression threshold was established. Do not assume it must be kept in a group; ensure any tankmates are too large to be prey and compatible with the water regime.',
    dietAndHealth: 'Wild diet includes fishes, prawns, crabs and some insect larvae. Captive feeding should be varied and meaty, using suitable whole foods and prepared carnivore diets where accepted. Avoid relying on feeder fish as the sole diet; detailed nutritional ratios and medication sensitivities remain unresolved.',
    lifespanGrowthSourcing: 'Maximum recorded size is about 30 cm SL; common length is lower in some records. Captive lifespan, growth curve and captive-bred availability were not verified. IUCN status is Least Concern (2019).',
    breeding: 'Captive breeding and species-specific courtship, egg and larval details were not documented in the reviewed sources.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a very large, specialist brackish aquarium with robust, similarly sized tankmates. It is a predator and may eat fish and crustaceans; the cited minimum base is 180 × 60 cm. Not suitable for small community tanks.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm exact SG/ppt and salinity transition protocol.','Verify temperature and water chemistry across populations.','Establish social/group requirements and conspecific aggression.','Research captive lifespan, growth, nutritional needs and breeding.','Check South African legal/import and invasive-species status.'],
    sources: [
      { label: 'FishBase — Datnioides polota', url: 'https://www.fishbase.se/summary/Datnioides-polota.html' },
      { label: 'Aquarist Atlas — Four-barred Tigerfish', url: 'https://www.aquaristatlas.com/oddballs/datnioides-polota/' },
      { label: 'Seriously Fish — Datnioides polota', url: 'https://www.seriouslyfish.com/species/datnioides-polota/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Datnioides polota', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=5875' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult maximum is about 30 cm SL. A specialist source gives a 180 × 60 cm minimum base (~648 L); treat it as a serious large-aquarium threshold, not a generic recommendation.'] },
      { section: '4. Water parameters', notes: ['Occurs in brackish river mouths/coastal lagoons and also freshwater lakes/rivers above tidal influence. FishBase reports 22–26°C. Specialist guidance recommends brackish conditions, around 10–20% seawater strength; exact SG/ppt is not specified.'] },
      { section: '6. Feeding and nutrition', notes: genericFeeding('Fish, prawns, crabs and some insect larvae are documented natural foods; provide a varied meaty carnivore diet.', 'Predatory feeder; use appropriately sized foods and monitor body condition rather than relying on live feeder fish.', 'Small fish and crustaceans may be eaten; only robust, similarly sized tankmates should be considered.') },
      { section: '9. Breeding and reproduction', notes: ['No reliable captive spawning, egg or larval protocol was established in the sources reviewed.'] }
    ]
  }),
  'polynemus-paradiseus': profile('polynemus-paradiseus', {
    reviewedOn: '2026-12-27',
    identification: 'Paradise Threadfin — Polynemus paradiseus Linnaeus, 1758. Also called Paradise Fish in some sources; avoid confusing that name with the unrelated Paradise Fish, Macropodus opercularis. Synonyms include Polynemus aureus, P. longifilis, P. risua and P. toposui.',
    adultSizeAndFootprint: 'Maximum recorded length is about 30 cm, although the FishBase length notation is NG and should not be silently converted to standard or total length. A specialist atlas places it in an extra-large aquarium class (341–662 L), with a typical example around 473 L. A validated minimum footprint was not found.',
    originAndHabitat: 'Eastern Indian Ocean and western Pacific, from the west coast of India to Thailand. An estuarine demersal fish of sandy bottoms; it regularly enters freshwater during the breeding season. This is a life-cycle movement, not proof that a freshwater aquarium is suitable year-round.',
    waterAndStability: 'FishBase records freshwater, brackish and marine environments and describes the species as amphidromous. No reliable captive SG/ppt, temperature, pH or hardness target was established. Avoid a fixed salinity schedule without population and life-stage evidence.',
    flowOxygenSubstrate: 'A bottom-associated fish from sandy habitats. Provide a large, open aquarium with a broad sand area, clean water and strong oxygenation. Detailed flow, substrate depth and shelter needs remain unverified.',
    socialBehaviour: 'Species-specific aquarium group behaviour and conspecific aggression are poorly documented. It is a predatory fish and may consume smaller fish; do not assign a shoal minimum from other threadfins.',
    dietAndHealth: 'Wild diet includes crustaceans (especially shrimps), small fishes and benthic organisms. Captive foods should be appropriately sized and meaty; exact nutritional requirements and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum reported length is around 30 cm, but the measurement convention needs confirmation. Captive lifespan, growth curve and captive-bred availability were not verified. It is also a fishery species in parts of its range.',
    breeding: 'FishBase reports regular freshwater entry during the breeding season, but detailed spawning, egg, larval and captive-rearing information was not verified. Do not assume a simple aquarium breeding protocol.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large, specialist estuarine aquarium with appropriately sized tankmates and a carefully researched salinity plan. It may prey on small fish and invertebrates and has poorly documented captive husbandry; not suitable for an ordinary community aquarium.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm exact adult length measurement and minimum tank footprint.','Research salinity and movement by life stage, including breeding migration.','Verify captive diet, lifespan, growth and social behaviour.','Research eggs, larvae and any captive-breeding records.','Check South African legal/import and invasive-species status.'],
    sources: [
      { label: 'FishBase — Polynemus paradiseus', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Polynemus&SpeciesName=paradiseus' },
      { label: 'Aquarist Atlas — Paradise Threadfin', url: 'https://www.aquaristatlas.com/oddballs/polynemus-paradiseus/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Polynemus paradiseus', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=6201' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['About 30 cm is reported, but FishBase uses an NG length notation; do not relabel it SL or TL without confirmation. Specialist atlas suggests an extra-large aquarium class.'] },
      { section: '4. Water parameters', notes: ['Recorded from freshwater, brackish and marine environments. It enters freshwater regularly during breeding season. This does not establish a year-round freshwater captive target; no universal salinity schedule is verified.'] },
      { section: '6. Feeding and nutrition', notes: genericFeeding('Crustaceans (especially shrimps), small fishes and benthic organisms are documented natural foods.', 'Bottom-associated predator; offer suitable meaty foods and verify that food reaches the fish.', 'Small fish and shrimp may be prey; avoid tankmates that can be swallowed and prevent feeding competition.') },
      { section: '9. Breeding and reproduction', notes: ['Freshwater entry during breeding season is reported, but captive spawning and larval-rearing details remain unresolved.'] }
    ]
  }),

};
