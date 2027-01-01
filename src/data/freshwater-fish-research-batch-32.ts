import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 32 — missing Apistogramma species identified
 * through the TF&A dwarf-cichlid and Apistogramma guides.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_32: Record<string, FishResearchProfile> = {
  "apistogramma-borellii": {
    id: "apistogramma-borellii", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Borelli's Apisto / Yellow Dwarf Cichlid — Apistogramma borellii (Regan, 1906). Older combinations include Heterogramma borellii and related historical names. Distinct from other yellow Apistogramma species; retain A-number/locality data where known.",
    adultSizeAndFootprint: "Males reach about 6.5 cm standard length and females about 5 cm standard length. Seriously Fish recommends a 45 × 30 cm base for a pair; a group needs a larger footprint. TF&A lists a pair from a 20 US gal long aquarium.",
    originAndHabitat: "Southern Brazil, Paraguay, northern Argentina and Uruguay in the Paraguay, lower Paraná and Uruguay systems. Occurs in creeks and tributaries with leaf litter, roots and low current.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–26°C, pH 5.0–8.0 and GH 1–15 dGH; TF&A gives a cooler 20–25°C range. Use 20–25°C as the preferred target, with pH matched to stock origin and stable hardness.",
    flowOxygenSubstrate: "Use fine sand, roots, branches, caves, leaf litter and subdued lighting. Gentle filtration is preferred; avoid strong current and very large abrupt water changes.",
    socialBehaviour: "Generally peaceful for a dwarf cichlid. A compatible pair is a good starting arrangement; males may defend a small territory and females guard fry. Captive-bred fish are preferred for community aquariums; wild fish may be more locality-sensitive.",
    dietAndHealth: "Micropredator taking small invertebrates. Feed small sinking pellets or granules plus live/frozen Daphnia, Artemia and bloodworms. Offer 2–3 small meals daily, ensure subordinate fish get food, and remove leftovers from leaf litter.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate; species-specific lifespan remains unconfirmed. Cooler conditions distinguish this species from many warmer Apistogramma.",
    breeding: "Cave spawner. The female lays eggs on the cave ceiling or wall and guards eggs and fry; the male may defend the outer territory. Generic Apistogramma timing is about 48–72 hours to hatch and 5–7 days to free swimming, but species-specific timings need confirmation.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a calm soft-to-neutral-water community with small mid-water fish. Avoid fin-nippers, large cichlids and tankmates that outcompete it for food." },
    southAfricaLegal: "",
    unresolved: ["Confirm species-specific lifespan and breeding timeline.", "Wild locality populations may have different water requirements; record locality when known."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma borellii", url: "https://www.seriouslyfish.com/species/apistogramma-borellii" }
    ]
  },
  "apistogramma-macmasteri": {
    id: "apistogramma-macmasteri", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Macmaster's Dwarf Cichlid — Apistogramma macmasteri (Kullander, 1979). DATZ code A120; the ornamental red form is often coded A121 and a similar population A122. These are not separate species entries without evidence.",
    adultSizeAndFootprint: "Males reach about 5.5 cm standard length and females about 4 cm. Seriously Fish recommends a 45 × 30 cm base for a pair; a harem or community needs a larger floor area. TF&A lists the genus-level 20 US gal pair minimum.",
    originAndHabitat: "Known from the Río Guaytiquía and Río Metica basins in the upper Río Meta system, Colombia. Occupies small streams and tributaries with wood, leaf litter and shaded cover.",
    waterAndStability: "Freshwater. Seriously Fish gives 24–28°C, pH 5.5–7.0 and GH 0–5 dGH; TF&A's genus range is 24–28°C and pH 5.5–7.0. Keep very soft water and avoid sudden swings.",
    flowOxygenSubstrate: "Use fine sand, driftwood, roots, leaf litter, small caves and subdued lighting. Gentle filtration and stable, clean water are essential.",
    socialBehaviour: "Territorial, particularly between males and around caves. A pair or one male with two or three females can work in a sufficiently long tank with several caves and visual barriers. Captive-bred stock is preferable for a community.",
    dietAndHealth: "Micropredator. Offer small sinking pellets or granules and varied live/frozen foods such as Artemia, Daphnia and bloodworms. Feed 2–3 small meals daily and ensure females/subordinate fish are not excluded.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate; species-specific lifespan remains to be confirmed. A121 red form is a trade line, not a separate species.",
    breeding: "Cave/substrate spawner. The female lays eggs in a crevice or cave and provides post-spawning care; the male may need removal in a small aquarium if the female becomes highly aggressive.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with small, calm fish using upper and middle water in a mature soft-water aquarium. Avoid other territorial bottom dwellers, fin-nippers and large fish." },
    southAfricaLegal: "",
    unresolved: ["Confirm adult lifespan and exact captive breeding timeline.", "Retain A-number and locality information where supplier stock is labelled."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma macmasteri", url: "https://www.seriouslyfish.com/species/apistogramma-macmasteri" }
    ]
  },
  "apistogramma-hongsloi": {
    id: "apistogramma-hongsloi", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Hongslo's Dwarf Cichlid — Apistogramma hongsloi (Kullander, 1979). DATZ code A110. Similar-looking populations are referred to as A111–A115 depending on locality; do not merge them automatically without taxonomic evidence.",
    adultSizeAndFootprint: "Males reach about 5.5–6 cm standard length and females about 4–4.5 cm. Seriously Fish recommends a 45 × 30 cm base for a pair; a group needs more floor space.",
    originAndHabitat: "Río Vichada and middle Río Meta basins in Colombia and the middle Orinoco in Venezuela. Found in small tributaries and still waters.",
    waterAndStability: "Freshwater. Seriously Fish gives 23–29°C, pH 5.5–7.0 and GH 1–15 dGH. TF&A's genus range is 24–28°C and pH 5.5–7.0. Use 24–28°C and pH 5.5–7.0 as a practical overlap.",
    flowOxygenSubstrate: "Use fine sand, roots, wood, leaf litter and small caves with dim lighting and gentle flow. Keep the aquarium mature and stable; avoid large sudden water changes.",
    socialBehaviour: "Peaceful to semi-aggressive dwarf cichlid. A pair or a harem may work with sufficient caves and floor space; territorial behaviour increases during breeding. Captive-raised fish are preferred for community setups.",
    dietAndHealth: "Primarily carnivorous micropredator. Offer small pellets or granules and regular frozen/live Artemia, Daphnia and bloodworms. Feed 2–3 small meals daily; remove uneaten food from leaf litter.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate. Males are larger and more colourful with extended fins; females are smaller. A-number/locality labels are important for identity.",
    breeding: "Cave spawner. The female lays eggs inside a small cave and guards eggs and fry; the male patrols the territory outside. The female may become aggressive toward the male after spawning.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a calm soft-water community with small dither fish. Avoid other Apistogramma males, large bottom dwellers and fast feeders." },
    southAfricaLegal: "",
    unresolved: ["Confirm lifespan and detailed fry timing from a species-specific source.", "Verify A110 versus A111–A115 locality identities in trade."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma hongsloi", url: "https://www.seriouslyfish.com/species/apistogramma-hongsloi" }
    ]
  },
  "apistogramma-baenschi": {
    id: "apistogramma-baenschi", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Inca Dwarf Cichlid — Apistogramma baenschi (Römer, Hahn, Römer, Soares & Wöhler, 2004). DATZ code A188. Do not confuse with other Peruvian blackwater Apistogramma.",
    adultSizeAndFootprint: "Males reach about 5.5 cm standard length and females about 4 cm. Seriously Fish recommends at least an 80 × 30 cm base (about 72 L / 19 US gal) for a pair, larger for a harem.",
    originAndHabitat: "Lower Río Huallaga tributaries in northern Peru, including the Shanushi and Paranapura drainages. Found in shallow forest streams with leaf litter and submerged wood; water is very soft, cool and tea-stained.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–26°C, pH 4.0–6.5 and GH 1–5 dGH; TF&A's broad genus range is warmer and less acidic. Follow the species-specific specialist range rather than the genus average.",
    flowOxygenSubstrate: "Use fine sand, leaf litter, roots, small caves and subdued light. Gentle sponge filtration is suitable; maintain stable, very soft acidic water and keep nitrate low.",
    socialBehaviour: "Territorial dwarf cichlid. Keep a compatible pair or a carefully planned harem in a long aquarium with several caves and retreats. Breeding females can be especially defensive.",
    dietAndHealth: "Micropredator. Feed small sinking pellets with regular live/frozen Artemia, Daphnia, Moina and bloodworms. Offer 2–3 small meals daily; ensure the female receives food and remove leftovers from leaf litter.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate. Seriously Fish describes it as commercially bred and potentially one of the more suitable Apistogramma for keepers new to the genus, but it still needs mature soft acidic water.",
    breeding: "Cave spawner. The female lays eggs in a cave and guards the brood; male/female aggression can increase around spawning. Provide multiple caves and a separation option.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with calm small fish that tolerate warm-to-cool soft acidic water. Avoid hard-water species, large cichlids and other bottom-territorial fish." },
    southAfricaLegal: "",
    unresolved: ["Confirm lifespan and captive fry schedule.", "Maintain the very soft acidic requirement; do not replace it with generic Apistogramma values."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma baenschi", url: "https://www.seriouslyfish.com/species/apistogramma-baenschi" }
    ]
  },
  "apistogramma-nijsseni": {
    id: "apistogramma-nijsseni", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Panda Apisto / Nijssen's Dwarf Cichlid — Apistogramma nijsseni (Kullander, 1979). DATZ code A180. Female brood coloration gives the species its panda name; do not catalogue male/female colour as separate fish.",
    adultSizeAndFootprint: "Males reach about 8.5 cm standard length and females about 7 cm. Seriously Fish recommends a 60 × 30 cm base (about 54 L / 14 US gal) for a pair; a group needs more floor space.",
    originAndHabitat: "Tributaries of the Río Ucayali in Loreto, northern Peru, including blackwater streams and creeks with very soft, mineral-poor water, roots and deep leaf litter.",
    waterAndStability: "Freshwater. Seriously Fish gives 24–28°C, pH 5.0–6.5 and GH 0–4 dGH. TF&A notes that Panduro and related Peruvian apistos need very soft acidic water. Keep very soft, stable water; do not use the generic group pH range as a target.",
    flowOxygenSubstrate: "Use fine sand, deep leaf litter, roots, wood, small caves and subdued lighting. Gentle filtration and low nitrate are essential; avoid large abrupt water changes.",
    socialBehaviour: "Territorial, especially around caves and breeding. A compatible pair is safest; provide multiple retreats and a way for the female to avoid the male. Wild fish are best kept alone or with tiny dither fish rather than mixed with other Apistogramma.",
    dietAndHealth: "Micropredator. Offer small sinking pellets and regular live/frozen Artemia, Daphnia and bloodworms. Feed 2–3 small meals daily and remove uneaten food from leaf litter.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate. The species is a specialist blackwater fish; confirm wild/captive-bred status and source locality where possible.",
    breeding: "Cave spawner. The female lays eggs in a crevice/cave and guards eggs and fry; the male may need separation in smaller aquariums if the female becomes hyper-aggressive.",
    communitySuitability: { verdict: "Conditional", reason: "Best in a species-focused soft acidic setup or with tiny calm dither fish. Avoid hard-water species, large fish and other territorial Apistogramma." },
    southAfricaLegal: "",
    unresolved: ["Confirm captive lifespan and fry timing.", "Keep A180/locality data where available; do not merge with A. panduro."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma nijsseni", url: "https://www.seriouslyfish.com/species/apistogramma-nijsseni" }
    ]
  },
  "apistogramma-trifasciata": {
    id: "apistogramma-trifasciata", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Three-striped Apisto — Apistogramma trifasciata (Eigenmann & Kennedy, 1903). Also coded A204; similar forms from Argentina and the Rio Guaporé have been labelled A205/A206. The narrow third flank stripe helps distinguish it from related species.",
    adultSizeAndFootprint: "Males reach about 5.5 cm standard length and females about 4 cm. Seriously Fish recommends a 45 × 30 cm base for a pair; a group needs more floor area.",
    originAndHabitat: "Guaporé, Paraguay and middle Paraná basins in Brazil, Paraguay and Argentina. Lives in sluggish creeks, tributaries and smaller rivers with leaf litter and submerged wood.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–25°C, pH 5.0–7.0 and GH 1–10 dGH. TF&A's genus range is warmer; use the species-specific cooler range.",
    flowOxygenSubstrate: "Use soft sand, leaf litter, roots, small caves and gentle filtration. A mature tank and stable acidic-to-neutral water are important; avoid strong currents and large abrupt water changes.",
    socialBehaviour: "Peaceful outside breeding but territorial. A compatible pair is safest; males may spar and breeding females guard caves. Wild examples are best kept alone or with tiny dither fish and should not be mixed with other Apistogramma.",
    dietAndHealth: "Primarily carnivorous micropredator. Offer small sinking pellets with regular live/frozen Artemia, Daphnia, Moina and bloodworms. Feed 2–3 small meals daily and remove leftovers.",
    lifespanGrowthSourcing: "TF&A gives a genus-level 3–5 year estimate. The DATZ A204/A205/A206 codes should be retained where known because locality forms may differ.",
    breeding: "Cave spawner. The female lays eggs in a crevice or cave and guards the brood. Pair aggression increases around spawning; provide more caves than females and a separation option.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with very small calm fish that share cool, soft water. Avoid fin-nippers, larger bottom dwellers and other territorial dwarf cichlids." },
    southAfricaLegal: "",
    unresolved: ["Confirm lifespan and exact fry timeline.", "Keep A204/A205/A206 locality code distinction where known."],
    sources: [
      { label: "Tropical Fish & Aquariums — Apistogramma", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/apistogramma/" },
      { label: "Seriously Fish — Apistogramma trifasciata", url: "https://www.seriouslyfish.com/species/apistogramma-trifasciata" },
      { label: "Practical Aquariums — Apistogramma trifasciata", url: "https://www.practicalaquariums.com/apistogramma-trifasciata" }
    ]
  }
};
