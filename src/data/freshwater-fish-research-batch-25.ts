import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 25 — TF&A rainbowfish and blue-eye comparison.
 * Species with prior conservation holdouts or unresolved trade identity are not included.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_25: Record<string, FishResearchProfile> = {
  "pseudomugil-furcatus": {
    id: "pseudomugil-furcatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Forktail Blue-eye — Pseudomugil furcatus (Nichols, 1955). Also called Forktail Rainbowfish. Keep distinct from other Pseudomugil blue-eyes.",
    adultSizeAndFootprint: "About 50 mm standard length in males and 40 mm in females. Seriously Fish recommends a base of at least 60 × 30 cm; TFA gives 4–5.5 cm total length and 20 US gallons as a starting estimate.",
    originAndHabitat: "Endemic to lowland eastern Papua New Guinea between Dyke Ackland Bay and Collingwood Bay. Inhabits clear, heavily vegetated rainforest streams with slow-to-moderate current.",
    waterAndStability: "Freshwater. Seriously Fish gives 24–28°C, pH 7.0–8.0 and hardness around 90–180 ppm. FishBase records pH 6.0–8.0 and GH 5–12 dGH; TFA gives 24–27°C and pH 7.0–8.0. Use 24–27°C and pH 7.0–8.0 as the practical overlap.",
    flowOxygenSubstrate: "A mature, densely planted aquarium with open swimming room, floating cover, gentle-to-moderate current and high oxygen. Fit a tight lid; blue-eyes jump readily.",
    socialBehaviour: "Peaceful shoaler. Keep at least 8, ideally a larger group with about two females per male. Males display and chase during courtship; provide plants and visual breaks.",
    dietAndHealth: "Small omnivore. Offer fine flakes or micro-pellets plus small live/frozen foods such as baby brine shrimp, Daphnia and tiny insect larvae. Feed small portions once or twice daily; ensure shy fish can feed.",
    lifespanGrowthSourcing: "FishBase lists the species as Data Deficient; this is uncertainty about its wild status, not proof of a stable population. Seriously Fish reports aquarium stock is commercially bred and wild fish are not normally seen in trade.",
    breeding: "Egg-layer that attaches small eggs to fine plants or spawning mops over repeated daily spawns. Adults may eat eggs and fry. Eggs hatch after several days; fry initially need infusoria-sized foods before baby brine shrimp.",
    communitySuitability: { verdict: "Yes", reason: "Suitable with small, peaceful fish that share its warm, clean water needs. Avoid boisterous midwater fish that outcompete it and fin-nippers that damage the male fins." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm exact incubation time and fry-first-food schedule for captive strains.",
      "FishBase reports Data Deficient; do not convert that to an assumed conservation category."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Rainbowfish and Blue-eyes", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "Seriously Fish — Pseudomugil furcatus", url: "https://www.seriouslyfish.com/species/pseudomugil-furcatus" },
      { label: "FishBase — Pseudomugil furcatus", url: "https://www.fishbase.org/summary/SpeciesSummary.php?id=10530" }
    ]
  },
  "melanotaenia-kamaka": {
    id: "melanotaenia-kamaka",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Kamaka Rainbowfish — Melanotaenia kamaka Allen & Renyaan, 1996. A distinct small rainbowfish from Lake Kamaka; do not merge with other blue or dwarf rainbowfish.",
    adultSizeAndFootprint: "FishBase reports about 60.5 mm standard length. TFA gives 6–7 cm total length and 30 US gallons as a starting size. Use a long base of at least 90 × 30 cm for a group.",
    originAndHabitat: "Restricted to Lake Kamaka in western New Guinea (Papua, Indonesia). FishBase records shallow freshwater habitat at approximately 0–2 m depth.",
    waterAndStability: "Freshwater. TFA gives 25–28°C and pH 7.2–8.0. FishBase confirms freshwater but provides limited species-specific chemistry; treat the TFA range as provisional and keep the water stable, moderately hard and alkaline.",
    flowOxygenSubstrate: "Use a mature, planted lake-style aquarium with open midwater swimming space, gentle-to-moderate circulation and high oxygen. Avoid sudden chemistry changes.",
    socialBehaviour: "Peaceful schooling rainbowfish. Keep at least 6, preferably 8 or more, with a female-biased group. Do not assume a tiny tank is adequate simply because the species is small.",
    dietAndHealth: "Omnivorous. Offer quality flakes or small pellets with small live/frozen invertebrates and some vegetable/algal foods. Feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern but records a highly restricted lake distribution and only potential aquarium use. Local trade availability and captive-bred supply are not confirmed.",
    breeding: "Rainbowfish are continuous egg scatterers. Eggs attach to fine plants or spawning mops; adults provide no parental care and may eat eggs or fry. Species-specific incubation timing needs confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with peaceful, similarly sized fish that share warm, moderately hard, alkaline water. Avoid large predators and boisterous tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm that locally traded Kamaka Rainbowfish are correctly identified and not another Melanotaenia species.",
      "Confirm GH/KH/TDS and detailed captive breeding data.",
      "Confirm long-term aquarium footprint from an additional specialist source."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Kamaka Rainbowfish", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "FishBase — Melanotaenia kamaka", url: "https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Melanotaenia&SpeciesName=kamaka&print=&sps=" }
    ]
  },
  "melanotaenia-fluviatilis": {
    id: "melanotaenia-fluviatilis",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Australian Rainbowfish — Melanotaenia fluviatilis (Castelnau, 1878). Also called Murray River or Crimson-spotted Rainbowfish. Keep distinct from M. duboulayi, which was once grouped with it.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 100 mm standard length and recommends a base of at least 90 × 30 cm. TFA gives 7.5–9 cm total length and 30 US gallons as a starting estimate.",
    originAndHabitat: "Endemic to Queensland and New South Wales, Australia. Inhabits slow-moving river sections, backwaters, ponds, drains, lakes and reservoirs with clear water and dense aquatic vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–25°C, pH 6.5–8.0 and GH 8–20 dGH. TFA gives 21–25°C and pH 7.0–8.0. The overlap is 21–25°C and pH 7.0–8.0.",
    flowOxygenSubstrate: "Use a long planted aquarium with open swimming room, good filtration and clean, well-oxygenated water. Moderate flow is sufficient; it naturally occupies slower water than some other rainbowfish.",
    socialBehaviour: "Peaceful, active shoaler. Keep 6–8 or more. It can be skittish and may outcompete small, slow fish at feeding time.",
    dietAndHealth: "Omnivorous. Offer a quality flake or pellet staple plus live/frozen foods such as Daphnia, Artemia and bloodworms several times weekly. Feed small portions once or twice daily.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern. It is the southernmost-ranging rainbowfish and tolerates seasonal cooling; prolonged cold can reduce activity and colour, and extreme low temperatures should not be forced in aquaria.",
    breeding: "Continuous egg-scattering spawner. Eggs attach to fine plants or mops by threads; adults provide no care. Seriously Fish reports hatching in about 6–10 days, with fry initially needing infusoria-sized foods.",
    communitySuitability: { verdict: "Yes", reason: "Suitable with peaceful, similarly sized fish that tolerate its cooler, moderately hard water. Avoid large predators and tiny fish that may be outcompeted." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently.",
      "Confirm local captive-bred sourcing and whether specimens are confused with M. duboulayi.",
      "Do not apply the extreme winter tolerance range as a normal aquarium target."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Australian Rainbowfish", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "Seriously Fish — Melanotaenia fluviatilis", url: "https://www.seriouslyfish.com/species/melanotaenia-fluviatilis" },
      { label: "FishBase — Melanotaenia fluviatilis", url: "https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Melanotaenia&SpeciesName=fluviatilis&pda=1&sps=" }
    ]
  },
  "melanotaenia-splendida": {
    id: "melanotaenia-splendida",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Emerald Rainbowfish — Melanotaenia splendida (Peters, 1866), also called Eastern Rainbowfish. Seriously Fish treats the former M. splendida inornata as part of this species; do not create a separate Checkered Rainbowfish species entry from that old subspecies name.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 150 mm standard length and recommends a base of at least 120 × 30 cm. TFA gives 7.5–10 cm total length and 30 US gallons. Use the larger specialist adult size when planning.",
    originAndHabitat: "Widespread in Australia, across streams, lagoons, swamps and rivers. Habitats vary seasonally in temperature and water level, with submerged vegetation, logs and debris providing cover.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–30°C, pH 5.0–8.0 and GH 5–20 dGH. TFA gives 22–27°C and pH 7.0–8.0. A practical overlap is 22–27°C and pH 7.0–8.0; stable chemistry is more important than a narrow target.",
    flowOxygenSubstrate: "Use a long, mature planted aquarium with dense cover along the back and sides, open swimming space, gentle-to-moderate current and good oxygenation. Fit a tight lid.",
    socialBehaviour: "Peaceful, active shoaler. Keep 6–8 or more. Adults are larger and faster than many shop juveniles; avoid mixing incompatible locality forms or close relatives that may hybridise.",
    dietAndHealth: "Omnivorous. Offer quality flakes or pellets with regular live/frozen foods and some vegetable/algal content. Feed measured portions once or twice daily; surface and midwater foods are preferred.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern. Juveniles may remain drab for many months; full colour can take more than a year. TFA's smaller adult estimate is lower than the specialist maximum standard length.",
    breeding: "Continuous egg scatterer. Sticky eggs attach to fine plants or spawning mops over repeated daily spawns. Adults provide no care and may eat eggs or fry; eggs hatch in about 7–12 days and fry initially need infusoria-sized foods.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with peaceful, similarly sized fish in a long aquarium. Large adults may eat small fish or shrimplets and can outcompete slow tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the best adult size range for aquarium-bred populations.",
      "Confirm exact locality identity where fish are sold with regional labels.",
      "Do not split former subspecies or colour/locality forms into duplicate species records."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Emerald Rainbowfish", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "Seriously Fish — Melanotaenia splendida", url: "https://www.seriouslyfish.com/species/melanotaenia-splendida/" },
      { label: "FishBase — Melanotaenia splendida", url: "https://www.fishbase.org/summary/Melanotaenia_splendida.html" }
    ]
  },
  "melanotaenia-trifasciata": {
    id: "melanotaenia-trifasciata",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Banded Rainbowfish — Melanotaenia trifasciata (Rendahl, 1922). Locality forms vary greatly in colour and pattern; keep locality identities distinct where known and do not mix forms intended for breeding.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 150 mm standard length and recommends a base of at least 120 × 30 cm. TFA gives 9–11.5 cm total length and 40 US gallons; use the larger specialist adult size.",
    originAndHabitat: "Northern Australia, including Queensland and the Northern Territory. Found in creeks, streams, tributaries, swamps, lagoons and waterholes over rock, gravel, vegetation and submerged logs.",
    waterAndStability: "Freshwater. Seriously Fish gives 24–33°C, pH 6.5–8.0 and GH 8–20 dGH. TFA gives 24–28°C and pH 6.5–7.5. Use 24–28°C and pH 6.5–8.0 as the practical range; the upper temperature figure reflects natural seasonal extremes, not a constant target.",
    flowOxygenSubstrate: "A long planted aquarium with open swimming space, good oxygenation and gentle-to-moderate flow. Provide cover around the edges and a tight lid.",
    socialBehaviour: "Peaceful but very active and skittish. Keep 6–8 or more. Locality forms can hybridise, and several forms may represent a species complex; do not mix distinct locality lines when breeding.",
    dietAndHealth: "Unfussy omnivore. Offer quality prepared foods plus regular live/frozen foods for colour and condition. Feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "FishBase lists the species as Least Concern. Seriously Fish notes that locality forms vary and some may represent more than one species; adult fish may take over a year to develop full colour.",
    breeding: "Continuous egg-scattering spawner. Sticky eggs attach to fine plants or spawning mops. Eggs hatch in about 7–12 days; fry initially need infusoria-sized foods before baby brine shrimp.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with peaceful, similarly sized active fish in a long aquarium. Avoid tiny fish and slow tankmates that may be overwhelmed by its speed and adult size." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm locality form identity and whether some trade populations represent undescribed species.",
      "Confirm lifespan and captive breeding details independently.",
      "Do not mix different locality lines where breeding purity matters."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Banded Rainbowfish", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "Seriously Fish — Melanotaenia trifasciata", url: "https://www.seriouslyfish.com/species/melanotaenia-trifasciata" },
      { label: "FishBase — Melanotaenia trifasciata", url: "https://www.fishbase.org/summary/22717" }
    ]
  },
  "melanotaenia-parkinsoni": {
    id: "melanotaenia-parkinsoni",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Parkinsoni Rainbowfish — Melanotaenia parkinsoni Allen, 1980. Also called Parkinson's Rainbowfish.",
    adultSizeAndFootprint: "FishBase reports up to about 110 mm standard length (females around 90 mm). TFA gives 10–11.5 cm total length and 55 US gallons as a starting size. Plan for a long base of at least 120 × 45 cm for a group.",
    originAndHabitat: "Papua New Guinea, between the Kemp Welsh River and Milne Bay. Inhabits lowland rainforest streams.",
    waterAndStability: "Freshwater. FishBase gives pH 7.5–7.8 and GH around 8 dGH. TFA gives 24–28°C and pH 7.0–8.0. Use approximately 25–28°C, pH 7.5–7.8 and GH around 8 dGH as a cautious working range.",
    flowOxygenSubstrate: "Use a long, mature, well-filtered planted aquarium with open swimming room, high oxygen and moderate flow. Provide a tight-fitting lid.",
    socialBehaviour: "Peaceful, active shoaler. Keep 6–8 or more, ideally with more females than males. Adult males display vigorously; provide space and avoid timid tankmates.",
    dietAndHealth: "Omnivorous. Offer a quality flake or pellet staple with regular live/frozen foods such as Daphnia, Artemia and bloodworms. Feed small measured portions once or twice daily.",
    lifespanGrowthSourcing: "FishBase lists the species as Near Threatened and records a restricted distribution. Keep this conservation context visible in the profile and favour well-documented captive-bred stock; local availability is not confirmed.",
    breeding: "Continuous egg scatterer. Eggs attach to fine plants or spawning mops and receive no parental care. Protect eggs and fry; fine first foods are required.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only in a long aquarium with a proper group and peaceful, active tankmates of similar size. Avoid tiny fish and slow long-finned species." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm detailed adult size and minimum footprint from another specialist source.",
      "Confirm local captive-bred sourcing and detailed fry-rearing schedule.",
      "Conservation status is Near Threatened; do not describe the species as common or abundant in the wild."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Parkinsoni Rainbowfish", url: "https://tropicalfishandaquariums.com/rainbowfish/" },
      { label: "FishBase — Melanotaenia parkinsoni", url: "https://www.fishbase.se/summary/Melanotaenia_parkinsoni.html" }
    ]
  }
};
