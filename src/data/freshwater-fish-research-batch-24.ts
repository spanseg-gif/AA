import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 24 — TF&A Danio, Rasbora and minnow comparison.
 * Taxonomic corrections and previously held-out species are kept separate.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_24: Record<string, FishResearchProfile> = {
  "devario-malabaricus": {
    id: "devario-malabaricus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Giant Danio — Devario malabaricus (Jerdon, 1849). This is the species most often represented by the commercial Giant Danio trade name. Older aquarium literature frequently mislabels it as D. aequipinnatus.",
    adultSizeAndFootprint: "Seriously Fish reports about 80 mm standard length and recommends a minimum base of 120 × 45 cm. TFA gives 8–10 cm total length and 30 US gallons as a starting size; retain the larger specialist footprint for a long-term adult group.",
    originAndHabitat: "Peninsular India, associated with hill streams and upper reaches of small rivers with clear, well-oxygenated water, gravel and cobbles, and marginal vegetation. Its exact native range remains uncertain.",
    waterAndStability: "Freshwater. Seriously Fish gives 18–25°C, pH 6.0–8.0 and GH 2–15 dGH. TFA's Giant Danio guide gives 22–26°C and pH 6.5–7.5. A cautious shared target is 22–25°C and pH 6.5–7.5.",
    flowOxygenSubstrate: "Use a long, mature river-style aquarium with clean water, high oxygen, moderate current, smooth stones, sand or fine gravel, and open swimming lanes. Fit a tight lid; Devario are accomplished jumpers.",
    socialBehaviour: "Fast, peaceful but boisterous shoaler. Keep 8–10 or more. Constant activity and vigorous feeding can overwhelm slow or timid tankmates; tiny fish and baby shrimp may be eaten.",
    dietAndHealth: "Omnivorous, with insects and larvae prominent in the wild. Use a quality floating or mid-water staple plus regular small live/frozen foods such as bloodworms, Daphnia and Artemia. Feed measured portions once or twice daily and ensure slower tankmates get access.",
    lifespanGrowthSourcing: "TFA estimates 5–7 years. Treat this as an editorial guide rather than a verified lifespan ceiling. The common shop fish is frequently misidentified in older literature; confirm the actual species before assigning a specimen image.",
    breeding: "Egg-scattering free spawner with no parental care. Eggs hatch in roughly 24–36 hours in the specialist account; fry become free-swimming a few days later. Use a separate spawning setup or mesh/marbles to protect eggs.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only for a long, mature, high-oxygen aquarium with a proper group and robust, active tankmates. Avoid slow long-finned fish and very small shrimp or fry." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm local trade identity; some fish labelled Giant Danio may be D. aequipinnatus or another Devario.",
      "Confirm a species-specific lifespan and captive-breeding details.",
      "No species-specific KH/TDS consensus established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Giant Danio", url: "https://tropicalfishandaquariums.com/danios-rasboras/giant-danio/" },
      { label: "Seriously Fish — Devario malabaricus", url: "https://www.seriouslyfish.com/species/devario-malabaricus/" }
    ]
  },
  "devario-aequipinnatus": {
    id: "devario-aequipinnatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Striped Devario — Devario aequipinnatus (McClelland, 1839). Distinct from D. malabaricus, the fish most commonly sold as Giant Danio. Do not merge the two species under one record.",
    adultSizeAndFootprint: "About 75 mm standard length. Seriously Fish recommends a minimum base of 120 × 45 cm. Do not use the smaller nano-danio tank guidance.",
    originAndHabitat: "Northeastern India, Bangladesh and Nepal, especially hill streams and upper small rivers with clear, well-oxygenated water, gravel, cobbles and marginal vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 16–26°C, pH 6.0–8.0 and GH 2–15 dGH. Use stable, well-oxygenated water and avoid chronic overheating.",
    flowOxygenSubstrate: "A long river-style aquarium with moderate current, high oxygen, smooth rocks, sand or fine gravel, driftwood and open swimming space. Use a very tight-fitting lid.",
    socialBehaviour: "Active schooling species; keep 8–10 or more. It is not inherently aggressive but can upset slow or timid tankmates through constant movement and vigorous feeding.",
    dietAndHealth: "Omnivorous, with insects and larvae prominent in natural diets. Use a quality prepared staple plus regular small live/frozen foods such as bloodworms, Daphnia and Artemia.",
    lifespanGrowthSourcing: "The true species is less commonly encountered than the commercial Giant Danio. Do not identify a shop specimen from the common name alone.",
    breeding: "Egg-scattering free spawner with no parental care. Specialist sources report captive spawning; use an egg-protection substrate or mesh and remove adults after spawning.",
    communitySuitability: { verdict: "Conditional", reason: "Only for a long, mature, high-oxygen aquarium with a proper shoal and robust, similarly active tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm whether true D. aequipinnatus is regularly available in the local aquarium trade.",
      "Confirm species-specific lifespan and a repeatable fry-rearing schedule."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Danios and Rasboras comparison", url: "https://tropicalfishandaquariums.com/danios-rasboras/" },
      { label: "Seriously Fish — Devario aequipinnatus", url: "https://www.seriouslyfish.com/species/devario-aequipinnatus/" }
    ]
  },
  "danio-kyathit": {
    id: "danio-kyathit",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Kyathit Danio — Danio kyathit (Fang, 1998). Also called Orange-finned Danio. Striped and spotted forms are varieties of the same species.",
    adultSizeAndFootprint: "About 45 mm standard length. Seriously Fish recommends a base of at least 90 × 30 cm. TFA gives 3–4 cm total length and 20 US gallons as a starting estimate.",
    originAndHabitat: "Upper Irrawaddy (Ayeyarwady) drainage in northern Myanmar. Occurs in flowing streams and calmer marginal zones with rocks, gravel, plants and submerged roots.",
    waterAndStability: "Freshwater. Seriously Fish gives 16–26°C, pH 6.5–7.5 and GH 1–5 dGH. TFA gives 20–25°C and pH 6.5–7.5. Use 20–25°C as a practical overlap and keep hardness soft.",
    flowOxygenSubstrate: "Use a mature planted or river-style aquarium with clean water, moderate flow, gravel/rocks, driftwood and open swimming space. A very tight lid is essential because the species jumps.",
    socialBehaviour: "Peaceful, active shoaler. Keep at least 8, preferably 10 or more. Males display and chase one another; a proper group reduces pressure on individual fish.",
    dietAndHealth: "Small omnivore/micro-predator. Offer fine flakes or micro-pellets plus small live/frozen foods such as Daphnia, Artemia and insect larvae. Feed small portions once or twice daily.",
    lifespanGrowthSourcing: "TFA estimates 3–5 years. Treat this as an approximate captive range rather than a guaranteed lifespan.",
    breeding: "Egg-scattering cyprinid; adults may eat eggs. Use fine plants, moss or mesh to protect eggs. A species-specific fry schedule needs further confirmation.",
    communitySuitability: { verdict: "Yes", reason: "Suitable for a peaceful community of small, active fish with matching soft-water and temperature needs. Avoid large predators and slow long-finned tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently of TFA.",
      "Confirm detailed incubation and first-food timing.",
      "No reliable KH/TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Kyathit Danio", url: "https://tropicalfishandaquariums.com/danios-rasboras/kyathit-danio/" },
      { label: "Seriously Fish — Danio kyathit", url: "https://www.seriouslyfish.com/species/danio-kyathit" }
    ]
  },
  "devario-sondhii": {
    id: "devario-sondhii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Fireline Danio — Devario sondhii (Hora & Mukerji, 1934). A distinct Myanmar danionid, not a colour form of Giant Danio.",
    adultSizeAndFootprint: "FishBase reports up to about 65 mm standard length. TFA gives 5–6 cm total length and recommends a long 20 US gallon starting tank, with 29 US gallons preferred for a group.",
    originAndHabitat: "Myanmar. FishBase records it as a tropical freshwater benthopelagic species; TFA describes it from cool, flowing hill streams.",
    waterAndStability: "Freshwater. TFA gives 20–24°C and pH 6.5–7.8. Reliable species-specific GH, KH and TDS values were not found; do not infer them from other Devario species.",
    flowOxygenSubstrate: "Provide a long, mature aquarium with strong filtration, high oxygen, moderate current, smooth gravel/rocks and an open swimming lane. Use a tight lid.",
    socialBehaviour: "Fast schooling fish. Keep at least 6, preferably 8 or more. Its activity may stress slow or timid companions.",
    dietAndHealth: "Omnivorous. Offer small prepared foods plus live/frozen insect larvae, Daphnia and Artemia. Feed measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "TFA estimates 3–5 years. FishBase confirms aquarium use and a Data Deficient assessment; this does not establish a reliable lifespan or a local availability pattern.",
    breeding: "Likely an egg-scattering danionid, but a species-specific captive spawning and fry-rearing protocol was not verified. Treat breeding details as unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "Best for a long, well-oxygenated aquarium with a proper shoal and active tankmates that tolerate cooler, moving water." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm hardness and exact long-term water range from a second species-specific source.",
      "Confirm captive breeding details and lifespan independently.",
      "Confirm local trade availability and reliable specimen identification."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Fireline Danio", url: "https://tropicalfishandaquariums.com/danios-rasboras/fireline-danio/" },
      { label: "FishBase — Devario sondhii", url: "https://fishbase.org/summary/24371" }
    ]
  },
  "trigonostigma-hengeli": {
    id: "trigonostigma-hengeli",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Hengeli Rasbora — Trigonostigma hengeli (Meinken, 1956). Sometimes sold as Glowlight Rasbora; this trade name is also used for Trigonopoma pauciperforatum, so verify the scientific identity.",
    adultSizeAndFootprint: "About 30 mm standard length. Seriously Fish recommends a base of at least 60 × 30 cm. TFA gives 2–2.8 cm total length and a 10 US gallon starting estimate.",
    originAndHabitat: "Greater Sunda Islands, including Sumatra and Borneo. Found in forest streams and peat-swamp waters with soft, tannin-stained water, leaf litter and shaded vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 23–28°C, pH 5.0–7.5 and GH 1–10 dGH. TFA gives 23–28°C and pH 5.0–6.8. Use stable warm, soft water; the narrower TFA pH is a practical preference, not a hard limit.",
    flowOxygenSubstrate: "Use a mature planted aquarium with soft substrate, driftwood, leaf litter, floating plants and subdued lighting. Gentle filtration is preferable to strong current.",
    socialBehaviour: "Peaceful shoaler. Keep at least 8, preferably 10 or more. It is small and shy; avoid boisterous fish and larger predators.",
    dietAndHealth: "Micropredator feeding on small insects, worms, crustaceans and zooplankton. Offer fine flakes/micro-pellets with small live/frozen foods such as Daphnia, Artemia and bloodworms.",
    lifespanGrowthSourcing: "TFA estimates 3–5 years. Wild-origin trade fish are reported; acclimatise carefully and quarantine new groups.",
    breeding: "Unlike most danios, Trigonostigma deposit adhesive eggs on the underside of broad leaves. Adults may eat eggs; provide broad-leaved plants and remove adults or protect eggs. Fry first-food details need further verification.",
    communitySuitability: { verdict: "Yes", reason: "Suitable with small, peaceful, warm-water fish that prefer soft conditions. Avoid fast, boisterous danios and larger fish that may eat it." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm captive-bred availability and detailed fry-rearing schedule.",
      "Keep the Glowlight Rasbora trade name distinct from Red-line Rasbora."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Hengeli Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/hengeli-rasbora/" },
      { label: "Seriously Fish — Trigonostigma hengeli", url: "https://www.seriouslyfish.com/species/trigonostigma-hengeli/" }
    ]
  },
  "boraras-naevus": {
    id: "boraras-naevus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Strawberry Rasbora — Boraras naevus (Conway & Kottelat, 2011). Also traded as Red Micros or Petch Noi; keep separate from other Boraras species.",
    adultSizeAndFootprint: "About 20 mm standard length. Seriously Fish recommends a base of at least 45 × 30 cm. TFA gives 1.5–2 cm total length and a 5 US gallon starting estimate; the footprint is the safer group-planning reference.",
    originAndHabitat: "Known from the lower Tapi drainage in Surat Thani province, southern Thailand. Inhabits shallow swamps and marshes with submerged vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C, pH 5.0–7.0 and GH 1–10 dGH. TFA gives 22–27°C and pH 5.5–7.0. The overlap is 22–27°C and pH 5.5–7.0.",
    flowOxygenSubstrate: "Use a mature, densely planted aquarium with soft substrate, floating plants, roots and gentle filtration. Avoid strong current and sudden changes in water chemistry.",
    socialBehaviour: "Tiny, peaceful shoaler. Keep 10 or more where possible. Males may establish temporary territories when spawning; provide dense plant cover.",
    dietAndHealth: "Micropredator. Use fine foods: powdered quality flakes, micro-pellets, infusoria-sized foods, Daphnia and baby Artemia. Feed small portions once or twice daily and ensure all fish can access food.",
    lifespanGrowthSourcing: "TFA estimates 3–4 years. Treat this as a guide; a species-specific lifespan study was not found.",
    breeding: "Egg-scattering species; adults may eat eggs. Dense moss and fine plants help protect eggs and fry. Exact incubation and first-food timing require further confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with very small, peaceful tankmates and stable mature water. Avoid larger or fast fish that outcompete or prey on it." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan and captive breeding details independently.",
      "No reliable KH/TDS target established.",
      "Confirm local availability of correctly identified B. naevus rather than other red micro-rasbora trade forms."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Strawberry Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/strawberry-rasbora/" },
      { label: "Seriously Fish — Boraras naevus", url: "https://www.seriouslyfish.com/species/boraras-naevus/" }
    ]
  },
  "boraras-urophthalmoides": {
    id: "boraras-urophthalmoides",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Exclamation Point Rasbora — Boraras urophthalmoides. A distinct tiny Boraras species; do not confuse it with Dwarf Rasbora (B. maculatus).",
    adultSizeAndFootprint: "About 16 mm standard length. Seriously Fish recommends a base of at least 45 × 30 cm despite its tiny size. TFA lists it in the comparison table at 1.3–1.6 cm, 5 US gallons and 10+ fish.",
    originAndHabitat: "Southeast Asian lowland freshwater habitats, including sluggish, vegetated pools and marshy waters. Exact locality records vary among references.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C and pH 6.0–7.0. Use stable, soft-to-moderate water; species-specific GH/KH/TDS consensus remains limited.",
    flowOxygenSubstrate: "A mature, densely planted aquarium with floating cover, roots and gentle filtration. Avoid strong current and biologically immature tanks; this miniature fish is sensitive to chemistry swings.",
    socialBehaviour: "Tiny, peaceful shoaler. Keep 10 or more. Dominant males may establish short-lived spawning territories; dense cover reduces stress.",
    dietAndHealth: "Micropredator requiring very small foods. Offer fine powdered foods and appropriately sized live/frozen microfoods such as infusoria, microworms, tiny Daphnia and newly hatched Artemia where accepted.",
    lifespanGrowthSourcing: "TFA's table gives typical captive size but no dependable lifespan for this entry. Do not apply the Dwarf Rasbora page's lifespan to B. urophthalmoides.",
    breeding: "Egg-scattering Boraras; adults may eat eggs. Use moss or a fine spawning substrate to protect eggs. Detailed incubation and fry schedule remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "Only with other tiny, peaceful fish in a mature, stable aquarium. Avoid larger species, strong feeders and predators." },
    southAfricaLegal: "",
    unresolved: [
      "TFA's table lists this species, but the nearby Dwarf Rasbora link opens the B. maculatus guide; do not copy that page's species-specific values.",
      "Confirm exact habitat range, hardness, lifespan and captive breeding from additional specialist sources."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Danios and Rasboras comparison", url: "https://tropicalfishandaquariums.com/danios-rasboras/" },
      { label: "Seriously Fish — Boraras urophthalmoides", url: "https://www.seriouslyfish.com/species/boraras-urophthalmoides" }
    ]
  },
  "microdevario-kubotai": {
    id: "microdevario-kubotai",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Kubotai Rasbora — Microdevario kubotai (Kottelat & Witte, 1999). Also sold as Neon Green Rasbora or Yellow Neon Rasbora; it is a danionid, not a true Rasbora.",
    adultSizeAndFootprint: "About 20 mm standard length. Seriously Fish recommends a base of at least 60 × 30 cm. TFA gives 1.5–2 cm total length and a 10 US gallon starting estimate.",
    originAndHabitat: "Peninsular Thailand and the Salween drainage in southern Myanmar. Occurs in flowing streams and forested waters with gravel, rocks and vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–27°C, pH 6.0–7.0 and GH 1–10 dGH. TFA gives 22–26°C and pH 6.5–7.5. Use the overlap of 22–26°C and pH 6.5–7.0, with stable water.",
    flowOxygenSubstrate: "Use a mature planted or stream-style aquarium with clean, oxygen-rich water, moderate current, smooth stones and open swimming room. Avoid biologically immature tanks and abrupt changes.",
    socialBehaviour: "Very peaceful shoaler. Keep at least 8–10; larger groups are more confident. Avoid boisterous fish and species that outcompete tiny fish at feeding time.",
    dietAndHealth: "Micro-predator taking small invertebrates and zooplankton. Offer fine prepared foods plus regular small live/frozen Daphnia and Artemia; feed small portions once or twice daily.",
    lifespanGrowthSourcing: "TFA estimates 3–4 years. Treat this as approximate; specialist evidence focuses more on water stability and group size than lifespan.",
    breeding: "Egg-scattering cyprinid; adults may eat eggs and fry. Specialist sources report incubation around 72 hours, with fry becoming free-swimming after several days; initial foods must be very fine.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with other small, peaceful fish that share its stable, soft-water needs. Avoid large or boisterous species." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "No reliable KH/TDS consensus established.",
      "Confirm local availability of correctly identified M. kubotai rather than similar green nano danionids."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Kubotai Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/kubotai-rasbora/" },
      { label: "Seriously Fish — Microdevario kubotai", url: "https://www.seriouslyfish.com/species/microdevario-kubotai" }
    ]
  },
  "trigonopoma-pauciperforatum": {
    id: "trigonopoma-pauciperforatum",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Red-line Rasbora — Trigonopoma pauciperforatum (Weber & de Beaufort, 1916). TFA also calls it Glowlight Rasbora; that trade name is also used for Trigonostigma hengeli, so use the scientific name to distinguish them.",
    adultSizeAndFootprint: "About 60 mm standard length. Seriously Fish recommends a base of at least 90 × 30 cm. TFA gives 5–6.5 cm total length and 20 US gallons as a starting estimate.",
    originAndHabitat: "Peninsular Malaysia, Singapore, Borneo and Sumatra. Associated with peat-swamp blackwater streams and rivers with tannin-stained, very soft water, leaf litter and subdued light.",
    waterAndStability: "Freshwater. Seriously Fish gives 21–26°C, pH 4.0–7.5 and GH 0–10 dGH. TFA gives 23–26°C and pH 5.5–6.8. The overlap is 23–26°C and pH 5.5–6.8.",
    flowOxygenSubstrate: "Use a mature, dimly lit, planted blackwater-style aquarium with soft sand, roots, branches, leaf litter and floating cover. Gentle filtration is preferable to strong flow.",
    socialBehaviour: "Peaceful shoaler. Keep at least 8–10. Avoid boisterous fish and large predators; it is small enough to be eaten by larger tankmates.",
    dietAndHealth: "Micropredator feeding on small insects, worms, crustaceans and zooplankton. Offer fine flakes/micro-pellets and small live/frozen Daphnia, Artemia and other microfoods.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years. Treat this as a guide rather than a confirmed maximum lifespan.",
    breeding: "Egg-scattering cyprinid; adults may consume eggs. Fine plants and moss help protect eggs and fry. Detailed spawning schedule remains species-specific and needs more corroboration.",
    communitySuitability: { verdict: "Yes", reason: "Suitable with small, peaceful, soft-water fish such as other calm rasboras. Avoid large or fast feeders that outcompete it." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm exact group minimum and fry-first-food schedule.",
      "Do not merge this fish with Trigonostigma hengeli based on the shared Glowlight Rasbora trade name."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Red Line Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/red-line-rasbora/" },
      { label: "Seriously Fish — Trigonopoma pauciperforatum", url: "https://www.seriouslyfish.com/species/trigonopoma-pauciperforatum" }
    ]
  },
  "rasbora-borapetensis": {
    id: "rasbora-borapetensis",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Red-tail Rasbora — Rasbora borapetensis Smith, 1934. Also sold as Black-line or Magnificent Rasbora; distinguish it from R. rubrodorsalis by the dorsal-fin colour pattern.",
    adultSizeAndFootprint: "About 50 mm standard length. Seriously Fish recommends a base of at least 60 × 38 cm. TFA gives 4.5–5.5 cm total length and a 20 US gallon starting estimate.",
    originAndHabitat: "Mekong, Chao Phraya and Mae Klong drainages, with a broad Southeast Asian range. Found in shallow margins of gently flowing or still waters, including ponds, canals and reservoirs.",
    waterAndStability: "Freshwater. Seriously Fish gives 22–26°C and GH 2–12 dGH; pH is not recorded there. TFA gives 22–26°C and pH 6.0–7.5. Use the TFA pH as a practical guide, not a specialist-confirmed limit.",
    flowOxygenSubstrate: "A planted aquarium with open swimming room, gentle-to-moderate movement and clean stable water. It does not require strong current.",
    socialBehaviour: "Peaceful, fast schooling fish. Keep at least 8. It may outcompete slower or shy fish at feeding time; avoid large predators and very small shrimp.",
    dietAndHealth: "Omnivorous. Offer a quality flake or small pellet staple with live/frozen Daphnia, Artemia and insect larvae. Feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years. The species is commercially bred and is common in trade.",
    breeding: "Egg-scattering cyprinid with no parental care expected. Adults may eat eggs; use fine plants or a spawning mesh if raising fry.",
    communitySuitability: { verdict: "Yes", reason: "A peaceful community shoaler for similarly sized fish with overlapping water requirements. Avoid large predators and tiny shrimp/fry." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm pH range from a second specialist source.",
      "Confirm lifespan and detailed fry-rearing schedule independently."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Red Tail Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/red-tail-rasbora/" },
      { label: "Seriously Fish — Rasbora borapetensis", url: "https://www.seriouslyfish.com/species/rasbora-borapetensis" }
    ]
  },
  "rasbora-einthovenii": {
    id: "rasbora-einthovenii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Brilliant Rasbora — Rasbora einthovenii (Bleeker, 1851). A larger, active rasbora; do not use nano-rasbora tank guidance.",
    adultSizeAndFootprint: "About 90 mm standard length. Seriously Fish recommends a base of at least 120 × 30 cm. TFA gives 6.5–7.5 cm total length and 29 US gallons as a starting estimate.",
    originAndHabitat: "Southern Thailand, Peninsular Malaysia, Singapore, Borneo and Sumatra. Found in streams and rivers, including forested and blackwater habitats.",
    waterAndStability: "Freshwater. Seriously Fish gives 22–26°C and GH 2–10 dGH; pH is not recorded. TFA gives 23–26°C and pH 5.5–6.8. Use the narrower TFA pH as a soft-water preference, not a confirmed hard limit.",
    flowOxygenSubstrate: "Provide a long, mature planted aquarium with open swimming space, a tight lid and stable water. It is an accomplished jumper; current can be moderate but water quality must remain high.",
    socialBehaviour: "Peaceful, active shoaler. Keep at least 8. Avoid small timid fish that may be intimidated by its size and activity.",
    dietAndHealth: "Omnivorous/micro-predatory. Use a quality staple with small live/frozen invertebrates and some vegetable matter. Feed measured portions and ensure all fish receive food.",
    lifespanGrowthSourcing: "TFA estimates 5–7 years. Treat this as approximate until independently corroborated.",
    breeding: "Egg-scattering cyprinid; adults may consume eggs. A reliable species-specific home breeding and fry protocol remains unconfirmed.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with peaceful, similarly sized fish in a long aquarium. Avoid tiny nano fish and very slow tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm pH and lifespan independently.",
      "Confirm detailed spawning and fry-care schedule."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Brilliant Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/brilliant-rasbora/" },
      { label: "Seriously Fish — Rasbora einthovenii", url: "https://www.seriouslyfish.com/species/rasbora-einthovenii/" }
    ]
  },
  "rasbora-trilineata": {
    id: "rasbora-trilineata",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Scissortail Rasbora — Rasbora trilineata Steindachner, 1870. Also called Three-lined Rasbora. Do not confuse with smaller scissortail trade forms.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 150 mm standard length and recommends a base of at least 120 × 45 cm. TFA gives 9–10 cm total length and 30 US gallons; retain the larger specialist adult footprint.",
    originAndHabitat: "Mainland and island Southeast Asia, including the Mekong and other lowland river systems. Found in flowing and still waters with open swimming areas.",
    waterAndStability: "Freshwater. Seriously Fish gives 22–25°C and GH 2–12 dGH; pH is not recorded. TFA gives 23–26°C and pH 6.0–7.5. Use 23–25°C as a practical overlap.",
    flowOxygenSubstrate: "Needs a long, mature aquarium with a large open swimming lane, good filtration, stable water and a very tight-fitting lid. It is a surface-oriented jumper.",
    socialBehaviour: "Peaceful, active schooling fish. Keep at least 6, preferably 8 or more. Its adult size and speed make it unsuitable for nano communities.",
    dietAndHealth: "Omnivorous. Offer quality flakes/pellets, small live/frozen foods and some vegetable matter. Feed measured portions once or twice daily and ensure slower fish can feed.",
    lifespanGrowthSourcing: "TFA estimates 5–6 years. The large adult standard length reported by Seriously Fish should guide tank planning rather than the smaller juvenile shop size.",
    breeding: "Egg-scattering cyprinid; adults may eat eggs. Use a separate spawning tank with mesh or fine plants. Detailed fry schedule needs further confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only for a long aquarium with robust, active tankmates of compatible size. Avoid nano fish, small shrimp and slow long-finned species." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm pH and lifespan from a second specialist source.",
      "Confirm exact group minimum and detailed breeding protocol."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Scissortail Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/scissortail-rasbora/" },
      { label: "Seriously Fish — Rasbora trilineata", url: "https://www.seriouslyfish.com/species/rasbora-trilineata" }
    ]
  },
  "rasbora-kalochroma": {
    id: "rasbora-kalochroma",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Clown Rasbora — Rasbora kalochroma (Bleeker, 1851). A larger peat-swamp rasbora with variable dark markings.",
    adultSizeAndFootprint: "About 100 mm standard length. Seriously Fish recommends a base of at least 120 × 45 cm. TFA gives 8–10 cm total length and 30 US gallons as a starting estimate.",
    originAndHabitat: "Peat-swamp blackwaters of Peninsular Malaysia, Borneo and Sumatra. The water is soft, acidic and tannin-stained, with leaf litter, roots and shaded vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 23–28°C and GH 2–10 dGH; pH is not recorded. TFA gives 25–28°C and pH 5.0–6.5. Use the warmer, acidic TFA range as a practical preference, while recognising the pH evidence is not independently confirmed.",
    flowOxygenSubstrate: "A mature, dimly lit blackwater-style aquarium with soft substrate, leaf litter, roots, branches and floating cover. Maintain very stable water; avoid immature tanks and strong current.",
    socialBehaviour: "Peaceful but large, active shoaler. Keep 8–10 or more in a long aquarium. It may eat very small fish and shrimplets; avoid boisterous companions.",
    dietAndHealth: "Omnivorous/micro-predatory, taking insects, worms, crustaceans and zooplankton. Offer quality prepared foods plus small live/frozen invertebrates. Feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "TFA estimates 5–6 years. Treat this as approximate pending independent confirmation.",
    breeding: "Egg-scattering cyprinid; adults may eat eggs. Species-specific spawning and fry schedules remain unresolved.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with peaceful, similarly sized soft-water fish in a large, mature aquarium. Avoid small nano fish and shrimp that may be eaten." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm pH and lifespan from additional specialist sources.",
      "Confirm breeding details and fry first foods.",
      "Use a tight lid; jumping risk should be checked in the final profile."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Clown Rasbora", url: "https://tropicalfishandaquariums.com/danios-rasboras/clown-rasbora/" },
      { label: "Seriously Fish — Rasbora kalochroma", url: "https://www.seriouslyfish.com/species/rasbora-kalochroma/" }
    ]
  },
  "pimephales-promelas": {
    id: "pimephales-promelas",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Rosy Red Minnow — Pimephales promelas Rafinesque, 1820. The rosy red fish is a pink-orange captive colour strain of the Fathead Minnow, not a separate species.",
    adultSizeAndFootprint: "FishBase reports up to about 10.1 cm total length. TFA gives 5–7.5 cm total length and a 20 US gallon starting tank; plan for a long, cool-water aquarium rather than a small tropical tank.",
    originAndHabitat: "Native to much of North America, from Canada through the central United States into parts of Mexico. Adults occupy muddy pools, headwater creeks, small rivers, ponds and lakes.",
    waterAndStability: "Freshwater, temperate/subtropical. TFA gives 16–24°C and pH 7.0–8.0. FishBase records a broad environmental tolerance, but do not use its extreme range as a long-term aquarium target.",
    flowOxygenSubstrate: "A cool-water aquarium or outdoor pond with open swimming space, stable filtration and moderate movement. It tolerates lower oxygen better than many aquarium fish, but clean water remains important.",
    socialBehaviour: "Keep a group of at least 6, preferably 10 or more. During breeding, males defend nesting territories and guard eggs; provide visual breaks and more than one suitable nesting surface.",
    dietAndHealth: "Omnivorous, taking algae, detritus, small invertebrates and prepared foods. Offer quality small pellets/flakes plus suitable frozen/live foods; feed measured portions and remove leftovers.",
    lifespanGrowthSourcing: "FishBase reports a maximum age of about 5 years. TFA estimates 2–3 years for the rosy red colour strain; lifespan differences may reflect husbandry and strain, so retain this discrepancy for review.",
    breeding: "Males clean and defend a nesting surface, then guard eggs. Provide flat stones, tiles or similar surfaces. Fry require appropriately fine first foods; detailed aquarium rearing timing needs further corroboration.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable for cool-water communities with similarly sized temperate fish. Do not keep permanently in warm tropical tanks or with large predators." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the best long-term temperature and adult-size range for captive rosy red strains.",
      "Resolve the TFA 2–3 year lifespan estimate against FishBase's 5-year maximum age.",
      "Confirm the detailed fry-first-food schedule."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Rosy Red Minnow", url: "https://tropicalfishandaquariums.com/danios-rasboras/rosy-red-minnow/" },
      { label: "FishBase — Pimephales promelas", url: "https://www.fishbase.org/summary/4785" }
    ]
  }
};
