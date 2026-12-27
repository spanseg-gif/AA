import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified. Check official requirements before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; one or two small measured feedings daily is a cautious practical starting point, not a proven species requirement.',
  'Juvenile feeding frequency: No verified juvenile schedule; offer appropriately sized small meals daily during growth and monitor body condition.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol; captive rearing details remain unresolved unless otherwise stated in the breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration established; offer modest portions that are consumed promptly.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly, especially meaty foods, and maintain stable water quality.',
  'Signs of underfeeding: Progressive thinning, a pinched abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, excess waste, fouled substrate or deteriorating water quality.'
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'research-incomplete', ...data });

export const BRACKISH_FISH_RESEARCH_BATCH_07: Record<string, Draft> = {
  'bostrychus-sinensis': profile('bostrychus-sinensis', {
    reviewedOn: '2026-12-27',
    identification: 'Four-eyed Sleeper — Bostrychus sinensis Lacepède, 1801, family Butidae. A demersal sleeper/gudgeon, not a true goby. The common name refers to its distinctive eye markings; do not infer sex or species identity from the name alone.',
    adultSizeAndFootprint: 'Maximum published size is approximately 22 cm standard length. No dependable species-specific aquarium minimum footprint or volume was verified. Plan for a substantial bottom-dwelling predator with room to turn, forage and establish shelter; do not use a generic sleeper tank size.',
    originAndHabitat: 'Indo-Pacific, from India eastward to Australia and Taiwan, with records from Japan and China. Inhabits inshore and estuarine waters and sometimes enters freshwater. Natural environment records include marine, brackish and freshwater waters and an amphidromous life history; exact salinity use by life stage is not sufficiently detailed for a captive migration schedule.',
    waterAndStability: 'Natural records span marine, brackish and freshwater environments. Reliable species-specific captive temperature, pH, GH, KH, TDS and salinity targets were not verified. Do not copy parameters from Butis butis or other sleepers. Match the source water during acquisition and avoid abrupt salinity changes; this is a cautious handling principle, not a published target range.',
    flowOxygenSubstrate: 'Demersal inshore/estuarine fish. A soft sand or fine-smooth substrate and secure shaded retreats are sensible habitat-led planning, but exact captive substrate, flow, oxygen and footprint requirements have not been established for this species. Use robust filtration appropriate to a carnivorous fish and avoid sharp décor.',
    socialBehaviour: 'Species-specific captive social behaviour, territoriality and minimum group size are not established. Do not assume it should be kept in a group. Until better evidence exists, avoid conspecific grouping and monitor any specialist housing arrangement for aggression.',
    dietAndHealth: 'Wild diet includes crustaceans and small fishes. It should be treated as a predatory carnivore; captive acceptance of prepared foods, nutritional balance, feeding schedule and medication sensitivities are not sufficiently documented. Do not assume it will accept flakes or algae-based foods.',
    lifespanGrowthSourcing: 'Maximum published size is approximately 22 cm SL. Captive lifespan, growth rate, ornamental-trade availability and long-term aquarium success are not established. Wild records and food-fish use do not demonstrate suitability for ordinary home aquariums.',
    breeding: 'The species is listed as amphidromous, but a dependable species-specific aquarium spawning, egg, larval and parental-care protocol was not verified. Do not transfer breeding details from other Butidae.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for routine home-aquarium community stocking. It is a substantial predator with a natural diet that includes small fish and crustaceans, while captive water targets, social behaviour and long-term husbandry remain poorly documented. Educational research record only until reliable captive-care evidence is available.' },
    southAfricaLegal: legalPending,
    unresolved: [
      'Verify life-stage-specific natural salinity use and whether marine, brackish and freshwater records represent a regular migration pattern.',
      'Find reliable species-specific captive temperature, pH, hardness and salinity guidance.',
      'Establish a defensible adult aquarium footprint, substrate, flow and shelter requirements.',
      'Verify captive diet acceptance, feeding frequency, lifespan, social behaviour and breeding protocol.',
      'Check current South African import, possession, transport and invasive-species requirements.'
    ],
    sources: [
      { label: 'FishBase — Bostrychus sinensis', url: 'https://www.fishbase.org/summary/14480' },
      { label: 'FishBase Field Guide — Bostrychus sinensis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156&genusname=Bostrychus&speciesname=sinensis' },
      { label: 'US Fish and Wildlife Service — Four-eyed Sleeper Ecological Risk Screening Summary', url: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Four-eyed-Sleeper.pdf' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum published size is about 22 cm SL. A species-specific minimum tank footprint has not been established; plan for a substantial bottom-dwelling predator and do not infer a volume from unrelated sleeper species.'] },
      { section: '4. Water parameters', notes: ['Natural environment records include marine, brackish and freshwater waters and an amphidromous life history. Species-specific captive temperature, pH, hardness and salinity targets remain unknown.'] },
      { section: '5. Substrate and aquarium layout', notes: ['A soft, smooth bottom and secure shaded retreats are cautious habitat-led choices; species-specific captive substrate and flow trials were not found.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Crustaceans and small fishes are documented in the wild; captive diet and prepared-food acceptance remain unknown.', 'Demersal predatory feeder; the exact captive feeding location and timing have not been established.', 'Not recommended for community aquariums. Small fish and crustaceans are natural prey and may be eaten.') },
      { section: '7. Behaviour and temperament', notes: ['Captive territoriality, conspecific tolerance and group-size requirements remain unverified. Do not assume a group is necessary.'] },
      { section: '8. Tankmates and compatibility', notes: ['No safe community tankmate list is supported. Small fish and crustaceans are at clear predation risk; long-term compatibility with large tankmates is not established.'] },
      { section: '9. Breeding and reproduction', notes: ['Amphidromous life history is recorded, but species-specific captive spawning, egg development, larval care and parental behaviour remain unresolved.'] }
    ]
  }),

  'butis-butis': profile('butis-butis', {
    reviewedOn: '2026-12-27',
    identification: 'Duckbill Sleeper — Butis butis (Hamilton, 1822), family Butidae. Also called Crazy Fish, Crocodile Fish and Upside-down Sleeper. It is a flathead gudgeon and an ambush predator.',
    adultSizeAndFootprint: 'Maximum published size is approximately 12 cm standard length. Specialist aquarium guidance gives a 75 × 30 cm base (about 68 L) for one specimen; treat this as a published single-fish starting recommendation, not a universal guarantee. A larger footprint is needed for a community arrangement.',
    originAndHabitat: 'Widespread Indo-Pacific coastal fish, from eastern Africa through South and Southeast Asia to Australia and Pacific islands. Usually inhabits brackish estuaries, lagoons and mangroves, among submerged vegetation, roots and woody structure; it can enter tidal freshwater rivers.',
    waterAndStability: 'Specialist aquarium guidance gives 22–27°C, pH 7.0–8.5 and 10–20 dGH. It is best maintained in brackish water. The cited husbandry source advises keeping salinity below seawater strength (SG 1.025) and matching the source salinity on acquisition; it also warns that long-term full-freshwater or full-marine maintenance may affect health. No single exact brackish SG target is established.',
    flowOxygenSubstrate: 'Provide a structured aquarium with driftwood roots, branches, rocks or secure plant-pot shelters, subdued lighting and a sand substrate. Sand is preferable to coarse gravel because substrate may be swallowed during feeding. Maintain effective filtration and stable water quality; a species-specific flow target is not established.',
    socialBehaviour: 'A nocturnal, territorial ambush predator. It is not sociable with conspecifics and is generally best kept as a single specimen. It may swim upside-down, particularly around cover; this is a known behaviour, not automatically a health problem.',
    dietAndHealth: 'Carnivorous ambush feeder. Wild prey includes smaller fishes, worms and crustaceans. Aquarium foods reported include prawn, mussel, squid, and live or frozen chironomid larvae, Artemia and Mysis. Avoid mammal or bird meat and feeder fish because of nutritional and disease risks.',
    lifespanGrowthSourcing: 'Maximum published size is approximately 12 cm SL. Captive lifespan and growth rate are not established. It is traded in the aquarium hobby, but source-water salinity should be established before purchase and changed only gradually.',
    breeding: 'Sexual dimorphism is not established in the reviewed aquarium guidance. Aquarium breeding is not thought to have been achieved. Detailed courtship, egg, larval and parental-care requirements remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist single-specimen brackish predator may be considered only in a suitably structured aquarium with carefully selected tankmates too large and robust to be swallowed. Small fish and invertebrates are prey; similar-looking or related territorial fish may be attacked. A solitary setup is the safer default, and the published 75 × 30 cm footprint applies to one fish, not a community.' },
    southAfricaLegal: legalPending,
    unresolved: [
      'Confirm whether any reliable captive lifespan or long-term health comparison exists for freshwater and marine maintenance versus brackish maintenance.',
      'Verify adult growth rate and sex differences; do not infer them from body shape.',
      'Find reliable captive breeding, egg and larval-rearing information.',
      'Check current South African import, possession, transport and invasive-species requirements.'
    ],
    sources: [
      { label: 'Seriously Fish — Butis butis', url: 'https://www.seriouslyfish.com/species/butis-butis/' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['A published single-specimen recommendation is a 75 × 30 cm aquarium base (about 68 L). Increase footprint for a community arrangement; this is not a guarantee that every setup of that volume is suitable.'] },
      { section: '4. Water parameters', notes: ['Specialist aquarium guidance: 22–27°C, pH 7.0–8.5 and 10–20 dGH. Brackish water is preferred; do not invent a mandatory SG target. Keep below seawater strength and initially match the source salinity.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use sand rather than coarse gravel because substrate can be swallowed during feeding. Provide roots, branches, rocks or other secure structure and avoid very bright lighting.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Prawn, mussel, squid, chironomid larvae, Artemia and Mysis; smaller fishes, worms and crustaceans are wild prey.', 'Nocturnal ambush predator; offer suitable meaty foods where it can strike and swallow them without competition.', 'Small fish and invertebrates are prey. If kept with robust larger fish, ensure the sleeper can reach food and is not outcompeted.') },
      { section: '7. Behaviour and temperament', notes: ['Territorial and mainly nocturnal; generally keep singly. Upside-down swimming is a recognised behaviour.'] },
      { section: '8. Tankmates and compatibility', notes: ['Small fish and invertebrates will be preyed upon. Avoid related or similarly shaped territorial species. Only robust, non-territorial tankmates too large to swallow are candidates, with extra space and close monitoring.'] },
      { section: '9. Breeding and reproduction', notes: ['Aquarium breeding is not thought to have occurred. Reliable sexing and captive egg/fry care are not established.'] }
    ]
  }),

  'eleotris-fusca': profile('eleotris-fusca', {
    reviewedOn: '2026-12-27',
    identification: 'Dusky Sleeper — Eleotris fusca (Forster, 1801), family Eleotridae. A large-mouthed demersal sleeper with a dark brown to black body and horizontal lines; juveniles may show spotted fins.',
    adultSizeAndFootprint: 'Maximum published size is approximately 26 cm total length. No defensible species-specific aquarium footprint or volume was verified. Its adult size and carnivorous feeding ecology require a substantial, secure aquarium with broad bottom area and suitable shelter.',
    originAndHabitat: 'Widespread Indo-West Pacific, from the east African coast through the Philippines, Melanesia and Polynesia; records extend south along the east African coast to the Transkei. Adults inhabit lagoons, estuaries and freshwater, including lower freshwater streams over muddy bottoms. Juveniles are mainly associated with mangrove roots in more saline lagoon and estuary areas. Larvae use a marine dispersal phase before juveniles return toward estuaries and rivers.',
    waterAndStability: 'Natural life history spans freshwater, brackish and marine phases. Reliable species-specific captive temperature, pH, hardness and salinity targets were not located. Do not apply one fixed salinity to every life stage or copy values from other Eleotris species. Match source conditions and maintain stable water while species-specific husbandry is unresolved.',
    flowOxygenSubstrate: 'A demersal fish associated with muddy stream bottoms, lagoons, estuaries and mangrove habitat. A soft sand or fine-smooth substrate and sheltered bottom area are reasonable habitat-led considerations, but exact captive substrate, flow, oxygen and filtration targets are not established.',
    socialBehaviour: 'Species-specific captive territoriality, group size, activity timing and conspecific compatibility are insufficiently documented. Treat as a potentially predatory bottom-dweller and do not assume it is peaceful because it is a sleeper.',
    dietAndHealth: 'Carnivorous. Detailed species-specific captive food acceptance, feeding frequency, nutritional requirements and medication sensitivities were not established. Adult size and large mouth indicate a risk to smaller fish and invertebrates; use only appropriately sized meaty foods if maintained by an experienced specialist.',
    lifespanGrowthSourcing: 'Maximum published size is approximately 26 cm TL. Captive lifespan, growth rate and routine ornamental availability are not established. South African coastal occurrence is recorded, but local legal, collection and trade status still requires official confirmation.',
    breeding: 'Wild reproductive information records eggs deposited on submerged plants with small leaves. The female tends and fans the eggs until hatching and loosely guards the fry for a few days. A reliable captive breeding trigger, egg count, incubation schedule or larval-rearing protocol was not verified.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for routine home-aquarium community stocking. It becomes a substantial carnivorous bottom-dweller, may prey on smaller fish and invertebrates, and lacks reliable captive water, footprint, social and feeding guidance. Educational research record only until specialist lifelong-care evidence is available.' },
    southAfricaLegal: 'A natural distribution record reaches the Transkei, but this does not establish local collection, possession or trade permissions. Current South African legal and collection status remains unverified; confirm with the relevant authorities before acquisition or movement.',
    unresolved: [
      'Verify species-specific captive temperature, pH, GH/KH and salinity guidance across life stages.',
      'Establish adult aquarium footprint, substrate, flow, oxygen and filtration requirements.',
      'Confirm adult diet, feeding schedule, social behaviour, compatibility and captive lifespan.',
      'Find species-specific captive breeding and larval-rearing evidence.',
      'Confirm South African legal status and whether any local collection/trade is permitted.'
    ],
    sources: [
      { label: 'FishBase — Eleotris fusca', url: 'https://www.fishbase.org/summary/Eleotris-fusca' },
      { label: 'FishBase Field Guide — Eleotris fusca', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=540&genusname=Eleotris&speciesname=fusca' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum published size is about 26 cm TL. A reliable minimum aquarium footprint has not been established; plan for a substantial adult bottom-dweller rather than a small sleeper.'] },
      { section: '4. Water parameters', notes: ['Adults occur in freshwater, lagoons and estuaries; juveniles use more saline mangrove areas and larvae have a marine dispersal phase. No species-specific captive numeric water targets are established.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Wild adults occur over muddy lower-stream bottoms and in lagoon/estuary habitat. A soft, smooth bottom and sheltered floor area are habitat-led considerations, not verified captive specifications.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Carnivorous; precise captive food acceptance and nutritional requirements remain unknown.', 'Large-mouthed demersal carnivore; exact aquarium feeding method and activity period are not verified.', 'Not recommended for community aquariums. Smaller fish and invertebrates may be at risk from a 26 cm carnivorous sleeper.') },
      { section: '7. Behaviour and temperament', notes: ['Captive territoriality, group-size requirements and activity pattern remain unresolved.'] },
      { section: '8. Tankmates and compatibility', notes: ['No safe community tankmate list is supported. Consider smaller fish and invertebrates at risk; adult compatibility with robust species remains unverified.'] },
      { section: '9. Breeding and reproduction', notes: ['Wild observations describe eggs on submerged fine-leaved plants; females tend and fan the eggs until hatching and loosely guard fry for a few days. Captive breeding protocol remains unverified.'] }
    ]
  })
};
