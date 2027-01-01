import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'appliedResearchNotes'>;

const feed = (
  adult: string, juvenile: string, fry: string, breeding: string,
  portions: string, variety: string, preparation: string, natural: string, management: string
) => [
  'Adult feeding frequency: ' + adult,
  'Juvenile feeding frequency: ' + juvenile,
  'Fry feeding frequency and first foods: ' + fry,
  'Breeding and recovery feeding: ' + breeding,
  'Portion sizes and signs of inadequate or excessive feeding: ' + portions,
  'Food variety, suitable food types, rotation and nutritional balance: ' + variety,
  'Food size, preparation and suitable prepared foods: ' + preparation,
  'Natural diet, feeding classification and feeding adaptations: ' + natural,
  'Feeding behaviour, food access and feeding management: ' + management
];

const profile = (
  p: Draft, feeding: string[], health: string, special: string
): FishResearchProfile => ({
  ...p,
  status: 'research-incomplete',
  appliedResearchNotes: [
    { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
    { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint] },
    { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate] },
    { section: '4. Water parameters', notes: [p.waterAndStability] },
    { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
    { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feeding] },
    { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
    { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
    { section: '9. Breeding and reproduction', notes: [p.breeding] },
    { section: '10. Health and common problems', notes: [health] },
    { section: '11. Special considerations', notes: [special, ...p.unresolved] },
    { section: '12. Overall care assessment', notes: [p.communitySuitability.reason, 'Research-incomplete profile: use the verified points above and do not treat unresearched fields as established care requirements.'] }
  ]
});

export const FRESHWATER_FISH_RESEARCH_BATCH_11: Record<string, FishResearchProfile> = {
  'aristochromis-christyi': profile({
    id: 'aristochromis-christyi', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Malawi hawk cichlid (Aristochromis christyi), family Cichlidae. Also called the aristocratic hap. It is a large, laterally compressed Lake Malawi predator; do not confuse it with other large Malawi haps.',
    adultSizeAndFootprint: 'FishBase and Seriously Fish report a maximum close to 30 cm total length. Seriously Fish recommends a base of about 180 × 60 cm for long-term care. Adult males are more colourful; the male can reach around 30 cm, while females are somewhat smaller. Do not use juvenile shop size to plan the adult aquarium.',
    originAndHabitat: 'Endemic to Lake Malawi, where it is widespread but uncommon. It favours intermediate shoreline habitat where rocky areas meet sand, and hunts small fish sheltering in rock crevices.',
    waterAndStability: 'FishBase reports freshwater conditions around pH 7.4–8.4 and hardness 7–30 dH. These are broad field records, not a reason to chase individual readings. Keep stable, hard, alkaline Lake Malawi-type water. A species-specific aquarium temperature range was not confirmed in the sources used for this pass.',
    flowOxygenSubstrate: 'Provide a very large open swimming area with sand and stable rock piles or crevices. Use strong biological filtration and high oxygenation for the large adult bioload. Secure heavy rocks so digging or sudden movement cannot topple them.',
    socialBehaviour: 'A large piscivore. It may be less aggressive to its own species than some Malawi predators, but solitary males and territorial encounters still need substantial space. Do not assume it is a peaceful community fish because it is not a constant open-water chaser.',
    dietAndHealth: 'A fish-eating predator that captures small fish from rocky cracks. Offer appropriately sized meaty prepared foods and suitable frozen or live invertebrate foods; do not use feeder fish as a routine diet. A complete captive ration and feeding frequency have not been established by the sources used.',
    lifespanGrowthSourcing: 'A large, powerful predator that needs a long-term aquarium planned around adult size. Captive lifespan and growth rate were not reliably quantified in the sources reviewed. Confirm the fish identity before purchase because large Malawi haps are often confused in trade.',
    breeding: 'Lake Malawi maternal mouthbrooder. FishBase describes females entering male territories to spawn; the precise aquarium courtship, brood size, incubation period and fry schedule were not confirmed in this pass.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a very large, purpose-built Lake Malawi aquarium with robust, suitably sized tankmates. Small fish are potential prey and the adult size rules out ordinary community tanks.' },
    southAfricaLegal: '', unresolved: [
      'Confirm a reliable captive temperature range and aquarium-specific water targets.',
      'Verify adult male and female sizes from a second species-specific source.',
      'Find measured captive feeding portions, adult and juvenile frequency, and fry first-food schedule.',
      'Confirm aquarium breeding details, brood size and incubation time.',
      'Confirm captive lifespan and common disease patterns.'
    ],
    sources: [
      { label: 'Seriously Fish — Aristochromis christyi', url: 'https://www.seriouslyfish.com/species/aristochromis-christyi' },
      { label: 'FishBase — Aristochromis christyi', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=508&genusname=Aristochromis&speciesname=christyi' },
      { label: 'Greater Chicago Cichlid Association — Aristochromis christyi', url: 'https://www.gcca.net/art-pics/cichlid-profiles-list/malawi-cichlids/15-aristochromis-christyi.html' }
    ]
  }, feed(
    'No species-specific captive schedule was verified; begin with one or two small observed meals daily and adjust to body condition.',
    'No validated juvenile schedule was found; use small, appropriately sized meals and monitor growth.',
    'A species-specific first-food and fry schedule was not verified.',
    'Use a varied, nutrient-rich diet when conditioning; no measured breeding ration was found.',
    'Offer only what is eaten promptly; remove leftovers and monitor body condition.',
    'Use suitable meaty cichlid pellets and appropriate frozen or live invertebrate foods; do not rely on feeder fish.',
    'Choose food pieces small enough to swallow safely; increase size with the fish.',
    'A piscivore that hunts small fish and other animal prey around rock crevices.',
    'Feed where the fish can take food without excessive competition; watch for smaller tankmates being targeted.'
  ), 'No species-specific disease profile or medication sensitivity was confirmed. Maintain excellent water quality, quarantine new fish and watch for injury from aggression or rockwork.', 'Predatory adult size and heavy waste production are the main planning constraints.'
  ),

  'hypsophrys-nicaraguensis': profile({
    id: 'hypsophrys-nicaraguensis', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Nicaraguan cichlid (Hypsophrys nicaraguensis), family Cichlidae. A large Central American cichlid with a strongly curved head profile and a dark mid-flank marking. Older literature and trade labels may use Cichlasoma nicaraguense.',
    adultSizeAndFootprint: 'FishBase records up to 16.5 cm standard length and up to about 20 cm total length. A large, long aquarium is needed for an adult pair; no verified minimum footprint was confirmed in this pass.',
    originAndHabitat: 'Native to the Atlantic slope of Central America, from the San Juan drainage and Lake Nicaragua through Costa Rican drainages. Occurs in lakes and rivers with slow to moderate current.',
    waterAndStability: 'FishBase reports pH 7–8 and hardness 9–20 dH. Maintain stable freshwater and good biological filtration. A species-specific captive temperature range was not verified in the sources used for this pass.',
    flowOxygenSubstrate: 'Provide open swimming space, a sandy or fine-grained area for natural foraging, and robust rock or wood structure. Use efficient filtration because adult cichlids produce substantial waste.',
    socialBehaviour: 'Territorial as an adult and best managed as a compatible pair. A pair may become aggressive when spawning. If kept with other cichlids, a very large aquarium is needed; do not combine with small or timid fish.',
    dietAndHealth: 'Omnivorous. FishBase describes juveniles taking aquatic insects and adults feeding on detritus, seeds, leaves, snails and other molluscs. In aquaria it accepts varied prepared foods; include vegetable matter as well as suitable animal foods.',
    lifespanGrowthSourcing: 'A substantial Central American cichlid that needs space as it matures. Captive lifespan and a reliable growth schedule were not found. Verify the species rather than relying only on a shop label.',
    breeding: 'A substrate-spawning cichlid. Seriously Fish describes pair formation and parental care; FishBase records breeding biology but a reliable captive egg count and incubation schedule were not confirmed in this pass.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only in a spacious aquarium with robust, similarly sized fish and careful monitoring. A bonded pair is usually the safer starting point; small fish and invertebrates may be eaten.' },
    southAfricaLegal: '', unresolved: [
      'Confirm a species-specific aquarium temperature range and minimum adult footprint.',
      'Verify captive lifespan and growth rate.',
      'Confirm the most reliable adult sexing features and captive spawning schedule.',
      'Find a species-specific adult and juvenile feeding frequency and measured portions.'
    ],
    sources: [
      { label: 'Seriously Fish — Hypsophrys nicaraguensis', url: 'https://www.seriouslyfish.com/species/hypsophrys-nicaraguensis' },
      { label: 'FishBase — Hypsophrys nicaraguensis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=558&genusname=Hypsophrys&speciesname=nicaraguensis' }
    ]
  }, feed(
    'No measured species-specific schedule was found; offer one or two small meals daily and adjust to condition.',
    'Growing fish need appropriately sized portions; an exact frequency was not documented.',
    'Fry first foods and feeding intervals were not verified.',
    'Increase variety and condition adults before spawning; no special ration was verified.',
    'Avoid large meals; remove leftovers and monitor body condition.',
    'Use quality cichlid pellets, suitable frozen foods, and some vegetable matter such as spirulina or blanched greens.',
    'Use food pieces that fit the fish comfortably; include sinking foods for bottom foraging.',
    'Omnivore; adults consume detritus, seeds, leaves and molluscs, while juveniles take aquatic insects.',
    'Distribute food so both pair members can feed; observe for pair aggression and food guarding.'
  ), 'No reliable species-specific disease list or medication sensitivity was found. Maintain stable water, avoid overstocking and quarantine new fish.', 'Adult territoriality and pair compatibility need close observation, especially during breeding.'
  ),

  'guianacara-owroewefi': profile({
    id: 'guianacara-owroewefi', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Owroewefi acara (Guianacara owroewefi), family Cichlidae, subfamily Geophaginae. Also recorded under several local names including Crobia and Krobia. Do not confuse it with other Guianacara species.',
    adultSizeAndFootprint: 'FishBase records a maximum of about 10.7 cm standard length. A species-specific minimum aquarium footprint was not found; allow a long tank with open floor area and multiple rocky retreats for a pair or group.',
    originAndHabitat: 'Native to the Marowijne, Saramacca and Coppename river basins in Suriname and the Marowijne basin in French Guiana. Found in river habitats including cascade zones and quiet, shallow, sunlit water.',
    waterAndStability: 'Confirmed as a freshwater river fish. The field sources used did not provide a reliable aquarium temperature, pH or hardness range; do not invent numerical targets.',
    flowOxygenSubstrate: 'Use a sandy substrate with stable rockwork and crevices. Provide open areas as well as sheltered spawning sites. Maintain clean, well-oxygenated water; do not assume all localities have identical current or chemistry.',
    socialBehaviour: 'A geophagine cichlid that uses rocky areas and defends a spawning site. Males defend the nest while females are generally smaller and provide much of the parental care. Detailed captive group-size guidance remains unverified.',
    dietAndHealth: 'FishBase records feeding on small invertebrates. Offer small suitable sinking foods and a varied mix of appropriately sized frozen or live invertebrate foods; captive acceptance of prepared foods and a complete long-term diet need confirmation.',
    lifespanGrowthSourcing: 'The species is known from Suriname and French Guiana river systems. FishBase lists it as Least Concern in its 2020 assessment. Captive lifespan, growth rate and local captive-bred availability were not verified.',
    breeding: 'FishBase reports that breeding may occur three to four times per year. Eggs are deposited in rock crevices; males defend the nest and parental care and protection may continue for one to three months. Exact captive egg numbers and incubation time remain unknown.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful fish of similar size and compatible freshwater needs, but spawning territories and parental defence must be allowed for. Avoid small fish that could be eaten.' },
    southAfricaLegal: '', unresolved: [
      'Find reliable aquarium temperature, pH and GH guidance from specialist sources.',
      'Confirm adult aquarium footprint, group size and conspecific aggression.',
      'Verify captive feeding frequency, prepared-food acceptance and portion size.',
      'Confirm captive breeding triggers, egg numbers, incubation and fry feeding.',
      'Find reliable captive lifespan and growth data.'
    ],
    sources: [
      { label: 'FishBase — Guianacara owroewefi', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=740&genusname=Guianacara&speciesname=owroewefi' },
      { label: 'FishBase — Guianacara owroewefi (alternate field guide record)', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=254&genusname=Guianacara&speciesname=owroewefi' }
    ]
  }, feed(
    'No species-specific captive schedule was verified; use small observed meals and adjust to condition.',
    'No juvenile schedule was verified; offer small foods suited to growth stage.',
    'No species-specific fry first-food schedule was found.',
    'Small invertebrate foods can be used for conditioning; exact breeding rations are unknown.',
    'Feed small portions that are consumed promptly; remove uneaten food.',
    'Prioritise suitable small invertebrate foods; prepared-food balance needs further confirmation.',
    'Use small sinking or suspended pieces that the fish can take without swallowing large chunks.',
    'Small invertebrates are the documented natural food.',
    'Provide feeding areas away from defended spawning crevices so subordinate fish are not excluded.'
  ), 'No species-specific disease or medication-sensitivity evidence was found. Keep water clean and stable and quarantine new fish.', 'The published parental-care period is unusually long; leave adequate space around the nest and do not disturb guarding parents.'
  ),

  'apistogramma-panduro-trade-pandurini': profile({
    id: 'apistogramma-panduro-trade-pandurini', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Panduro dwarf cichlid (Apistogramma panduro), family Cichlidae. The register retains the trade-label note “A. pandurini” as an identity warning; the accepted species name in FishBase is A. panduro. Confirm the fish rather than treating every similarly labelled specimen as the same taxon.',
    adultSizeAndFootprint: 'FishBase records about 4.9 cm standard length. Seriously Fish recommends a base around 60 × 30 cm for a pair. Provide caves and separate retreats so the female can guard eggs and fry without being trapped by the male.',
    originAndHabitat: 'Native to the Peruvian Amazon basin; the exact type locality is uncertain in FishBase. It is a small benthopelagic freshwater cichlid associated with soft-water habitats.',
    waterAndStability: 'A soft, acidic, stable freshwater setup is the conservative approach. Numeric aquarium temperature, pH and hardness targets were not sufficiently verified in the sources used for this pass; do not copy a genus-wide range as a confirmed species prescription.',
    flowOxygenSubstrate: 'Use fine sand, wood, leaf litter and small caves or crevices. Keep the aquarium mature and stable, with gentle filtration and shaded retreats. Leaf litter can support micro-organisms useful to fry.',
    socialBehaviour: 'Pairs may form and defend a small territory. Captive-raised fish are the safer choice for a calm community; wild fish are better kept alone or with small peaceful dither fish. Avoid mixing with other Apistogramma because of aggression and possible hybridisation.',
    dietAndHealth: 'Chiefly carnivorous, feeding on benthic invertebrates. Seriously Fish recommends regular small live and frozen foods such as Artemia, Daphnia, Moina and chironomid larvae; many specimens can learn to accept quality pellets.',
    lifespanGrowthSourcing: 'A small dwarf cichlid. Captive lifespan and growth rate were not verified. Keep trade identity clear because the register records a historical “pandurini” supplier label.',
    breeding: 'A cave or crevice substrate spawner. FishBase reports eggs attached to the ceiling of caves and tended by the female. The male may need to be removed if the female becomes highly aggressive in a small aquarium.',
    communitySuitability: { verdict: 'Conditional', reason: 'A calm community can work with small peaceful fish, but a pair needs caves and a territory. Avoid other Apistogramma, boisterous tankmates and small shrimp that may be eaten.' },
    southAfricaLegal: '', unresolved: [
      'Confirm the numeric captive temperature, pH and GH range from a species-specific source.',
      'Verify adult female size and reliable sexing features.',
      'Confirm captive lifespan, growth rate and fry development schedule.',
      'Find a measured feeding ration and species-specific adult and juvenile frequency.'
    ],
    sources: [
      { label: 'Seriously Fish — Apistogramma panduro', url: 'https://www.seriouslyfish.com/species/apistogramma-panduro' },
      { label: 'FishBase — Apistogramma panduro', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=604&genusname=Apistogramma&speciesname=panduro' }
    ]
  }, feed(
    'Offer small meals once or twice daily as a practical starting point; adjust to body condition.',
    'Use small, frequent-enough meals to support growth; no measured juvenile schedule was found.',
    'Newly free-swimming fry need tiny live first foods; the exact species schedule needs confirmation.',
    'Condition with varied small live or frozen invertebrates before spawning; no measured ration is available.',
    'Use small portions; watch for a sunken abdomen or persistent leftovers.',
    'Rotate quality small cichlid pellets with Artemia, Daphnia, Moina and bloodworm.',
    'Use small sinking pellets and finely sized frozen/live foods; avoid pieces too large to swallow.',
    'A benthic-invertebrate predator.',
    'Feed in more than one spot if the male or dominant fish blocks the female; remove leftovers from caves.'
  ), 'No species-specific disease pattern was verified. Stability and a mature biological filter are important; avoid sudden changes in soft, acidic water.', 'The trade label “pandurini” is not accepted here as a separate catalogue species; maintain identity checks for supplier stock.'
  ),

  'aulonocara-hansbaenschi': profile({
    id: 'aulonocara-hansbaenschi', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Red shoulder peacock (Aulonocara hansbaenschi), family Cichlidae. Also traded as Fort Maguire peacock and red peacock. Some authors have treated it as a geographic form of A. stuartgranti, so locality and identification should be checked.',
    adultSizeAndFootprint: 'Seriously Fish reports up to about 12 cm standard length and a minimum base around 90 × 45 cm. FishBase records about 8.4 cm standard length. These figures differ; plan for the larger reported adult and verify locality identity.',
    originAndHabitat: 'Endemic to the southeastern shore of Lake Malawi, known from a small number of localities including Masinje, Fort Maguire, Mara Point and Thumbi West Island. Uses intermediate rocky-sandy zones and may favour caves and crevices in shallow water.',
    waterAndStability: 'FishBase reports pH 7.5–8.5 and hardness 10–15 dH. Maintain stable, hard, alkaline freshwater. A precise temperature range was not confirmed in the source extracts used for this pass.',
    flowOxygenSubstrate: 'Provide open sand for foraging plus stable rockwork and caves. Use strong biological filtration and good oxygenation. Avoid sharp rock edges and ensure caves cannot collapse.',
    socialBehaviour: 'Males are more colourful and can be aggressive toward similarly coloured males. Seriously Fish recommends one male with four to six females in all but the largest aquaria. Avoid mixing Aulonocara species because hybridisation is possible.',
    dietAndHealth: 'Feeds on small sand-dwelling invertebrates. Offer quality prepared foods with suitable small frozen or live invertebrate foods. Avoid relying on large meaty foods or feeding it like a large piscivorous hap.',
    lifespanGrowthSourcing: 'A Lake Malawi peacock with a geographically restricted range. Captive lifespan and growth rate were not verified. Maintain locality identity and avoid mixed Aulonocara breeding groups.',
    breeding: 'Maternal mouthbrooder. It may spawn in a community aquarium, but a dedicated breeding setup improves fry survival. Keep one male with several females to reduce persistent harassment of any one female.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only in a carefully planned Lake Malawi community with compatible, robust species. Avoid other Aulonocara and similarly coloured males; most boisterous Mbuna are unsuitable.' },
    southAfricaLegal: '', unresolved: [
      'Resolve the different maximum-size reports and confirm the accepted taxonomic treatment.',
      'Verify species-specific temperature and captive water targets from a second specialist source.',
      'Confirm adult feeding frequency, portions and fry first-food schedule.',
      'Find reliable captive lifespan and growth information.'
    ],
    sources: [
      { label: 'Seriously Fish — Aulonocara hansbaenschi', url: 'https://www.seriouslyfish.com/species/aulonocara-hansbaenschi' },
      { label: 'FishBase — Aulonocara hansbaenschi', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Aulonocara&SpeciesName=hansbaenschi' }
    ]
  }, feed(
    'No species-specific number of feeds was confirmed; offer small measured meals and monitor condition.',
    'Growing fish need appropriately sized portions; a validated juvenile schedule was not found.',
    'Fry feeding frequency and first foods were not confirmed in the sources reviewed.',
    'Condition females with varied invertebrate foods before spawning; no measured ration was verified.',
    'Avoid overfeeding; check that subordinate females are feeding and not losing condition.',
    'Use quality cichlid pellets and small invertebrate foods such as Artemia and bloodworm.',
    'Use small particles that can be taken from the sand or water column.',
    'A benthic micro-predator that searches sand for small invertebrates.',
    'Feed across the open sand area and monitor male harassment and female access.'
  ), 'No species-specific disease or medication sensitivity was verified. Maintain excellent filtration and stable Lake Malawi water.', 'Avoid mixed Aulonocara breeding groups because hybridisation can make offspring identity unreliable.'
  ),

  'mesoheros-festae': profile({
    id: 'mesoheros-festae', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Red terror cichlid (Mesoheros festae), family Cichlidae. Formerly placed as Cichlasoma festae. A very large, strongly territorial South American cichlid.',
    adultSizeAndFootprint: 'Seriously Fish reports males reaching about 50.8 cm standard length, with females smaller. It recommends a base around 210 × 60 cm for long-term care. This is a genuinely very large fish; a small juvenile is not evidence that a normal home aquarium will remain suitable.',
    originAndHabitat: 'Native to the Rio Esmeraldas in Ecuador and Rio Tumbes in Peru. Found in rivers and tributaries and appears adaptable across habitat types.',
    waterAndStability: 'Seriously Fish gives 25–29°C, pH 6.0–8.0 and GH 4–18 dH. Keep parameters stable and maintain strong biological filtration for the heavy adult bioload.',
    flowOxygenSubstrate: 'Provide a large open swimming area with secure rockwork and wood for cover. It digs, so rooted plants may be uprooted; floating plants or plants attached to hardscape are more practical. Secure all heavy décor.',
    socialBehaviour: 'Very territorial and potentially aggressive. Only combine with similarly sized, robust fish after careful planning. Anything that fits in its mouth is at risk. Pairing can be dangerous: incompatible adults may seriously injure or kill one another.',
    dietAndHealth: 'Omnivorous with a strongly animal-based diet. Wild foods include benthic crustaceans and other invertebrates, with probable fish fry, fruits and seeds also taken. Use large high-quality cichlid pellets and suitable larger frozen or live foods; avoid mammalian meat.',
    lifespanGrowthSourcing: 'A large long-lived cichlid with substantial space and filtration needs. Seriously Fish notes a lifespan exceeding 20 years. Do not acquire it without a realistic adult-size plan and a long-term home.',
    breeding: 'Cave or sheltered-site substrate spawner. Seriously Fish reports clutches that may reach about 3,000 eggs, hatching in three to four days, with fry free-swimming after a further five to six days. Parents guard the brood closely. A compatible pair is difficult to establish; growing a group of juveniles and allowing a pair to form is safer than forcing two adults together.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for an ordinary community aquarium. Its exceptional adult size, aggression and predatory gape make most community fish unsafe. Only specialist, very large setups should be considered.' },
    southAfricaLegal: '', unresolved: [
      'Confirm the reported maximum standard length with an additional taxonomic source.',
      'Find measured captive feeding frequency and portion guidance for different growth stages.',
      'Verify captive lifespan and long-term growth rate from additional sources.',
      'Confirm the most reliable pair-formation and fry-rearing protocol.'
    ],
    sources: [
      { label: 'Seriously Fish — Mesoheros festae', url: 'https://www.seriouslyfish.com/species/mesoheros-festae' },
      { label: 'FishBase — Mesoheros festae', url: 'https://www.fishbase.se/summary/Mesoheros-festae.html' }
    ]
  }, feed(
    'Offer one or two carefully measured meals daily as a practical starting point; adjust for adult condition and waste.',
    'Growing fish require more frequent small meals than adults; no species-specific schedule was confirmed.',
    'Fry first-food size and frequency need confirmation; use appropriately tiny foods only after verifying the fry stage.',
    'Condition a compatible pair with varied meaty and plant-containing foods; avoid excessive feeding.',
    'Large portions create heavy waste; remove leftovers and monitor body condition closely.',
    'Use quality large cichlid pellets, suitable crustaceans and invertebrates, plus some vegetable/fruit matter.',
    'Choose food sizes that can be swallowed safely; do not feed pieces too large for the fish.',
    'Omnivore; benthic crustaceans and invertebrates are documented, with probable fish fry, fruits and seeds.',
    'Feed separately if tankmates are present; feeding competition and predation risks increase as the fish grows.'
  ), 'No species-specific medication sensitivities were verified. Injuries from aggression and deteriorating water quality are major preventable risks.', 'The adult aquarium footprint and risk of severe pair aggression are non-negotiable planning issues.'
  ),

  'geophagus-sveni': profile({
    id: 'geophagus-sveni', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Sveni eartheater (Geophagus sveni), family Cichlidae, subfamily Geophaginae. A South American substrate-sifting cichlid; do not confuse it with other Geophagus species sold under broad “surinamensis” trade labels.',
    adultSizeAndFootprint: 'FishBase reports up to 16.7 cm standard length. An aquarium specialist source reports approximately 20–25 cm overall and recommends at least 300 L with a 120 × 50 × 50 cm footprint. Treat the larger total-length figure as a planning guide, not a directly comparable standard-length measurement.',
    originAndHabitat: 'Known from the middle Rio Tocantins drainage in Brazil. It is a freshwater, bottom-associated eartheater.',
    waterAndStability: 'The sources reviewed confirm freshwater habitat but did not provide a sufficiently consistent species-specific aquarium temperature, pH and hardness range. Maintain stable, clean water and do not infer a numeric range from another Geophagus species.',
    flowOxygenSubstrate: 'Fine, soft sand is essential because the fish takes mouthfuls of substrate and sifts out food. Avoid sharp gravel that can damage gill filaments or be swallowed. Provide open floor area, subdued lighting and stable wood or rock retreats. Use strong filtration but avoid excessive current.',
    socialBehaviour: 'A social, group-living bottom-dweller. An aquarium specialist recommends keeping a group and avoiding small or aggressive fish. Allow enough floor area so subordinate fish can forage and move away from dominant individuals.',
    dietAndHealth: 'A benthophage that sifts substrate for small invertebrates and other edible material. Offer fine-grade prepared foods plus small frozen or live foods such as Artemia, bloodworm and similar invertebrates; include vegetable matter in some prepared foods.',
    lifespanGrowthSourcing: 'A medium-to-large eartheater. One aquarium specialist reports an expected captive lifespan around 10–12 years, but this needs confirmation from an additional source. Correct species identity is important because Geophagus trade names are often confused.',
    breeding: 'Species-specific captive spawning and parental-care details were not confirmed in this pass. Do not copy the biparental mouthbrooding pattern of other Geophagus species without direct evidence for G. sveni.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a large, peaceful South American community with similarly sized fish and compatible water needs. Avoid aggressive bottom-dwellers and small fish that may be harassed or eaten.' },
    southAfricaLegal: '', unresolved: [
      'Confirm species-specific aquarium temperature, pH, GH, KH and TDS targets.',
      'Resolve adult size and minimum footprint with additional species-specific sources.',
      'Confirm minimum group size and detailed conspecific behaviour.',
      'Research captive breeding mode, egg care, fry development and first foods.',
      'Verify lifespan, growth rate and common captive health problems.'
    ],
    sources: [
      { label: 'FishBase — Geophagus sveni', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Geophagus&SpeciesName=sveni&pda=1&sps=' },
      { label: 'AZAqua — Geophagus sveni', url: 'https://www.azaqua.nl/en/fish/geophagus-sveni' },
      { label: 'FishBase — Geophagus sveni summary', url: 'https://www.fishbase.se/summary/geophagus-sveni.html' }
    ]
  }, feed(
    'Offer two or three small meals daily as a practical starting point for a substrate-sifting fish; adjust to condition and water quality.',
    'Use smaller, more frequent portions while growing; no validated juvenile schedule was found.',
    'Fry first-food schedule was not verified.',
    'Condition with a varied, nutrient-rich diet before any breeding attempt; exact ration unknown.',
    'Avoid large meals; the fish should forage steadily without leaving food to decay in the sand.',
    'Use fine sinking foods, small frozen/live invertebrates and prepared foods containing vegetable matter.',
    'Choose fine particles that can be sifted; avoid hard oversized pellets and sharp food fragments.',
    'A benthophage that takes mouthfuls of sand and extracts small edible items.',
    'Spread food over more than one open sand area so the whole group can forage.'
  ), 'No species-specific disease or medication sensitivity profile was verified. Poor substrate, poor water quality and inadequate filtration can cause avoidable problems.', 'Do not use coarse gravel: substrate sifting is central to normal feeding behaviour.'
  ),

  'geophagus-heckelii': profile({
    id: 'geophagus-heckelii', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Threadfin acara (Acarichthys heckelii), family Cichlidae, subfamily Geophaginae. The catalogue ID is retained as geophagus-heckelii for compatibility with the canonical register; the accepted scientific name is Acarichthys heckelii.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 20 cm standard length. A base around 150 × 45 cm is just about acceptable for a pair; a substantially larger aquarium is needed for a group.',
    originAndHabitat: 'Native to northern parts of the Amazon basin in Colombia, Peru and Brazil, and the Essequibo drainage in Guyana. It inhabits lowland rivers and enters flooded savannah or forest during the wet season.',
    waterAndStability: 'Seriously Fish gives 24–30°C, pH 6.0–8.0 and GH 1–12 dH. Prefer the warmer part of the range. It is sensitive to deteriorating water quality and sudden chemical swings.',
    flowOxygenSubstrate: 'Provide a sandy substrate because it digs constantly. Use large external filtration or a sump and perform substantial regular water changes. Avoid excessive current and arrange mechanical filtration to capture suspended sand and fine waste.',
    socialBehaviour: 'Usually peaceful toward other species of suitable size, but some adults show sudden severe aggression toward conspecifics. This risk decreases as aquarium and group size increase. Avoid fin-nipping tankmates.',
    dietAndHealth: 'A benthic omnivore that accepts a varied diet. Offer quality prepared foods with suitable frozen or live foods; include vegetable matter. Poor diet and poor maintenance can contribute to head and lateral-line erosion or stunted growth.',
    lifespanGrowthSourcing: 'A large, active digger that needs a mature aquarium and high maintenance capacity. Captive lifespan and exact growth rate were not established in the sources reviewed.',
    breeding: 'A burrow or cave-associated substrate spawner. Pairing and breeding can be difficult because adults may injure one another. A large spawning cave and careful observation are required; exact captive egg numbers and fry schedule remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can be kept with peaceful, suitably sized fish in a large, mature aquarium. Avoid aggressive territorial species, fin-nippers and small fish; watch conspecifics for sudden severe aggression.' },
    southAfricaLegal: '', unresolved: [
      'Confirm captive lifespan and growth rate.',
      'Verify adult and juvenile feeding frequencies and measured portions.',
      'Confirm breeding triggers, egg numbers, incubation and fry first foods.',
      'Establish reliable group size and sex ratio for managing conspecific aggression.'
    ],
    sources: [
      { label: 'Seriously Fish — Acarichthys heckelii', url: 'https://www.seriouslyfish.com/species/acarichthys-heckelii' },
      { label: 'FishBase — Acarichthys heckelii', url: 'https://www.fishbase.se/summary/Acarichthys-heckelii.html' }
    ]
  }, feed(
    'Offer one or two small meals daily and monitor body condition; no measured species-specific schedule was found.',
    'Provide smaller meals suitable for growth; exact juvenile frequency remains unverified.',
    'No species-specific fry feeding schedule was confirmed.',
    'Condition with a varied diet before breeding; no measured breeding ration was verified.',
    'Avoid large meals that foul the substrate; remove uneaten food promptly.',
    'Use quality prepared foods with appropriate frozen/live invertebrates and some vegetable matter.',
    'Offer sinking foods in pieces small enough to be taken from the substrate.',
    'Benthic omnivore; natural feeding includes small invertebrate material and substrate-associated food.',
    'Distribute food across the bottom; watch for conspecifics blocking access or becoming aggressive.'
  ), 'Seriously Fish notes sensitivity to deteriorating water and associates poor diet/maintenance with head and lateral-line erosion and stunted growth. Medication sensitivities were not confirmed.', 'Constant digging and adult intraspecific aggression are important design constraints.'
  ),

  'apistogramma-viejita': profile({
    id: 'apistogramma-viejita', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Viejita dwarf cichlid (Apistogramma viejita), family Cichlidae. Also called red-edge apisto. Many A. macmasteri are sold incorrectly as A. viejita; the dark upper edge of the male dorsal fin is a useful distinguishing feature.',
    adultSizeAndFootprint: 'Seriously Fish reports about 50 mm standard length for males and 80 mm for females, while FishBase gives smaller maximum figures. The size reports conflict and need checking. Seriously Fish recommends a 60 × 30 cm base for a pair.',
    originAndHabitat: 'Native to the upper Meta basin of the Orinoco system in Colombia. It favours shallow, slow-moving shoreline water with riparian and emergent vegetation; conductivity below 50 µS/cm has been measured at the type locality.',
    waterAndStability: 'Seriously Fish gives 22–28°C, pH 4.5–6.5 and GH 0–2 dGH, with conductivity 10–80 µS/cm. These are very soft, acidic conditions. Stable, mature water is more important than forcing rapid changes to reach a number.',
    flowOxygenSubstrate: 'Use fine sand, roots, branches, caves and dried leaf litter. Provide shaded areas and floating plants. Gentle filtration is adequate if the aquarium remains biologically mature and clean; avoid large or irregular water changes.',
    socialBehaviour: 'Generally peaceful in a calm community, but males establish territories and females guard eggs and fry. A pair needs separate retreats. Avoid mixing with other Apistogramma and prevent harassment from larger or boisterous tankmates.',
    dietAndHealth: 'Chiefly carnivorous, feeding on benthic invertebrates. Offer small live and frozen foods such as Artemia, Daphnia, Moina and chironomid larvae; many accept quality small pellets.',
    lifespanGrowthSourcing: 'Rare in the aquarium trade and often confused with A. macmasteri. Seriously Fish reports that many captive fish are captive-bred. Captive lifespan and growth rate were not confirmed.',
    breeding: 'A cave or crevice substrate spawner. The female guards and tends eggs and fry. Eggs are reported to hatch in roughly 36–72 hours, with fry becoming free-swimming a few days later; exact timing varies with conditions.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a calm, soft-water community with small peaceful tankmates. A pair needs caves and cover; avoid other Apistogramma, large aggressive fish and shrimp that may be eaten.' },
    southAfricaLegal: '', unresolved: [
      'Resolve conflicting adult size records and confirm sex-specific size.',
      'Confirm lifespan, growth rate and common captive health issues.',
      'Find measured adult and juvenile feeding portions and frequency.',
      'Verify fry first foods and the full captive breeding timeline.'
    ],
    sources: [
      { label: 'Seriously Fish — Apistogramma viejita', url: 'https://www.seriouslyfish.com/species/apistogramma-viejita' },
      { label: 'FishBase — Apistogramma viejita', url: 'https://fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Apistogramma&SpeciesName=viejita&pda=1&sps=' }
    ]
  }, feed(
    'Offer one or two small meals daily; use body condition and water quality to adjust.',
    'Small, appropriately sized portions are needed as juveniles grow; a validated schedule was not found.',
    'Newly free-swimming fry require tiny live foods; the exact schedule needs confirmation.',
    'Condition with small live/frozen invertebrates before spawning and maintain the female during brood care.',
    'Feed small portions and watch for sunken bellies, food refusal or persistent leftovers.',
    'Rotate small quality pellets with Artemia, Daphnia, Moina and bloodworm.',
    'Use small sinking pellets or fine frozen/live foods that fit the mouth.',
    'A benthic-invertebrate predator.',
    'Place food in open areas away from the cave entrance so the female can feed while guarding.'
  ), 'Sensitive to fluctuating organic waste and immature aquaria. No species-specific medication sensitivity was confirmed.', 'Trade misidentification with A. macmasteri is common; verify the male dorsal-fin edge and source identity.'
  ),

  'geophagus-winemilleri': profile({
    id: 'geophagus-winemilleri', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Winemiller’s eartheater (Geophagus winemilleri), family Cichlidae, subfamily Geophaginae. A large, rarely traded species; other Geophagus may be incorrectly sold under this name.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 20 cm standard length and recommends a base of at least 180 × 60 cm. It is a large group-living eartheater and needs substantial open floor area.',
    originAndHabitat: 'Recorded from southern Venezuela and probably northern Brazil, including the upper Rio Negro, Rio Siapa and Casiquiare system. It may be restricted to acidic blackwater with soft sand or mud, roots and branches.',
    waterAndStability: 'Seriously Fish gives 26–30°C, pH 4.0–7.0 and GH 0–8 dGH. It is sensitive to deteriorating water quality and chemical swings. Use stable, soft freshwater and avoid introducing it to an immature aquarium.',
    flowOxygenSubstrate: 'Fine, soft sand is essential for natural substrate-sifting. Avoid coarse gravel and pebbles that can damage gill filaments or be swallowed. Use oversized filtration, capture suspended particles and avoid excessive current. Large weekly water changes are recommended by Seriously Fish.',
    socialBehaviour: 'Gregarious and best kept in a group of around five to eight. A hierarchy develops; too few fish can lead to excessive harassment of weaker individuals. It is generally peaceful outside breeding but avoid aggressive or territorial bottom-dwellers.',
    dietAndHealth: 'A benthophage that sifts substrate for small aquatic and terrestrial invertebrates, seeds, plant material and detritus. Offer fine-grade prepared foods plus small frozen/live foods such as Artemia, bloodworm and Tubifex, with some spirulina or vegetable content.',
    lifespanGrowthSourcing: 'Rare in the hobby and subject to trade misidentification. Captive lifespan was not verified. Buy only fish with reliable identity and keep locality information where available.',
    breeding: 'A substrate-spawning larvophilous mouthbrooder with biparental care. The pair selects and cleans a spawning site; eggs hatch after about 72 hours and fry are taken into the female’s mouth. Free-swimming fry appear after roughly 8–11 days; both parents may share brood care.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only in a very large, soft-water aquarium with a proper group and calm tankmates. Avoid aggressive bottom-dwellers and species needing hard water. Breeding pairs become territorial.' },
    southAfricaLegal: '', unresolved: [
      'Confirm lifespan and growth rate from a second source.',
      'Verify the best group size and whether the 5–8 recommendation applies to all aquarium footprints.',
      'Find measured captive feeding portions and feeding frequency by life stage.',
      'Confirm fry first foods and the point at which young stop using the parents’ mouths.'
    ],
    sources: [
      { label: 'Seriously Fish — Geophagus winemilleri', url: 'https://www.seriouslyfish.com/species/geophagus-winemilleri' },
      { label: 'FishBase — Geophagus winemilleri', url: 'https://www.fishbase.se/summary/Geophagus-winemilleri.html' }
    ]
  }, feed(
    'Offer three or four small meals daily as recommended by Seriously Fish for this browsing eartheater.',
    'Use several small meals to support growth; a specific juvenile schedule was not located.',
    'Free-swimming fry feeding frequency and first foods need confirmation.',
    'Condition adults with varied small invertebrate foods and maintain high water quality; no measured breeding ration found.',
    'Use small portions spread across the day; remove leftovers and monitor body condition.',
    'Use fine prepared foods, small live/frozen invertebrates and some spirulina/vegetable content.',
    'Fine particles are important; avoid oversized pellets and coarse foods.',
    'Substrate-sifting omnivore that consumes small invertebrates, plant material, seeds and detritus.',
    'Spread food over several sand areas so the whole group can forage; prevent dominant fish monopolising food.'
  ), 'Highly sensitive to deteriorating water quality and swings. Poor maintenance can contribute to head and lateral-line erosion or stunted growth; medication sensitivities were not confirmed.', 'Use a soft sand substrate and high-capacity mechanical filtration; sand suspension can clog or wear equipment.'
  ),

  'carassius-auratus': profile({
    id: 'carassius-auratus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Goldfish (Carassius auratus), family Cyprinidae. Includes common, comet, shubunkin and fancy body forms; these are varieties of one species, not separate catalogue species.',
    adultSizeAndFootprint: 'OATA reports aquarium adults can reach around 25 cm and recommends at least 100 L for one adult, plus 50 L for each additional adult. Common and comet forms can grow larger than many fancy forms. Plan for adult size, not the size of a juvenile sold in a small tank.',
    originAndHabitat: 'Originally domesticated in China from East Asian wild goldfish. Wild relatives inhabit cool, slow-flowing waters, lakes, ponds and vegetated margins.',
    waterAndStability: 'OATA gives 4–25°C, pH 6.0–8.0 and hardness 5–19 dH. RSPCA Australia recommends 20–24°C and pH 6.5–7.5. These recommendations differ; avoid sudden temperature changes and maintain stable, well-oxygenated water. Ammonia and nitrite must remain at zero.',
    flowOxygenSubstrate: 'Goldfish produce substantial waste and need efficient biological and mechanical filtration, good aeration and regular water changes. Leave ample swimming space and provide smooth décor and plant cover. Avoid small bowls and undersized tanks.',
    socialBehaviour: 'Social and active. They can be kept alone or with compatible goldfish. Fast common/comet forms may outcompete slower fancy forms, so do not mix them without considering feeding access and swimming ability.',
    dietAndHealth: 'Omnivorous and opportunistic. Use a good-quality goldfish-specific pellet or flake as the staple, with suitable frozen foods and vegetable matter. Avoid overfeeding and mammalian meat. Fancy forms with buoyancy problems are usually better offered sinking foods.',
    lifespanGrowthSourcing: 'RSPCA Australia gives an average lifespan around 10–15 years, with some reaching 30 years; the Royal Veterinary College notes exceptional fish may reach 40 years. Lifespan depends heavily on housing, water quality and care.',
    breeding: 'Egg-layer that scatters adhesive eggs among plants or spawning mops. OATA describes breeding after a gradual seasonal temperature rise, with eggs hatching in about three days. Adults may eat eggs and fry, so remove the spawning material or protect the brood.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best kept with other goldfish of compatible swimming ability and adult size. Do not combine with tropical fish needing warm water or with fast fish that outcompete fancy forms.' },
    southAfricaLegal: '', unresolved: [
      'Confirm an appropriate adult tank footprint for common/comet and fancy varieties separately.',
      'Reconcile water temperature guidance across OATA, RSPCA and veterinary sources for different varieties.',
      'Confirm feeding frequency by water temperature, age and body form.',
      'Find reliable growth-rate data for common, comet and fancy varieties.',
      'Confirm fry feeding schedule and long-term juvenile grow-out needs.'
    ],
    sources: [
      { label: 'OATA — How to look after goldfish in an aquarium', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-coldwater-fish/how-to-look-after-goldfish-in-an-aquarium-fishtank/' },
      { label: 'Royal Veterinary College — Goldfish care sheet (2024)', url: 'https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Goldfish%20care%20sheet%202024%20jh.pdf' },
      { label: 'RSPCA Australia — How should I care for my goldfish?', url: 'https://kb.rspca.org.au/categories/companion-animals/fish/how-should-i-care-for-my-goldfish' }
      { label: 'Tropical Fish & Aquariums — Goldfish and Coldwater Fish', url: 'https://tropicalfishandaquariums.com/goldfish/' },
    ]
  }, feed(
    'OATA recommends one small daily meal; RSPCA Australia also recommends once daily. Avoid the common mistake of repeatedly feeding because the fish begs.',
    'No separate juvenile schedule was confirmed; use small meals, monitor growth and avoid overfeeding.',
    'No reliable fry frequency was confirmed in the sources used; newly hatched fry need appropriately tiny foods after the yolk-sac stage.',
    'Condition adults with a varied diet before spawning; do not increase portions so far that water quality deteriorates.',
    'Feed only what is eaten within a few minutes; RSPCA recommends a meal consumed in under two minutes. Watch for obesity, poor body condition and leftovers.',
    'Use goldfish-specific staple foods and rotate with suitable frozen foods and vegetables. Avoid mammalian fats such as beef heart.',
    'Use sinking pellets for fancy forms prone to buoyancy problems; store foods correctly and discard stale opened food.',
    'Omnivorous opportunistic feeder that takes plant and animal foods.',
    'Feed in more than one area when keeping several fish so slower fancy varieties receive food; remove uneaten food promptly.'
  ), 'Overfeeding and poor water quality are major preventable problems. Test ammonia, nitrite and nitrate, maintain filtration and quarantine new fish. Fancy body forms may have buoyancy and digestive problems.', 'Common/comet and fancy goldfish differ in swimming ability and adult shape; do not treat all forms as equally competitive feeders.'
  ),

    // Cross-check from Tropical Fish & Aquariums (2026): goldfish forms are all Carassius auratus, not separate species; its guide gives 16–24°C and pH 7.0–8.0, with a 20–22°C shared range. It distinguishes fancy forms from common/comet/shubunkin forms by swimming ability and adult footprint. Its 20-gallon fancy-fish starting estimate is lower than OATA's 100 L for one adult; retain the more conservative OATA starting recommendation and explain that single-tail forms generally need substantially more space or a pond.\n  'parosphromenus-gunawani': profile({
    id: 'parosphromenus-gunawani', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Blue licorice gourami (Parosphromenus gunawani), family Osphronemidae. A small, highly specialised licorice gourami from Sumatra. Correct identity is important because it can be confused with P. bintan and similar trade-labelled forms.',
    adultSizeAndFootprint: 'FishBase records about 2.77 cm standard length; the Parosphromenus Project reports aquarium specimens around 4.5 cm total length. The project cautions that very small tanks may be unsuitable for permanent care; a species-specific minimum footprint is not firmly established.',
    originAndHabitat: 'Known from Danau Rasau in Jambi, northeastern Sumatra, Indonesia. The original habitat was a shaded peat swamp with a shallow pond, dark brown water, aquatic vegetation and water around 29°C, pH 4.1 and conductivity about 30 µS/cm.',
    waterAndStability: 'Field measurements are extremely soft, acidic blackwater: approximately pH 4.1 and 30 µS/cm at the original locality. These are habitat observations, not a validated captive range. Avoid sudden chemistry changes and keep water very soft, acidic and stable.',
    flowOxygenSubstrate: 'Replicate shaded blackwater with leaf litter, roots, gentle filtration and sheltered areas. Avoid strong current and bright light. Do not use collected natural peat; use safer methods to provide soft, acidic water where needed.',
    socialBehaviour: 'A small, specialised species best maintained in a quiet species-focused aquarium or with carefully selected tiny, peaceful companions only after experience with licorice gouramis. Correct identification and stable water are essential.',
    dietAndHealth: 'Parosphromenus are micropredators. Offer very small live foods such as Artemia nauplii, Daphnia, Moina and micro-worms. Many individuals refuse dry foods; frozen foods may be accepted but should not be assumed to provide a complete diet.',
    lifespanGrowthSourcing: 'The species is known from a single original locality and is assessed as Critically Endangered by IUCN/FishBase. The Parosphromenus Project reports it was not commercially traded historically; a 2023 rediscovery led to a renewed breeding programme. Only acquire correctly identified, traceable captive-bred fish.',
    breeding: 'The Parosphromenus Project describes cave-associated bubble-nest breeding and reports clutches may exceed 60 eggs. Courtship includes head-down display. The exact captive incubation and fry schedule were not established in the sources used.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for a general community aquarium. Its specialised blackwater needs, tiny size, live-food dependence and conservation sensitivity make a dedicated, carefully managed setup the safer choice.' },
    southAfricaLegal: '', unresolved: [
      'Confirm current captive water targets beyond the original locality measurements.',
      'Verify minimum permanent aquarium footprint and compatible group structure.',
      'Confirm adult feeding frequency, portion sizes and reliable frozen-food acceptance.',
      'Find a verified incubation period and fry first-food schedule.',
      'Confirm captive lifespan and current conservation breeding guidance.'
    ],
    sources: [
      { label: 'The Parosphromenus Project — Parosphromenus gunawani', url: 'https://parosphromenus-project.org/species/parosphromenus-gunawani/' },
      { label: 'FishBase — Parosphromenus gunawani', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=360&genusname=Parosphromenus&speciesname=gunawani' },
      { label: 'The Parosphromenus Project — 2023 rediscovery and breeding update', url: 'https://parosphromenus-project.org/admin-wordpress-new-categories/species-admin-wordpress-new-categories/gunawani/news-about-p-gunawani/' }
    ]
  }, feed(
    'Offer tiny live foods in small portions once or twice daily as a practical starting point; observe whether all fish are feeding.',
    'Juvenile frequency and particle-size progression were not fully verified; provide tiny live foods and monitor growth.',
    'No verified fry first-food timetable was found; use tiny live foods appropriate to mouth size only after confirming the developmental stage.',
    'Condition with small live foods; the species has been bred in specialist programmes, but no measured ration was found.',
    'Feed very small portions and remove uneaten live food where possible; monitor body condition closely.',
    'Use a varied rotation of tiny live invertebrates. Do not rely on dry foods because refusal is common in the genus.',
    'Food must be extremely small; Artemia nauplii, small Daphnia/Moina and micro-worms are appropriate reported options.',
    'A micropredator of tiny aquatic invertebrates.',
    'Feed gently in sheltered areas and ensure subordinate fish can access food; avoid boisterous tankmates.'
  ), 'No species-specific medication sensitivities were confirmed. The fish is sensitive to poor water stability and post-import stress; quarantine carefully and avoid abrupt changes.', 'This is a conservation-sensitive, rarely available species. Trade labels can be unreliable; do not assume a shop-labelled P. gunawani is correctly identified.'
  ),

  'trichogaster-lalius': profile({
    id: 'trichogaster-lalius', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Dwarf gourami (Trichogaster lalius), family Osphronemidae. Also known historically as Colisa lalia. Trade colour forms such as neon and sunset are cultivated colour varieties, not separate species.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 88 mm standard length and considers a 60 × 30 × 30 cm aquarium (about 56 L) just adequate for a pair when properly furnished.',
    originAndHabitat: 'Native to Pakistan, northern India and Bangladesh. It inhabits sluggish, heavily vegetated ponds, swamps, ditches, streams and irrigation canals.',
    waterAndStability: 'Seriously Fish gives 22–27°C, pH 6.0–7.5 and GH 2–18 dGH. Wild fish tend to occur in softer acidic water, while captive-bred fish are more adaptable. Keep water stable and avoid strong turbulence.',
    flowOxygenSubstrate: 'Use a planted aquarium with floating vegetation, shade, hiding places and gentle flow. A dark substrate and sheltered areas help reduce stress and give females places to retreat from male attention.',
    socialBehaviour: 'Shy but territorial. A male may harass females and can become aggressive toward other colourful or similar-shaped fish. Small peaceful shoals can work as tankmates, but avoid other territorial anabantoids and boisterous species.',
    dietAndHealth: 'Omnivorous, taking small invertebrates, algae and aufwuchs. Accepts quality dried food, supplemented with small live and frozen foods such as bloodworm. Dwarf gourami iridovirus (DGIV) has been associated with mass-produced trade stocks and is a serious sourcing concern.',
    lifespanGrowthSourcing: 'Most trade fish are mass-produced. Seriously Fish warns that stock quality has declined and DGIV may be widespread in some supply chains. Captive lifespan and growth rate were not confirmed in the sources used.',
    breeding: 'A bubble-nest builder. A separate, shallow, gently filtered breeding tank with floating/fine-leaved plants is commonly used. Seriously Fish describes raising temperature to around 26.5–29°C for breeding; eggs and fry require access to warm, humid air at the surface.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can be kept with small, peaceful fish in a planted, low-flow aquarium, but sourcing health risks and male territoriality make it less reliable than many community gouramis. Avoid colourful rivals and boisterous tankmates.' },
    southAfricaLegal: '', unresolved: [
      'Confirm current prevalence and diagnostic reliability of DGIV in retail stock.',
      'Verify expected captive lifespan and growth rate.',
      'Confirm fry first-food timing and juvenile feeding frequency.',
      'Find reliable measured adult portions and signs of chronic underfeeding.'
    ],
    sources: [
      { label: 'Seriously Fish — Trichogaster lalius', url: 'https://www.seriouslyfish.com/species/trichogaster-lalius' },
      { label: 'FishBase — Trichogaster lalius', url: 'https://www.fishbase.se/summary/Trichogaster-lalius.html' }
    ]
  }, feed(
    'Offer one or two small meals daily; supplement the staple with small live/frozen foods regularly.',
    'Feed smaller portions suitable for juvenile mouth size; no separate validated schedule was found.',
    'Fry first foods and feeding frequency need confirmation; newly free-swimming fry require tiny foods.',
    'Condition breeders with varied small live/frozen foods; do not overfeed the female during recovery.',
    'Offer small portions eaten promptly; watch for poor body condition and persistent leftovers.',
    'Use quality dried food as a staple with regular bloodworm and other small live/frozen foods.',
    'Choose small pieces; use fine foods for juveniles and early fry.',
    'Omnivore that takes small invertebrates, algae and aufwuchs.',
    'Feed in sheltered areas and check that females and subordinate fish can eat without harassment.'
  ), 'DGIV is a recognised concern in mass-produced dwarf gourami stock. Quarantine new fish and avoid buying from tanks containing sick or lethargic specimens. Other species-specific medication sensitivities were not confirmed.', 'Do not treat the bubble-nest breathing adaptation as a reason to neglect water quality; maintain clean water and a warm humid air gap above the surface.'
  ),

  'helostoma-temminckii': profile({
    id: 'helostoma-temminckii', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Kissing gourami (Helostoma temminckii), family Helostomatidae. The pinkish-white fish commonly seen in shops is a leucistic colour form. The short-bodied “balloon” form is intentionally deformed and has reduced welfare.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 25 cm standard length and recommends a minimum base around 150 × 45 cm for long-term care. Adults can live for more than 20 years.',
    originAndHabitat: 'Native across southern Indochina and the Malay Archipelago, including parts of Thailand, Cambodia, Vietnam, Malaysia, Borneo, Sumatra and Java. Prefers slow or still waters such as floodplain lakes, oxbows, backwaters and swamps with submerged vegetation.',
    waterAndStability: 'Seriously Fish gives 22–30°C, pH 6.0–8.0 and GH 1–20 dGH. It tolerates a broad range but requires stable, clean water as an adult produces substantial waste.',
    flowOxygenSubstrate: 'Provide ample open swimming space and surfaces for biofilm grazing, such as driftwood roots and branches. Tough-leaved plants may be used but the fish may pick at leaves. Use efficient filtration, avoid excessive turbulence and leave access to the water surface for air breathing.',
    socialBehaviour: 'Not strongly gregarious as an adult. The “kissing” action is associated at least partly with social dominance. In undersized aquaria dominant fish may harass conspecifics severely. It can become aggressive toward similarly shaped fish when space is limited.',
    dietAndHealth: 'A specialised microphagous filter-feeder that also rasps algae and microorganisms from surfaces. Offer good-quality flake and small pellets plus small live/frozen foods such as bloodworm, Tubifex, Artemia and mosquito larvae. Include vegetable matter such as spirulina.',
    lifespanGrowthSourcing: 'A large fish with a lifespan exceeding 20 years. The pink ornamental form is selectively bred; the balloon form is intentionally shortened-bodied and should not be treated as equivalent in welfare or longevity.',
    breeding: 'Species-specific aquarium spawning and fry-rearing details were not sufficiently verified in this pass. Do not assume the bubble-nest pattern of other gouramis applies.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large, robust community aquarium with ample swimming space. Avoid small fish, fragile plants and similarly shaped rivals in limited space. It is unsuitable for small aquaria.' },
    southAfricaLegal: '', unresolved: [
      'Confirm adult and juvenile feeding frequency and portion sizes.',
      'Verify detailed breeding behaviour, egg numbers and fry development.',
      'Confirm common captive health problems and medication sensitivities.',
      'Find a reliable captive growth curve and lifespan range.'
    ],
    sources: [
      { label: 'Seriously Fish — Helostoma temminckii', url: 'https://www.seriouslyfish.com/species/helostoma-temminckii' },
      { label: 'FishBase — Helostoma temminckii', url: 'https://www.fishbase.se/summary/Helostoma-temminckii.html' }
    ]
  }, feed(
    'Offer small portions once or twice daily and monitor grazing and body condition; a validated species-specific schedule was not found.',
    'Use smaller food particles and monitor growth; no separate juvenile frequency was confirmed.',
    'Fry first foods and schedule were not verified.',
    'No validated breeding-conditioning diet or recovery schedule was found.',
    'Avoid large meals; remove leftovers and monitor adult body condition and water quality.',
    'Use good-quality flake/small pellets, small frozen/live foods and vegetable matter such as spirulina.',
    'Food must be small and soft enough for filter-feeding and rasping; avoid large hard pieces.',
    'Microphagous filter-feeder and surface grazer that consumes algae, microorganisms and small animal foods.',
    'Provide accessible grazing surfaces and ensure tankmates do not outcompete the fish for prepared foods.'
  ), 'No specific disease profile or medication sensitivity was confirmed. Large adult waste output makes filtration and regular water changes essential.', 'The balloon form is intentionally deformed and is not recommended as a normal healthy form.'
  ),

  'parosphromenus-linkei': profile({
    id: 'parosphromenus-linkei', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Linkei licorice gourami (Parosphromenus linkei), family Osphronemidae. Also traded as moonspot licorice gourami. Some populations show differences and may represent distinct genetic lineages; keep locality forms separate.',
    adultSizeAndFootprint: 'Seriously Fish reports about 35 mm standard length. A base of 40 × 20 cm is sufficient for a pair according to its species profile.',
    originAndHabitat: 'From Central Kalimantan, Indonesian Borneo, described from creeks near Sukamara. It inhabits peat swamp forest and associated blackwater streams under dense shade.',
    waterAndStability: 'Seriously Fish gives 22–28°C, pH 3.0–6.5 and GH 1–4 dGH. Natural water is extremely soft, acidic and rich in tannins. Keep stable; avoid abrupt or large water changes.',
    flowOxygenSubstrate: 'Use a shaded, low-flow aquarium with roots, branches, leaf litter and small caves or tubes. Gentle sponge filtration is suitable. Seriously Fish recommends small weekly water changes around 5–10% and warns against introducing the fish to immature aquaria.',
    socialBehaviour: 'Best maintained as a pair or in a carefully planned species setup. It is not recommended for a general community aquarium. Avoid mixing different Parosphromenus species because females can be difficult to distinguish and hybridisation may occur.',
    dietAndHealth: 'A micropredator of tiny aquatic invertebrates. It needs small live foods such as Artemia nauplii, Daphnia, Moina and mosquito larvae. Frozen foods may be accepted but dry foods are often refused.',
    lifespanGrowthSourcing: 'The species is described as somewhat more robust than many congeners but still requires specialist soft, acidic water. Captive lifespan and local availability were not confirmed.',
    breeding: 'Cave-associated bubble-nest breeder. The Parosphromenus Project reports that males may build large bubble nests and clutches can exceed 100 eggs in large specimens. Courtship includes a head-down display.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for a general community aquarium. It needs very soft, acidic blackwater and small live foods; a dedicated pair or specialist setup is safer.' },
    southAfricaLegal: '', unresolved: [
      'Confirm current captive water targets and the safest method for maintaining very low mineral content.',
      'Verify lifespan, growth rate and disease risks.',
      'Confirm adult feeding frequency, portion size and acceptance of frozen foods.',
      'Verify egg incubation, fry first foods and juvenile growth schedule.'
    ],
    sources: [
      { label: 'Seriously Fish — Parosphromenus linkei', url: 'https://www.seriouslyfish.com/species/parosphromenus-linkei' },
      { label: 'The Parosphromenus Project — Parosphromenus linkei', url: 'https://parosphromenus-project.org/species/parosphromenus-linkei/' }
    ]
  }, feed(
    'Offer tiny live foods once or twice daily in small portions; observe intake closely.',
    'Juvenile schedule and growth-stage changes were not documented; provide tiny live foods and monitor condition.',
    'No verified first-food schedule was found.',
    'Condition adults with small live invertebrates; exact breeding ration is unknown.',
    'Feed sparingly; remove uneaten food and avoid organic waste build-up.',
    'Use a varied rotation of Artemia nauplii, Daphnia, Moina, mosquito larvae and micro-worms.',
    'Food particles must be very small; most dry foods are refused.',
    'Micropredator feeding on tiny aquatic invertebrates.',
    'Feed in quiet sheltered areas and do not keep with vigorous community fish that can outcompete it.'
  ), 'Sensitive to fluctuating organic waste and immature aquaria. No species-specific medication sensitivities were confirmed.', 'Maintain locality identity; do not mix different Parosphromenus species or assume all shop-labelled Linkei are the same population.'
  ),

  'parosphromenus-ornaticauda': profile({
    id: 'parosphromenus-ornaticauda', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Ornate-tail licorice gourami (Parosphromenus ornaticauda), family Osphronemidae. Males are distinguished by the conspicuous caudal-fin pattern and extensive black in the dorsal and anal fins.',
    adultSizeAndFootprint: 'Seriously Fish reports about 30 mm standard length. A base of 45 × 30 cm is recommended for a pair because courting males need more room than some other congeners.',
    originAndHabitat: 'Known from a handful of localities in the Kapuas drainage around Anjungan and the Pawan river system in West Kalimantan, Indonesian Borneo. It inhabits peat swamp forests and associated blackwater streams.',
    waterAndStability: 'Seriously Fish gives 22–28°C, pH 3.0–6.5 and GH 1–4 dGH. Natural water is very soft and acidic. Keep stable and avoid sudden large water changes.',
    flowOxygenSubstrate: 'Use a dimly lit, low-flow setup with roots, branches, leaf litter and small caves. Gentle sponge filtration is adequate. Small weekly water changes around 5–10% are recommended by Seriously Fish; the aquarium must be biologically mature.',
    socialBehaviour: 'Best kept as a pair or specialist species setup. Not recommended for a general community. Do not mix with other Parosphromenus species because of identification and hybridisation concerns.',
    dietAndHealth: 'A micropredator requiring tiny live foods such as Artemia nauplii, Daphnia, Moina and mosquito larvae. Dry foods are often refused. The species may be susceptible to disease after import.',
    lifespanGrowthSourcing: 'Rare and geographically restricted; some known habitats have been polluted, cleared or drained. Captive lifespan and growth rate were not confirmed. Correct identity and responsible captive-bred sourcing are important.',
    breeding: 'A cave-associated bubble-nest breeder. Provide small caves or tubes and shaded cover. Detailed egg counts, incubation and fry schedule were not fully verified in this pass.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for a general community aquarium. Its specialised blackwater requirements, tiny live-food needs and sensitivity make a dedicated specialist setup the safer option.' },
    southAfricaLegal: '', unresolved: [
      'Confirm current captive water targets and how best to maintain very soft, acidic water.',
      'Verify lifespan, growth rate and specific disease patterns.',
      'Confirm adult feeding frequency and portions.',
      'Find reliable egg count, incubation and fry feeding information.'
    ],
    sources: [
      { label: 'Seriously Fish — Parosphromenus ornaticauda', url: 'https://www.seriouslyfish.com/species/parosphromenus-ornaticauda' },
      { label: 'CARES Species — Parosphromenus ornaticauda', url: 'https://caresspecies.org/caresSpecies/20/' },
      { label: 'The Parosphromenus Project — Parosphromenus ornaticauda', url: 'https://parosphromenus-project.org/species/parosphromenus-ornaticauda/' }
    ]
  }, feed(
    'Offer tiny live foods once or twice daily in small observed portions.',
    'A juvenile feeding schedule was not verified; use very small live foods and monitor growth.',
    'Fry first foods and schedule require specialist confirmation.',
    'Condition with small live foods; exact breeding and recovery ration is unknown.',
    'Feed sparingly and remove uneaten food; avoid waste accumulating in the small aquarium.',
    'Rotate Artemia nauplii, Daphnia, Moina, mosquito larvae and micro-worms.',
    'Use tiny live prey; most dry foods are not reliably accepted.',
    'Micropredator of tiny aquatic invertebrates.',
    'Feed in a quiet area and keep away from faster fish that can outcompete it.'
  ), 'Seriously Fish notes susceptibility to disease after import. Quarantine carefully and maintain stable, clean blackwater conditions; medication sensitivities were not confirmed.', 'Do not confuse this species with other licorice gouramis; correct identification is important.'
  ),

  'parosphromenus-parvulus': profile({
    id: 'parosphromenus-parvulus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Parvulus licorice gourami (Parosphromenus parvulus), family Osphronemidae. A very small Bornean licorice gourami; P. ornaticauda is considered its close lookalike or “twin” species in specialist literature.',
    adultSizeAndFootprint: 'The Parosphromenus Project reports a maximum total length around 3.5 cm. A species-specific minimum aquarium footprint was not verified in this pass.',
    originAndHabitat: 'Native to Borneo, Indonesia, including localities in Central Kalimantan. It inhabits shaded peat swamp and blackwater environments with very soft, acidic water.',
    waterAndStability: 'A specialist blackwater fish. The genus is associated with very low mineral content and acidic conditions, but an exact captive range for this species was not verified in the sources used. Avoid abrupt chemistry changes.',
    flowOxygenSubstrate: 'Provide a dim, sheltered aquarium with leaf litter, roots and small caves. Use gentle filtration and keep organic waste low. Do not use collected natural peat.',
    socialBehaviour: 'A small specialist species best maintained in a quiet species-focused setup or carefully planned pair. Avoid mixing with other licorice gouramis because females may be difficult to distinguish and hybridisation can occur.',
    dietAndHealth: 'The genus is a micropredator of tiny aquatic invertebrates. Offer small live foods such as Artemia nauplii, Daphnia, Moina and micro-worms. Reliable acceptance of dry foods is not established.',
    lifespanGrowthSourcing: 'CARES lists the species as Endangered and FishBase reports Vulnerable in its 2019 assessment. Captive lifespan and commercial availability were not verified. Preserve locality and identity records.',
    breeding: 'Specialist project information describes the species as a cave-associated bubble-nest breeder, with male courtship displays. Exact clutch size, incubation period and fry schedule need further verification.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for a general community aquarium. It is tiny, specialised and dependent on very soft acidic water and small foods; a dedicated setup is safer.' },
    southAfricaLegal: '', unresolved: [
      'Confirm species-specific captive temperature, pH, GH, KH and conductivity targets.',
      'Verify minimum aquarium footprint and pair/group arrangement.',
      'Confirm lifespan and current conservation breeding guidance.',
      'Find adult feeding frequency, measured portions and fry first-food schedule.'
    ],
    sources: [
      { label: 'The Parosphromenus Project — Parosphromenus parvulus', url: 'https://parosphromenus-project.org/species/parosphromenus-parvulus/' },
      { label: 'CARES Species — Parosphromenus parvulus', url: 'https://caresspecies.org/caresSpecies/23/' },
      { label: 'FishBase — Parosphromenus parvulus', url: 'https://www.fishbase.se/summary/Parosphromenus-parvulus.html' }
    ]
  }, feed(
    'Offer tiny live foods once or twice daily in small portions; monitor each fish feeding.',
    'Juvenile feeding schedule is not confirmed; use appropriately tiny live foods.',
    'Fry first foods and feeding intervals require specialist verification.',
    'Condition with small live foods; no measured breeding ration was found.',
    'Feed small amounts and remove uneaten food before it decomposes.',
    'Use a varied rotation of tiny live invertebrates; do not rely on dry food acceptance.',
    'Use very small prey particles appropriate to the small mouth.',
    'Micropredator of tiny aquatic invertebrates.',
    'Feed gently in sheltered areas; avoid competitive community fish.'
  ), 'No species-specific disease or medication sensitivity data were verified. Maintain very stable water and avoid organic waste accumulation.', 'Conservation status and species identity should be checked carefully before acquisition; do not mix with other Parosphromenus species.'
  ),

  'parosphromenus-filamentosus': profile({
    id: 'parosphromenus-filamentosus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Spiketail licorice gourami (Parosphromenus filamentosus), family Osphronemidae. Males have a distinctive extended caudal filament and long-based dorsal fin; this helps separate it from other licorice gouramis.',
    adultSizeAndFootprint: 'The Parosphromenus Project reports an overall length around 4.5 cm. A reliable minimum aquarium footprint was not found.',
    originAndHabitat: 'Recorded from jungle river systems near Banjarmasin in southern Borneo, Indonesia. The exact extent of its range is uncertain; habitat alteration has affected the region.',
    waterAndStability: 'A soft, acidic blackwater species by genus-level ecology. A verified species-specific captive temperature, pH and hardness range was not located in the sources used for this pass.',
    flowOxygenSubstrate: 'Provide shaded cover, roots, leaf litter and caves with gentle filtration. Maintain clean, stable water and avoid strong current or abrupt water changes.',
    socialBehaviour: 'A small specialist licorice gourami. Keep in a quiet pair or species-focused setup; avoid mixing with other Parosphromenus species because of identity and hybridisation concerns.',
    dietAndHealth: 'A micropredator expected to take tiny aquatic invertebrates. Offer small live foods such as Artemia nauplii, Daphnia, Moina and micro-worms; dry food acceptance should not be assumed.',
    lifespanGrowthSourcing: 'The Parosphromenus Project considers the species potentially highly threatened because its known range is poorly understood and habitat has been altered. Captive lifespan and current availability were not verified.',
    breeding: 'The Parosphromenus Project reports cave-associated foam-nest building. Clutches are commonly around 50–70 eggs, with larger clutches up to about 200 reported. Male courtship includes a head-down display.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for a general community aquarium. It needs specialist soft-water care and tiny foods; a quiet species-focused setup is safer.' },
    southAfricaLegal: '', unresolved: [
      'Confirm species-specific captive temperature, pH, GH and KH.',
      'Verify minimum aquarium footprint and social arrangement.',
      'Confirm captive lifespan and health risks.',
      'Find a reliable fry first-food schedule and juvenile growth data.'
    ],
    sources: [
      { label: 'The Parosphromenus Project — Parosphromenus filamentosus', url: 'https://parosphromenus-project.org/species/parosphromenus-filamentosus/' },
      { label: 'FishBase — Parosphromenus filamentosus', url: 'https://www.fishbase.se/summary/Parosphromenus-filamentosus.html' }
    ]
  }, feed(
    'Offer tiny live foods once or twice daily in small portions; no measured schedule was found.',
    'Use tiny foods and monitor growth; juvenile frequency has not been validated.',
    'Fry first foods and feeding intervals were not verified.',
    'Condition with tiny live invertebrates; exact breeding ration unknown.',
    'Feed sparingly and remove leftovers to protect water quality.',
    'Use varied tiny live foods such as Artemia nauplii, Daphnia, Moina and micro-worms.',
    'Food must be very small; do not assume dry foods are accepted.',
    'Micropredator of small aquatic invertebrates.',
    'Feed quietly and avoid competition from faster community fish.'
  ), 'No species-specific disease or medication sensitivity data were found. Maintain stable, clean water and quarantine new fish carefully.', 'Habitat loss and uncertain range make reliable identity and responsible captive breeding especially important.'
  ),

  'trichogaster-labiosa': profile({
    id: 'trichogaster-labiosa', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Thick-lipped gourami (Trichogaster labiosa), family Osphronemidae. A gold or sunset trade colour form is selectively bred. Do not confuse it with the banded gourami, T. fasciata; the two can hybridise.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 10 cm standard length and gives a base around 74 × 30 cm (about 67 L) for an adult aquarium.',
    originAndHabitat: 'Known from southern Myanmar, where it inhabits shady, slow-moving rivers and ponds with dense aquatic and floating vegetation.',
    waterAndStability: 'Seriously Fish gives 22–27°C, pH 6.0–7.5 and GH 5–15 dGH. Keep stable freshwater and avoid strong current.',
    flowOxygenSubstrate: 'Use a planted aquarium with dark substrate, floating plants and sheltered retreats. Keep flow gentle because it is shy and slow-moving.',
    socialBehaviour: 'Peaceful and one of the better community gouramis. Groups raised together may live together peacefully. Suitable tankmates include danios, rasboras, smaller barbs and loaches. Do not keep with T. fasciata because hybridisation is possible.',
    dietAndHealth: 'Undemanding omnivore that accepts most foods and particularly enjoys small live and frozen foods such as bloodworm and Daphnia. Use quality prepared food as part of a varied diet.',
    lifespanGrowthSourcing: 'A medium-sized, comparatively peaceful gourami. Captive lifespan and growth rate were not confirmed. Gold/sunset strains are selectively bred colour forms.',
    breeding: 'Bubble-nest builder. Seriously Fish describes the male building a nest and guarding the brood; fry become free-swimming after several days and initially need very small foods such as infusoria or liquid fry food before moving to Artemia nauplii and microworm.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally suitable for a peaceful community with small to medium non-aggressive fish, provided there is plant cover and gentle flow. Avoid the closely related T. fasciata because of hybridisation.' },
    southAfricaLegal: '', unresolved: [
      'Confirm captive lifespan and growth rate.',
      'Verify adult and juvenile feeding frequency and portions.',
      'Confirm the full breeding timeline and fry growth schedule.',
      'Find species-specific disease and medication-sensitivity information.'
    ],
    sources: [
      { label: 'Seriously Fish — Trichogaster labiosa', url: 'https://www.seriouslyfish.com/species/trichogaster-labiosa' },
      { label: 'FishBase — Trichogaster labiosa', url: 'https://www.fishbase.se/summary/Trichogaster-labiosa.html' }
    ]
  }, feed(
    'Offer one or two small meals daily; supplement the staple with small live/frozen foods.',
    'Feed small portions appropriate to growth; a separate juvenile schedule was not confirmed.',
    'Fry initially need infusoria or liquid fry food, then Artemia nauplii and microworm; exact intervals need confirmation.',
    'Condition with varied foods before spawning; no measured breeding ration was verified.',
    'Feed only what is eaten promptly and remove leftovers.',
    'Use quality prepared foods plus small live/frozen foods such as bloodworm and Daphnia.',
    'Use small pieces appropriate to the mouth; use tiny foods for fry.',
    'Omnivore that takes a broad range of prepared and small animal foods.',
    'Provide multiple feeding opportunities if kept in a group; ensure shy individuals are not excluded.'
  ), 'No species-specific disease or medication sensitivity was confirmed. Maintain stable water and quarantine new fish.', 'Avoid hybridisation with Trichogaster fasciata; do not mix the two species for breeding.'
  ),

  'hemirhamphodon-tengah': profile({
    id: 'hemirhamphodon-tengah', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Tengah halfbeak (Hemirhamphodon tengah), family Zenarchopteridae. A very small freshwater halfbeak from southern Borneo. FishBase distinguishes it by its small adult size and fin-ray characters; do not identify it solely from the common name.',
    adultSizeAndFootprint: 'FishBase records a maximum around 3.6 cm standard length (approximately 3.55 cm in the diagnosis). A reliable aquarium minimum footprint and group size were not found.',
    originAndHabitat: 'Known from southern Borneo, Indonesia. FishBase records it as a freshwater, pelagic species; species-specific habitat and feeding ecology remain poorly documented in the sources reviewed.',
    waterAndStability: 'Confirmed as freshwater. No reliable species-specific captive temperature, pH, GH, KH or TDS range was located. Do not infer numeric targets from other Hemirhamphodon species.',
    flowOxygenSubstrate: 'A species-specific aquarium layout and current preference were not established. Use a mature, stable freshwater aquarium and avoid sudden changes while further husbandry evidence is gathered.',
    socialBehaviour: 'Species-specific social behaviour, group size and temperament were not confirmed. Do not assume it behaves exactly like other halfbeaks.',
    dietAndHealth: 'A species-specific natural diet and captive food list were not verified. Its feeding zone and food-size requirements need further study before publishing a detailed feeding prescription.',
    lifespanGrowthSourcing: 'FishBase records the species as Least Concern in its 2020 assessment. Captive lifespan, growth rate and commercial availability were not confirmed.',
    breeding: 'No reliable species-specific captive breeding protocol, brood size, gestation period or fry schedule was located in the sources used for this pass.',
    communitySuitability: { verdict: 'Not assessed', reason: 'There is not enough species-specific aquarium evidence to make a responsible compatibility recommendation. Keep the listing as research-incomplete rather than assuming general halfbeak care applies.' },
    southAfricaLegal: '', unresolved: [
      'Find a specialist species account describing habitat, feeding zone and captive care.',
      'Confirm temperature, pH, GH, KH and TDS from reliable species-specific sources.',
      'Verify minimum aquarium footprint, group size and compatibility.',
      'Confirm natural diet, prepared-food acceptance and feeding frequency.',
      'Research reproductive mode, gestation or egg development, fry care and first foods.',
      'Find captive lifespan and common health problems.'
    ],
    sources: [
      { label: 'FishBase — Hemirhamphodon tengah', url: 'https://www.fishbase.net.br/FieldGuide/FieldGuideSummary.php?GenusName=Hemirhamphodon&SpeciesName=tengah&print=&sps=' }
    ]
  }, feed(
    'No species-specific adult feeding frequency was verified; do not publish a precise schedule until feeding ecology is confirmed.',
    'No juvenile schedule was found.',
    'No fry first-food schedule or reproductive stage timing was found.',
    'No breeding-conditioning or recovery diet was documented.',
    'No measured portion guidance is available; monitor body condition and avoid adding food that cannot be confirmed as suitable.',
    'Species-specific staple foods and live/frozen food acceptance remain unknown.',
    'Food size and feeding position require species-specific confirmation.',
    'Species-specific natural diet and feeding adaptations were not documented in the sources reviewed.',
    'Do not assume a generic halfbeak feeding routine; verify that the fish is taking food and that tankmates are not outcompeting it.'
  ), 'No species-specific health or medication information was located. Maintain stable water and avoid making unsupported treatment recommendations.', 'This is a deliberately conservative first research entry: available evidence is limited, so compatibility and detailed husbandry remain unassessed.'
  )
};
