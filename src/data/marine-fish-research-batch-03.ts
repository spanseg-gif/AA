import type { FishResearchProfile } from './fish-research-profiles';

const MARINE_TFA_APPLIED_NOTES = [
  "Marine fish need stable full-strength seawater, typically SG 1.023–1.026, salinity about 32–35 ppt, pH 8.1–8.4 and roughly 24–27°C. Replace evaporation with fresh RO/DI water, not saltwater, and measure salinity with a refractometer.",
  "Adult size and swimming behaviour determine tank footprint. Tangs need long open swimming lanes; large angels, triggers and lionfish need very large systems and are not nano-reef fish.",
  "Reef compatibility is species-specific. Triggerfish, lionfish and many large angelfish eat crustaceans, snails, corals or other invertebrates; do not label them reef safe by default.",
  "Tangs are algae grazers and need marine algae or nori daily, often more than once a day. Similar-shaped tangs may fight; add cautiously and avoid cramped systems.",
  "Wrasses need secure lids because they jump. Red Coris Wrasse needs a deep fine-sand bed for sleeping; cleaner wrasse needs a mature tank with enough client fish and frequent small feedings.",
  "Bluestreak Cleaner Wrasse is an expert-only specialist feeder that often starves in aquaria. Buy only a fish already eating prepared foods and provide several tiny feedings daily.",
  "Marine Betta is shy and nocturnal, needs deep caves and may swallow small fish or shrimp. Lionfish has venomous spines and should be moved with tools, never handled directly.",
  "TF&A's Damselfish and Squirrelfish entries are family-level, and Seahorses is genus-level Hippocampus. AA does not create generic placeholders without an identified species."
];

