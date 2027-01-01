import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 29 — TF&A South American cichlid comparison.
 * Generic genus guides are not promoted as species entries; taxonomy is kept explicit.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_29: Record<string, FishResearchProfile> = {
  "biotodoma-cupido": {
    id: "biotodoma-cupido", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Cupid Cichlid — Biotodoma cupido (Heckel, 1840). Older combination: Geophagus cupido. Distinguish it from the similar B. wavrini; the flank-spot shape and position help separate them, so trade stock should be checked rather than identified from the common name alone.",
    adultSizeAndFootprint: "About 10–13 cm total length; Seriously Fish reports about 10 cm standard length and recommends a 150 × 45 cm aquarium base (around 304 L / 80 US gal). TF&A gives 55 US gal as a lower group minimum and 75 US gal for 6–8 fish. Use the larger 150 × 45 cm footprint as the conservative target for a group.",
    originAndHabitat: "Amazon basin across Brazil, Peru, Bolivia and Colombia, with records in the Essequibo/Rupununi drainage of Guyana. Forages in loose groups over open sand in slow river stretches, side channels and floodplain lagoons, often near submerged wood and leaf beds.",
    waterAndStability: "Freshwater. TF&A gives 26–30°C, pH 5.5–7.0, GH 1–8 dGH and KH 0–4 dKH. Seriously Fish gives pH 5.0–7.0 and GH 1–5 dGH, with a broad 20–30°C range. Use 26–30°C, pH 5.5–7.0 and soft water around 1–5 dGH; keep nitrate low and conditions very stable.",
    flowOxygenSubstrate: "Use a mature, well-filtered aquarium with a broad area of fine, rounded sand for sifting, driftwood, roots, leaf litter and subdued lighting. Strong filtration is important because the fish continually disturb fine substrate; keep the water clean and oxygenated.",
    socialBehaviour: "A peaceful but timid group-living eartheater. Keep at least 5, preferably 6–8, in a long aquarium. A pair alone may remain shy. Breeding pairs defend a small spawning site but are not generally aggressive outside breeding.",
    dietAndHealth: "Sand-sifting omnivore/micropredator. Feed small sinking micro-pellets or granules as the staple, supplemented with Daphnia, brine shrimp, mysis and other suitable frozen/live invertebrates; include some vegetable-based food. Offer 2–3 small portions daily and remove uneaten food before it fouls the sand.",
    lifespanGrowthSourcing: "TF&A reports 5–8 years, sometimes around 10. Seriously Fish notes sensitivity to poor water quality and risk of stunting or head/lateral-line problems under poor maintenance. Wild-caught fish may need especially careful acclimation; verify the species because B. wavrini is similar.",
    breeding: "Substrate spawner, not a mouthbrooder. A pair cleans a flat stone, wood or sand patch, lays eggs and both parents guard and fan them. TF&A reports hatching in about 48–72 hours and free-swimming fry after about 5–7 days; very soft, warm water is important for successful spawning.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with calm, warm-water fish that prefer soft, acidic conditions and are too large to be eaten. Avoid boisterous or predatory cichlids, hard-water African cichlids and tankmates that outcompete it for food." },
    southAfricaLegal: "",
    unresolved: ["Confirm species identity of local trade stock versus B. wavrini.", "Confirm lifespan and exact spawning timings from another specialist source."],
    sources: [
      { label: "Tropical Fish & Aquariums — Cupid Cichlid", url: "https://tropicalfishandaquariums.com/south-american-cichlids/cupid-cichlid/" },
      { label: "Seriously Fish — Biotodoma cupido", url: "https://www.seriouslyfish.com/species/biotodoma-cupido/" }
    ]
  },
  "mesonauta-festivus": {
    id: "mesonauta-festivus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Festivum / Flag Cichlid — Mesonauta festivus (Heckel, 1840). Serious Fish warns that fish sold under the common name Festivum are often M. insignis; confirm the scientific identity before assigning a profile or image.",
    adultSizeAndFootprint: "TF&A reports 13–15 cm total length and 40 US gal for a pair, with 55 US gal for a larger group. Seriously Fish reports about 10 cm standard length and a 120 × 38 cm base (around 137 L). Use a long aquarium of at least 120 cm for a pair, with more volume for a group.",
    originAndHabitat: "Widespread in South America, including the Amazon and Paraguay/Paraná drainages, in planted, slower-moving waters with submerged branches and vegetation.",
    waterAndStability: "Freshwater. TF&A gives 25–29°C and pH 6.0–7.0; Seriously Fish gives 24–28°C, pH 6.0–8.0 and GH up to 5 dGH. Use the overlapping 25–28°C and pH 6.0–7.0 range with soft water; avoid abrupt changes.",
    flowOxygenSubstrate: "Use a planted aquarium with moderate flow, driftwood, branches, floating plants and a sandy substrate. Keep lighting moderate or subdued and leave calm areas near the surface.",
    socialBehaviour: "Generally peaceful and shy; can become more territorial when breeding. Keep a compatible pair or raise a group of juveniles and allow a pair to form. Tall-bodied shape and long fins make it vulnerable to persistent fin-nippers.",
    dietAndHealth: "Omnivore taking worms, crustaceans, other small invertebrates and plant material. Offer quality prepared cichlid foods with regular frozen/live foods and some vegetable matter. Feed once or twice daily in portions consumed promptly.",
    lifespanGrowthSourcing: "TF&A reports 8–10 years. The major unresolved issue is trade identity: M. insignis is often sold as Festivum, so common-name-only identification is unreliable.",
    breeding: "Substrate-spawning pair. Parents clean a flat surface or broad leaf, lay eggs and guard the clutch and fry. Breeding aggression increases; provide visual barriers and enough space for other fish to retreat.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a peaceful community with medium-sized fish that share soft-water conditions. Avoid aggressive cichlids, persistent fin-nippers and very small fish that may be eaten." },
    southAfricaLegal: "",
    unresolved: ["Verify local trade identity against M. insignis.", "Confirm adult size and breeding details with an additional species-specific source."],
    sources: [
      { label: "Tropical Fish & Aquariums — Festivum", url: "https://tropicalfishandaquariums.com/south-american-cichlids/festivum-cichlid/" },
      { label: "Seriously Fish — Mesonauta festivus", url: "https://www.seriouslyfish.com/species/mesonauta-festivus" }
    ]
  },
  "heros-severus": {
    id: "heros-severus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Banded Severum — Heros severus (Heckel, 1840). Older aquarium literature often uses Cichlasoma severum. Keep separate from H. efasciatus: current taxonomic lists recognise them as distinct species, although the aquarium trade and TF&A care sheet sometimes blur their names.",
    adultSizeAndFootprint: "TF&A gives about 18–20 cm total length and 55 US gal for one fish, with 75 US gal for a pair. FishBase lists H. severus at about 20 cm standard length. Use at least a 120 × 45 cm base for an adult, with a larger footprint for a pair.",
    originAndHabitat: "Amazonian South America. The species is associated with slow-moving freshwater channels and river habitats; confirm locality for wild-type stock.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C and pH 6.0–7.0 for its Severum guide. Treat these as a practical starting range for H. severus only; do not transfer H. efasciatus-specific water values without confirming the fish's identity.",
    flowOxygenSubstrate: "Use a spacious, well-filtered aquarium with sand, driftwood and roots. Provide open swimming space and stable water; use sturdy plants or attached plants because severums may browse or uproot softer growth.",
    socialBehaviour: "Semi-aggressive but often relatively calm for a large cichlid. Keep singly or as a compatible pair; adult pairs can become territorial during breeding. Avoid small fish that can be swallowed.",
    dietAndHealth: "Omnivorous with a strong plant component. Use a quality cichlid pellet containing vegetable matter, supplemented with blanched greens and suitable frozen foods. Avoid a meat-only or excessively rich diet.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years for its severum guide. Taxonomic confusion in trade is significant: the same common name may be applied to H. severus and H. efasciatus, which are recognised as separate species.",
    breeding: "Substrate spawner. Pairs lay eggs on a cleaned flat surface and both parents guard the eggs and larvae. Provide space and avoid disturbing the pair during breeding.",
    communitySuitability: { verdict: "Conditional", reason: "May be kept with robust, medium-to-large peaceful fish in a spacious aquarium. Avoid small fish, aggressive tankmates and fragile plants; breeding pairs become territorial." },
    southAfricaLegal: "",
    unresolved: ["Obtain a species-specific H. severus care range from a specialist source; TF&A's sheet includes both H. severus and H. efasciatus.", "Confirm breeding timing and fry development from a species-specific source."],
    sources: [
      { label: "Tropical Fish & Aquariums — Severum", url: "https://tropicalfishandaquariums.com/south-american-cichlids/severum/" },
      { label: "FishBase — Heros species list", url: "https://www.fishbase.se/identification/SpeciesList.php?genus=Heros" },
      { label: "NCBI Taxonomy — Heros severus", url: "https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=238233&mode=Info" }
    ]
  },
  "heros-efasciatus": {
    id: "heros-efasciatus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Efasciatus Severum — Heros efasciatus (Heckel, 1840), also called Banded Cichlid in some taxonomic sources. Keep separate from H. severus; the common name Severum is used loosely in aquarium trade and TF&A's page treats the names as interchangeable.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 30 cm standard length and recommends a 120 × 45 cm base (about 243 L / 64 US gal) as a minimum. This is larger than TF&A's 18–20 cm estimate for its general Severum page; use the larger species-specific figure for H. efasciatus.",
    originAndHabitat: "Amazon main channel, Rio Solimões and tributaries including the Xingu; occurs in slow-moving rivers and floodplain lakes with submerged tree roots and branches.",
    waterAndStability: "Freshwater. Seriously Fish gives 22–29°C, pH 5.5–7.0 and GH 1–8 dGH. Keep soft, stable water and avoid sudden changes.",
    flowOxygenSubstrate: "Use river sand, driftwood and twisted roots with subdued lighting. Strong biological filtration and regular water changes are important; leaf litter and wood may tint the water.",
    socialBehaviour: "Large cichlid, often manageable with other robust fish but requires substantial space. Adult fish may form pairs and defend a spawning site. Avoid small tankmates.",
    dietAndHealth: "Omnivorous, mainly frugivorous according to FishBase. Offer a varied cichlid pellet, vegetable matter and suitable frozen/live foods. Avoid feeding only high-protein animal foods.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. The common-name confusion with H. severus is a major identification risk; check scientific name and body/bar pattern rather than accepting a generic Severum label.",
    breeding: "FishBase reports up to about 1,000 eggs deposited on flat stones or roots, with both parents participating in care of eggs and larvae. A detailed captive fry schedule remains to be confirmed.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with robust, similarly sized fish in a large, well-filtered aquarium. Small fish may be eaten and breeding pairs defend their site." },
    southAfricaLegal: "",
    unresolved: ["Confirm species-specific lifespan and captive adult total length.", "Confirm exact breeding timeline and fry first foods."],
    sources: [
      { label: "Seriously Fish — Heros efasciatus", url: "https://www.seriouslyfish.com/species/heros-efasciatus" },
      { label: "FishBase — Heros efasciatus", url: "https://www.fishbase.org/summary/52199" },
      { label: "Tropical Fish & Aquariums — Severum", url: "https://tropicalfishandaquariums.com/south-american-cichlids/severum/" }
    ]
  },
  "uaru-amphiacanthoides": {
    id: "uaru-amphiacanthoides", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Uaru / Triangle Cichlid — Uaru amphiacanthoides (Heckel, 1840). Panda Uaru and colour changes with age are forms/stages of the same species, not separate catalogue entries.",
    adultSizeAndFootprint: "About 20–25 cm total length; Seriously Fish records up to 25.4 cm standard length. TF&A recommends 75 US gal for a pair and 125 US gal as a preferred group setup. Use a long, spacious aquarium with strong filtration; adult groups need substantially more room than a pair.",
    originAndHabitat: "Amazon basin in northern Brazil and Guyana, including the middle/lower Rio Negro and the Solimões/main Amazon. Occurs in clear-water tributaries around submerged branches and tree roots.",
    waterAndStability: "Freshwater. TF&A gives 27–30°C and pH 5.5–7.0; Seriously Fish gives 27–30°C and pH 6.0–7.0. Keep warm, soft, stable water.",
    flowOxygenSubstrate: "Use sand or fine gravel, driftwood, roots and open swimming room. Strong biological filtration and high oxygen are important. Most soft-leaved aquatic plants are likely to be eaten, so use robust attached plants only if needed.",
    socialBehaviour: "Generally peaceful for its size, but a social group fish. Keep as a compatible pair or group of 4–6 in a very large aquarium; provide enough room for each fish to avoid persistent competition.",
    dietAndHealth: "Plant-heavy omnivore. Use quality vegetable-based cichlid pellets and regular greens such as spinach, peas or zucchini, supplemented with some varied frozen foods. Feed once or twice daily in portions consumed promptly.",
    lifespanGrowthSourcing: "TF&A reports 8–12 years. Large adult size, warm-water requirement and plant-heavy diet should be considered before purchase.",
    breeding: "Substrate spawner; pairs clean a flat surface and guard eggs and fry together. Provide a quiet breeding area and avoid crowding; exact egg and fry timing needs additional species-specific verification.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with calm, similarly sized South American fish that tolerate warm, soft water. Avoid small fish, aggressive species and soft-leaved plants that will be eaten." },
    southAfricaLegal: "",
    unresolved: ["Confirm precise group footprint and water hardness from additional specialist sources.", "Verify species-specific egg and fry development timings."],
    sources: [
      { label: "Tropical Fish & Aquariums — Uaru", url: "https://tropicalfishandaquariums.com/south-american-cichlids/uaru/" },
      { label: "Seriously Fish — Uaru amphiacanthoides", url: "https://www.seriouslyfish.com/species/uaru-amphiacanthoides/" }
    ]
  },
  "hypselecara-temporalis": {
    id: "hypselecara-temporalis", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Chocolate Cichlid — Hypselecara temporalis (Günther, 1862). Also called Emerald Cichlid in some aquarium references; keep the species identity explicit because common names overlap.",
    adultSizeAndFootprint: "TF&A gives 20–25 cm total length and recommends at least 75 US gal, preferably 125 US gal for a pair. Seriously Fish reports up to 30 cm standard length and a 120 × 45 cm base for one adult or pair. Use at least a 120 × 45 cm footprint and larger volume for a pair.",
    originAndHabitat: "Widespread in the Amazon and adjacent northern South American basins, including Peru, Colombia, Venezuela and Brazil. Often found in silt-laden, slow-flowing rivers.",
    waterAndStability: "Freshwater. TF&A gives 26–29°C and pH 5.5–7.0; Seriously Fish gives 25–30°C, pH 5.0–7.0 and GH 0–12 dGH. Use 26–29°C and pH 5.5–7.0 as a conservative overlap.",
    flowOxygenSubstrate: "Use sand, large driftwood, roots and smooth boulders. Maintain strong filtration and clean water; the species is relatively placid and does not usually uproot plants as aggressively as some large cichlids.",
    socialBehaviour: "A comparatively placid large cichlid, but still capable of eating smaller fish. Keep singly or as a compatible pair; ensure the aquarium is spacious and tankmates are robust.",
    dietAndHealth: "Omnivore. Offer a varied cichlid pellet with vegetable matter and suitable frozen/live invertebrate foods. Avoid an exclusively meat-based diet and feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "TF&A reports 10–12 years. Seriously Fish confirms large adult size and relatively placid behaviour; use its more conservative footprint over the smaller broad group-level estimate.",
    breeding: "Substrate spawner. Pairs may clean slate, stone or other vertical surfaces and guard eggs and fry. Exact incubation and fry timing require another specialist source.",
    communitySuitability: { verdict: "Conditional", reason: "Can live with robust, peaceful fish of similar size in a large aquarium. Small fish are at risk of predation; avoid aggressive or very active tankmates that prevent it feeding." },
    southAfricaLegal: "",
    unresolved: ["Confirm precise adult size and group footprint.", "Verify captive breeding timing and first-food guidance."],
    sources: [
      { label: "Tropical Fish & Aquariums — Chocolate Cichlid", url: "https://tropicalfishandaquariums.com/south-american-cichlids/chocolate-cichlid/" },
      { label: "Seriously Fish — Hypselecara temporalis", url: "https://www.seriouslyfish.com/species/hypselecara-temporalis/" }
    ]
  },
  "andinoacara-rivulatus": {
    id: "andinoacara-rivulatus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Green Terror Cichlid — Andinoacara rivulatus (Günther, 1860). Older combination: Aequidens rivulatus. Keep separate from Blue Acara and Electric Blue Acara, which are Andinoacara pulcher.",
    adultSizeAndFootprint: "TF&A gives 20–25 cm total length for males and 55 US gal for one fish. Seriously Fish reports up to 30 cm standard length and recommends a 150 × 45 cm base (about 304 L / 80 US gal). Use at least the 150 × 45 cm footprint for an adult.",
    originAndHabitat: "Coastal drainages of western Ecuador and northern Peru, inhabiting streams and rivers.",
    waterAndStability: "Freshwater. TF&A gives 22–27°C and pH 6.5–8.0. Seriously Fish gives 20–24°C, pH 6.5–8.0 and GH 5–25 dGH. Temperature recommendations differ; a conservative 22–24°C overlap is suitable as a starting point, with stable water and good oxygen.",
    flowOxygenSubstrate: "Use sand, driftwood, large flat stones and strong biological filtration. Provide visual barriers and secure decor because this fish digs and can rearrange the substrate. Floating plants can provide shade; attached plants are more likely to survive.",
    socialBehaviour: "Aggressive and territorial, especially when mature or breeding. Keep singly or as a compatible pair in a large aquarium; tankmates must be robust and similarly sized. A newly introduced fish may be attacked in an established territory.",
    dietAndHealth: "Omnivore. Use quality cichlid pellets with varied frozen/live foods and a meaningful vegetable component. Avoid beef heart and other fatty red meats; feed measured portions once or twice daily.",
    lifespanGrowthSourcing: "TF&A reports 8–10 years. Seriously Fish indicates a larger maximum and a larger aquarium footprint than the TF&A minimum; use the conservative footprint for adults.",
    breeding: "Substrate spawner. Pairs clean a flat stone and guard eggs and fry; aggression increases during breeding. Provide a divider or separate breeding setup if tankmates cannot retreat.",
    communitySuitability: { verdict: "Conditional", reason: "Only with robust, similarly sized fish in a large aquarium with visual barriers. Do not combine with small fish, shrimp or timid community species." },
    southAfricaLegal: "",
    unresolved: ["Resolve the difference between published temperature ranges with additional species-specific sources.", "Confirm maximum adult size in total length rather than standard length."],
    sources: [
      { label: "Tropical Fish & Aquariums — Green Terror", url: "https://tropicalfishandaquariums.com/south-american-cichlids/green-terror/" },
      { label: "Seriously Fish — Andinoacara rivulatus", url: "https://www.seriouslyfish.com/species/andinoacara-rivulatus" }
    ]
  },
  "dicrossus-filamentosus": {
    id: "dicrossus-filamentosus", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Lyretail Checkerboard Cichlid — Dicrossus filamentosus (Ladiges, 1958). TF&A shortens the common name to Checkerboard Cichlid; the lyretail distinguishes mature males. Do not merge with other Dicrossus species.",
    adultSizeAndFootprint: "TF&A gives 6–9 cm total length and 20 US gal as a lower minimum, recommending 30 US gal for a harem. Seriously Fish reports up to about 10.2 cm standard length and a 60 × 30 cm base (about 68 L / 18 US gal). Use at least 75–115 L for a male with two or three females, with dense cover.",
    originAndHabitat: "Rio Negro and Orinoco systems in northern South America, including Colombia, Venezuela and Brazil. Occurs in soft, acidic blackwater with leaf litter, roots and submerged vegetation.",
    waterAndStability: "Freshwater. TF&A gives 26–29°C, pH 4.5–6.5 and GH 1–5 dGH. Seriously Fish gives 27–30°C and pH 5.0–6.5, with very low hardness recommended for breeding. Use 27–29°C, pH 5.0–6.5 and very soft, stable water.",
    flowOxygenSubstrate: "Use a mature, well-filtered, planted blackwater-style aquarium with leaf litter, fine sand, roots, driftwood, floating plants and subdued lighting. Provide many hiding places and gentle flow.",
    socialBehaviour: "Shy, peaceful dwarf cichlid. A male with two or three females is a common arrangement; provide separate retreats and enough floor area to prevent persistent harassment. Avoid boisterous or competitive tankmates.",
    dietAndHealth: "Micropredator taking small worms, crustaceans and other invertebrates. Offer small live/frozen foods such as Daphnia, Artemia nauplii and other suitably sized foods, plus high-quality sinking micro-pellets if accepted. Feed 2–3 small portions daily and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 3–4 years. The species is sensitive to unstable or hard water; breeding requires very soft, acidic conditions. Confirm exact identification because other Dicrossus species are similar.",
    breeding: "Substrate spawner. Females lay eggs on leaves or sheltered surfaces and guard the clutch; males may defend a broader territory. Very soft, acidic water is needed for successful breeding. Exact incubation timing remains to be verified.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with very small, calm fish that share warm, soft, acidic water. Avoid larger cichlids, fast feeders and hard-water species." },
    southAfricaLegal: "",
    unresolved: ["Confirm lifespan and captive breeding timeline with another specialist source.", "Confirm typical adult size and harem footprint for captive lines."],
    sources: [
      { label: "Tropical Fish & Aquariums — Checkerboard Cichlid", url: "https://tropicalfishandaquariums.com/south-american-cichlids/bolivian-butterfly-cichlid/" },
      { label: "Seriously Fish — Dicrossus filamentosus", url: "https://www.seriouslyfish.com/species/dicrossus-filamentosus/" }
    ]
  }
};
