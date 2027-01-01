import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 27 — TF&A dwarf cichlid comparison.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_27: Record<string, FishResearchProfile> = {
  "mikrogeophagus-ramirezi": {
    id: "mikrogeophagus-ramirezi",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "German Blue Ram — Mikrogeophagus ramirezi (Myers & Harry, 1948). German Blue, Gold, Electric Blue, long-fin and Balloon are ornamental forms of this one species; do not create separate species records.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 40 mm standard length and recommends a base of 60 × 30 cm for a pair. TFA gives 5–7 cm total length and 20 US gallons as a starting tank; use a long, mature aquarium rather than a volume-only minimum.",
    originAndHabitat: "Llanos of the Río Orinoco drainage in Venezuela and Colombia. Seasonal savanna floodplains, shallow pools and slow tributary margins with warm, clear water, soft substrates and vegetation.",
    waterAndStability: "Freshwater. Seriously Fish gives 27–30°C, pH 4.0–7.0 and GH 1–10 dGH. TFA gives 26–29°C and pH 5.5–7.0. The practical overlap is 27–29°C and pH 5.5–7.0; maintain pristine, stable water and avoid new or biologically immature tanks.",
    flowOxygenSubstrate: "Use fine sand, leaf litter, driftwood roots, plants and flat stones for spawning. Filtration should be effective but gentle; avoid strong current and very large sudden water changes. Keep nitrate low and water quality excellent.",
    socialBehaviour: "Peaceful when not breeding, but pairs defend a territory around eggs and fry. Keep a compatible pair; juveniles may be raised in a group until pairs form. Avoid aggressive cichlids and fast competitors.",
    dietAndHealth: "Benthic micro-predator. Offer small sinking foods and a varied diet of live/frozen bloodworms, Artemia, Daphnia and grindal worms, supplemented with quality small pellets. Feed small portions once or twice daily and ensure the ram receives food.",
    lifespanGrowthSourcing: "TFA estimates 3–5 years, while specialist sources warn that some mass-produced ornamental strains are weak and short-lived. Prefer robust, well-bred stock; balloon and some heavily selected forms may have poorer health and reproductive vigour.",
    breeding: "Biparental substrate spawner. Pairs clean a flat stone, leaf or other surface, lay adhesive eggs and both parents guard the clutch and fry. Eggs usually hatch after 2–3 days; fry remain attached/immobile for several more days before free swimming and need microscopic first foods.",
    communitySuitability: { verdict: "Conditional", reason: "Not a general community fish despite its peaceful reputation. It needs very warm, pristine water and calm tankmates that tolerate 27–29°C; avoid territorial fish, fin-nippers and large predators." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan range for locally available captive-bred strains.",
      "Confirm whether local German Blue Ram stock is standard, Electric Blue, Gold or Balloon form; keep all within one species record.",
      "No species-specific TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — German Blue Ram", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/ram-cichlid/" },
      { label: "Seriously Fish — Mikrogeophagus ramirezi", url: "https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi" },
      { label: "Tropical Fish Hobbyist — Mikrogeophagus ramirezi", url: "https://www.tfhmagazine.com/articles/freshwater/mikrogeophagus-ramirezi" }
    ]
  },
  "laetacara-curviceps": {
    id: "laetacara-curviceps",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Curviceps (Flag Acara) — Laetacara curviceps (Ahl, 1924). Older literature may use Acara curviceps or Aequidens curviceps; retain those as synonyms, not separate fish.",
    adultSizeAndFootprint: "Seriously Fish reports up to about 50 mm standard length. TFA gives 6–7.5 cm total length and 20 US gallons as a starting tank, with 30 gallons more comfortable for a pair and community.",
    originAndHabitat: "Lower Amazon basin in Brazil. Clear, slow-flowing tributaries, oxbow pools and marginal lakes with leaf litter, aquatic plants and little suspended sediment.",
    waterAndStability: "Freshwater. Seriously Fish gives 20–28°C, pH 4.5–7.5 and GH 1–15 dGH. TFA gives 24–28°C, pH 6.0–7.0 and GH 2–10 dGH. The practical overlap is 24–28°C, pH 6.0–7.0 and GH 2–10 dGH.",
    flowOxygenSubstrate: "Use a planted aquarium with fine sand, driftwood, leaf litter and open bottom space. Gentle filtration and low-to-moderate flow suit the natural habitat; keep water clean and stable.",
    socialBehaviour: "Peaceful, best kept as a compatible pair. Territorial behaviour increases during spawning, when both parents defend eggs and fry. Provide visual breaks and avoid keeping multiple pairs in a small tank.",
    dietAndHealth: "Omnivorous forager taking small insects, worms, crustaceans, algae and detritus. Offer small sinking pellets or granules, quality flakes, and live/frozen Daphnia, Artemia and bloodworms. Include some plant/algal content.",
    lifespanGrowthSourcing: "TFA estimates 4–6 years, sometimes up to 8. Seriously Fish describes it as an established aquarium species; colour varies between populations and should not be treated as a separate species.",
    breeding: "Biparental substrate spawner. Pairs clean a flat stone, leaf or other surface, lay eggs and guard the clutch and free-swimming fry together.",
    communitySuitability: { verdict: "Yes", reason: "Generally peaceful in a planted community with small, calm fish of similar size and matching water needs. Avoid large predators, aggressive cichlids and fin-nippers." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm lifespan independently of the TFA estimate.",
      "Confirm best long-term footprint for a pair with community tankmates.",
      "No reliable TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Curviceps / Flag Acara", url: "https://tropicalfishandaquariums.com/dwarf-cichlids/curviceps-cichlid/" },
      { label: "Seriously Fish — Laetacara curviceps", url: "https://www.seriouslyfish.com/species/laetacara-curviceps" }
    ]
  }
};