export const MARINE_FISH_RESEARCH_BATCH_03: Record<string, FishResearchProfile> = {
  'labroides-dimidiatus': {
    id: 'labroides-dimidiatus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Bluestreak Cleaner Wrasse — Labroides dimidiatus (Valenciennes, 1839), an Indo-Pacific cleaner wrasse that feeds by picking parasites and mucus from other fish. Juveniles are dark with a blue line; adults develop the broad black stripe.',
    adultSizeAndFootprint: 'Usually 9–11 cm; large old males may approach 14 cm. TF&A gives 75 US gal as a minimum and 125 US gal as a better long-term setup, with at least six medium-to-large client fish in a mature system.',
    originAndHabitat: 'Tropical Indo-Pacific reefs, from the Red Sea and East Africa across the Indian Ocean to Southeast Asia, Japan, Australia and central Pacific islands.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.023–1.026, pH 8.1–8.4 and alkalinity 8–11 dKH. Keep salinity stable and nitrate below 20 ppm; ammonia and nitrite must remain zero.',
    flowOxygenSubstrate: 'Mature reef or fish-only-with-live-rock aquarium with established rockwork, caves and a visible cleaning station. Moderate varied flow, strong skimming and a tight lid are important.',
    socialBehaviour: 'Peaceful toward most fish but repeatedly approaches clients to clean them. It can stress small or shy fish and fights other cleaners unless a male-female pair is added together in a large system.',
    dietAndHealth: 'Obligate cleaner in the wild; most of its natural diet is tiny crustacean parasites, with mucus and dead tissue. Many starve in aquaria. Buy only a fish already eating prepared food; feed finely chopped mysis, enriched brine shrimp, copepods and roe 3–4 times daily in tiny portions.',
    lifespanGrowthSourcing: 'Typically 2–4 years in aquaria when adapted, occasionally around six. Many captive fish die within weeks or months from starvation; it is not a reliable parasite-control treatment.',
    breeding: 'Pelagic spawner. Pairs release eggs and sperm into open water at dusk; larvae remain planktonic for weeks. Home breeding and larval rearing are not practical for most keepers.',
    communitySuitability: { verdict: 'Conditional', reason: 'Expert-only and not recommended for most home aquariums. Needs a mature, busy tank with larger client fish and frequent prepared-food feeding; do not buy a specimen that refuses food.' },
    southAfricaLegal: '',
    unresolved: ['Natural diet is highly specialised; survival varies strongly with individual feeding response.', 'The minimum tank volume is less important than having enough appropriate client fish without overcrowding.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Bluestreak Cleaner Wrasse', url: 'https://tropicalfishandaquariums.com/saltwater/cleaner-wrasse/' },
      { label: 'FishBase — Labroides dimidiatus', url: 'https://www.fishbase.se/summary/Labroides-dimidiatus.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'calloplesiops-altivelis': {
    id: 'calloplesiops-altivelis', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Marine Betta / Comet — Calloplesiops altivelis (Steindachner, 1903), a shy Indo-Pacific cave fish. It is unrelated to freshwater Betta splendens.',
    adultSizeAndFootprint: 'Usually 13–15 cm. TF&A gives 55 US gal as a minimum; a larger aquarium with multiple caves is preferable.',
    originAndHabitat: 'Indo-Pacific coral reefs, sheltering in caves and crevices during daylight.',
    waterAndStability: 'Full marine: 23–26°C, SG 1.023–1.026 and pH 8.1–8.4. Keep salinity and temperature stable.',
    flowOxygenSubstrate: 'Rock-heavy aquarium with deep caves and shaded retreats. Use moderate flow, strong filtration and subdued lighting; provide open swimming space at night.',
    socialBehaviour: 'Shy and largely nocturnal. Usually kept singly or as a compatible pair in a large aquarium. It is a predator and may swallow smaller fish or shrimp.',
    dietAndHealth: 'Carnivore. Offer mysis, enriched brine shrimp, chopped seafood and suitable marine pellets, preferably after lights dim. Feed small portions daily and ensure it is not outcompeted.',
    lifespanGrowthSourcing: 'TF&A estimates 10–15 years. It may remain hidden for much of the day; provide caves rather than interpreting this behaviour as illness.',
    breeding: 'Cave spawning is reported for the group, but reliable home-aquarium clutch and fry-care details need more species-specific evidence.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a calm fish-only or reef aquarium with larger peaceful fish. Small fish, ornamental shrimp and tiny crustaceans may be eaten.' },
    southAfricaLegal: '',
    unresolved: ['Exact breeding protocol and pair compatibility need further specialist sources.', 'It may refuse food when newly introduced; monitor actual feeding.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Marine Betta', url: 'https://tropicalfishandaquariums.com/saltwater/marine-betta/' },
      { label: 'FishBase — Calloplesiops altivelis', url: 'https://www.fishbase.se/summary/Calloplesiops-altivelis.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'acanthurus-leucosternon': {
    id: 'acanthurus-leucosternon', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Powder Blue Tang — Acanthurus leucosternon Bennett, 1833, an Indian Ocean surgeonfish. It is a distinct species from the Blue Tang and Yellow Tang.',
    adultSizeAndFootprint: 'Usually 18–23 cm. TF&A gives 125 US gal as a minimum, 180 US gal preferred, and a tank about 180 cm long.',
    originAndHabitat: 'Indian Ocean coral reefs, including the Red Sea and East Africa to Indonesia and surrounding islands.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.024–1.026 and pH 8.1–8.4. Maintain stable salinity and high oxygenation; quarantine new fish carefully.',
    flowOxygenSubstrate: 'Mature reef or fish-only tank with strong water movement, high oxygenation, live rock for grazing and a long open swimming lane. Use a tight lid.',
    socialBehaviour: 'Semi-aggressive, especially toward other surgeonfish. Usually keep one per tank and add it after other tangs; it needs ample swimming space.',
    dietAndHealth: 'Herbivorous grazer. Offer marine algae/nori 2–3 times daily, plus herbivore pellets and some frozen foods. Feed small portions often and keep grazing surfaces available.',
    lifespanGrowthSourcing: 'TF&A estimates 8–12 years. It is prone to marine ich and other stress-related disease; stable water, quarantine and low aggression are important.',
    breeding: 'Pelagic spawning occurs in the wild; home-aquarium breeding is not established.',
    communitySuitability: { verdict: 'Conditional', reason: 'Advanced tang for a mature, long marine aquarium. Keep one and avoid similar-shaped tangs in cramped systems; not suitable for small reef tanks.' },
    southAfricaLegal: '',
    unresolved: ['Exact long-term group compatibility varies with tank footprint and introduction order.', 'Disease susceptibility is high; no guarantee of disease-free status from appearance alone.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Powder Blue Tang', url: 'https://tropicalfishandaquariums.com/saltwater/powder-blue-tang/' },
      { label: 'FishBase — Acanthurus leucosternon', url: 'https://www.fishbase.se/summary/Acanthurus-leucosternon.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'naso-lituratus': {
    id: 'naso-lituratus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Naso Tang — Naso lituratus (Forster, 1801), a large Pacific surgeonfish. The Indian Ocean blonde naso is Naso elegans and should not be merged into this species record.',
    adultSizeAndFootprint: 'Usually 25–36 cm in aquaria. TF&A gives 180 US gal as a minimum and about 250 US gal as a preferred long-term volume, with a tank at least 180 cm long.',
    originAndHabitat: 'Indo-Pacific reefs, especially the central and western Pacific. It swims over reef slopes and open reef areas.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.023–1.026 and pH 8.1–8.4. Keep salinity stable and maintain high oxygenation.',
    flowOxygenSubstrate: 'Very long aquarium with open swimming lanes, strong flow, live rock and powerful filtration. It needs room to cruise continuously.',
    socialBehaviour: 'Usually peaceful toward most fish but may fight other Naso tangs and similar-shaped surgeonfish. Keep one unless the aquarium is exceptionally large.',
    dietAndHealth: 'Herbivore. Feed leafy brown seaweed/nori 1–2 times daily, plus herbivore pellets and vegetable matter. Maintain constant access to algae and monitor body condition.',
    lifespanGrowthSourcing: 'TF&A estimates 10–15 years. It grows much larger than the juvenile sold in shops and requires a very large adult aquarium.',
    breeding: 'Pelagic spawning; no routine home-aquarium breeding protocol is available.',
    communitySuitability: { verdict: 'Conditional', reason: 'Advanced large-tank fish. Suitable with other robust marine fish in a long aquarium; avoid other Naso tangs and similar-shaped tangs unless the system is exceptionally large.' },
    southAfricaLegal: '',
    unresolved: ['Naso lituratus and N. elegans are sometimes confused in trade; confirm the species before using locality-specific care.', 'Adult footprint is large and should not be underestimated.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Naso Tang', url: 'https://tropicalfishandaquariums.com/saltwater/naso-tang/' },
      { label: 'FishBase — Naso lituratus', url: 'https://www.fishbase.se/summary/Naso-lituratus.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'rhinecanthus-aculeatus': {
    id: 'rhinecanthus-aculeatus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Picasso Triggerfish — Rhinecanthus aculeatus (Linnaeus, 1758), a hardy Indo-Pacific lagoon triggerfish with bold geometric markings.',
    adultSizeAndFootprint: 'Usually 20–25 cm. TF&A gives 75 US gal as a minimum and a tank at least 120 cm long; a larger system is preferable.',
    originAndHabitat: 'Indo-Pacific lagoons and reef flats, often over rubble and sandy areas.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.023–1.026 and pH 8.1–8.4. Maintain stable salinity, high oxygenation and low waste.',
    flowOxygenSubstrate: 'Fish-only or fish-only-with-live-rock aquarium with strong filtration, rockwork and open swimming space. Use sturdy rockwork and secure equipment.',
    socialBehaviour: 'Semi-aggressive and territorial, especially with other triggerfish. It may rearrange décor and bite tankmates; not reef safe.',
    dietAndHealth: 'Carnivore/invertivore. Feed hard-shelled foods such as crabs, shrimp, snails and urchins, along with suitable marine pellets and seafood. Regular hard foods help maintain the crushing teeth.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years or longer. It is hardy but can become bolder and more territorial with age.',
    breeding: 'Nest spawning is reported in the wild; reliable aquarium breeding details are incomplete.',
    communitySuitability: { verdict: 'Conditional', reason: 'For a fish-only tank with robust tankmates. Not reef safe; it will eat ornamental shrimp, crabs, snails and other invertebrates.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult social requirements and breeding protocol need more specialist evidence.', 'Tankmates must be chosen for adult size and aggression, not juvenile appearance.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Picasso Triggerfish', url: 'https://tropicalfishandaquariums.com/saltwater/picasso-triggerfish/' },
      { label: 'FishBase — Rhinecanthus aculeatus', url: 'https://www.fishbase.se/summary/Rhinecanthus-aculeatus.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'balistoides-conspicillum': {
    id: 'balistoides-conspicillum', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Clown Triggerfish — Balistoides conspicillum (Bloch & Schneider, 1801), a large Indo-Pacific triggerfish with a spotted dark body and yellow mouth markings.',
    adultSizeAndFootprint: 'Usually 30–40 cm in aquaria; wild fish can approach 50 cm. TF&A gives 180 US gal as a minimum; use a larger aquarium for a full-grown adult.',
    originAndHabitat: 'Indo-Pacific coral reefs, often near caves, ledges and outer reef slopes.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.023–1.026 and pH 8.1–8.4. Maintain stable salinity and very strong filtration.',
    flowOxygenSubstrate: 'Large fish-only aquarium with sturdy rockwork, caves and open swimming space. Secure rockwork so it cannot be shifted; use a strong lid.',
    socialBehaviour: 'Highly aggressive and territorial, becoming more difficult as it grows. Usually kept alone; it may attack or kill tankmates and is not reef safe.',
    dietAndHealth: 'Carnivore/invertivore. Feed crabs, shrimp, mussels, urchins and suitable hard-shelled seafood, supplemented with marine pellets. Remove leftovers and provide hard foods for the crushing teeth.',
    lifespanGrowthSourcing: 'TF&A estimates 15–20 years. Juveniles are attractive but adult aggression and size require a specialist fish-only setup.',
    breeding: 'Wild nest spawning is reported; no dependable home-aquarium breeding protocol is established.',
    communitySuitability: { verdict: 'Conditional', reason: 'Expert fish-only predator, usually kept alone. Not suitable for reefs, ornamental shrimp, crabs, snails or community tanks with delicate fish.' },
    southAfricaLegal: '',
    unresolved: ['Aggression can increase markedly with age; compatibility cannot be guaranteed.', 'Exact breeding details and adult footprint vary between sources.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Clown Triggerfish', url: 'https://tropicalfishandaquariums.com/saltwater/clown-triggerfish/' },
      { label: 'FishBase — Balistoides conspicillum', url: 'https://www.fishbase.se/summary/Balistoides-conspicillum.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'pterois-volitans': {
    id: 'pterois-volitans', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Red Lionfish — Pterois volitans (Linnaeus, 1758), a venomous Indo-Pacific scorpionfish with long pectoral fins and venomous dorsal spines.',
    adultSizeAndFootprint: 'Usually 30–38 cm. TF&A gives 120 US gal as a minimum; use a larger aquarium for a full-grown adult and suitable tankmates.',
    originAndHabitat: 'Indo-Pacific reefs and lagoons, often sheltering under ledges and among rockwork.',
    waterAndStability: 'Full marine: 23–27°C, SG 1.023–1.025 and pH 8.1–8.4. Keep salinity stable and water well filtered.',
    flowOxygenSubstrate: 'Fish-only aquarium with caves, ledges and open swimming space. Use a secure lid and avoid placing hands near the fish; plan transfers with suitable tools.',
    socialBehaviour: 'Solitary ambush predator. It swallows fish and shrimp that fit in its mouth; tankmates must be large enough to avoid predation.',
    dietAndHealth: 'Carnivore. Feed appropriately sized marine fish, shrimp and other meaty seafood; wean onto prepared foods where possible and avoid feeder fish. Feed measured portions 2–3 times weekly for adults, more often for juveniles.',
    lifespanGrowthSourcing: 'TF&A estimates 10–15 years. Venomous spines can cause serious injury; never handle directly and use rigid containers or tools during maintenance.',
    breeding: 'Pelagic egg masses are released in the water column. Home breeding and larval rearing are specialist projects.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a predator-focused fish-only aquarium with large tankmates. Small fish, shrimp and ornamental invertebrates are prey.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult feeding frequency varies with size and body condition.', 'Venom exposure response is outside this aquarium-care profile; avoid direct handling.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lionfish', url: 'https://tropicalfishandaquariums.com/saltwater/lionfish/' },
      { label: 'FishBase — Pterois volitans', url: 'https://www.fishbase.se/summary/Pterois-volitans.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'coris-gaimard': {
    id: 'coris-gaimard', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Red Coris Wrasse — Coris gaimard (Quoy & Gaimard, 1824), an Indo-Pacific wrasse with a very different juvenile and adult colour pattern.',
    adultSizeAndFootprint: 'Usually 25–38 cm in aquaria; large adults may approach 40 cm. TF&A gives 180 US gal as a minimum and 240 US gal as a better long-term aquarium.',
    originAndHabitat: 'Indo-Pacific reefs and sandy reef slopes, where it searches the substrate for invertebrates.',
    waterAndStability: 'Full marine: 23–27°C, SG 1.023–1.025 and pH 8.1–8.4. Maintain stable salinity and clean water.',
    flowOxygenSubstrate: 'Long aquarium with a deep fine-sand bed 8–10 cm deep for sleeping and burrowing, open swimming space and a tight lid. Use strong filtration.',
    socialBehaviour: 'Predatory and may become territorial. Keep one per aquarium unless a very large system and specialist plan support more. Small fish and invertebrates may be eaten.',
    dietAndHealth: 'Carnivore. Feed meaty marine foods such as mysis, shrimp, clam, mussel and suitable pellets 2–3 times daily. Do not keep ornamental shrimp, small crabs or snails with it.',
    lifespanGrowthSourcing: 'Juveniles are orange with pale saddles; adults develop blue spots and a yellow tail. Juvenile colour should not be mistaken for a separate species.',
    breeding: 'Pelagic spawning is reported for wrasses; home breeding details are incomplete.',
    communitySuitability: { verdict: 'Conditional', reason: 'Large predator for a mature fish-only or carefully selected reef system. It needs a deep sand bed and will eat many ornamental invertebrates.' },
    southAfricaLegal: '',
    unresolved: ['Adult size and feeding requirements vary with age; juvenile appearance is misleading.', 'Exact lifespan and breeding details need additional evidence.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Red Coris Wrasse', url: 'https://tropicalfishandaquariums.com/saltwater/coris-wrasse/' },
      { label: 'FishBase — Coris gaimard', url: 'https://www.fishbase.se/summary/Coris-gaimard.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'holacanthus-tricolor': {
    id: 'holacanthus-tricolor', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Rock Beauty Angelfish — Holacanthus tricolor (Bloch, 1795), a western Atlantic marine angelfish with a yellow head and tail and a dark body.',
    adultSizeAndFootprint: 'Usually 20–25 cm in aquaria; wild fish can approach 35 cm. TF&A gives 125 US gal as a minimum.',
    originAndHabitat: 'Western Atlantic and Caribbean coral reefs, often around rocky ledges and sponge-rich reef areas.',
    waterAndStability: 'Full marine: 23–27°C, SG 1.023–1.026 and pH 8.1–8.4. Keep salinity and alkalinity stable.',
    flowOxygenSubstrate: 'Mature reef or fish-only aquarium with extensive live rock and stable water quality. Strong filtration and consistent feeding are important.',
    socialBehaviour: 'Semi-aggressive and territorial, especially toward other angelfish. It may nip corals and sessile invertebrates; not reliably reef safe.',
    dietAndHealth: 'Specialist sponge feeder. Offer sponge-based angelfish preparations, marine algae and suitable frozen foods. Many specimens refuse prepared foods and starve; buy only a fish with a proven feeding response.',
    lifespanGrowthSourcing: 'A difficult species with a poor aquarium survival record compared with hardier dwarf angels. Adult size is substantially larger than juvenile shop fish.',
    breeding: 'Pelagic spawning in the wild; no routine home-aquarium breeding protocol is available.',
    communitySuitability: { verdict: 'Conditional', reason: 'Expert-only. Not recommended for most home aquariums because of its specialised sponge diet and frequent refusal of prepared foods.' },
    southAfricaLegal: '',
    unresolved: ['Captive feeding success varies widely; a purchase should be based on observed feeding.', 'Long-term captive lifespan and breeding data need stronger sources.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Rock Beauty Angelfish', url: 'https://tropicalfishandaquariums.com/saltwater/rock-beauty-angelfish/' },
      { label: 'FishBase — Holacanthus tricolor', url: 'https://www.fishbase.se/summary/Holacanthus-tricolor.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'pygoplites-diacanthus': {
    id: 'pygoplites-diacanthus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Regal Angelfish — Pygoplites diacanthus (Boddaert, 1772), also traded as Royal Angelfish. A specialist-feeding Indo-Pacific marine angelfish.',
    adultSizeAndFootprint: 'Usually 23–25 cm. TF&A gives 125 US gal as a minimum; a mature 180 US gal or larger system is safer for long-term care.',
    originAndHabitat: 'Indo-Pacific coral reefs, including the Red Sea, Indian Ocean and western Pacific. Often found near caves and sponge-rich reef structures.',
    waterAndStability: 'Full marine: 24–27°C, SG 1.023–1.025 and pH 8.1–8.4. Maintain stable salinity, alkalinity and low nutrients.',
    flowOxygenSubstrate: 'Mature reef aquarium with extensive live rock, caves and natural grazing surfaces. Strong filtration and stable water quality are essential.',
    socialBehaviour: 'Peaceful to semi-aggressive but shy at first. It may be bullied by active tankmates; introduce only to a mature, calm system.',
    dietAndHealth: 'Specialist sponge feeder. Offer sponge-based angelfish preparations, tunicates, mysis, enriched brine shrimp and marine algae. Choose a fish already feeding well; newly imported specimens may refuse food.',
    lifespanGrowthSourcing: 'TF&A describes it as difficult and suitable for experienced keepers only. Red Sea specimens are often recommended in the trade, but origin alone does not guarantee feeding success.',
    breeding: 'Pelagic spawning in the wild; home breeding and larval rearing are not established.',
    communitySuitability: { verdict: 'Conditional', reason: 'Expert-only. Suitable only for a mature, stable marine aquarium with peaceful tankmates and a proven feeding response; reef compatibility is conditional.' },
    southAfricaLegal: '',
    unresolved: ['Regional collection differences and feeding success need more independent data.', 'Long-term captive lifespan and breeding details are incomplete.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Regal Angelfish', url: 'https://tropicalfishandaquariums.com/saltwater/royal-angelfish/' },
      { label: 'FishBase — Pygoplites diacanthus', url: 'https://www.fishbase.se/summary/Pygoplites-diacanthus.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'holacanthus-ciliaris': {
    id: 'holacanthus-ciliaris', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Queen Angelfish — Holacanthus ciliaris (Linnaeus, 1758), a large western Atlantic angelfish with a blue body and crown-like forehead marking.',
    adultSizeAndFootprint: 'Usually 30–38 cm in aquaria; wild fish may reach around 45 cm. TF&A gives 180 US gal as a minimum.',
    originAndHabitat: 'Western Atlantic and Caribbean reefs, often around sponge-rich coral structures.',
    waterAndStability: 'Full marine: 23–27°C, SG 1.023–1.026 and pH 8.1–8.4. Maintain stable salinity and alkalinity.',
    flowOxygenSubstrate: 'Large mature reef or fish-only system with extensive live rock, open swimming space and powerful filtration.',
    socialBehaviour: 'Semi-aggressive and territorial, especially toward other large angelfish. It may nip corals, sponges and sessile invertebrates.',
    dietAndHealth: 'Omnivore with a strong sponge component. Offer sponge-based angelfish foods, marine algae, tunicates and suitable frozen foods. Feed varied small portions 2–3 times daily.',
    lifespanGrowthSourcing: 'TF&A estimates 10–15 years. Juvenile and adult colour patterns differ substantially; identify by the scientific name.',
    breeding: 'Pelagic spawning in the wild; home aquarium breeding is not routine.',
    communitySuitability: { verdict: 'Conditional', reason: 'Large expert marine fish. Best in a very large fish-only system; not reliably reef safe and may outgrow common home aquariums.' },
    southAfricaLegal: '',
    unresolved: ['Exact captive diet composition and breeding details need additional specialist sources.', 'Adult aggression varies by individual and tank footprint.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Queen Angelfish', url: 'https://tropicalfishandaquariums.com/saltwater/queen-angelfish/' },
      { label: 'FishBase — Holacanthus ciliaris', url: 'https://www.fishbase.se/summary/Holacanthus-ciliaris.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  },
  'pomacanthus-paru': {
    id: 'pomacanthus-paru', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'French Angelfish — Pomacanthus paru (Bloch, 1787), a large Caribbean and western Atlantic marine angelfish. Juveniles are black with yellow bars; adults become mostly dark with yellow scale edges.',
    adultSizeAndFootprint: 'Usually 25–38 cm in aquaria. TF&A gives 220 US gal as a minimum; a larger aquarium is preferable for a full-grown adult.',
    originAndHabitat: 'Western Atlantic and Caribbean reefs, often around sponges, rocky ledges and coral structures.',
    waterAndStability: 'Full marine: 23–27°C, SG 1.023–1.026 and pH 8.1–8.4. Maintain stable salinity and strong oxygenation.',
    flowOxygenSubstrate: 'Large mature marine aquarium with extensive live rock, open swimming space and powerful filtration.',
    socialBehaviour: 'Semi-aggressive and territorial, especially toward other large angelfish. It may nip corals and sessile invertebrates; not reliably reef safe.',
    dietAndHealth: 'Omnivore with a strong sponge and tunicate component. Offer sponge-based angelfish foods, marine algae, tunicates and suitable frozen foods 2–3 times daily.',
    lifespanGrowthSourcing: 'TF&A estimates 10–15 years or longer. Juveniles and adults look very different, so use the scientific name to avoid misidentification.',
    breeding: 'Pelagic spawning in the wild; home breeding and larval rearing are not routine.',
    communitySuitability: { verdict: 'Conditional', reason: 'Large expert marine fish for a very large fish-only system. May nip corals and sessile invertebrates; avoid small or timid tankmates.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult maximum, diet proportions and breeding details need more specialist evidence.', 'Reef compatibility varies with individual feeding behaviour.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — French Angelfish', url: 'https://tropicalfishandaquariums.com/saltwater/french-angelfish/' },
      { label: 'FishBase — Pomacanthus paru', url: 'https://www.fishbase.se/summary/Pomacanthus-paru.html' }
    ],
    appliedResearchNotes: [{ section: 'Tropical Fish & Aquariums — Marine fish comparison', notes: MARINE_TFA_APPLIED_NOTES }]
  }
};
