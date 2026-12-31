import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Evidence-led enrichment of existing Marine Fish Batch 02 records.
 * These are profile updates, not new catalogue entries or legal approvals.
 * Conflicting minimum-tank recommendations are not collapsed into a false
 * universal minimum. Legal status and the nine approved feeding subcategories
 * remain open until separately verified.
 */
export const MARINE_FISH_RESEARCH_BATCH_02_ENRICHMENT: Record<string, Partial<FishResearchProfile>> = {
  'amphiprion-ocellaris': {
    adultSizeAndFootprint: 'Fishkeeper reports up to about 9 cm; Coralife gives 2–3 inches, so published maximums differ. Provide a stable marine aquarium with shelter and room for a compatible pair; published minimum volumes vary and are not treated here as a validated minimum.',
    originAndHabitat: 'Eastern Indian Ocean and western Pacific. Reef-associated and naturally forms social groups around host anemones. A host anemone is not essential in a suitably furnished community aquarium.',
    waterAndStability: 'Two aquarium-care sources overlap at 23–27°C, specific gravity 1.020–1.025 and pH 8.1–8.4. Keep conditions stable; these are source-reported husbandry ranges, not a substitute for stable salinity and water quality.',
    socialBehaviour: 'Females grow larger than males. Clownfish form a dominance hierarchy; the largest individual becomes female. Avoid mixing clownfish species and allow a pair suitable territory.',
    dietAndHealth: 'Omnivore. Offer varied marine foods with both meaty and algae-based components. Captive-bred fish are commonly available; anemone hosting is not required for survival.',
    sources: [
      { label: 'Fishkeeper species care', url: 'https://www.fishkeeper.co.uk/fish/marine/damselfish/common-clownfish' },
      { label: 'Coralife Ocellaris Clownfish care guide', url: 'https://www.coralifeproducts.com/-/media/Project/OneWeb/Coralife/Files/Care-Guide-PDFS/CL_CareGuide_OcellarisClownfish_Feb24.pdf' }
    ]
  },
  'amphiprion-frenatus': {
    adultSizeAndFootprint: 'Fishkeeper reports up to about 14 cm; aquarium retail sources commonly report about 13 cm. Provide a mature marine aquarium with room for a territorial pair; published minimum volumes vary.',
    originAndHabitat: 'Western Pacific lagoon reefs and sheltered embayments, commonly associated with bubble-tip and Sebae anemones. A host anemone is not essential in a suitably furnished aquarium.',
    waterAndStability: 'Fishkeeper and LiveAquaria overlap at specific gravity 1.020–1.025 and pH 8.1–8.4; temperature recommendations are broadly tropical. Avoid abrupt changes.',
    socialBehaviour: 'Protandrous: individuals begin male and a dominant male can change to female. Keep one compatible pair; do not mix with other clownfish species. Adults can become territorial.',
    dietAndHealth: 'Omnivore. Offer varied marine meaty foods plus herbivore flakes or other algae-based foods. This species is reported as sensitive to copper treatments; use medication only with species-appropriate veterinary/aquatic guidance.',
    sources: [
      { label: 'Fishkeeper Tomato Clownfish care', url: 'https://www.fishkeeper.co.uk/fish/marine/damselfish/tomato-clownfish' },
      { label: 'LiveAquaria Tomato Clownfish profile', url: 'https://www.liveaquaria.com/products/tomato-clownfish' }
    ]
  },
  'dascyllus-aruanus': {
    adultSizeAndFootprint: 'Fishkeeper reports a maximum of about 8 cm. Provide rockwork with retreats and enough space to limit territorial conflict; published minimum-volume recommendations vary.',
    originAndHabitat: 'Indo-Pacific shallow lagoons and reef flats, often associated with branching Acropora coral.',
    waterAndStability: 'Fishkeeper reports 22–28°C, specific gravity 1.020–1.025 and pH 8.1–8.4. OATA gives broader general marine damselfish guidance; keep salinity and temperature stable.',
    socialBehaviour: 'Juveniles may appear peaceful, but adults can become highly territorial and bully quieter tankmates. Do not choose this species on the assumption that it remains a peaceful beginner damselfish.',
    dietAndHealth: 'Omnivore. Feed small portions two or three times daily, using a quality marine staple with frozen meaty foods and algae-based foods. Ensure subordinate fish can feed.',
    sources: [
      { label: 'Fishkeeper Three-striped Humbug care', url: 'https://www.fishkeeper.co.uk/fish/marine/damselfish/three-striped-humbug-' },
      { label: 'OATA Tropical Marine Fish guidance', url: 'https://ornamentalfish.org/wp-content/uploads/Chromis-and-damsels-Sept-2022.pdf' }
    ]
  },
  'chrysiptera-parasema': {
    adultSizeAndFootprint: 'Tropical Fish Hobbyist reports about 7.5 cm. Provide rock and coral-like structure with multiple retreats; do not infer a minimum tank size from body length alone.',
    originAndHabitat: 'Central Indo-Pacific; commonly associated with dense coral growth and sheltered reef habitat.',
    waterAndStability: 'OATA general damselfish guidance gives salinity 1.020–1.025, temperature 24–26°C and pH 7.9–8.3. These are family-level husbandry values, not a fully reconciled species-specific range.',
    socialBehaviour: 'Often described as less aggressive than many damselfishes, but territorial behaviour remains possible. Introduce with attention to established tankmates and provide enough retreats.',
    dietAndHealth: 'Omnivorous feeder. Accepts meaty foods such as mysis and brine shrimp, enriched prepared foods and some algae-based foods. Ensure smaller individuals are not excluded from feeding.',
    sources: [
      { label: 'Tropical Fish Hobbyist — Damselfish care', url: 'https://www.tfhmagazine.com/articles/saltwater/damsels-in-my-aquarium' },
      { label: 'OATA Tropical Marine Fish guidance', url: 'https://ornamentalfish.org/wp-content/uploads/Chromis-and-damsels-Sept-2022.pdf' }
    ]
  },
  'centropyge-loriculus': {
    adultSizeAndFootprint: 'Fluval reports up to about 10 cm and a 200 L minimum recommendation; other specialist retailers recommend larger systems. Treat 200 L as a published lower-end recommendation, not a universal safe minimum.',
    originAndHabitat: 'Pacific Ocean, across Oceania from the western Pacific to Hawaii and the Marquesas, including reef habitats with abundant rockwork and grazing surfaces.',
    waterAndStability: 'Fluval reports 23–27°C, pH 8.1–8.4 and salinity 1.021–1.026. Quality Marine gives a similar pH and alkalinity range. Maintain stable marine conditions.',
    socialBehaviour: 'Sequential hermaphrodite: individuals begin female and a dominant fish can become male. Territorial toward similar dwarf angelfish; provide ample rockwork and avoid assuming multiple individuals will coexist.',
    dietAndHealth: 'Omnivore and active grazer. Offer algae and marine vegetable foods alongside mysis, shrimp and other varied frozen/prepared foods several times daily. Some individuals nip corals and sessile invertebrates; reef safety is not guaranteed.',
    sources: [
      { label: 'Fluval Flame Angelfish species spotlight', url: 'https://fluvalaquatics.com/ca/wp-content/uploads/2022/02/Species-Spotlight_Flame-Angelfish_EN.pdf' },
      { label: 'Quality Marine Flame Angelfish care', url: 'https://www.qualitymarine.com/quality-marine/fish/angels/centropyge/flame-loriculus-10042/' }
    ]
  },
  'pomacanthus-imperator': {
    adultSizeAndFootprint: 'Can reach about 40 cm. Practical Fishkeeping recommends an adult aquarium at least about 215 cm long; LiveAquaria lists a 220 US gallon minimum. This is a very large, active fish and is unsuitable for ordinary small home aquariums.',
    originAndHabitat: 'Indo-Pacific, from the Red Sea to Hawaii. Juveniles use reef ledges and holes; adults inhabit coral-rich seaward reefs and lagoons.',
    waterAndStability: 'LiveAquaria reports 22–26°C, specific gravity 1.020–1.025 and pH 8.1–8.4. Keep marine chemistry stable and filtration robust.',
    socialBehaviour: 'Can be territorial and aggressive. Keep with robust, appropriately sized tankmates and do not assume compatibility with other large angelfish.',
    dietAndHealth: 'Omnivorous reef grazer. Provide varied marine foods including sponge-based angelfish preparations, marine algae, nori, mysis and other marine-origin foods. It is not reef safe: it may eat corals, sponges, clam mantles and ornamental invertebrates.',
    sources: [
      { label: 'Practical Fishkeeping Emperor Angelfish care', url: 'https://www.practicalfishkeeping.co.uk/features/how-to-care-for-an-emperor-angelfish/' },
      { label: 'LiveAquaria Emperor Angelfish profile', url: 'https://www.liveaquaria.com/products/emperor-angelfish' }
    ]
  },
  'chelmon-rostratus': {
    adultSizeAndFootprint: 'Adults reach about 18–20 cm. Quality Marine recommends at least 125 US gallons (about 473 L); this is a specialist retailer recommendation, not a scientifically validated minimum. Use a mature, stable aquarium with substantial live rock for grazing and hiding plus open swimming room. Do not place this fish in a newly established system.',
    originAndHabitat: 'Indo-West Pacific, from the Indian Ocean and Southeast Asia through the western Pacific to the Ryukyu Islands and Australia. It probes reef crevices with its long snout for worms and other small invertebrates.',
    waterAndStability: 'Quality Marine lists 22–26°C, specific gravity 1.020–1.025, pH 8.1–8.4 and alkalinity 8–12 dKH. Tropical Fish Hobbyist warns that the species is sensitive to dissolved waste. Keep ammonia and nitrite at zero, maintain low and controlled nitrate, strong oxygenation and stable salinity; avoid abrupt changes.',
    socialBehaviour: 'Usually kept singly; a compatible male/female pair may be possible, but same-genus individuals can fight over territory. It is generally peaceful and can be outcompeted by fast, aggressive feeders. Observe feeding closely after introduction.',
    dietAndHealth: 'A specialist feeder that may refuse prepared foods after transport. Before purchase, ask to see it eat. Offer small, frequent portions of varied meaty foods such as mysis, enriched brine shrimp and suitable worms; include natural live-rock grazing. Quality Marine notes it probes crevices and may also eat tube worms, soft corals, crustaceans and clam mantles. It may consume Aiptasia, but pest control is not guaranteed and it should not be bought solely for that purpose. Remove uneaten food and check that it maintains body condition.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Only for a mature, spacious marine aquarium where the individual is already feeding and can compete successfully. It may consume ornamental worms, small crustaceans, clam mantles and some corals, so it is not reliably reef-safe.' },
    sources: [
      { label: 'Tropical Fish Hobbyist — Copperband Butterflyfish species profile', url: 'https://www.tfhmagazine.com/articles/saltwater/chelmon-rostratus' },
      { label: 'Quality Marine — Copperband Butterflyfish husbandry and water values', url: 'https://www.qualitymarine.com/quality-marine/fish/butterflies/chelmon/copperband-13120/' },
      { label: 'Sydney Discus World — Copperband Butterflyfish feeding difficulty and care', url: 'https://www.sydneydiscusworld.com/copperband-butterflyfish-chelmon-rostratus/' }
    ]
  },
  'chaetodon-lunula': {
    adultSizeAndFootprint: 'Adults reach about 20 cm. Specialist sources recommend a large aquarium: Quality Marine advises at least 100 US gallons (about 379 L), while LiveAquaria recommends 125 US gallons (about 473 L). Treat the larger figure as the more cautious planning target for an active adult, not as a proven biological minimum. Provide open swimming space and mature rockwork.',
    originAndHabitat: 'Indo-Pacific, from the eastern African region across the tropical Indian and Pacific Oceans to Hawaii. Found around reef flats, lagoons, patch reefs and outer reef habitats.',
    waterAndStability: 'Quality Marine and LiveAquaria overlap at 22–26°C, specific gravity 1.020–1.025, pH 8.1–8.4 and alkalinity 8–12 dKH. Keep salinity and temperature steady, maintain strong filtration and oxygenation, and keep ammonia and nitrite at zero.',
    socialBehaviour: 'Often seen in pairs or small groups in the wild. It is generally described as peaceful, but a large active butterflyfish needs room and adequate feeding access. Introduce carefully with other butterflyfish; do not assume a peaceful temperament makes it suitable for a mixed reef.',
    dietAndHealth: 'Omnivorous but strongly associated with feeding on reef invertebrates. Offer varied meaty marine foods, including mysis, enriched brine shrimp and other suitable crustacean or mollusc-based preparations, with algae-based foods as part of variety. Feed several small portions daily and monitor newly introduced specimens closely because some wild-caught butterflyfish may initially refuse prepared foods. It consumes corals and other invertebrates and is not reef-safe.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Plan for a large fish-only marine aquarium. It may eat corals, anemones and other reef invertebrates; do not label it reef-safe even though its temperament toward many fish is peaceful.' },
    sources: [
      { label: 'Saltcorner — Raccoon Butterflyfish natural history and diet', url: 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=502&filter=0' },
      { label: 'Quality Marine — Raccoon Butterflyfish care and water values', url: 'https://www.qualitymarine.com/quality-marine/fish/butterflies/chaetodon/raccoon-13069/' },
      { label: 'LiveAquaria — Raccoon Butterflyfish care and aquarium guidance', url: 'https://www.liveaquaria.com/products/raccoon-butterflyfish' },
      { label: 'The Biota Group — captive-bred Raccoon Butterflyfish and prepared-food acceptance', url: 'https://shop.thebiotagroup.com/products/raccooon-butterflyfish' }
    ]
  },
  'pseudanthias-squamipinnis': {
    adultSizeAndFootprint: 'Males may reach about 15 cm (6 in); females are much smaller, around 7 cm (2.75 in), according to Tropical Fish Hobbyist. Aquarium recommendations vary: Sustainable Aquatics describes 75 US gallons (about 284 L) as adequate for one fish, while LiveAquaria recommends about 125–130 US gallons (473–492 L) for a group. For a harem, plan around the larger group recommendation and provide a long, open swimming area; a single-fish figure is not a group minimum.',
    originAndHabitat: 'Indo-West Pacific, including the Red Sea and South Africa eastward through the Pacific. Lives above coral outcrops, patch reefs, channels and outer reef slopes, forming aggregations in the water column where it picks zooplankton from passing currents.',
    waterAndStability: 'Aquarium sources overlap at 22–26°C (some give 22–27°C), specific gravity 1.020–1.025 and pH 8.1–8.4; alkalinity is commonly listed at 8–12 dKH. Keep water highly oxygenated with effective filtration and stable salinity. Avoid abrupt changes and maintain excellent water quality for this active planktivore.',
    socialBehaviour: 'A protogynous hermaphrodite: females can change into males. The natural social arrangement is a dominant male with multiple females; males can be territorial. Keep a suitable group only in a sufficiently large aquarium with enough open water and shelter. A single specimen may be kept where a group cannot be supported, but avoid adding multiple males to a limited space.',
    dietAndHealth: 'A carnivorous planktivore with a high activity level and frequent feeding needs. Offer small portions at least three times daily, using varied mysis shrimp, enriched brine shrimp, copepods and other suitable zooplankton-sized marine foods. Some individuals later accept quality flakes or small pellets, but do not rely on dry food alone at introduction. An established refugium producing copepods and amphipods can supplement feeding. Watch for thin body condition and ensure subordinate females are not excluded from food.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Best for a large, mature, well-oxygenated marine aquarium with a planned social group and frequent feeding routine. It is generally reef-compatible, but small ornamental shrimp may be at risk and aggressive tankmates can prevent it from feeding.' },
    sources: [
      { label: 'Tropical Fish Hobbyist — Lyretail Anthias species profile and sex-specific size', url: 'https://www.tfhmagazine.com/articles/saltwater/pseudanthias-squamipinnis' },
      { label: 'LiveAquaria — Lyretail Anthias group, diet and aquarium guidance', url: 'https://www.liveaquaria.com/products/lyretail-anthias' },
      { label: 'Sustainable Aquatics — Lyretail Anthias husbandry and group structure', url: 'https://sustainableaquatics.com/sustainable-islands-fish/anthias/lyretail-anthias/' },
      { label: 'AquariumDomain — Lyretail Anthias feeding frequency and behaviour', url: 'https://www.aquariumdomain.com/SpeciesProfiles/MarineFish/LyretailAnthias.shtml' }
    ]
  },
  'neocirrhites-armatus': {
    adultSizeAndFootprint: 'Adults reach about 9–10 cm. Coralife recommends at least 30 US gallons (about 114 L); this is a published starting recommendation, not a guarantee that every community layout is suitable. Provide stable rockwork with several perches, ledges and hiding places. A tight-fitting lid is essential because hawkfish can jump.',
    originAndHabitat: 'Western Pacific, including coral-rich reef fronts and surge-swept shallow reefs. It commonly perches among branching corals and rocky outcrops, using its pectoral fins to brace itself while watching for prey.',
    waterAndStability: 'Coralife gives 23–27°C, specific gravity 1.020–1.025, pH 8.0–8.4 and 8–12 dKH. Maintain stable, well-filtered, oxygenated marine water and keep ammonia and nitrite at zero.',
    socialBehaviour: 'A perch-oriented predator that defends a preferred home area. It is often peaceful toward fish that occupy different areas, but may harass similarly shaped or bottom-dwelling gobies and blennies. Avoid small ornamental shrimp and other small mobile crustaceans; provide a lid to prevent escape.',
    dietAndHealth: 'Carnivorous. Offer varied marine meaty foods such as mysis, krill, chopped crustacean or mollusc flesh and suitable frozen preparations once or twice daily. New arrivals may need encouragement to accept prepared foods; confirm feeding before purchase and remove leftovers. It may accept pellets or flakes after acclimation, but do not rely on them as the only food.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Can suit a mature reef or fish-only aquarium with robust tankmates, but small shrimp and crabs may be eaten, and small bottom-dwelling fish may be harassed. It needs secure rock perches and a tight lid.' },
    sources: [
      { label: 'Coralife — Flame Hawkfish care guide and water parameters', url: 'https://www.coralifeproducts.com/care-guides/flame-hawkfish' },
      { label: 'Saltcorner — Flame Hawkfish natural range and habitat', url: 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=1338&filter=0' },
      { label: 'AquariumDomain — Flame Hawkfish feeding and compatibility', url: 'https://www.aquariumdomain.com/SpeciesProfiles/MarineFish/FlameHawkfish.shtml' },
      { label: 'Reef Builders — Flame Hawkfish behaviour and feeding', url: 'https://reefbuilders.com/2015/01/14/the-flame-hawkfish-a-vision-in-red/' }
    ]
  },
  'canthigaster-valentini': {
    adultSizeAndFootprint: 'Adults reach about 10–11 cm. Aquarium minimum recommendations vary from 30 US gallons (about 114 L) to 55 gallons (about 208 L). Because it is an active forager with a strong beak and may nip tankmates or invertebrates, use the larger figure as a cautious planning target for a mixed aquarium rather than treating the smaller published figure as universally suitable.',
    originAndHabitat: 'Indo-West Pacific, from the Red Sea and East Africa to the western and central Pacific. Found around coral heads, rocky lagoons and seaward reefs, where it browses benthic invertebrates and some algae.',
    waterAndStability: 'Aquarium sources overlap at 22–26°C, specific gravity 1.020–1.025, pH 8.1–8.4 and alkalinity 8–12 dKH. Maintain stable salinity, good oxygenation and strong biological filtration; keep ammonia and nitrite at zero.',
    socialBehaviour: 'Usually best kept as a single specimen. It may be peaceful toward many fish but can be intolerant of other Valentini puffers and other sharpnose puffers, especially in restricted space. It may inflate when frightened; never deliberately startle it or handle it roughly. Use a submerged container rather than a net when transferring it where possible.',
    dietAndHealth: 'Omnivorous benthic feeder. Provide a varied diet including mysis, krill, chopped clam, mussel, cockle, prawn and suitable marine pellets or algae-based foods. Include appropriate hard-shelled foods regularly to help wear down its continuously growing beak-like teeth. Do not let it rely only on soft foods. Remove uneaten food and monitor teeth and feeding condition.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Best treated as fish-only or reef-with-caution. It may nip corals, tube worms, clams, snails, shrimp, crabs and other invertebrates. It should not be kept with other Valentini puffers in an ordinary home aquarium. Puffer flesh can be toxic if eaten.' },
    sources: [
      { label: 'Saltcorner — Valentini Sharpnose Puffer natural range and diet', url: 'https://mobile.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=1492&filter=0' },
      { label: 'LiveAquaria — Saddle Valentini Puffer diet, water values and handling', url: 'https://www.liveaquaria.com/products/saddle-valentini-puffer-1' },
      { label: 'Aquagroup — Valentini Puffer hard-food needs and reef cautions', url: 'https://aquagroup.co.uk/products/puffer-valentini' },
      { label: 'Aquatics Unlimited — Valentini Puffer solitary housing and handling', url: 'https://aquaticsunlimited.com/product/puffer-valentini-canthigaster-valentini/' }
    ]
  },
  'zebrasoma-xanthurum': {
    adultSizeAndFootprint: 'Can reach about 25 cm. Current specialist care guidance recommends around 100 US gallons or more; other retailers recommend 130 gallons. Provide a long, open swimming area and robust filtration.',
    originAndHabitat: 'Western Indian Ocean, including the Red Sea and Persian Gulf. Naturally grazes algae on coral-rich outer reefs.',
    waterAndStability: 'LiveAquaria reports 22–26°C, specific gravity 1.020–1.025 and pH 8.1–8.4. Maintain stable salinity, strong circulation and high water quality.',
    socialBehaviour: 'Semi-aggressive and territorial, particularly toward other tangs and similar body shapes. Usually best kept singly in a spacious aquarium; introduce with a considered stocking plan.',
    dietAndHealth: 'Primarily herbivorous. Marine algae and seaweed should form the diet base, supported by spirulina and herbivore preparations; meaty foods are supplementary. Offer algae frequently and monitor body condition.',
    sources: [
      { label: 'Bulk Reef Supply Purple Tang care guide', url: 'https://www.bulkreefsupply.com/content/post/purple-tang-care-guide' },
      { label: 'Blue Zoo Aquatics Purple Tang profile', url: 'https://www.bluezooaquatics.com/articles/zebrasoma-xanthurum-purple-tang' },
      { label: 'LiveAquaria Purple Tang profile', url: 'https://www.liveaquaria.com/products/purple-tang' }
    ]
  },
  'amphiprion-percula': {
    adultSizeAndFootprint: 'LiveAquaria reports up to about 7.5 cm and a 30 US gallon minimum; Biota lists 20 US gallons. These recommendations conflict, so do not present either as a proven universal minimum. Provide a stable, mature marine aquarium with shelter and swimming room.',
    originAndHabitat: 'Western Pacific and Oceania, including the Great Barrier Reef. Naturally associates with host anemones; captive-bred individuals are available and do not require an anemone to survive in a furnished aquarium.',
    waterAndStability: 'Biota and LiveAquaria overlap at 22–26°C, specific gravity 1.020–1.025 and pH 8.1–8.4. OATA gives broader group guidance; maintain stable marine water.',
    socialBehaviour: 'Usually found singly, in pairs or in small groups around a host anemone. Avoid mixing clownfish species and manage pair formation and territorial behaviour.',
    dietAndHealth: 'Omnivore. Accepts prepared marine pellets and varied frozen foods including mysis and enriched brine shrimp; provide a nutritionally varied diet and monitor each fish feeding.',
    sources: [
      { label: 'Biota True Percula Clownfish profile', url: 'https://shop.thebiotagroup.com/collections/all/products/percula-clownfish' },
      { label: 'LiveAquaria captive-bred True Percula profile', url: 'https://www.liveaquaria.com/products/true-percula-clownfish-captive-bred' },
      { label: 'OATA clownfish care guidance', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-clown-fish/' }
    ]
  },
  'chrysiptera-cyanea': {
    adultSizeAndFootprint: 'LiveAquaria reports up to about 7.5 cm and a 30 US gallon minimum recommendation. Larger groups or multiple territories require more space.',
    originAndHabitat: 'Indo-West Pacific sheltered lagoons, rubble areas and shallow reef flats. Uses crevices as territorial retreats.',
    waterAndStability: 'LiveAquaria reports 22–26°C, specific gravity 1.020–1.025 and pH 8.1–8.4. Maintain stable salinity and good filtration.',
    socialBehaviour: 'Males develop an orange tail while females remain blue. Territorial aggression can be substantial, particularly toward peaceful gobies, cardinalfish, blennies and firefish. Multiple hiding places help divide territories but do not guarantee peace.',
    dietAndHealth: 'Omnivore. Feed varied flake and frozen foods with both protein-rich and algae-based preparations. Ensure all fish can reach food.',
    sources: [
      { label: 'LiveAquaria Blue Damselfish profile', url: 'https://www.liveaquaria.com/products/blue-damselfish-3?pcatid=111' },
      { label: 'Saltcorner Chrysiptera cyanea profile', url: 'https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=753' }
    ]
  },
  'halichoeres-chrysus': {
    adultSizeAndFootprint: 'Adults reach about 12–13 cm. Quality Marine and LiveAquaria both list 50 US gallons (about 189 L) as a minimum recommendation. Provide a mature aquarium with open swimming space, rockwork for foraging and a soft fine-sand bed deep enough for the fish to bury itself completely.',
    originAndHabitat: 'Indo-West Pacific, including the eastern Indian Ocean and western Pacific. It inhabits reef slopes and rubble areas where it hunts small benthic invertebrates.',
    waterAndStability: 'Quality Marine and LiveAquaria overlap at 22–26°C, specific gravity 1.020–1.025, pH 8.1–8.4 and alkalinity 8–12 dKH. Maintain stable marine conditions and good filtration. A clean, fine sand bed is a key habitat requirement, not merely decoration.',
    socialBehaviour: 'A wrasse that sleeps and hides by burying in sand; it may disappear overnight or when frightened. It can jump, so use a secure lid. A male with females may coexist in a spacious aquarium when introduced together, but separately introduced individuals may become territorial. It is not a true Coris wrasse despite the common trade name Yellow Coris Wrasse.',
    dietAndHealth: 'Carnivorous forager. Offer varied meaty marine foods such as mysis, enriched brine shrimp, small pieces of seafood and suitable marine pellets or flakes. It naturally hunts small worms, snails and crustaceans; it may eat fireworms and pyramidellid snails but can also consume fan worms, ornamental shrimp and other desirable invertebrates. Feed regularly and ensure it has settled into the sand bed safely.',
    communitySuitability: { verdict: 'Conditional' as const, reason: 'Generally compatible with many peaceful reef fish and corals, but its natural foraging can put small shrimp, snails, fan worms and other mobile invertebrates at risk. A fine sand bed and secure lid are essential.' },
    sources: [
      { label: 'Quality Marine — Yellow Chrysus Wrasse care, social behaviour and water values', url: 'https://www.qualitymarine.com/quality-marine/fish/wrasses/halichoeres/yellow-chrysus-33599/' },
      { label: 'LiveAquaria — Yellow Wrasse care and aquarium guidance', url: 'https://www.liveaquaria.com/products/yellow-wrasse' },
      { label: 'Blue Zoo Aquatics — Yellow Coris Wrasse sand-bed and feeding notes', url: 'https://www.bluezooaquatics.com/products/000889/yellow-coris-wrasse' },
      { label: 'Aquagroup — Yellow Wrasse habitat and reef cautions', url: 'https://aquagroup.co.uk/products/yellow-wrasse-coral-sea' }
    ]
  }
};
