import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;

const legalPending = 'Current South African import, possession, collection, transport and invasive-species requirements have not been verified for this species. Native occurrence is not collection permission. Confirm official requirements before acquisition or movement; never release aquarium fish.';

const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; determine frequency from observed intake, body condition and water quality rather than assigning an unsupported fixed schedule.',
  'Juvenile feeding frequency: No verified captive juvenile schedule; offer appropriately sized small meals during growth and monitor condition and actual intake.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol unless explicitly stated in the breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific captive ration established; begin with modest portions and adjust to observed consumption and body condition.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly; prevent organic accumulation in sand, plant beds, burrows and shelters.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];

const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({
  id,
  status: 'research-incomplete',
  ...data
});

const applied = (
  identity: string,
  size: string,
  habitat: string,
  water: string,
  setup: string,
  diet: string,
  behaviour: string,
  compatibility: string,
  breeding: string,
  feed: string[]
) => [
  { section: '1. Fish identification', notes: [identity, habitat] },
  { section: '2. Physical characteristics', notes: [size, 'No sex-specific adult size difference is displayed because a reliable species-specific difference has not been established.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'No unsupported minimum aquarium volume or footprint is invented.'] },
  { section: '4. Water parameters', notes: [water, 'Natural salinity and temperature records are ecological observations, not a captive target or acclimation schedule.'] },
  { section: '5. Substrate and aquarium layout', notes: [setup] },
  { section: '6. Feeding and nutrition', notes: [diet, ...feed] },
  { section: '7. Behaviour and temperament', notes: [behaviour] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breeding] },
  { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not established. Maintain stable, clean, well-oxygenated water and quarantine responsibly sourced arrivals.'] },
  { section: '11. Special considerations', notes: [legalPending, 'No exact-identity image with a verified AA reuse licence has been cleared.'] },
  { section: '12. Overall care assessment', notes: ['Research-incomplete educational record. It is not a completed care profile or stocking approval.', compatibility] }
];

export const BRACKISH_FISH_RESEARCH_BATCH_10: Record<string, Draft> = {
  'omobranchus-woodi': profile('omobranchus-woodi', {
    reviewedOn: '2026-12-28',
    identification: 'Kappie Blenny — Omobranchus woodi (Gilchrist & Thompson, 1908), family Blenniidae. Southern African endemic. The accepted local common name is Kappie blenny.',
    adultSizeAndFootprint: 'Maximum recorded size is approximately 80 mm standard length. Large males over 40 mm SL may develop a nuchal crest. A captive adult size range, growth curve and minimum aquarium footprint have not been established.',
    originAndHabitat: 'Endemic to southern African estuaries, recorded from the Mlalazi system in KwaZulu-Natal to the Berg Estuary in the Western Cape. Particularly associated with permanently open estuaries that have reef or rocky habitat in their lower reaches. It shelters in burrows beneath stones.',
    waterAndStability: 'A recorded estuarine salinity range extends from fresh-influenced conditions to about 33 ppt. This is a field range, not a proven captive salinity schedule. Species-specific captive temperature, pH, GH, KH and TDS targets remain unverified.',
    flowOxygenSubstrate: 'Natural shelter consists of burrows beneath stones in rocky estuary reaches. Any specialist habitat study would need secure stonework, stable crevices and protected retreats; loose or unstable rock piles are unsafe. Captive flow, oxygen and minimum footprint are unresolved.',
    socialBehaviour: 'A shy, cryptic blenny that is seldom captured by conventional estuary sampling because it shelters under stones. Large males have a nuchal crest that may have a territorial or reproductive-display function. It has strong canines and may bite intruders; captive group size and aggression are unknown.',
    dietAndHealth: 'Species-specific stomach-content and captive feeding evidence is limited. A blenny-like benthic invertebrate diet is plausible but is not sufficiently verified for a captive prescription. Do not copy a diet from another Omobranchus species.',
    lifespanGrowthSourcing: 'Maximum recorded length is about 80 mm SL. Captive lifespan, growth rate, trade availability and captive-bred supply have not been verified.',
    breeding: 'Breeding occurs mainly in summer. Eggs are laid in a nest guarded by the male. Newly hatched larvae are about 2–4 mm body length and are carried out to sea on the ebb tide; postlarvae return to estuaries several weeks later. Captive nesting, incubation and larval-rearing protocols are unknown.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuarine ecology is documented, but captive husbandry, diet, territory size and long-term water targets are not. The shy burrowing habit and strong canine teeth make an untested community recommendation inappropriate.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the adult size and growth range from additional species-specific records.', 'Establish captive salinity, temperature, pH and hardness requirements.', 'Determine a safe stable-rock and burrow design and minimum footprint.', 'Identify the natural diet and test captive food acceptance.', 'Establish conspecific territoriality and safe group composition.', 'Verify South African collection, possession and trade requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Kappie blenny species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=268' },
      { label: 'FishBase — Omobranchus woodi', url: 'https://www.fishbase.se/summary/16949' }
    ],
    appliedResearchNotes: applied(
      'Omobranchus woodi',
      'Maximum recorded length about 80 mm SL; large males over 40 mm SL may develop a nuchal crest.',
      'Southern African endemic estuary fish from Mlalazi to the Berg Estuary; associated with rocky lower estuary reaches and burrows beneath stones.',
      'Wild estuarine salinity records extend to about 33 ppt; no captive numeric water targets are established.',
      'Secure stable rockwork with protected crevices and burrow-like retreats; minimum aquarium footprint and flow remain unknown.',
      'Species-specific captive diet is not established; do not infer a full diet from other blennies.',
      'Shy and cryptic; large males may show territorial display and have strong canines.',
      'Not assessed; insufficient captive care and compatibility evidence.',
      'Summer nest-spawner; male guards eggs. Larvae hatch at 2–4 mm BL, leave on ebb tide and return as postlarvae weeks later.',
      feeding('Species-specific prey not adequately established. Confirm natural benthic prey and captive acceptance before recommending a staple.', 'Observe whether the fish takes food from rock surfaces, crevices or the water column; do not assume feeding mode.', 'Avoid fast or aggressive tankmates until feeding access and territorial behaviour have been established.')
    )
  }),

  'clinus-superciliosus': profile('clinus-superciliosus', {
    reviewedOn: '2026-12-28',
    identification: 'Super Klipfish — Clinus superciliosus (Linnaeus, 1758), family Clinidae. A southern African intertidal and estuary-associated clinid.',
    adultSizeAndFootprint: 'Maximum recorded length in southern African waters is approximately 27 cm standard length. Large adults may therefore be substantial predators. No validated home-aquarium minimum dimensions or captive growth curve were found.',
    originAndHabitat: 'Occurs in coastal waters from the west coast to the Kei Estuary. It is common among stones and submerged aquatic plants in the lower reaches of selected Cape estuaries, as well as in open-coast tide pools.',
    waterAndStability: 'Recorded estuarine salinity is approximately 8–42, with possible survival at lower salinity during river floods. A wide natural temperature tolerance is described, but no dependable captive temperature, pH, GH, KH or TDS schedule was verified.',
    flowOxygenSubstrate: 'Natural habitat includes stones, rocky tide pools and submerged aquatic vegetation. A captive environment would require substantial stable rockwork, plant or algae structure and secure retreats; aquarium dimensions, flow and filtration requirements remain unverified.',
    socialBehaviour: 'A bottom-dwelling intertidal predator. Territorial behaviour and safe conspecific group size in aquaria are not established. Large adults consume gobies and hermit crabs, so small fish and crustaceans are potential prey.',
    dietAndHealth: 'Estuary diet includes amphipods, small crabs, isopods, gastropods and insect larvae; large adults also take gobies and hermit crabs. Marine intertidal prey include amphipods, decapods, molluscs, polychaetes and isopods. Captive prepared-food acceptance is unverified.',
    lifespanGrowthSourcing: 'Maximum about 27 cm SL. Population expansion during the Holocene is reported. Captive lifespan, growth and aquarium trade sourcing have not been established.',
    breeding: 'Viviparous. Maturity is reported at about 55 mm TL. Breeding occurs in estuaries and the sea; gravid females have been recorded in all seasons, with winter and early-summer peaks. Embryos develop intrafollicularly and receive nutrients through modified tissues. Captive gestation and birth records need further verification.',
    communitySuitability: { verdict: 'No', reason: 'A large intertidal predator with documented predation on small fish and crustaceans, specialised natural habitat and no established home-aquarium care standard. Not suitable as routine brackish community stock.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive temperature and long-term salinity needs.', 'Establish aquarium footprint, filtration and secure rockwork requirements.', 'Confirm captive diet and prepared-food acceptance.', 'Research conspecific territoriality and safe housing.', 'Verify captive gestation, birth and juvenile survival.', 'Verify South African collection, possession and trade requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Super klipfish species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=267' },
      { label: 'Reef Life Survey — Clinus superciliosus', url: 'https://reeflife.org/species/clinus-superciliosus/' },
      { label: 'PubMed — Metal and metalloid concentrations in Clinus superciliosus', url: 'https://pubmed.ncbi.nlm.nih.gov/34419694/' }
    ],
    appliedResearchNotes: applied(
      'Clinus superciliosus',
      'Maximum recorded southern African size about 27 cm SL.',
      'Coastal fish common among stones and submerged plants in lower Cape estuaries and open-coast tide pools.',
      'Recorded estuary salinity about 8–42; these are field records, not a captive SG schedule.',
      'Large stable rocky retreats and submerged plant structure; no validated aquarium minimum or filtration standard.',
      'Wild estuary diet includes amphipods, crabs, isopods, gastropods and insect larvae; large adults also eat gobies and hermit crabs.',
      'Bottom-dwelling predator; captive group behaviour unknown.',
      'No for routine community aquariums because small fish and crustaceans may be prey.',
      'Viviparous; maturity about 55 mm TL. Breeds in estuaries and sea; gravid females occur in all seasons with seasonal peaks.',
      feeding('Amphipods, isopods, small crabs, gastropods, insect larvae and other suitable marine/estuarine invertebrates; larger adults may take fish.', 'Feed appropriately sized meaty prey and observe whether the fish takes food from the bottom or water column.', 'Do not house with small fish, shrimp, crabs or other prey-sized animals.')
    )
  }),

  'glossogobius-callidus': profile('glossogobius-callidus', {
    reviewedOn: '2026-12-28',
    identification: 'River Goby — Glossogobius callidus (Smith, 1937), family Gobiidae. A southern African endemic recorded from both freshwater and estuarine systems.',
    adultSizeAndFootprint: 'The 2025 southern African estuary account reports a maximum of about 85 mm standard length. Other studies report larger total-length measurements; SL and TL must not be conflated. A home-aquarium minimum footprint has not been verified.',
    originAndHabitat: 'Endemic to coastal plain rivers and estuaries from Mozambique to the Swartvlei region of the Western Cape. Occurs in both flowing and still freshwater and estuarine systems. It is a benthic fish that uses bottom cover and camouflage.',
    waterAndStability: 'Natural occurrence in freshwater and estuarine systems is confirmed. No reliable captive temperature, pH, GH, KH, TDS or long-term salinity target was established. Do not assume every population requires salt.',
    flowOxygenSubstrate: 'Wild fish use river and estuary bottoms and can occur in flowing or still water. Provide a stable bottom area, cobbles or other secure cover, clean substrate and good oxygenation; aquarium flow and minimum footprint remain unresolved.',
    socialBehaviour: 'Often remains motionless on the bottom except when feeding or escaping predators. Captive territoriality, group size and conspecific compatibility have not been adequately studied.',
    dietAndHealth: 'A benthic predator of small invertebrates. Field sources record bottom-living insects and small invertebrates; early life stages consume amphipods, cyclopoids and chironomid larvae. Do not assume it is shrimp-safe.',
    lifespanGrowthSourcing: 'One life-history study reported longevity beyond seven years for females and beyond six years for males in an impoundment population. Captive lifespan and ornamental sourcing remain unknown.',
    breeding: 'Maturity is reported around 35 mm SL in the estuary monograph; a separate impoundment study found maturity around 75–76 mm TL. These measurements are not directly interchangeable. Eastern Cape spawning is mainly in spring (October–November); females lay oval eggs beneath rocks or hard structures and males guard and fan the nest.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The species is naturally freshwater and estuarine, but aquarium salinity, footprint, social behaviour and prepared-food acceptance are not sufficiently documented for a community approval.' },
    southAfricaLegal: legalPending,
    unresolved: ['Reconcile size-at-maturity reports using standardised SL/TL measurements and population locality.', 'Verify captive temperature, pH, hardness and salinity needs.', 'Establish minimum footprint, flow and substrate requirements.', 'Confirm captive diet and prepared-food acceptance.', 'Research egg incubation, male nest care and fry first foods.', 'Verify South African collection and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — River goby species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=268' },
      { label: 'Mofu et al. (2020) — Life history of the river goby Glossogobius callidus', url: 'https://pubmed.ncbi.nlm.nih.gov/32725821/' },
      { label: 'FishBase Field Guide — Glossogobius callidus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Glossogobius&speciesname=callidus' }
    ],
    appliedResearchNotes: applied(
      'Glossogobius callidus',
      'Maximum about 85 mm SL in the southern African estuary account; other sources give TL values and must be compared cautiously.',
      'Southern African endemic found in coastal plain rivers and estuaries from Mozambique to the Swartvlei region.',
      'Natural freshwater and estuarine occurrence; no captive salinity target or numeric temperature/pH/hardness schedule verified.',
      'Benthic layout with secure cobble/rock cover, clean substrate and stable oxygenation; flow needs depend on source population.',
      'Feeds on bottom-living insects and small invertebrates; early stages include amphipods, cyclopoids and chironomid larvae.',
      'Often sits motionless on the bottom; captive social behaviour is unknown.',
      'Not assessed; shrimp predation and competition risks need testing.',
      'Nest-spawner; eggs attached under rocks/hard structures and guarded/fanned by males; spring spawning recorded in Eastern Cape.',
      feeding('Small benthic invertebrates, insect larvae, amphipods and other suitably sized prey; prepared-food acceptance unverified.', 'Offer food near the substrate and confirm the goby can locate and consume it.', 'Avoid small shrimp and prey-sized fish until predation risk is established; prevent competition from faster bottom feeders.')
    )
  }),

  'croilia-mossambica': profile('croilia-mossambica', {
    reviewedOn: '2026-12-28',
    identification: 'Naked Goby — Croilia mossambica Smith, 1955, family Gobiidae. Also described as the Naked Burrowing Goby. A very small, cryptic southern African goby.',
    adultSizeAndFootprint: 'Maximum recorded size is approximately 55 mm standard length. Maturity is reported at about 30 mm SL. Captive growth, lifespan and a suitable aquarium footprint have not been established.',
    originAndHabitat: 'Occurs in coastal lakes and estuaries from Madagascar and Mozambique to KwaZulu-Natal. It inhabits clean fine-to-medium sand in sheltered shallows, including freshwater coastal lakes and brackish estuaries. It constructs narrow burrows in the sediment.',
    waterAndStability: 'Natural records include freshwater coastal lakes and brackish estuaries. No captive temperature, pH, GH, KH, TDS or salinity schedule has been verified. Do not impose marine salt simply because some populations occur in estuaries.',
    flowOxygenSubstrate: 'Requires clean fine-to-medium sand in sheltered areas protected from strong wave action. Burrows may reach about 9 cm deep and are maintained by opercular movement and body undulation. A deep, stable sand bed is biologically relevant, but safe aquarium depth and burrow stability need study.',
    socialBehaviour: 'A cryptic burrowing fish. Males are territorial around nesting sites. Population density in the wild is low to moderate and captive group size is unknown.',
    dietAndHealth: 'Feeds on slow-moving benthic invertebrates including chironomid larvae, gastropods, bivalves, ostracods and amphipods. A specialist source also records worms and other tiny benthic prey. Captive acceptance of frozen or prepared foods is unknown.',
    lifespanGrowthSourcing: 'Maximum about 55 mm SL. It is rare in collections and may be locally abundant in suitable habitats. Captive lifespan, trade availability and breeding success are not established; an older regional report describes poor captive breeding potential.',
    breeding: 'A summer breeder with a protracted season. Males begin gonadal ripening before females; about 50 bright yellow adhesive eggs, approximately 0.7–0.8 mm diameter, are laid in a guarded nest. Postflexion larvae have been recorded in the Kosi Estuary. Captive incubation and fry care are unverified.',
    communitySuitability: { verdict: 'No', reason: 'A rare, highly specialised burrowing goby with very limited captive husbandry evidence and reported poor captive breeding potential. Do not recommend it for ordinary community aquariums or wild collection.' },
    southAfricaLegal: 'An older regional conservation report states that fishing/collection at South African localities requires permits. Current national and provincial rules have not been verified; do not collect, buy or move wild specimens without written confirmation from the competent authorities.',
    unresolved: ['Verify current taxonomic and distribution records for each population.', 'Establish captive water parameters and whether freshwater or brackish populations differ.', 'Determine safe sand depth and burrow requirements in captivity.', 'Confirm live prey and prepared-food acceptance.', 'Research captive spawning, egg incubation and fry first foods.', 'Confirm current South African permits and conservation restrictions before any acquisition.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Naked goby species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=268' },
      { label: 'Coastal Fishes of the Western Indian Ocean, Volume 5 — Croilia mossambica', url: 'https://saiab.ac.za/wp-content/uploads/2022/11/1._wiof_volume_5_text.pdf#page=74' },
      { label: 'CSIR — Burrowing gobi conservation sheet', url: 'https://researchspace.csir.co.za/server/api/core/bitstreams/cf892263-1106-4ae2-8209-e92f7623451f/content#page=37' }
    ],
    appliedResearchNotes: applied(
      'Croilia mossambica',
      'Maximum about 55 mm SL; maturity reported near 30 mm SL.',
      'Rare, cryptic fish of freshwater coastal lakes and brackish estuaries; occupies clean sheltered sand and constructs burrows.',
      'Both freshwater and brackish natural populations are documented; captive water targets remain unknown.',
      'Clean fine-to-medium sand in a sheltered, low-disturbance area; natural burrows can reach about 9 cm deep.',
      'Slow benthic prey: chironomid larvae, worms, gastropods, bivalves, ostracods and amphipods.',
      'Burrowing and territorial around nests; captive group size unknown.',
      'No for routine community aquariums; very limited captive evidence and poor captive breeding potential.',
      'Summer nest-spawner; males guard about 50 adhesive yellow eggs; postflexion larvae occur in estuaries.',
      feeding('Small benthic invertebrates, worms, chironomid larvae, amphipods, ostracods and other slow-moving prey.', 'Target-feed close to the burrow entrance and confirm that food is consumed rather than buried or missed.', 'Do not combine with digging fish, large bottom predators or fast feeders; protect the burrow area.')
    )
  }),

  'psammogobius-knysnaensis': profile('psammogobius-knysnaensis', {
    reviewedOn: '2026-12-28',
    identification: 'Knysna Sandgoby — Psammogobius knysnaensis Smith, 1935, family Gobiidae. Also called the Speckled Goby or Speckled Sandgoby in regional estuary literature.',
    adultSizeAndFootprint: 'A small southern African goby; a reliable species-specific maximum adult length was not consistently established in the sources reviewed. Sexual maturity is reached at a small size, below about 40 mm TL in recent reproductive work. Aquarium footprint and captive growth remain unknown.',
    originAndHabitat: 'Endemic to temperate southern African waters, occurring in estuaries from the Cape region along the south coast. Adults occupy sandy estuary-mouth and channel habitats; it is a major estuarine benthic fish in some systems.',
    waterAndStability: 'Recorded salinity is approximately 2–35, including systems that fall below 5 during prolonged closure. The species occurs and breeds in estuarine and marine waters, but no captive salinity schedule or numeric temperature/pH/hardness targets have been verified.',
    flowOxygenSubstrate: 'Associated with sandy estuary-mouth habitats. It buries itself in sand and may use crab and prawn holes as temporary refuges. Provide stable fine sand and open bottom area in any specialist study; safe substrate depth and aquarium current remain unresolved.',
    socialBehaviour: 'A small benthic goby that relies on camouflage and burrowing. It is most active in foraging at night and vulnerable to wading-bird predation during daylight in the wild. Captive group size and territoriality are not established.',
    dietAndHealth: 'Feeds mainly at night on amphipods, isopods, polychaetes, insect larvae, cumaceans, decapods, copepods and ostracods. Captive acceptance of frozen or prepared foods is not verified.',
    lifespanGrowthSourcing: 'Southern African endemic. A precise maximum size, captive lifespan, growth curve and ornamental trade supply were not established in the sources reviewed.',
    breeding: 'Spawns mainly in spring and summer, approximately October–March. Clusters of eggs are deposited beneath rocks and large shells. Mass hatching of 2–3 mm larvae coincides with nocturnal high tide; larvae are exported to sea on the ebb tide and return to estuaries as postflexion larvae and early juveniles. Captive egg care and larval rearing remain unresolved.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Its specialised sand habitat and marine larval phase are documented, but long-term captive feeding, salinity, aquarium footprint and larval-rearing needs remain unresolved.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm maximum adult size and captive growth.', 'Verify captive temperature, pH, hardness and salinity targets.', 'Establish sand depth, current and footprint requirements.', 'Confirm captive live/frozen food acceptance.', 'Research captive egg care and marine larval-rearing requirements.', 'Verify South African collection and possession permissions.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — estuary-associated fish profiles', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=263' },
      { label: 'Whitfield et al. — Life cycles and challenges for fish species that breed in South African estuaries', url: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jfb.15618' },
      { label: 'Reproductive biologies of Psammogobius knysnaensis and Caffrogobius gilchristi', url: 'https://www.tandfonline.com/doi/abs/10.2989/16085914.2024.2319062' },
      { label: 'Spatial habitat partitioning enables coexistence of three Gobiidae species in estuaries', url: 'https://pubmed.ncbi.nlm.nih.gov/41200912/' }
    ],
    appliedResearchNotes: applied(
      'Psammogobius knysnaensis',
      'Small goby; recent reproductive study reports maturity below about 40 mm TL; maximum adult length needs confirmation.',
      'Southern African endemic associated with sandy estuary-mouth and channel habitats; estuarine and marine populations are documented.',
      'Recorded salinity about 2–35, including low-salinity closed estuaries; not a captive target.',
      'Stable fine sand, broad open bottom and possible burrow refuges; exact depth and current requirements unknown.',
      'Nocturnal benthic feeder on amphipods, isopods, polychaetes, insect larvae, cumaceans, decapods, copepods and ostracods.',
      'Camouflaged sand-dweller; uses short dashes and burial for escape; forages mainly at night.',
      'Not assessed; no validated captive community or shrimp-safety evidence.',
      'Spring-summer egg clutches beneath rocks/shells; larvae hatch near nocturnal high tide and move to sea before returning as postlarvae.',
      feeding('Small benthic crustaceans, worms, polychaetes and insect larvae; captive acceptance of frozen or prepared foods is unverified.', 'Offer small prey close to the sand and monitor nocturnal feeding; avoid assuming daytime feeding.', 'Avoid fast bottom-feeders and predatory fish; confirm access to small prey in a species-focused setup.')
    )
  }),

  'hyporhamphus-capensis': profile('hyporhamphus-capensis', {
    reviewedOn: '2026-12-28',
    identification: 'Cape Halfbeak — Hyporhamphus capensis (Thominot, 1886), family Hemiramphidae. A southern African endemic littoral halfbeak.',
    adultSizeAndFootprint: 'Maximum recorded length is approximately 16 cm standard length. Maturity is reported at about 80–100 mm total length. It is a surface-oriented swimmer and needs a long open swimming footprint; no validated home-aquarium minimum was found.',
    originAndHabitat: 'Southern African endemic, recorded in estuarine and coastal waters from False Bay to Lake Piti in southern Mozambique. Often abundant in estuarine lakes with a marine connection, especially near submerged aquatic macrophytes. Usually swims just below the surface and may occasionally enter freshwater.',
    waterAndStability: 'Recorded estuarine salinity is approximately 1–42. It is present in tidal estuaries year-round but is absent from some coastal lakes isolated from marine influence. These records do not establish a captive salinity schedule; numeric captive temperature, pH and hardness remain unresolved.',
    flowOxygenSubstrate: 'Surface-oriented fish associated with submerged plant canopies. Provide a long, unobstructed swimming area and secure cover to reduce jumping risk. Plant structure may support foraging, but current and filtration specifications are not established.',
    socialBehaviour: 'Littoral and near-surface fish. Captive shoaling, group size and conspecific interactions require further study. It may leap or skip along the water surface when pursued.',
    dietAndHealth: 'Juveniles consume amphipods, isopods, ostracods and insects. Larger fish consume submerged macrophytes and small bivalves attached to plants; plant availability influences seasonal diet. Prepared-food acceptance is unknown.',
    lifespanGrowthSourcing: 'Maximum about 16 cm SL. Captive lifespan, growth rate and ornamental trade sourcing have not been established.',
    breeding: 'Breeding season is approximately October–March. Eggs are about 1.6 mm and bear long adhesive filaments. Larvae under 10 mm body length have been recorded in estuaries during summer. Captive egg incubation, hatching and fry first-food protocols remain unknown.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The species is naturally estuarine and coastal, but captive salinity, swimming-space needs, feeding and long-term husbandry are not sufficiently documented.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify adult size and captive growth.', 'Establish long-term salinity and temperature targets by source population.', 'Confirm minimum aquarium length and safe cover against jumping.', 'Verify captive acceptance of plant matter and invertebrate foods.', 'Research captive egg attachment, incubation and fry rearing.', 'Verify South African collection and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Cape halfbeak species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=258' },
      { label: 'Whitfield (1998), Biology and ecology of fishes in southern African estuaries — Cape halfbeak life history', url: 'https://pdfs.semanticscholar.org/51ef/1441457ca87a1256757b8c7b992c852b0dc0.pdf#page=127' }
    ],
    appliedResearchNotes: applied(
      'Hyporhamphus capensis',
      'Maximum about 16 cm SL; maturity around 80–100 mm TL.',
      'Southern African endemic estuarine and coastal fish, often near submerged macrophytes; sometimes enters freshwater.',
      'Recorded estuary salinity about 1–42; no captive SG, temperature or hardness target established.',
      'Long unobstructed surface swimming lane, submerged vegetation and secure cover to reduce jumping.',
      'Juveniles eat amphipods, isopods, ostracods and insects; larger fish also consume macrophytes and plant-associated small bivalves.',
      'Near-surface swimmer; may leap or skip along the surface when chased.',
      'Not assessed; long-term captive care and community behaviour are unresolved.',
      'Breeds October–March; eggs carry adhesive filaments; summer larvae recorded in estuaries. Captive fry protocol unknown.',
      feeding('Small crustaceans and insects for juveniles; larger fish also take submerged plant matter and plant-associated bivalves.', 'Offer suitable foods near the surface and among submerged vegetation; monitor actual intake.', 'Avoid aggressive surface feeders and jumping hazards; no mixed-community approval is given.')
    )
  }),

  'caffrogobius-gilchristi': profile('caffrogobius-gilchristi', {
    reviewedOn: '2026-12-28',
    identification: 'Prison Goby — Caffrogobius gilchristi (Boulenger, 1898), family Gobiidae. Southern African endemic estuary and tidal-pool goby.',
    adultSizeAndFootprint: 'Maximum recorded size is approximately 13 cm standard length. Maturity occurs at about 50 mm SL. No validated captive minimum aquarium size or growth curve was located.',
    originAndHabitat: 'Endemic to southern African waters, with estuarine records from the Olifants system on the west coast to Durban Bay. Also common in marine tidal pools. It is particularly abundant in middle reaches of some warm-temperate estuaries and often occurs among submerged macrophyte beds.',
    waterAndStability: 'Recorded salinity range is approximately 1–42, including temporarily closed systems that remain below 5 for prolonged periods. This is natural tolerance, not a captive target. Captive temperature, pH, GH, KH and TDS requirements are not established.',
    flowOxygenSubstrate: 'Uses submerged macrophyte beds and bare estuary substrata; also occupies intertidal pools and muddy areas. Provide stable bottom structure and sheltered plant margins. Captive current, oxygen and substrate preferences need verification.',
    socialBehaviour: 'A benthic estuary resident after its larval phase. Captive territoriality and group size are not established. It may prey on small fish, so it should not be presumed safe with fry or tiny tankmates.',
    dietAndHealth: 'Wild diet includes amphipods, isopods, crabs, chironomid larvae, anomurans, macrurans, polychaetes and small fishes. It forages mainly at dawn and dusk; a field estimate gives daily food consumption around 3.5% of body mass. Captive food acceptance is unknown.',
    lifespanGrowthSourcing: 'Maximum about 13 cm SL. Captive lifespan, growth and ornamental sourcing are not established.',
    breeding: 'Matures at about 50 mm SL. Breeding occurs mainly September–January. Egg clusters attach to shells, stones and other submerged objects. Mass hatching often coincides with nocturnal high tide; larvae are exported on the ebb tide and return after marine larval development. Captive incubation and fry-rearing are unknown.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuary and marine life stages are well described, but long-term aquarium care, territoriality, diet and group requirements are not. Small fish and fry may be prey.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive temperature and salinity targets.', 'Establish aquarium footprint, substrate and vegetation needs.', 'Confirm feeding schedule and prepared-food acceptance.', 'Determine captive conspecific aggression and group size.', 'Research captive egg attachment, hatching and larval development.', 'Verify South African collection and possession permissions.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Prison goby species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=268' },
      { label: 'Reproductive biologies of Psammogobius knysnaensis and Caffrogobius gilchristi', url: 'https://www.tandfonline.com/doi/abs/10.2989/16085914.2024.2319062' },
      { label: 'FishBase Field Guide — Caffrogobius gilchristi', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Caffrogobius&SpeciesName=gilchristi&print=&sps=' }
    ],
    appliedResearchNotes: applied(
      'Caffrogobius gilchristi',
      'Maximum about 13 cm SL; maturity near 50 mm SL.',
      'Southern African endemic estuary and tidal-pool goby, common in middle reaches and submerged macrophyte beds.',
      'Recorded salinity about 1–42, including very low salinity in temporarily closed estuaries; no captive target established.',
      'Stable bottom structure, plant margins and sheltered spaces; substrate and flow details remain incomplete.',
      'Wild diet includes amphipods, isopods, crabs, insect larvae, polychaetes and small fish; feeds mainly dawn and dusk.',
      'Benthic; captive group behaviour and territoriality unresolved.',
      'Not assessed; small fish and fry may be prey.',
      'Spring/early-summer egg clusters on shells, stones and objects; larvae hatch near nocturnal high tide and develop at sea before returning.',
      feeding('Amphipods, isopods, small crabs, polychaetes, insect larvae and suitably sized meaty foods; small fish are also taken in nature.', 'Offer small benthic prey and observe feeding around dawn/dusk periods.', 'Avoid fry and small fish; ensure food is not monopolised by faster bottom-dwellers.')
    )
  }),

  'microphis-brachyurus': profile('microphis-brachyurus', {
    reviewedOn: '2026-12-28',
    identification: 'Short-tailed Pipefish — Microphis brachyurus (Bleeker, 1854), family Syngnathidae. Also called Short-tail Pipefish or Opossum Pipefish. Males brood developing eggs in a pouch beneath the tail.',
    adultSizeAndFootprint: 'Maximum reported size is about 22 cm standard length. Adults are slender and slow-moving; aquarium footprint and group requirements have not been validated.',
    originAndHabitat: 'Indo-Pacific species recorded along the east African coast from Kenya south to KwaZulu-Natal. Adults occur in shallow, still to slow-flowing freshwater streams and rivers; juveniles and subadults are usually found in estuaries. A marine larval stage is documented.',
    waterAndStability: 'Natural records include freshwater, brackish and marine stages. No species-specific captive salinity, temperature, pH, GH, KH or TDS schedule was verified. Match the population and life stage; do not apply a generic pipefish salinity target.',
    flowOxygenSubstrate: 'Occurs in shallow still or slow-flowing water and among estuarine vegetation. Provide gentle circulation, high water quality, fine vegetation/holdfasts and a secure lid. Exact substrate and filtration requirements are unresolved.',
    socialBehaviour: 'A slow, slender pipefish with specialised feeding. Captive group size, pair bonding and conspecific interactions are not established. Avoid fast or aggressive tankmates.',
    dietAndHealth: 'Adults feed on worms, crustaceans and zooplankton. Pipefish use a narrow snout and suction feeding; the species-specific captive prey spectrum and prepared-food acceptance remain unverified.',
    lifespanGrowthSourcing: 'Maximum about 22 cm SL. Global conservation status is reported as Least Concern in the available species summary, but captive lifespan, growth and South African ornamental trade sourcing are not established.',
    breeding: 'Ovoviviparous. The male carries eggs in a brood pouch beneath the tail; females deposit eggs on the male trunk or tail where they are incubated for several weeks. The marine larval stage and movement between estuary and freshwater habitats complicate captive breeding.',
    communitySuitability: { verdict: 'No', reason: 'A specialised pipefish with life-stage habitat changes and prey-specific feeding requirements. It should not be recommended for ordinary community aquariums.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the South African population identity and local distribution.', 'Establish captive water parameters for adult and juvenile life stages.', 'Confirm suitable live prey and whether frozen foods can be trained.', 'Determine aquarium footprint, vegetation and gentle-flow needs.', 'Research brood pouch development, gestation and marine larval rearing.', 'Verify South African collection, import and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Microphis brachyurus', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=710&genusname=Microphis&speciesname=brachyurus' },
      { label: 'FishBase — Microphis brachyurus', url: 'https://fishbase.org/summary/2481' },
      { label: 'Australian Museum — Short-tail Pipefish', url: 'https://australian.museum/learn/animals/fishes/short-tail-river-pipefish-microphis-brachyurus-bleeker-1853/' }
    ],
    appliedResearchNotes: applied(
      'Microphis brachyurus',
      'Maximum about 22 cm SL.',
      'East African to KwaZulu-Natal range; juveniles/subadults usually in estuaries, adults in upstream freshwater; marine larval phase documented.',
      'Freshwater, brackish and marine life stages are documented; no captive numeric targets verified.',
      'Shallow, still or slow-flowing water with fine vegetation/holdfasts, gentle circulation and excellent water quality.',
      'Adults consume worms, crustaceans and zooplankton; exact captive prey requirements are unresolved.',
      'Slow, slender pipefish; captive social requirements unknown.',
      'No for ordinary community aquariums because feeding and life-stage care are specialised.',
      'Ovoviviparous; male carries eggs in a ventral tail brood pouch for several weeks; marine larval stage complicates captive breeding.',
      feeding('Small worms, crustaceans and zooplankton; suitably small live prey may be necessary, and frozen-food acceptance is unverified.', 'Offer prey close to vegetation and verify that the pipefish can capture it by suction.', 'Avoid fast, aggressive or competitive feeders; food competition can cause starvation.')
    )
  }),

  'syngnathus-temminckii': profile('syngnathus-temminckii', {
    reviewedOn: '2026-12-28',
    identification: 'Longsnout Pipefish — Syngnathus temminckii Kaup, 1856, family Syngnathidae. A southern African estuarine pipefish distinct from the European Longsnouted Seahorse/Pipefish trade identities.',
    adultSizeAndFootprint: 'Maximum recorded length in southern African waters is approximately 30 cm standard length. Sexual maturity is reported around 12 cm SL. A long, well-vegetated aquarium footprint is needed, but no validated home-aquarium minimum was located.',
    originAndHabitat: 'Occurs in the eastern Atlantic and Mediterranean regions and is locally most abundant in warm-temperate southern African estuaries. It extends into subtropical east-coast and cool-temperate west-coast waters and is also recorded offshore to at least 110 m. Commonly associated with submerged Zostera capensis beds.',
    waterAndStability: 'Recorded salinity is approximately 3–42. A mass mortality was reported when Swartvlei Estuary water temperature approached 32°C. These field observations do not define captive set points; full captive temperature, pH, GH, KH and TDS targets remain unverified.',
    flowOxygenSubstrate: 'Associated with submerged aquatic vegetation and eelgrass beds. Provide dense safe holdfasts, gentle circulation and clean, oxygenated water. Avoid abrupt temperature and salinity changes; precise captive flow and filtration specifications are unresolved.',
    socialBehaviour: 'A camouflaged, slow-moving predator that depends on vegetation. Captive group structure and sex ratio require study. It should not be housed with fast, aggressive feeders.',
    dietAndHealth: 'An active suction-feeding predator of zooplankton, especially copepods, and amphipods taken from submerged plants. In one estuary diet study, copepods and amphipods made up most of the dry-mass diet. Captive prepared-food acceptance is unverified.',
    lifespanGrowthSourcing: 'Maximum about 30 cm SL. Captive lifespan, growth rate and trade sourcing remain uncertain. Southern African identity should be checked carefully because this species was historically confused with Syngnathus acus.',
    breeding: 'Breeds in estuaries and the sea between November and March. Males retain developing embryos in a brood pouch; males may accept eggs from more than one female. A single male brood may contain up to about 486 eggs/embryos. Captive gestation, fry first foods and grow-out are not verified.',
    communitySuitability: { verdict: 'No', reason: 'A specialised pipefish with live-prey feeding needs, low natural densities and limited evidence for reliable captive husbandry. Not suitable for ordinary community aquariums.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm local taxonomic identity and distinguish from Syngnathus acus.', 'Verify stable captive temperature and salinity targets.', 'Establish long-term live-prey supply and prepared-food training feasibility.', 'Determine minimum footprint, vegetation and group structure.', 'Research gestation, brood pouch care and fry first foods.', 'Verify South African collection, import and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Longsnout pipefish species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=261' },
      { label: 'Breede River Conservancy — South African estuarine pipefish reproduction overview', url: 'https://breede-river.org/2019/08/breede-monitor-july-2019-r/' }
    ],
    appliedResearchNotes: applied(
      'Syngnathus temminckii',
      'Maximum about 30 cm SL; maturity around 12 cm SL.',
      'Common in southern African estuaries and submerged eelgrass; also recorded offshore to at least 110 m.',
      'Recorded salinity about 3–42; mass mortality reported near 32°C; no captive target schedule verified.',
      'Dense submerged vegetation/holdfasts, gentle flow and high water quality; long footprint needed.',
      'Suction-feeding predator of copepods, zooplankton and amphipods from plant surfaces.',
      'Slow-moving, camouflaged pipefish; captive group and sex structure unresolved.',
      'No for ordinary community aquariums; specialist live-prey and habitat needs.',
      'Breeds November–March in estuaries and sea; male carries embryos in a brood pouch, sometimes from multiple females.',
      feeding('Copepods, zooplankton and amphipods; live prey may be necessary until frozen-food acceptance is proven.', 'Offer small prey among vegetation and verify active suction feeding.', 'Avoid fast or aggressive fish and ensure continuous access to suitably sized prey.')
    )
  }),

  'oxyurichthys-keiensis': profile('oxyurichthys-keiensis', {
    reviewedOn: '2026-12-28',
    identification: 'Speartail Goby — Oxyurichthys keiensis (Smith, 1938), family Gobiidae. Some field guides use Kei Goby, but the southern African estuary monograph uses Speartail goby as the common name.',
    adultSizeAndFootprint: 'Maximum recorded size in southern African waters is approximately 50 mm standard length. A reliable captive adult size range, growth curve and aquarium minimum footprint are not established.',
    originAndHabitat: 'Western Indian Ocean species extending from eastern Africa, including Seychelles and Madagascar, south to the Sundays Estuary in the Eastern Cape. In southern African records it is exclusively estuarine and is usually confined to upper estuary reaches; it has not been recorded from marine or freshwater environments locally.',
    waterAndStability: 'Recorded salinity range is approximately 1–35. This reflects natural estuary observations, not a captive target. Species-specific captive temperature, pH, GH, KH and TDS values are unavailable.',
    flowOxygenSubstrate: 'An upper-estuary benthic goby. Fine substrate and sheltered bottom habitat are plausible, but exact substrate, burrowing behaviour, current and oxygen requirements are not sufficiently documented.',
    socialBehaviour: 'Very little is known about its life history. Captive activity pattern, territoriality, group size and conspecific behaviour have not been established.',
    dietAndHealth: 'The southern African estuary account reports a diet dominated by small crustaceans and polychaetes. Captive feeding method, prey size and prepared-food acceptance are unknown.',
    lifespanGrowthSourcing: 'Maximum about 50 mm SL in southern African waters. Captive lifespan, growth and ornamental availability are unverified.',
    breeding: 'Breeding probably occurs within estuaries, but no reliable information is available on maturity size, fecundity, spawning site, larval habitat or parental care.',
    communitySuitability: { verdict: 'Not assessed', reason: 'A very small, poorly studied estuarine goby with no established captive care or breeding protocol. It cannot be approved for community stocking on current evidence.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the local taxonomic identity and full distribution.', 'Establish captive salinity, temperature, pH and hardness needs.', 'Determine natural substrate, burrowing and flow preferences.', 'Confirm prey size, feeding method and prepared-food acceptance.', 'Research maturity, spawning, larvae and parental care.', 'Verify South African collection and possession requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Whitfield (2025), Smithiana Monograph No. 4 — Speartail goby species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=262' },
      { label: 'FishBase Field Guide — Oxyurichthys keiensis', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Oxyurichthys&SpeciesName=keiensis&print=&sps=' }
    ],
    appliedResearchNotes: applied(
      'Oxyurichthys keiensis',
      'Maximum about 50 mm SL in southern African waters.',
      'Western Indian Ocean species; locally recorded in upper reaches of southern African estuaries and not found in marine or freshwater habitats there.',
      'Recorded estuary salinity about 1–35; no captive numeric targets verified.',
      'Upper-estuary benthic habitat; substrate, burrowing and flow needs remain unresolved.',
      'Wild diet dominated by small crustaceans and polychaetes.',
      'Captive activity, territoriality and group behaviour unknown.',
      'Not assessed; insufficient captive care evidence.',
      'Breeding is presumed estuarine, but maturity, fecundity, larval stages and parental care are unknown.',
      feeding('Small crustaceans and polychaetes; exact prey size and captive prepared-food acceptance are unknown.', 'Offer tiny benthic prey and observe feeding; avoid assuming it accepts pellets.', 'Do not mix with fast or predatory fish; no community stocking approval is supported.')
    )
  })
};
