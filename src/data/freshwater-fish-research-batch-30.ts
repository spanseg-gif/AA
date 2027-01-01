import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 30 — TF&A Central American cichlid comparison.
 * Accepted species are separate records; trade synonyms and hybrid lines are not split into duplicate species.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_30: Record<string, FishResearchProfile> = {
  "amatitlania-nigrofasciata": {
    id: "amatitlania-nigrofasciata", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Convict Cichlid — Amatitlania nigrofasciata (Günther, 1867). Older combinations include Heros nigrofasciatus, Cichlasoma nigrofasciatum and Archocentrus nigrofasciatus. Pink/leucistic, marbled and other colour forms belong under the same species; do not catalogue them separately.",
    adultSizeAndFootprint: "About 10–15 cm total length. Seriously Fish reports up to 15 cm standard length. TF&A gives 30 US gal for a breeding pair; Seriously Fish says a 90 × 30 cm base suits a pair. Use a long 90 cm aquarium for one pair, and substantially more space if tankmates are included.",
    originAndHabitat: "Central America from Guatemala through Honduras, Nicaragua and Costa Rica to Panama. Occurs in rocky streams, creeks and lake shores with current, rocks, roots and leaf litter.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C, pH 6.8–7.8, GH 6–15 dGH and KH 3–8 dKH. Seriously Fish gives 24–28°C, pH 6.0–8.0 and GH 5–25 dGH. Use the narrower 24–28°C, pH 6.8–7.8 and GH 6–15 dGH range as a practical target.",
    flowOxygenSubstrate: "Use sand or smooth fine gravel, secure rocks, caves and driftwood. Convicts dig actively and may uproot plants; attached plants and floating cover are more reliable. Maintain good filtration and oxygenation.",
    socialBehaviour: "Aggressive and highly territorial when breeding. A pair can attack fish much larger than itself; avoid small, slow or long-finned tankmates. Keep a single fish or a compatible pair with a clear territory and retreat space.",
    dietAndHealth: "Omnivore. Use quality cichlid pellets or flakes with both animal and plant content, supplemented with frozen/live bloodworms, brine shrimp, mysis and daphnia plus spirulina or blanched greens. Feed adults once or twice daily, juveniles 2–3 times, only what is eaten within about 2 minutes; scatter food to reduce monopolisation.",
    lifespanGrowthSourcing: "TF&A reports 8–10 years, sometimes about 12. It breeds readily and surplus fry can become a management problem; plan the long-term home for young before allowing a pair to spawn.",
    breeding: "Cave/substrate spawner. The female lays eggs on a cave wall or sheltered surface; both parents fan and guard eggs and fry. TF&A reports hatching after about 60–72 hours and free-swimming fry after another 3–5 days. Breeding pairs may attack other fish.",
    communitySuitability: { verdict: "Conditional", reason: "Best as a species-focused pair or with robust fish in a large, carefully structured tank. Avoid shrimp, small tetras, fancy guppies, long-finned fish and vulnerable bottom dwellers." },
    southAfricaLegal: "",
    unresolved: ["Confirm whether local trade forms labelled Polar Blue/Electric Blue are hybrids or selectively bred forms before attaching images.", "Confirm long-term lifespan from another specialist source."],
    sources: [
      { label: "Tropical Fish & Aquariums — Convict Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/convict-cichlid/" },
      { label: "Seriously Fish — Amatitlania nigrofasciata", url: "https://www.seriouslyfish.com/species/amatitlania-nigrofasciata/" }
    ]
  },
  "thorichthys-meeki": {
    id: "thorichthys-meeki", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Firemouth Cichlid — Thorichthys meeki (Brind, 1918). Older combinations include Thorichthys helleri meeki, Cichlasoma meeki and Herichthys meeki. The bright red throat and gill-cover display is characteristic.",
    adultSizeAndFootprint: "About 13–15 cm total length. Seriously Fish reports 12 cm standard length and recommends a 120 × 30 cm base for a pair. TF&A recommends at least 30 US gal for one fish and 40 US gal or more for a pair; use a long 120 cm tank for a pair with tankmates.",
    originAndHabitat: "Atlantic-slope Central America, including Mexico's Yucatán region south into Belize and Guatemala. Found in clear to turbid rivers, lakes and slow-moving waters with sand, mud, limestone, vegetation and woody cover.",
    waterAndStability: "Freshwater. TF&A gives 24–27°C and pH 7.0–8.0; Seriously Fish gives a broad 20–32°C, pH 6.5–8.5 and GH 2–15 dGH. Use 24–27°C and pH 7.0–8.0 as the narrower aquarium target; keep water mature and clean.",
    flowOxygenSubstrate: "Use soft sand, smooth rocks, driftwood, roots and caves with open swimming areas. Provide shade and retreats; maintain strong biological filtration without excessive current.",
    socialBehaviour: "Semi-aggressive but often more display-oriented than physically aggressive. Pairs become territorial when breeding. Keep a compatible pair or a group with enough space; avoid tiny or slow tankmates.",
    dietAndHealth: "Omnivore taking small invertebrates and plant matter. Feed quality sinking cichlid pellets with frozen/live bloodworms, brine shrimp and mysis plus occasional spirulina or vegetable foods. Feed once or twice daily in measured portions and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Seriously Fish recommends a mature aquarium and careful water quality; do not introduce into an immature tank.",
    breeding: "Substrate spawner. The pair cleans a flat stone or sheltered surface, lays eggs and both parents guard eggs and fry. Breeding pairs defend a territory and may need separation from tankmates.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a carefully planned Central American community with robust, similarly sized fish and enough floor space. Avoid very small fish, shrimp and delicate bottom dwellers." },
    southAfricaLegal: "",
    unresolved: ["Confirm a species-specific captive lifespan from a second source.", "Confirm preferred group ratio outside a bonded pair."],
    sources: [
      { label: "Tropical Fish & Aquariums — Firemouth Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/firemouth-cichlid/" },
      { label: "Seriously Fish — Thorichthys meeki", url: "https://www.seriouslyfish.com/species/thorichthys-meeki" }
    ]
  },
  "trichromis-salvini": {
    id: "trichromis-salvini", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Salvini Cichlid — Trichromis salvini (Günther, 1862). Older aquarium combination: Cichlasoma salvini. Do not merge with other yellow-and-red Central American cichlids.",
    adultSizeAndFootprint: "About 15–18 cm total length; Seriously Fish reports males around 15.2 cm standard length and females smaller. TF&A recommends 40 US gal for one fish and 55 US gal or more for a pair. Use a long 90–120 cm aquarium with hiding places.",
    originAndHabitat: "Eastern southern Mexico, Guatemala and Belize. Unlike many related cichlids it spends time hunting in flowing central river and tributary channels.",
    waterAndStability: "Freshwater. TF&A gives 24–27°C and pH 7.0–8.0. Seriously Fish gives 22–26°C, pH 6.5–8.0 and GH 8–15 dGH. Use the overlapping 24–26°C, pH 7.0–8.0 and GH 8–15 dGH range.",
    flowOxygenSubstrate: "Use sand, rocks, caves and driftwood with open swimming space. Strong filtration and good oxygenation are important; provide several hiding places if keeping with other fish.",
    socialBehaviour: "Aggressive and territorial, particularly during breeding. A compatible pair is best formed by raising a group of juveniles; do not assume two randomly selected adults will pair. It may prey on fish that fit in its mouth.",
    dietAndHealth: "Omnivorous but strongly animal-food oriented in nature, taking aquatic invertebrates and small fish. Feed a quality cichlid pellet with regular frozen/live invertebrate foods and occasional vegetable/spirulina foods. Feed once or twice daily; avoid feeder fish.",
    lifespanGrowthSourcing: "TF&A reports 10–13 years. Males are larger and more vividly coloured; females have distinctive dorsal and gill-cover markings. Do not create sex-specific catalogue entries.",
    breeding: "Substrate spawner. Pairs clean a site and guard eggs and fry; aggression rises sharply during breeding. Provide a separate breeding tank or a divider if tankmates are at risk.",
    communitySuitability: { verdict: "Conditional", reason: "Only with similarly sized, robust Central American fish in a spacious aquarium. Avoid small fish and peaceful community species." },
    southAfricaLegal: "",
    unresolved: ["Confirm adult lifespan and captive breeding timings from an additional source.", "Confirm a conservative pair footprint for adult fish."],
    sources: [
      { label: "Tropical Fish & Aquariums — Salvini Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/salvini-cichlid/" },
      { label: "Seriously Fish — Trichromis salvini", url: "https://www.seriouslyfish.com/species/trichromis-salvini" }
    ]
  },
  "herichthys-cyanoguttatus": {
    id: "herichthys-cyanoguttatus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Texas Cichlid — Herichthys cyanoguttatus (Baird & Girard, 1854), also called Rio Grande Cichlid. Distinguish from the similar H. carpintis, which has larger, more scattered flank spots; H. cyanoguttatus shows rows of smaller spots.",
    adultSizeAndFootprint: "About 25–30 cm total length; Seriously Fish reports up to 30 cm standard length. It recommends at least 120 × 45 × 45 cm (about 255 L) for one adult; TF&A recommends 75 US gal for one fish and 125 US gal for a pair. Use at least a 120 × 45 cm footprint for one adult and substantially more for a pair.",
    originAndHabitat: "Rio Grande drainage in southern Texas and northern Mexico. Prefers sluggish rivers, ponds and slow-moving river sections around submerged rocks, branches and vegetation.",
    waterAndStability: "Freshwater. TF&A gives 22–27°C and pH 7.0–8.0. Seriously Fish gives pH 6.0–7.5 and GH 5–12 dGH, with natural temperature records spanning a wide range. Use 22–27°C, pH 7.0–7.5 and GH 5–12 dGH as a cautious aquarium target.",
    flowOxygenSubstrate: "Use a deep sand or fine-gravel substrate, smooth rocks, driftwood and secure caves. This fish digs extensively and can undermine decor; place heavy rocks directly on the tank base. Provide strong filtration and well-oxygenated clean water.",
    socialBehaviour: "Highly territorial and belligerent, especially when mature or breeding. Keep singly or as a carefully matched pair; only robust tankmates of similar size are appropriate in a very large aquarium.",
    dietAndHealth: "Omnivorous. Feed quality cichlid pellets with varied frozen foods and vegetable matter. Feed once or twice daily in portions consumed promptly; avoid overfeeding and keep nitrate low.",
    lifespanGrowthSourcing: "TF&A reports 10–13 years. Similar H. carpintis is sometimes sold under this name; verify spot pattern and identity before assigning images.",
    breeding: "Substrate spawner. Pairs clean a flat surface or cave and guard eggs and fry. Provide a large territory and be prepared to separate the pair if aggression becomes dangerous.",
    communitySuitability: { verdict: "Conditional", reason: "Best singly or as a compatible pair. A community requires a very large aquarium and robust fish of similar size; small fish and shrimp are at risk." },
    southAfricaLegal: "",
    unresolved: ["Confirm captive lifespan from a second specialist source.", "Confirm pair footprint beyond the single-adult minimum."],
    sources: [
      { label: "Tropical Fish & Aquariums — Texas Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/texas-cichlid/" },
      { label: "Seriously Fish — Herichthys cyanoguttatus", url: "https://www.seriouslyfish.com/species/herichthys-cyanoguttatus/" }
    ]
  },
  "vieja-melanurus": {
    id: "vieja-melanurus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Redhead Cichlid — Vieja melanurus (Günther, 1862). Long sold as Vieja synspila/synspilum; these are historical combinations/synonyms, not a separate species record.",
    adultSizeAndFootprint: "About 25–35 cm total length; Seriously Fish reports up to 35 cm standard length. For a pair, Seriously Fish recommends 120 × 60 × 60 cm (about 500 L). TF&A gives 75 US gal for one adult and 125 US gal or more for a pair. Use the larger 500 L footprint for an adult pair.",
    originAndHabitat: "Endemic to the Usumacinta River basin across Mexico, Guatemala and Belize. Found in still or slow-moving lowland rivers and lakes. Occurrence in mildly brackish habitats is reported, but long-term brackish survival is not established.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C and pH 7.0–8.0; Seriously Fish gives 24–30°C, pH around 7.0 and GH 10–15 dGH. Use 24–28°C, pH around 7.0 and GH 10–15 dGH. Keep it under Freshwater; brackish habitat observations do not establish a routine brackish aquarium requirement.",
    flowOxygenSubstrate: "Use sand or fine gravel, large secure rocks, driftwood and powerful filtration. Adults dig and rearrange decor, so hardscape must be stable and the aquarium needs open swimming space.",
    socialBehaviour: "Large, territorial cichlid with moderate-to-high aggression. Keep singly or as a compatible pair in a large tank; pairs need enough floor area to establish territories.",
    dietAndHealth: "Plant-heavy omnivore. TF&A recommends that at least half the diet be plant matter. Use vegetable-based cichlid pellets, spirulina and blanched greens with some varied animal foods; feed once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Redhead/Synspilum is a common trade label; retain the accepted name and keep old names searchable.",
    breeding: "Substrate spawner. Pairs clean a site and guard eggs and fry; breeding aggression rises. Exact incubation and fry timing require further species-specific verification.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with robust, similarly sized Central American cichlids in a large aquarium. Avoid small fish, shrimp and fragile plants." },
    southAfricaLegal: "",
    unresolved: ["Confirm captive lifespan and detailed fry schedule from a specialist source.", "Do not infer a brackish maintenance requirement from habitat observations."],
    sources: [
      { label: "Tropical Fish & Aquariums — Redhead Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/redhead-cichlid/" },
      { label: "Seriously Fish — Vieja melanurus", url: "https://www.seriouslyfish.com/species/vieja-melanurus" },
      { label: "GBIF — Vieja melanurus", url: "https://www.gbif.org/taxon/5BDC9" }
    ]
  },
  "amphilophus-citrinellus": {
    id: "amphilophus-citrinellus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Midas Cichlid — Amphilophus citrinellus (Günther, 1864). Often confused with the Red Devil Cichlid A. labiatus; they are separate species. Gold, orange, white, barred and piebald forms are colour morphs, not separate species.",
    adultSizeAndFootprint: "TF&A reports 25–30 cm total length; Seriously Fish reports up to 35 cm standard length. Seriously Fish recommends a 150 × 45 cm base for one adult. TF&A gives 75 US gal for one fish and 125 US gal for a pair. Use at least a 150 × 45 cm base for one adult and a larger custom footprint for a pair.",
    originAndHabitat: "Nicaragua and Costa Rica, especially large lakes, ponds and slow-flowing river sections with rocky banks and crevices.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C and pH 7.0–8.0; Seriously Fish gives 21–26°C, pH 6.0–8.0 and GH 5–25 dGH. Use 24–26°C, pH 7.0–8.0 and stable moderate hardness.",
    flowOxygenSubstrate: "Use sand, heavy secure rocks and strong biological filtration. Provide caves and visual barriers; this fish moves decor and produces substantial waste.",
    socialBehaviour: "Very aggressive and territorial, including toward its own species. Best kept singly or as a carefully managed compatible pair in a large aquarium. Do not assume a pair will remain compatible.",
    dietAndHealth: "Omnivore. Feed quality large cichlid pellets with varied frozen foods and vegetable matter. Avoid feeder fish and fatty mammal meat; feed once or twice daily in controlled portions.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Midas and Red Devil are often confused in trade; Midas typically has a thicker body and more pronounced nuchal hump, while lip shape alone is not a reliable diagnostic.",
    breeding: "Substrate spawner. A compatible pair cleans a flat stone or cave surface and guards eggs and fry. Pair aggression can be severe; provide a divider or separate breeding aquarium.",
    communitySuitability: { verdict: "Conditional", reason: "Best kept singly or as a compatible pair. Any community requires a very large tank and similarly robust fish; small fish and shrimp will be eaten." },
    southAfricaLegal: "",
    unresolved: ["Confirm exact captive adult total length and lifespan.", "Keep Red Devil Cichlid A. labiatus as a separate species if added later."],
    sources: [
      { label: "Tropical Fish & Aquariums — Midas Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/midas-cichlid/" },
      { label: "Seriously Fish — Amphilophus citrinellus", url: "https://www.seriouslyfish.com/species/amphilophus-citrinellus" },
      { label: "NCBI Taxonomy — Amphilophus citrinellus", url: "https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=61819" }
    ]
  },
  "parachromis-managuensis": {
    id: "parachromis-managuensis", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Jaguar Cichlid — Parachromis managuensis (Günther, 1867), also sold as Managuense. Large predatory cichlid; juvenile spotting changes as the fish matures.",
    adultSizeAndFootprint: "TF&A reports 30–40 cm total length and recommends 125 US gal for one adult and 180 US gal for a pair. Seriously Fish reports a maximum of 61 cm standard length, a much larger outlier than typical captive estimates. Use the TF&A 125 US gal only as a starting minimum and plan for a substantially larger custom tank if the fish approaches the specialist maximum.",
    originAndHabitat: "Eastern Central America from Honduras through Nicaragua to Costa Rica. Occurs in lakes, ponds and rivers with varied substrate and cover.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C and pH 7.0–8.0. Seriously Fish gives 24–30°C, pH 6.0–8.0 and GH 6–18 dGH. Use 24–28°C, pH 7.0–8.0 and GH 6–18 dGH as a practical target.",
    flowOxygenSubstrate: "Use a very large aquarium with sand, heavy secure rocks, wood and caves. Powerful filtration and regular large water changes are essential; maintain high oxygen and stable water quality.",
    socialBehaviour: "Large, territorial predator. Smaller fish are prey. Males can be aggressive toward females that are not ready to breed; provide substantial cover and a way to separate a pair.",
    dietAndHealth: "Predatory carnivore. Use large quality carnivore pellets with varied frozen foods such as prawns and suitable fish/invertebrate foods. Do not use live feeder fish as a routine diet; feed adults once daily in portions fully consumed.",
    lifespanGrowthSourcing: "TF&A reports 12–15 years. Serious Fish's 61 cm standard-length maximum is far above common captive estimates; do not assume the smaller shop size is the adult limit.",
    breeding: "Substrate spawner. Pairs clean a surface, lay eggs and move wrigglers to pits; both parents guard fry. Large spawns and parental aggression require a dedicated breeding setup.",
    communitySuitability: { verdict: "Conditional", reason: "Usually best singly or as a compatible pair in a very large tank. Only large, robust tankmates are possible; anything that fits in the mouth is prey." },
    southAfricaLegal: "",
    unresolved: ["Resolve the large difference between typical captive total length and the specialist standard-length maximum.", "Confirm exact footprint for fish exceeding 40 cm."],
    sources: [
      { label: "Tropical Fish & Aquariums — Jaguar Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/jaguar-cichlid/" },
      { label: "Seriously Fish — Parachromis managuensis", url: "https://www.seriouslyfish.com/species/parachromis-managuensis" }
    ]
  },
  "amatitlania-sajica": {
    id: "amatitlania-sajica", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Sajica / T-bar Cichlid — Amatitlania sajica (Bussing, 1974). Smaller Costa Rican relative of the Convict Cichlid; do not merge the two species.",
    adultSizeAndFootprint: "About 8–12 cm total length. Aquarium Glaser reports males up to 12 cm and females up to 9 cm. TF&A recommends 30 US gal for a pair; use a long aquarium with caves and a separate retreat for each fish.",
    originAndHabitat: "Pacific-slope Costa Rica. Occurs in freshwater streams and rivers with rocks, roots and cover.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C and pH 7.0–8.0. Exact GH/KH values need further species-specific verification; maintain stable neutral-to-alkaline water.",
    flowOxygenSubstrate: "Use sand, rocks, driftwood and caves. Provide open swimming space, secure decor and good filtration; rooted plants may be uprooted during spawning.",
    socialBehaviour: "Relatively calmer than Convict Cichlids but still territorial when paired and breeding. Keep a compatible pair or a carefully managed group of juveniles; avoid cramped mixed-cichlid tanks.",
    dietAndHealth: "Omnivore. Offer quality cichlid pellets with frozen/live invertebrates and some plant foods. Feed once or twice daily in measured portions and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 8–10 years. Aquarium Glaser reports captive-bred stock and describes it as a relatively peaceful open spawner.",
    breeding: "Open substrate spawner. A pair cleans a site, lays eggs and guards fry together. Provide a quiet cave/stone area and expect territorial behaviour.",
    communitySuitability: { verdict: "Conditional", reason: "Can work with robust, similarly sized peaceful fish in a spacious tank. Avoid very small fish, shrimp and aggressive cichlids." },
    southAfricaLegal: "",
    unresolved: ["Confirm detailed water hardness and captive lifespan from additional sources.", "Confirm exact fry-development timeline."],
    sources: [
      { label: "Tropical Fish & Aquariums — Sajica Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/sajica-cichlid/" },
      { label: "Aquarium Glaser — Amatitlania sajica", url: "https://www.aquariumglaser.de/en/25-perchlike-fishes/amatitlania-sajica-2/" }
    ]
  },
  "parachromis-dovii": {
    id: "parachromis-dovii", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Dovii / Wolf Cichlid — Parachromis dovii (Günther, 1864). Sometimes called Green Guapote in broad hobby usage, but the smaller Green Guapote is Mayaheros beani and must remain a separate species.",
    adultSizeAndFootprint: "TF&A reports males 50–60 cm total length and females 30–35 cm, with 180 US gal minimum for one and 300 US gal for a pair. This is an advanced, very large predatory fish; use a custom footprint beyond the volume minimum for large males.",
    originAndHabitat: "Central America, including freshwater rivers and lakes in Costa Rica, Nicaragua and Honduras.",
    waterAndStability: "Freshwater. TF&A gives 24–27°C and pH 7.0–8.0. Keep stable, moderately hard, well-oxygenated water; species-specific GH/KH targets need confirmation.",
    flowOxygenSubstrate: "Use a very large, strongly filtered aquarium with secure rocks, sand and large retreats. Keep the lid secure and maintain excellent oxygenation and water quality.",
    socialBehaviour: "Extremely aggressive, powerful predator. Usually kept alone; a pair may require a divided aquarium because males can attack females, including during courtship.",
    dietAndHealth: "Carnivore. Feed large quality carnivore pellets, prawns and suitable frozen foods. Avoid live feeder fish as a routine diet; feed adult fish once daily and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 12–18 years. This is not a routine community fish; adult size and aggression demand specialist-scale housing.",
    breeding: "Substrate spawner with strong parental care. A compatible pair cleans a site and guards eggs and fry, but courtship aggression can be dangerous. Use a divider and a large dedicated breeding setup.",
    communitySuitability: { verdict: "Not recommended", reason: "Not suitable for ordinary community aquariums. Keep singly or as a carefully managed pair in a custom very-large aquarium; it will eat fish it can catch." },
    southAfricaLegal: "",
    unresolved: ["Confirm species-specific maximum size from a second source.", "Confirm detailed captive breeding and lifespan information."],
    sources: [
      { label: "Tropical Fish & Aquariums — Green Guapote / Dovii", url: "https://tropicalfishandaquariums.com/central-american-cichlids/green-guapote/" },
      { label: "FishBase — Parachromis dovii", url: "https://www.fishbase.se/summary/Parachromis-dovii.html" }
    ]
  },
  "mayaheros-beani": {
    id: "mayaheros-beani", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Green Guapote — Mayaheros beani (Jordan, 1889). Do not confuse with the much larger Dovii/Wolf Cichlid, Parachromis dovii; TF&A's guide discusses both names together.",
    adultSizeAndFootprint: "FishBase reports up to about 30 cm total length; Aquarium Glaser reports males to 30 cm and females to 25 cm. Use a large aquarium with a long footprint for an adult or pair; an exact minimum tank size needs further confirmation.",
    originAndHabitat: "Pacific-slope Mexico, including lower river valleys and estuaries. Occurs in freshwater streams, rivers, ponds and marshes, as well as brackish estuary and mangrove habitats.",
    waterAndStability: "Freshwater with brackish compatibility. FishBase lists freshwater/brackish occurrence, pH around 7.5 and dH 10–23. Keep the species under Freshwater in AA; habitat occurrence does not prove a need for added salt or routine brackish maintenance.",
    flowOxygenSubstrate: "Provide a large, secure aquarium with sand, rocks, driftwood and open swimming space. Strong filtration and stable, well-oxygenated water are essential.",
    socialBehaviour: "Large, territorial cichlid. Keep singly or as a compatible pair in a large setup; do not mix with small fish or shrimp.",
    dietAndHealth: "Omnivorous predator. Use quality cichlid pellets with varied frozen/live invertebrates and some plant matter. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Aquarium Glaser describes captive-bred conservation-program stock and reports broad natural temperature variation; do not treat this as a narrow aquarium setpoint.",
    breeding: "Substrate spawner with parental care. Aquarium Glaser describes it as a productive open breeder; exact egg and fry details need further confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Only with robust, similarly sized fish in a large aquarium. Avoid small fish and shrimp; brackish habitat records do not make it a brackish-community species." },
    southAfricaLegal: "",
    unresolved: ["Confirm aquarium minimum footprint and temperature target with another specialist source.", "Confirm whether current hobby stock is captive-bred and identify its locality."],
    sources: [
      { label: "Tropical Fish & Aquariums — Green Guapote / Dovii", url: "https://tropicalfishandaquariums.com/central-american-cichlids/green-guapote/" },
      { label: "FishBase — Mayaheros beani", url: "https://www.fishbase.org/summary/4780" },
      { label: "Aquarium Glaser — Mayaheros beani", url: "https://www.aquariumglaser.de/en/25-perchlike-fishes/mayaheros-beani-formerly-cichlasoma-b/" }
    ]
  },
  "kronoheros-umbrifer": {
    id: "kronoheros-umbrifer", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Umbee Cichlid — Kronoheros umbrifer (Meek & Hildebrand, 1913). The accepted genus is Kronoheros; older trade literature may place it in Cichlasoma or other former genera.",
    adultSizeAndFootprint: "TF&A reports 40–50 cm total length, with older fish sometimes exceeding 60 cm, and recommends at least 180 US gal for one adult. FishBase reports a maximum of 47.5 cm standard length. Use a custom very-large aquarium with a long, wide footprint.",
    originAndHabitat: "River drainages of Colombia and Panama, including the Atrato, Magdalena, Tuira and Chucunaque systems.",
    waterAndStability: "Freshwater. TF&A gives 25–29°C and pH around 7.0–8.0. FishBase field-guide data gives pH 7–7.9 and a reported hardness range that requires verification. Keep stable neutral-to-alkaline water; exact GH/KH targets remain provisional.",
    flowOxygenSubstrate: "Use a very large aquarium with strong filtration, open swimming space and secure rocks/wood. Provide high oxygen and robust hardscape; this species is a powerful open-water swimmer.",
    socialBehaviour: "Large, highly predatory cichlid. Usually best kept singly; tankmates must be too large to swallow and may still be attacked. Do not treat it as a standard community fish.",
    dietAndHealth: "Predatory carnivore. FishBase describes a diet mainly of other live fish, shrimp and crabs. In captivity use large quality carnivore pellets and suitable frozen foods; do not rely on live feeder fish.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. FishBase lists Least Concern; its large adult size and predatory behaviour require specialist-scale housing.",
    breeding: "Territorial substrate spawner with parental care; FishBase notes female guarding of eggs and larvae and male territorial defence. Captive breeding details need further verification.",
    communitySuitability: { verdict: "Not recommended", reason: "Not suitable for ordinary community aquariums. Keep singly in a custom very-large tank; it may prey on fish and large invertebrates." },
    southAfricaLegal: "",
    unresolved: ["Resolve TF&A's adult total-length range versus FishBase's standard-length maximum.", "Confirm exact water hardness and adult footprint."],
    sources: [
      { label: "Tropical Fish & Aquariums — Umbee Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/umbee-cichlid/" },
      { label: "FishBase — Kronoheros umbrifer", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=591&genusname=Kronoheros&speciesname=umbrifer" }
    ]
  },
  "nandopsis-tetracanthus": {
    id: "nandopsis-tetracanthus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Cuban Cichlid — Nandopsis tetracanthus (Valenciennes, 1831). Endemic to Cuba; older literature may place it in Cichlasoma. Do not merge it with other Caribbean cichlids.",
    adultSizeAndFootprint: "About 18–25 cm total length. Practical Fishkeeping reports up to around 20 cm and recommends a 120 cm aquarium for a sexed pair. TF&A gives 55 US gal for one fish and 75 US gal for a bonded pair.",
    originAndHabitat: "Endemic to Cuba, with some records from nearby Caribbean islands. Found in freshwater and brackish habitats.",
    waterAndStability: "Freshwater with brackish compatibility. TF&A gives 24–28°C and pH 7.0–8.0. Practical Fishkeeping reports occurrence in freshwater and brackish areas but notes that aquarium salt is not needed; keep the species under Freshwater and do not add salt routinely.",
    flowOxygenSubstrate: "Use a large aquarium with sand, rocks, roots and secure hiding places. Strong filtration and stable, moderately hard alkaline water are recommended.",
    socialBehaviour: "Moderately aggressive predator for its size. Keep as a compatible pair or singly; it may prey on shrimp and small fish.",
    dietAndHealth: "Carnivorous/omnivorous predator. Feed quality cichlid pellets with suitable frozen foods, whole prawns and earthworms. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Practical Fishkeeping notes that the species is hardy in hard alkaline freshwater and does not need salt despite brackish habitat records.",
    breeding: "Substrate spawner. A pair cleans a site and guards eggs and fry. Exact incubation and fry timing need further species-specific confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "May be kept with robust, similarly sized fish in a spacious tank. Avoid small fish and shrimp; do not assume it is a peaceful community cichlid." },
    southAfricaLegal: "",
    unresolved: ["Confirm lifespan and detailed breeding timeline from a specialist source.", "Confirm maximum adult size for aquarium stock."],
    sources: [
      { label: "Tropical Fish & Aquariums — Cuban Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/cuban-cichlid/" },
      { label: "Practical Fishkeeping — Nandopsis tetracanthus", url: "https://www.practicalfishkeeping.co.uk/features/nandopsis-cichlasoma-tetracanthus/" }
    ]
  }
};
