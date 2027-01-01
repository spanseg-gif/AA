import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 23 — TFA barb-family comparison.
 * New species are kept distinct where TFA trade names and current taxonomy differ.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_23: Record<string, FishResearchProfile> = {
  "dawkinsia-arulius": {
    id: "dawkinsia-arulius",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Arulius Barb — Dawkinsia arulius (Jerdon, 1849). This is the true D. arulius, not the related D. tambraparniei that is frequently sold under the same trade name.",
    adultSizeAndFootprint: "Seriously Fish reports about 100 mm standard length and recommends a minimum base of 120 × 45 cm. TFA gives 9–11.5 cm total length and a 55 US gallon starting estimate. Use the larger 120 × 45 cm footprint as the planning baseline.",
    originAndHabitat: "Southern India, with current records concentrated in the upper Cauvery and Tungabhadra headwaters. Clean, well-oxygenated flowing streams and rivers over gravel, pebbles, rocks and boulders.",
    waterAndStability: "Freshwater. Seriously Fish gives 19–25°C, pH 6.0–7.5 and GH 2–10 dGH. TFA gives 20–25°C, pH 6.5–7.5, GH 5–15 dGH and KH 3–10 dKH. The overlapping practical range is about 20–25°C and pH 6.5–7.5; use GH 2–10 dGH as the specialist reference and leave KH unconfirmed.",
    flowOxygenSubstrate: "Use a long, mature river-style aquarium with high oxygen, moderate current, smooth stones, gravel or sand, and driftwood. Maintain very clean water and regular substantial water changes; avoid stagnant or organically polluted conditions.",
    socialBehaviour: "An active shoaling barb. Seriously Fish recommends a group of 8–10. It may intimidate slow, timid or long-finned fish; adult size also makes very small fish and shrimp vulnerable.",
    dietAndHealth: "Omnivorous forager. Offer quality flakes or pellets alongside small live/frozen foods such as bloodworms, Daphnia and Artemia, with some vegetable/algal content. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 5–7 years, but this lifespan figure was not independently corroborated in the specialist source reviewed. The true species appears to have a restricted and pressured native range; prefer traceable captive-bred stock where available.",
    breeding: "Egg-scattering cyprinid with no parental care expected. Adults may consume eggs. A species-specific home spawning and fry schedule remains unconfirmed.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a long, mature, well-oxygenated aquarium with a proper shoal and robust, similarly active tankmates. Do not house with slow long-finned fish or tiny shrimp/fry." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the identity of fish sold locally as Arulius Barb; the trade name is frequently applied to Dawkinsia tambraparniei.",
      "Confirm a species-specific lifespan and captive-breeding record.",
      "Confirm KH and TDS; do not infer them from GH or generic river habitat.",
      "Obtain additional independent adult-size and aquarium-footprint references."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Arulius Barb", url: "https://tropicalfishandaquariums.com/barbs/arulius-barb/" },
      { label: "Seriously Fish — Dawkinsia arulius", url: "https://www.seriouslyfish.com/species/dawkinsia-arulius/" },
      { label: "FishBase — Dawkinsia arulius", url: "https://www.fishbase.se/summary/Dawkinsia_arulius.html" }
    ]
  },
  "dawkinsia-tambraparniei": {
    id: "dawkinsia-tambraparniei",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Tambraparnie Barb — Dawkinsia tambraparniei (Silas, 1954). Older literature and aquarium trade often call this the Arulius Barb; it is distinct from true D. arulius.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 130 mm standard length and recommends a minimum base of 120 × 45 cm. Do not use the smaller-tank advice for dwarf barbs.",
    originAndHabitat: "Southern India, associated with the Tambraparni River basin in Tamil Nadu. Riverine and pelagic habitats vary seasonally with monsoon flow and turbidity.",
    waterAndStability: "Freshwater. Seriously Fish gives 18–25°C, pH 6.0–8.0 and GH 2–15 dGH. Do not copy the narrower D. arulius values onto this species.",
    flowOxygenSubstrate: "Use a long, mature aquarium with clean, oxygen-rich water, moderate current, smooth stones, sand or fine gravel, and driftwood. Maintain stable water and regular substantial changes.",
    socialBehaviour: "Active shoaling barb; keep a group of at least 8 where space permits. Provide open swimming room and avoid slow, timid or long-finned companions.",
    dietAndHealth: "Omnivorous forager. Offer quality prepared foods with regular small live/frozen foods such as insect larvae, worms, Daphnia and Artemia; include some plant matter. Feed measured portions and remove leftovers.",
    lifespanGrowthSourcing: "Lifespan requires further confirmation. Seriously Fish notes many trade fish are likely commercially bred, but trade labels alone do not establish the identity of an individual specimen.",
    breeding: "Egg-scattering cyprinid; detailed captive spawning, incubation and fry schedules need further species-specific confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only in a long, mature, well-oxygenated freshwater aquarium with a proper shoal and active tankmates of compatible size." },
    southAfricaLegal: "",
    unresolved: [
      "Verify local trade identity because 'Arulius Barb' is commonly used for D. tambraparniei as well as true D. arulius.",
      "Confirm lifespan and a detailed captive breeding protocol.",
      "Confirm KH/TDS and exact adult total length."
    ],
    sources: [
      { label: "Seriously Fish — Dawkinsia tambraparniei", url: "https://www.seriouslyfish.com/species/puntius-tambraparniei/" },
      { label: "Tropical Fish & Aquariums — Barb group comparison", url: "https://tropicalfishandaquariums.com/barbs/" }
    ],
    appliedResearchNotes: [
      { section: "Tropical Fish & Aquariums — Arulius Barb identity comparison", notes: [
        "TFA labels its Arulius Barb guide as Dawkinsia arulius. Seriously Fish explains that many fish sold as 'Arulius Barb' are actually D. tambraparniei; keep the two species as separate records.",
        "Do not identify a shop specimen from the common name alone. Use diagnostic features and supplier evidence before attaching a species-level image or profile."
      ] }
    ]
  },
  "pethia-nigrofasciata": {
    id: "pethia-nigrofasciata",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Black Ruby Barb — Pethia nigrofasciata (Günther, 1868). Also traded as Purple-headed Barb or Ruby Barb; do not merge with the Rosy Barb.",
    adultSizeAndFootprint: "About 55 mm standard length. Seriously Fish recommends an aquarium base of at least 80 × 30 cm. TFA gives 5–6 cm total length and 30 US gallons as a starting estimate.",
    originAndHabitat: "Endemic to forest streams in the wet zone of southwestern Sri Lanka, particularly the Kelani and Nilwala river basins. Clear, shaded streams with sand or gravel and marginal vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–27°C, pH 5.5–7.5 and GH 2–15 dGH. TFA's narrower care range is 22–26°C and pH 6.0–7.0. Keep the aquarium stable and well maintained; wild-origin fish may prefer the softer, slightly acidic end.",
    flowOxygenSubstrate: "A planted aquarium with dark substrate, driftwood, leaf litter and some water movement suits the species. Strong flow is not essential, but maintain good oxygen and clean water.",
    socialBehaviour: "Peaceful schooling barb. Keep at least 6, preferably 8–10. Males become darker and reddish-purple during spawning displays; small groups may redirect chasing toward tankmates.",
    dietAndHealth: "Omnivorous grazer/forager: quality flakes or small pellets, algae/plant content, and suitably sized live or frozen foods such as bloodworms, Daphnia and Artemia. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years; treat this as a guide rather than a verified lifespan ceiling. The species has a restricted native range, so favour traceable captive-bred fish.",
    breeding: "Egg-scattering free spawner with no parental care. Adults may eat eggs. Seriously Fish reports eggs generally hatch in 24–48 hours and fry become free-swimming around a day later; first foods should be suitably fine.",
    communitySuitability: { verdict: "Yes", reason: "Generally suitable for a peaceful community of similarly sized fish when kept in a proper group. Avoid slow, long-finned tankmates if persistent chasing or fin damage occurs." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm a species-specific lifespan beyond the TFA editorial estimate.",
      "Confirm the exact local captive-bred sourcing pattern.",
      "No species-specific KH/TDS consensus established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Black Ruby Barb", url: "https://tropicalfishandaquariums.com/barbs/black-ruby-barb/" },
      { label: "Seriously Fish — Pethia nigrofasciata", url: "https://www.seriouslyfish.com/species/pethia-nigrofasciata/" },
      { label: "FishBase — Pethia nigrofasciata", url: "https://www.fishbase.org/summary/Puntius-nigrofasciatus.html" }
    ]
  },
  "dawkinsia-denisonii": {
    id: "dawkinsia-denisonii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Denison Barb (Roseline Shark) — Dawkinsia denisonii (Day, 1865). Sahyadria denisonii is a widely used alternative combination retained as a searchable taxonomic synonym.",
    adultSizeAndFootprint: "About 110 mm standard length. Seriously Fish recommends a base of at least 120 × 45 cm. TFA gives 10–15 cm total length and a 55 US gallon starting estimate; retain the footprint rather than relying on volume alone.",
    originAndHabitat: "Endemic to river systems in Kerala and Karnataka, southwestern India. Clear, flowing, oxygen-rich hill streams with rocky and gravelly substrates.",
    waterAndStability: "Freshwater. Seriously Fish gives 15–25°C, pH 6.5–7.8 and GH 5–25 dGH; TFA gives 21–25°C and pH 6.5–7.5. A practical long-term target is approximately 20–25°C and pH 6.5–7.5, with good oxygen and stable chemistry.",
    flowOxygenSubstrate: "Provide a long, mature, strongly filtered aquarium with high oxygen, moderate-to-strong current, smooth stones and open swimming space. Keep water quality excellent and fit a secure lid.",
    socialBehaviour: "Fast, peaceful shoaling fish. Keep at least 6, preferably 8–10, with active tankmates of similar size. Avoid slow or timid fish that may be overwhelmed by its speed.",
    dietAndHealth: "Omnivorous. Use a varied staple of quality pellets/flakes plus small live or frozen invertebrates and some vegetable/algal foods. Feed measured portions once or twice daily; remove leftovers and avoid overstocking.",
    lifespanGrowthSourcing: "TFA estimates 5–8 years. The species is conservation-sensitive in its restricted native range; favour traceable captive-bred stock and avoid treating a common trade name as proof of provenance.",
    breeding: "Captive spawning is not well established in ordinary home aquaria. Treat breeding conditions, egg counts and fry schedules as unresolved unless a species-specific source is available.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only for a long, mature, high-oxygen aquarium with an adequate shoal and active, robust tankmates. Its speed and adult size make it unsuitable for small or quiet community setups." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the current accepted generic placement across taxonomic databases; specialist aquarium sources use both Dawkinsia and Sahyadria.",
      "Confirm lifespan and captive breeding details independently.",
      "Confirm exact adult total length and the minimum group size for captive-bred fish."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Denison Barb", url: "https://tropicalfishandaquariums.com/barbs/denison-barb/" },
      { label: "Seriously Fish — Dawkinsia denisonii", url: "https://www.seriouslyfish.com/species/dawkinsia-denisonii/" }
    ]
  },
  "barbodes-semifasciolatus": {
    id: "barbodes-semifasciolatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Gold Barb — Barbodes semifasciolatus (Günther, 1868). The common golden aquarium form is a selectively bred colour form of the species, not a separate species.",
    adultSizeAndFootprint: "About 75 mm standard length. Seriously Fish recommends a base of at least 90 × 30 cm. TFA gives 6–7.5 cm total length and 20 US gallons as a starting estimate.",
    originAndHabitat: "Vietnam, Taiwan, southwestern China and northern Laos. Freshwater streams, rivers and associated habitats; the natural form is greenish, while the gold form is a long-established captive colour strain.",
    waterAndStability: "Freshwater. Seriously Fish gives 16–24°C, pH 6.0–8.0 and GH 2–20 dGH. TFA gives 20–24°C and pH 6.5–7.5. A cautious overlap is 18–24°C and pH 6.5–7.5; stable water is more important than chasing a narrow number.",
    flowOxygenSubstrate: "Use a planted aquarium with open swimming space, some floating cover and driftwood. Moderate filtration and good oxygen are sufficient; avoid chronic overheating.",
    socialBehaviour: "Peaceful, active schooling barb. Keep 6 or more, preferably 8. It may nip when kept in too small a group or with slow, trailing fins.",
    dietAndHealth: "Omnivorous. Offer a quality staple pellet or flake with plant matter and suitably sized live/frozen foods. Feed measured portions once or twice daily and remove uneaten food.",
    lifespanGrowthSourcing: "TFA estimates 5–7 years. The golden form is commonly farmed; do not create a separate catalogue record for each gold shade or strain.",
    breeding: "Egg-scattering cyprinid with no parental care. Protect eggs from adults and use species-specific spawning and fry guidance; exact local fry schedules remain unconfirmed.",
    communitySuitability: { verdict: "Yes", reason: "Generally suitable for a peaceful community with similarly sized fish that tolerate the cooler end of tropical temperatures. Avoid persistent fin-nipping combinations." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm species-specific lifespan independently of TFA.",
      "Confirm the best group size and breeding details for captive strains.",
      "No species-specific KH/TDS consensus established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Gold Barb", url: "https://tropicalfishandaquariums.com/barbs/gold-barb/" },
      { label: "Seriously Fish — Barbodes semifasciolatus", url: "https://www.seriouslyfish.com/species/barbodes-semifasciolatus/" }
    ]
  },
  "barbonymus-gonionotus": {
    id: "barbonymus-gonionotus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Silver Barb — Barbonymus gonionotus (Bleeker, 1849). Keep distinct from the larger Tinfoil Barb, B. schwanenfeldii.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 300 mm standard length and recommends a minimum base of 210 × 60 cm (about 2 m long). TFA gives 25–35 cm total length and 125 US gallons as a starting estimate; the specialist footprint is the more conservative adult planning baseline.",
    originAndHabitat: "Widespread in Southeast Asia, including major Mekong, Chao Phraya and other river systems, floodplains, canals and lakes. Uses flooded riparian habitats seasonally.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–26°C, pH 6.0–8.0 and GH 2–15 dGH. TFA gives 22–26°C and pH 6.5–7.5. The overlapping practical range is about 22–26°C and pH 6.5–7.5.",
    flowOxygenSubstrate: "Requires an exceptionally long aquarium with large open swimming areas, powerful biological filtration, high oxygen and a tight-fitting lid. Prioritise water quality and swimming room over elaborate décor.",
    socialBehaviour: "Large, fast, schooling fish; keep a group of at least 6 only where the aquarium footprint can accommodate adults. It may swallow small fish and can overwhelm timid tankmates through constant activity and vigorous feeding.",
    dietAndHealth: "Omnivorous but strongly plant-oriented. Offer quality pellets, algae/vegetable foods and suitable frozen/live invertebrates. Larger fish can take chopped prawns or mussels; avoid excessive portions and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 6–10 years. This is a very large fish that outgrows most ordinary home aquariums; do not present the juvenile shop size as a realistic long-term stocking size.",
    breeding: "Seasonal egg-scattering in flooded habitats is reported, but a reliable home-aquarium spawning and fry protocol was not established.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a very large, long, heavily filtered aquarium with a proper group and similarly large, robust fish. Not suitable for ordinary community tanks or small shrimp/fish." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan and captive breeding details independently.",
      "Confirm whether the species is realistically maintained long-term in private home aquaria at adult size.",
      "No validated universal aquarium volume beyond the conservative 210 × 60 cm footprint."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Silver Barb", url: "https://tropicalfishandaquariums.com/barbs/silver-barb/" },
      { label: "Seriously Fish — Barbonymus gonionotus", url: "https://www.seriouslyfish.com/species/barbonymus-gonionotus/" }
    ]
  },
  "barbonymus-schwanenfeldii": {
    id: "barbonymus-schwanenfeldii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Tinfoil Barb — Barbonymus schwanenfeldii (Bleeker, 1854). Historical literature and trade sources may show spelling variants such as schwanefeldii or the former combination Barbus schwanenfeldii.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 355 mm standard length and recommends a minimum base of 210 × 60 cm. TFA gives 25–33 cm total length and 125 US gallons as a starting estimate; use the 2 m footprint as the conservative adult baseline.",
    originAndHabitat: "Widespread across Southeast Asia, including the Mekong and Chao Phraya systems, Malay Peninsula, Sumatra and Borneo. Uses medium-sized rivers and floodplains, moving into flooded areas seasonally.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C, pH 6.0–8.0 and GH 2–15 dGH. TFA gives 22–25°C and pH 6.5–7.5. Maintain stable, well-oxygenated water within the overlap rather than relying on a narrow point value.",
    flowOxygenSubstrate: "Needs a very long, open aquarium, powerful filtration, high oxygen and a heavy, secure lid. Décor is secondary to swimming room and water quality.",
    socialBehaviour: "Large, fast schooling fish; keep a group only in a very large system. Adults can swallow small fish and shrimp, and their constant movement can overwhelm timid tankmates.",
    dietAndHealth: "Omnivorous with a strong plant component. Use quality prepared foods plus regular blanched vegetables and algae-based foods; add suitable frozen/live foods in moderation. Feed measured portions and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 8–10 years. It is frequently sold as a small juvenile but grows far beyond the capacity of most home aquariums; assess adult footprint before acquisition.",
    breeding: "Seasonal spawning is associated with river and floodplain conditions. A dependable home-aquarium breeding and fry-rearing protocol remains unverified.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a very large, long, high-capacity aquarium with a proper group and very large tankmates. It is unsuitable for ordinary home community tanks." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan and captive breeding independently.",
      "Confirm the accepted spelling across current taxonomic databases.",
      "No validated universal volume beyond the conservative adult footprint."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Tinfoil Barb", url: "https://tropicalfishandaquariums.com/barbs/tinfoil-barb/" },
      { label: "Seriously Fish — Barbonymus schwanefeldii", url: "https://www.seriouslyfish.com/species/barbonymus-schwanenfeldii/" }
    ]
  },
  "desmopuntius-rhomboocellatus": {
    id: "desmopuntius-rhomboocellatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Snakeskin Barb — Desmopuntius rhomboocellatus (Koumans, 1940). Also called Rhombo Barb; do not confuse it with other Desmopuntius species.",
    adultSizeAndFootprint: "About 55 mm standard length. Seriously Fish recommends a base of at least 80 × 30 cm. TFA gives 4–5 cm total length and 20 US gallons as a starting estimate.",
    originAndHabitat: "Endemic to southern Kalimantan, Indonesian Borneo, including the Kapuas, Kepayang and Barito river systems. Associated with peat-swamp and forest-stream habitats, leaf litter, submerged roots and tannin-stained soft water.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C, pH 4.0–7.0 and GH 1–5 dGH. TFA gives 23–26°C, pH 5.0–6.5 and GH 1–8 dGH. The overlap is about 23–26°C, pH 5.0–6.5 and GH 1–5 dGH.",
    flowOxygenSubstrate: "Use a mature, dimly lit, planted blackwater-style aquarium with soft substrate, leaf litter, roots and branches. Gentle filtration is usually sufficient; maintain stable water and avoid abrupt chemistry changes.",
    socialBehaviour: "A shy schooling species; keep at least 8, preferably 10 or more. Provide cover and avoid boisterous or predatory tankmates.",
    dietAndHealth: "A small micropredator feeding on insects, worms, crustaceans and zooplankton. Offer suitably sized live/frozen Daphnia, Artemia and small insect foods alongside quality fine prepared foods; do not rely exclusively on flakes.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years; independent lifespan confirmation is limited. Trade identity should be checked where the generic name Rhombo Barb is used.",
    breeding: "Egg-scattering cyprinid with no parental care expected. A species-specific egg count, incubation period and fry schedule remain unconfirmed.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable for a peaceful, soft-water community of small fish with matching requirements. Avoid large, boisterous fish and shrimp predators." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm exact adult total length and captive breeding details.",
      "No dependable KH/TDS consensus established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Snakeskin Barb", url: "https://tropicalfishandaquariums.com/barbs/snakeskin-barb/" },
      { label: "Seriously Fish — Desmopuntius rhomboocellatus", url: "https://www.seriouslyfish.com/species/desmopuntius-rhomboocellatus/" }
    ]
  },
  "striuntius-lateristriga": {
    id: "striuntius-lateristriga",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Spanner Barb — Striuntius lateristriga (Valenciennes, 1842). TFA uses the older combination Barbodes lateristriga; retain that name as a searchable synonym, not a separate species.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 150 mm standard length and recommends a base of at least 150 × 45 cm. TFA gives 11–15 cm total length and 55 US gallons as a starting estimate; use the larger footprint.",
    originAndHabitat: "Peninsular Thailand, Peninsular Malaysia, Singapore, Sumatra and Java. Found in clear forest streams and waterfall pools, but also recorded in peat swamps and tannin-stained blackwater streams. Locality forms vary and the species may represent a complex.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C, pH 6.0–8.0 and GH 1–10 dGH. TFA gives 22–26°C, pH 6.0–7.0 and GH 2–10 dGH. Keep stable water in the shared range; do not assume all locality forms have identical chemistry.",
    flowOxygenSubstrate: "Use a long, mature aquarium with high oxygen, moderate current, smooth stones, sand or fine gravel, roots and driftwood. Maintain excellent water quality; secure the lid.",
    socialBehaviour: "Large, active and sometimes territorial or boisterous. Keep a group of at least 5, preferably 7 or more, and avoid timid or very small tankmates. Adults may swallow small fish and dwarf shrimp.",
    dietAndHealth: "Omnivorous, taking insects, worms, crustaceans and plant matter. Offer quality prepared foods plus suitable live/frozen invertebrates and vegetable foods. Feed measured portions and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 5–8 years. Trade fish often correspond most closely to the Johor form, but appearance varies by locality; avoid treating every trade form as an identical locality population.",
    breeding: "Egg-scattering cyprinid; adults may consume eggs. A reliable species-specific home breeding and fry protocol remains unverified.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a long, mature aquarium with active tankmates of compatible size. It can intimidate timid fish and prey on very small fish or dwarf shrimp." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the lifespan estimate independently.",
      "Investigate locality variation and possible cryptic species before assigning locality forms.",
      "Confirm a detailed captive breeding protocol."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Spanner Barb", url: "https://tropicalfishandaquariums.com/barbs/spanner-barb/" },
      { label: "Seriously Fish — Striuntius lateristriga", url: "https://www.seriouslyfish.com/species/striuntius-lateristriga" }
    ]
  },
  "oliotius-oligolepis": {
    id: "oliotius-oligolepis",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Checkered Barb — Oliotius oligolepis (Bleeker, 1853). Also called Checker Barb, Checkered Barb, Checkerboard Barb or Island Barb.",
    adultSizeAndFootprint: "About 45 mm standard length. Seriously Fish recommends at least 75 × 30 cm; TFA gives 4–5 cm total length and a 20 US gallon starting estimate.",
    originAndHabitat: "Apparently endemic to western-central Sumatra, Indonesia. Captive trade fish are commercially farmed; wild examples are rarely encountered.",
    waterAndStability: "Freshwater. Seriously Fish gives 18–25°C, pH 5.5–7.5 and GH 2–12 dGH. TFA gives 22–26°C and pH 6.0–7.5. Use the specialist range as the broader tolerance reference and keep temperature stable.",
    flowOxygenSubstrate: "A planted, mature aquarium with floating or overhanging vegetation and driftwood roots or branches. Maintain clean, stable water and open swimming space.",
    socialBehaviour: "Peaceful, active schooling barb. Keep at least 6, preferably 8–10. A proper group helps prevent excessive chasing and keeps activity directed toward conspecifics.",
    dietAndHealth: "Omnivorous small forager. Offer fine quality flakes or micro-pellets plus suitably sized live/frozen foods and some vegetable/algal content. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years. Seriously Fish notes commercial farm production is common and wild fish are rarely available.",
    breeding: "Egg-scattering cyprinid with no parental care. Adults may eat eggs; use fine-leaved plants or a spawning substrate to protect eggs. Species-specific fry timing needs confirmation.",
    communitySuitability: { verdict: "Yes", reason: "A peaceful community barb when kept in a proper group with similarly sized fish and stable water. Avoid large predators and persistent fin-nippers." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm detailed breeding and fry-first-food timings.",
      "No reliable KH/TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Checker Barb", url: "https://tropicalfishandaquariums.com/barbs/checker-barb/" },
      { label: "Seriously Fish — Oliotius oligolepis", url: "https://www.seriouslyfish.com/species/oliotius-oligolepis/" }
    ]
  },
  "pethia-conchonius": {
    id: "pethia-conchonius",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Rosy Barb — Pethia conchonius (Hamilton, 1822). Long-fin and colour strains remain forms of this species, not separate catalogue species.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 100 mm standard length and recommends a base of at least 100 × 30 cm. TFA gives 7.5–10 cm total length and a 30 US gallon starting estimate.",
    originAndHabitat: "Northern Indian subcontinent, with records across India, Nepal, Bangladesh and Pakistan. Occupies a range of flowing streams, river tributaries, lakes, ponds and swamps.",
    waterAndStability: "Freshwater. TFA gives 18–24°C and pH 6.5–7.5, with GH 5–15 dGH. Treat this as a cool-water/subtropical barb; do not keep it permanently in hot tropical water.",
    flowOxygenSubstrate: "Use a long, planted aquarium with open swimming room, some floating cover and clean, well-oxygenated water. Moderate movement is suitable; avoid chronic overheating.",
    socialBehaviour: "Active schooling species. Keep at least 8–10 where space allows. Usually peaceful but may nip slow, long fins, particularly when kept in too small a group.",
    dietAndHealth: "Omnivore with a relatively strong plant component. Use quality flakes or small pellets with spirulina/vegetable content, blanched vegetables and suitably sized live/frozen foods such as brine shrimp, bloodworms and Daphnia. Feed measured portions and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years, sometimes longer. Most aquarium stock is commercially bred; colour and size vary between populations and strains.",
    breeding: "Egg-scattering free spawner with no parental care. Adults may eat eggs. Use a separate spawning setup or egg-protection substrate; exact fry timing should follow species-specific evidence.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with active, robust fish that tolerate cooler water. Avoid slow, long-finned species and warm-water fish that require consistently higher temperatures." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the lifespan range independently.",
      "Confirm the best long-term temperature range for locally available captive-bred strains.",
      "Confirm detailed fry-first-food schedule."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Rosy Barb", url: "https://tropicalfishandaquariums.com/barbs/rosy-barb/" },
      { label: "Seriously Fish — Pethia conchonius", url: "https://www.seriouslyfish.com/species/pethia-conchonius/" }
    ]
  }
};
