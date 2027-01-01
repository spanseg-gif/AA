import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 26 — TF&A killifish, lampeye and medaka comparison.
 * Previously held-out conservation-sensitive species are not promoted here.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_26: Record<string, FishResearchProfile> = {
  "oryzias-latipes": {
    id: "oryzias-latipes",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Medaka (Japanese Ricefish) — Oryzias latipes (Temminck & Schlegel, 1846). It is a ricefish in Adrianichthyidae, not a true killifish; keep it in a separate Ricefish category.",
    adultSizeAndFootprint: "About 3–4 cm total length. TFA recommends 10 US gallons as a starting size and 20 gallons as a more comfortable group aquarium. Use a long, covered aquarium with a 60 × 30 cm base where possible.",
    originAndHabitat: "Japan, including Honshu, Shikoku, Kyushu and the Ryukyu Islands. Adults occur in ponds, marshes, rice paddies and slow-moving lowland streams; some populations tolerate low salinity and coastal pools.",
    waterAndStability: "Freshwater as the primary catalogue category. TFA gives 18–26°C, pH 6.5–8.0 and GH 5–15 dGH. FishBase records broad salinity tolerance, but do not place the species in Brackish Water solely because it can tolerate some salt.",
    flowOxygenSubstrate: "Use a planted, well-filtered aquarium with floating vegetation, open surface access and gentle flow. It is an active surface feeder and a jumper; fit a secure lid.",
    socialBehaviour: "Peaceful shoaler. Keep at least 6, preferably 10 or more. A group with both sexes displays more natural schooling and courtship behaviour.",
    dietAndHealth: "Omnivorous surface feeder. Offer floating micro-pellets or crushed flakes as the staple, with baby brine shrimp, Daphnia and small insect foods several times weekly. Feed small portions once or twice daily.",
    lifespanGrowthSourcing: "TFA estimates 2–4 years, sometimes up to 5. FishBase lists the species as Least Concern. Fluorescent ornamental strains are forms of O. latipes, not separate species entries.",
    breeding: "The female carries a clutch of eggs briefly beneath the abdomen before attaching them to fine plants or spawning mops. Adults may eat eggs and fry; provide fine plants and remove eggs or adults if raising fry.",
    communitySuitability: { verdict: "Yes", reason: "Suitable with peaceful cool-to-temperate fish such as White Cloud Mountain Minnows and compatible small invertebrates. Avoid large predators and fin-nippers." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm local availability of correctly identified O. latipes and distinguish it from other Oryzias ricefish.",
      "Confirm the best long-term temperature range for indoor aquarium strains.",
      "No need to create a separate catalogue entry for fluorescent O. latipes strains."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Medaka", url: "https://tropicalfishandaquariums.com/killifish/medaka/" },
      { label: "FishBase — Oryzias latipes", url: "https://www.fishbase.org/summary/4669" }
    ]
  },
  "aphyosemion-australe": {
    id: "aphyosemion-australe",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Lyretail Killifish — Aphyosemion australe (Rachow, 1921). Also called Lyretail Panchax. Chocolate and Gold are colour morphs of the same species.",
    adultSizeAndFootprint: "About 6 cm total length. FishBase recommends an aquarium at least 60 cm long; TFA gives 10 US gallons as a starting size and 20 gallons as a more comfortable setup.",
    originAndHabitat: "Coastal plain of Gabon, Republic of the Congo, Cameroon and nearby parts of western Central Africa. Found in forest streams, pools and swampy margins with leaf litter and vegetation.",
    waterAndStability: "Freshwater. TFA gives 21–24°C, pH 5.5–7.0 and GH 2–8 dGH. FishBase gives pH 6–7 and GH 5–12 dGH. The overlap is 21–24°C, pH 6–7 and GH 5–8 dGH.",
    flowOxygenSubstrate: "Use a mature, planted aquarium with floating cover, leaf litter, gentle filtration and low-to-moderate flow. A tight lid is essential because killifish jump.",
    socialBehaviour: "Peaceful with other species, but males spar and may harass females. Keep a trio (one male with two or three females) or a larger group with visual barriers and dense cover.",
    dietAndHealth: "Carnivore/micro-predator. Offer small live or frozen foods such as baby brine shrimp, Daphnia, cyclops, bloodworms and insect larvae. Use small floating foods and ensure females receive food.",
    lifespanGrowthSourcing: "TFA estimates 2–3 years, sometimes up to 4. FishBase lists the species as Least Concern. Chocolate and Gold strains should remain one species record.",
    breeding: "Non-annual plant/mop spawner. Eggs are attached to fine plants or spawning mops and develop in water; adults may eat eggs. Remove eggs or provide dense spawning material. Fry need infusoria-sized foods initially.",
    communitySuitability: { verdict: "Conditional", reason: "Best in a species-focused or calm soft-water community with small peaceful fish. Avoid aggressive fin-nippers and large predators; males can spar with one another." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan and detailed incubation timing independently.",
      "Confirm whether local stock is the Chocolate or Gold morph; do not create separate species records.",
      "No reliable TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Lyretail Killifish", url: "https://tropicalfishandaquariums.com/killifish/lyretail-killifish/" },
      { label: "FishBase — Aphyosemion australe", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Aphyosemion&SpeciesName=australe&pda=1&sps=" }
    ]
  },
  "procatopus-similis": {
    id: "procatopus-similis",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Variable Lampeye (Lamp-eye Killifish) — Procatopus similis Ahl, 1927. It is a lampeye in Procatopodidae, not a Nothobranchius or Fundulopanchax killifish.",
    adultSizeAndFootprint: "Up to about 6 cm total length according to FishBase. TFA gives 4–6 cm and recommends a 20 US gallon aquarium for a group; plan for a long base of about 75 × 30 cm.",
    originAndHabitat: "Coastal plain rainforests and secondary forests of southern Nigeria and western/eastern Cameroon. Found in small rivers and brooks, especially flowing sections over sedimentary substrates.",
    waterAndStability: "Freshwater. FishBase gives pH 6.0–8.0 and GH 5–12 dGH. TFA gives 22–26°C, pH 6.0–8.0 and GH 5–12 dGH. Keep clean, well-oxygenated and stable water.",
    flowOxygenSubstrate: "Use a mature, planted stream-style aquarium with high oxygen, gentle-to-moderate current, open swimming room and floating cover. Fit a secure lid.",
    socialBehaviour: "Peaceful shoaler; keep at least 6, preferably 8 or more. It can be shy and is easily outcompeted by boisterous tankmates.",
    dietAndHealth: "Small omnivore/insectivore. Offer fine flakes or micro-pellets plus small live/frozen foods such as Daphnia, Artemia and insect larvae. Feed small portions once or twice daily.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern but notes it can be difficult to maintain in aquaria. Treat it as a specialist species rather than a beginner lampeye.",
    breeding: "Non-annual egg-layer; likely attaches eggs among fine vegetation. Species-specific incubation and fry-rearing details were not confirmed in the sources reviewed.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with peaceful, similarly sized fish in a clean, oxygen-rich aquarium. Avoid aggressive fish and fast feeders that may outcompete it." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm exact spawning method and fry first-food schedule.",
      "Confirm captive breeding availability and lifespan.",
      "FishBase describes aquarium maintenance as difficult; do not label it beginner-easy."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Lamp-eye Killifish", url: "https://tropicalfishandaquariums.com/killifish/lamp-eye-killifish/" },
      { label: "FishBase — Procatopus similis", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Procatopus&SpeciesName=similis&print=&sps=" }
    ]
  },
  "nothobranchius-furzeri": {
    id: "nothobranchius-furzeri",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Turquoise Killifish — Nothobranchius furzeri Jubb, 1971. An annual killifish; do not treat its breeding cycle as a normal plant-spawning aquarium fish.",
    adultSizeAndFootprint: "Up to about 6.5 cm total length. TFA recommends 10 US gallons as a starting tank and 20 gallons as more comfortable. Use a covered, shallow-to-moderate depth aquarium with a 60 × 30 cm base for a small breeding group.",
    originAndHabitat: "Seasonal savanna pools in southeastern Zimbabwe and nearby southern Mozambique. Temporary pools dry seasonally; the species survives the dry period as dormant eggs in the substrate.",
    waterAndStability: "Freshwater. TFA gives 22–26°C, pH 6.5–7.5 and GH 5–12 dGH. FishBase gives pH 6.5–7.0 and GH 4–15 dGH. The overlap is 22–26°C, pH 6.5–7.0 and GH 5–12 dGH.",
    flowOxygenSubstrate: "Use gentle filtration, clean stable water, floating plants and a spawning container with suitable peat/fibre. Avoid strong flow and ensure the aquarium is securely covered.",
    socialBehaviour: "Males spar; keep one male with two or three females, or a larger group only with enough space and visual barriers. Do not mix Nothobranchius species or collection populations.",
    dietAndHealth: "Carnivore. Offer live/frozen bloodworms, brine shrimp, Daphnia, mosquito larvae and small crustaceans. TFA recommends a daily live/frozen staple; use measured portions and remove leftovers.",
    lifespanGrowthSourcing: "An annual species with a very short natural life cycle. TFA estimates 0.5–1 year; FishBase reports less than 12 weeks in captivity in one source. This large discrepancy must remain visible; do not promise a one-year lifespan.",
    breeding: "Bottom/peat spawner. Eggs are collected from the spawning medium and stored in appropriately damp peat for a species-specific incubation period before wetting to hatch. FishBase reports about 5–7 months; do not substitute the plant-spawner method.",
    communitySuitability: { verdict: "Conditional", reason: "Best kept in a species-focused setup. It is a short-lived specialist with a peat-egg routine; avoid mixing with other Nothobranchius or fish that outcompete it for live foods." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve the lifespan discrepancy between TFA and FishBase.",
      "Confirm the correct peat moisture and incubation schedule for the exact population/strain.",
      "Confirm whether local aquarium stock is captive-bred and correctly identified."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Turquoise Killifish", url: "https://tropicalfishandaquariums.com/killifish/turquoise-killifish/" },
      { label: "Tropical Fish & Aquariums — Nothobranchius annual killifish", url: "https://tropicalfishandaquariums.com/killifish/nothobranchius/" },
      { label: "FishBase — Nothobranchius furzeri", url: "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=716&genusname=Nothobranchius&speciesname=furzeri" }
    ]
  },
  "nothobranchius-rachovii": {
    id: "nothobranchius-rachovii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Bluefin Notho — Nothobranchius rachovii (Ahl, 1926). An annual killifish with multiple collection populations; retain collection codes and populations separately.",
    adultSizeAndFootprint: "About 5–6 cm total length. TFA's Nothobranchius guide gives 10 US gallons as a starting size and 20 gallons as more comfortable. Use a covered 60 × 30 cm base for a small group.",
    originAndHabitat: "Lower Pungwe and lower Zambezi floodplains in Mozambique, occupying temporary pools and water-filled depressions that dry during the dry season.",
    waterAndStability: "Freshwater. TFA's genus guide gives 22–25°C, pH 6.5–7.5 and GH 5–12 dGH. FishBase confirms freshwater temporary-pool habitat; maintain stable, clean water and avoid overheating.",
    flowOxygenSubstrate: "Use gentle filtration, floating plants and a spawning container with suitable peat/fibre. Keep a secure lid and stable water; do not use strong current.",
    socialBehaviour: "Males spar. Keep one male with two or three females, or a carefully managed group with visual barriers. Keep collection populations pure and do not mix Nothobranchius species.",
    dietAndHealth: "Carnivore. Offer live/frozen bloodworms, brine shrimp, Daphnia, mosquito larvae and other small invertebrates. Feed small measured portions once or twice daily and remove leftovers.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern but says it is very difficult to maintain in aquaria. TFA's genus guide gives 1–1.5 years as a broad annual-killifish lifespan estimate; do not assume this applies to every population.",
    breeding: "Bottom/peat spawner. Eggs are collected from the substrate and stored in damp peat through a dry incubation phase before wetting to hatch. FishBase records an incubation period of roughly 5–7 months; verify the exact population schedule.",
    communitySuitability: { verdict: "Conditional", reason: "A specialist species best kept in a species-focused setup. It needs live/frozen foods and a managed egg-storage routine; avoid mixing with other Nothobranchius." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm population-specific egg incubation period and peat moisture.",
      "Confirm lifespan and best long-term water parameters independently.",
      "FishBase describes aquarium maintenance as very difficult; do not label it beginner-friendly."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Nothobranchius annual killifish", url: "https://tropicalfishandaquariums.com/killifish/nothobranchius/" },
      { label: "FishBase — Nothobranchius rachovii", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=508&genusname=Nothobranchius&speciesname=rachovii" }
    ]
  }
};
