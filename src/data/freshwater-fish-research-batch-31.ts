import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 31 — Central American cichlid hybrid trade forms.
 * These are not species and intentionally have no invented scientific names.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_31: Record<string, FishResearchProfile> = {
  "flowerhorn-hybrid": {
    id: "flowerhorn-hybrid", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Flowerhorn Cichlid — man-made hybrid of Central American cichlids; no accepted scientific name or stable parentage. Common strains include Zhen Zhu, Kamfa, Red Dragon, Golden Monkey, Fader and short-body lines. These are trade strains of the hybrid, not separate species.",
    adultSizeAndFootprint: "Standard adults usually 30–36 cm total length; large males may approach 40 cm. TF&A recommends at least 75 US gal for one adult and 125 US gal for a large male. Short-body lines may be 13–20 cm but still need at least 55 US gal because aggression and body shape remain concerns.",
    originAndHabitat: "Man-made hybrid first developed in Malaysia and Taiwan in the 1990s. It has no natural range or wild population.",
    waterAndStability: "Freshwater. TF&A gives 27–29°C, pH 7.0–8.0, GH 9–20 dGH and KH 5–12 dKH. Keep warm, moderately hard, stable water with strong oxygenation.",
    flowOxygenSubstrate: "Use a long, wide aquarium with sand or bare bottom, a few heavy smooth rocks and strong filtration. Flowerhorns dig, move decor and can break exposed heaters; use guarded/inline heating and a secure lid.",
    socialBehaviour: "Highly aggressive and territorial; safest alone. A pair may fight severely and any community attempt needs a very large tank and a backup separation plan.",
    dietAndHealth: "Omnivore leaning carnivore. Use a high-quality sinking cichlid pellet as the staple with varied frozen foods and occasional peas/vegetable matter. Feed juveniles 3–4 small meals and adults 1–2 meals daily, only what is eaten within about 2 minutes; avoid feeder fish and overfeeding.",
    lifespanGrowthSourcing: "TF&A reports 8–12 years, sometimes around 15. The kok (forehead hump), pearls and colour vary by strain; hormone-enhanced colour/kok products are not a substitute for sound genetics and husbandry.",
    breeding: "Some lines are fertile. Pairs substrate-spawn on a flat plate or stone and guard eggs/fry, but pair aggression is a major risk. TF&A reports hatching in about 48–72 hours and free-swimming fry 4–6 days later; a divider and separate fry plan are essential.",
    communitySuitability: { verdict: "Not recommended", reason: "Best kept alone. It is highly aggressive and may attack tankmates; only very large specialist tanks with a spare separation tank are appropriate for any trial community." },
    southAfricaLegal: "",
    unresolved: ["Exact parentage differs between lines and is not reliably published.", "Confirm adult size range for individual strain before attaching photos or stocking guidance."],
    sources: [
      { label: "Tropical Fish & Aquariums — Flowerhorn Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/flowerhorn/" }
    ]
  },
  "blood-parrot-hybrid": {
    id: "blood-parrot-hybrid", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Blood Parrot Cichlid — man-made Central American cichlid hybrid, commonly reported as Amphilophus × Vieja; no accepted scientific name and exact parentage is not published. Red, orange, yellow, white, platinum, panda and tiger colours are strains/forms of the hybrid, not separate species. Avoid dyed or surgically altered fish.",
    adultSizeAndFootprint: "Usually 18–20 cm total length; some adults reach about 25 cm. TF&A recommends 40 US gal for one adult, 55 US gal for two and 75 US gal for a group of three.",
    originAndHabitat: "Man-made hybrid first bred in Taiwan around 1986; it has no natural range.",
    waterAndStability: "Freshwater. TF&A gives 24–27°C, pH 6.5–7.5, GH 5–15 dGH and KH 3–8 dKH. Keep warm, stable water and excellent oxygenation.",
    flowOxygenSubstrate: "Use sand or smooth small gravel, smooth rocks, caves and driftwood. Provide one cave per fish, moderate flow and strong filtration. Avoid sharp decor because the mouth and body shape can make manoeuvring difficult.",
    socialBehaviour: "Mostly peaceful but territorial around caves and during spawning. Best in a small group or with calm, medium-sized tankmates that do not outcompete it at feeding time.",
    dietAndHealth: "Omnivore with a small, beak-like mouth that cannot close fully. Use small, soft or slow-sinking pellets (about 2–3 mm), supplemented with frozen bloodworms, brine shrimp, mysis and blanched peas. Feed adults 2–3 small meals daily; watch that faster tankmates do not steal all food.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Body compression and the small mouth can impair swimming and feeding; choose fish that can eat comfortably and avoid lines with severe deformities.",
    breeding: "Blood parrots spawn and guard eggs, but most males are infertile. Females may lay eggs without a fertile male; TF&A reports 200–800 eggs and hatching in 48–72 hours only when fertile. Do not deliberately cross them with pure species.",
    communitySuitability: { verdict: "Conditional", reason: "Can suit a peaceful community with medium-sized, calm fish and careful feeding access. Avoid tiny fish, shrimp, aggressive mbuna and fast feeders that prevent it eating." },
    southAfricaLegal: "",
    unresolved: ["Parentage varies and is not confirmed; keep the hybrid identity explicit.", "Confirm whether local lines show the same mouth and spine limitations."],
    sources: [
      { label: "Tropical Fish & Aquariums — Blood Parrot Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/blood-parrot-cichlid/" }
    ]
  },
  "blood-dragon-hybrid": {
    id: "blood-dragon-hybrid", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Blood Dragon Cichlid — man-made Central American hybrid, most often reported from Amphilophus lines; no accepted scientific name and exact parentage is unpublished. Trade use of the name is inconsistent; some sellers apply it to red Blood Parrot types or colour-fed Red Devils. Check the mouth and body before assigning identity.",
    adultSizeAndFootprint: "Usually 20–25 cm total length; large males may approach 30 cm. TF&A recommends at least 55 US gal for one adult, 75 US gal with robust tankmates and 125 US gal for a pair.",
    originAndHabitat: "Man-made hybrid from Asian fish farms; no wild range. Parentage differs or remains undisclosed.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C, pH 6.5–7.8, GH 6–18 dGH and KH 4–10 dKH. Keep warm, stable, moderately hard water.",
    flowOxygenSubstrate: "Use a long aquarium with sand or smooth fine gravel, heavy secure rocks, open swimming space and strong filtration. Provide a tight lid and guarded heater; this fish digs and moves decor.",
    socialBehaviour: "Semi-aggressive to aggressive, territorial when spawning. A single adult is the safest setup; a pair needs a very large tank and a divider ready.",
    dietAndHealth: "Omnivore. Use quality cichlid pellets with varied frozen foods and vegetable matter. Feed once or twice daily in measured portions; avoid live feeder fish.",
    lifespanGrowthSourcing: "TF&A reports 10–12 years. A normal, fully closing mouth helps distinguish the typical Blood Dragon trade form from the small-mouthed Blood Parrot; the trade name is not standardised.",
    breeding: "Some hybrid lines may be fertile, but fertility varies. Pairs may clean a flat stone and guard eggs; do not cross with pure species and do not assume offspring will retain the same trade phenotype.",
    communitySuitability: { verdict: "Conditional", reason: "Usually best alone or with robust fish in a large aquarium. Avoid small fish and shrimp; aggression and hybrid identity vary between trade lines." },
    southAfricaLegal: "",
    unresolved: ["Confirm parentage and trade-line identity for local stock.", "Do not merge with Blood Parrot without checking mouth/body phenotype."],
    sources: [
      { label: "Tropical Fish & Aquariums — Blood Dragon Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/blood-dragon-cichlid/" }
    ]
  },
  "macaw-hybrid": {
    id: "macaw-hybrid", status: "research-incomplete", reviewedOn: "2027-01-01",
    identification: "Macaw Cichlid — man-made hybrid of Central American cichlids, often reported as Amphilophus × Parachromis; no accepted scientific name and exact parentage is not published. Trade names may also be applied to other red hybrids, so identify by body shape and colour rather than label alone.",
    adultSizeAndFootprint: "Usually 25–36 cm total length; some males may approach 40 cm. TF&A recommends at least 90 US gal for one adult, with 125 US gal preferred and around 180 US gal for a pair.",
    originAndHabitat: "Man-made hybrid produced by fish farms, mostly in Asia; it has no natural range.",
    waterAndStability: "Freshwater. TF&A gives 24–28°C, pH 7.0–8.0, GH 8–20 dGH and KH 5–12 dKH. Keep warm, stable, moderately hard water.",
    flowOxygenSubstrate: "Use a long, wide aquarium with sand or smooth small gravel, heavy secure rocks and driftwood. Strong filtration (TF&A suggests 6–10 tank volumes per hour) and high oxygen are essential.",
    socialBehaviour: "Aggressive and predatory, best kept alone. A pair or community requires a very large tank and a spare divider/tank because aggression can escalate.",
    dietAndHealth: "Carnivore-leaning omnivore. Feed quality large cichlid pellets with suitable frozen meaty foods; avoid feeder fish. Feed once or twice daily in controlled portions and remove leftovers.",
    lifespanGrowthSourcing: "TF&A reports 10–15 years. Appearance varies with parent lines; verify the red head, yellow/orange flanks and greenish back before assigning the Macaw trade name.",
    breeding: "Hybrid fertility varies. Some may spawn and guard eggs, but parentage and offspring phenotype are not predictable; do not cross with pure species.",
    communitySuitability: { verdict: "Not recommended", reason: "Best kept alone in a large specialist aquarium. It is aggressive and predatory; any tankmate trial needs a very large footprint and immediate separation option." },
    southAfricaLegal: "",
    unresolved: ["Confirm exact parentage and whether local trade fish match TF&A's described phenotype.", "Verify fertility and captive breeding details."],
    sources: [
      { label: "Tropical Fish & Aquariums — Macaw Cichlid", url: "https://tropicalfishandaquariums.com/central-american-cichlids/macaw-cichlid/" }
    ]
  }
};
