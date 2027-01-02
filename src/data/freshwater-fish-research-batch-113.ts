import type { FishResearchProfile } from './fish-research-profiles';

export const FRESHWATER_FISH_RESEARCH_BATCH_113: Record<string, FishResearchProfile> = {
  'dawkinsia-denisonii': {
    id: 'dawkinsia-denisonii',
    status: 'research-incomplete',
    reviewedOn: '2027-01-02',
    identification: 'Denison Barb (Roseline Shark) — Dawkinsia denisonii (Day, 1865). TF&A uses the older combination Sahyadria denisonii; current FishBase/Catalog of Fishes treatment reported by Seriously Fish uses Dawkinsia denisonii. Other trade names include Red-line Torpedo Barb and Miss Kerala. Do not confuse it with the unrelated shark-shaped freshwater catfish.',
    adultSizeAndFootprint: 'Usually about 10–15 cm total length. Seriously Fish reports a maximum of 110 mm standard length, which is a different measurement and should not be compared directly with total length. Provide a long aquarium around 120 cm or longer; TF&A recommends at least 208 L (55 US gal), while Fluval gives 220 L / 55 US gal. Treat this as a large, fast-swimming shoaling fish, not a small community barb.',
    originAndHabitat: 'Endemic to the southern Western Ghats of India, particularly Kerala and Karnataka. Inhabits clear, fast-flowing, well-oxygenated hill streams and rivers, with rocky pools, gravel or pebble beds, vegetation and open swimming water.',
    waterAndStability: 'The overlap between TF&A and Seriously Fish supports a preferred range of 21–25°C and pH 6.5–7.5. Their GH ranges overlap at approximately 5–12 dGH (TF&A: 4–12; Seriously Fish: 5–25). TF&A alone gives KH 3–8 dKH, so treat that as provisional until independently corroborated. No reliable species-specific TDS range was confirmed. Prioritise stable, clean water and high dissolved oxygen rather than chasing exact numbers.',
    flowOxygenSubstrate: 'Needs strong filtration, high oxygenation and moderate to strong water movement. A river-style layout with rounded stones, gravel, driftwood and open swimming lanes suits its natural habitat. Use a secure lid because active barbs can jump.',
    socialBehaviour: 'A peaceful but very active shoaling fish. Keep a proper same-species group of at least 6, with 8 or more preferable where the aquarium footprint allows. A small group may become nervous or nippy. Its speed and activity can unsettle slow or timid fish.',
    dietAndHealth: 'Omnivorous. Offer a quality barb pellet or flake as the staple, with vegetable or algae-based foods and suitably sized frozen/live invertebrates such as bloodworms, Daphnia and brine shrimp. Feed measured portions once or twice daily and remove leftovers. It may prey on very small shrimp or fish; do not assume all dwarf shrimp are safe.',
    lifespanGrowthSourcing: 'TF&A gives 5–8 years; a regional aquaculture reference also reports 5–8 years. Tank-bred stock is available in the aquarium trade. Independent confirmation of lifespan under home-aquarium conditions remains desirable.',
    breeding: 'Egg-scattering cyprinid with no parental care. Home breeding is difficult and is not a routine expectation; most hobby stock is commercially produced. Exact spawning triggers, egg counts and fry schedules need a specialist breeding source before publication.',
    communitySuitability: {
      verdict: 'Conditional',
      reason: 'Suitable with robust, similarly sized, active freshwater fish that tolerate cool, clean, oxygen-rich water. Avoid tiny fish or shrimp that may be eaten, slow long-finned species and timid tank mates. Adult group size and swimming space are essential.'
    },
    southAfricaLegal: '',
    unresolved: [
      'Confirm the practical adult tank footprint and group stocking recommendation with another independent specialist source.',
      'Confirm the preferred long-term temperature range for captive-bred aquarium stock; published sources differ at the cool end.',
      'Confirm KH 3–8 dKH with an independent source and establish whether a species-specific TDS range is available.',
      'Verify current taxonomic treatment against the latest Catalog of Fishes and retain Sahyadria denisonii as a synonym/search term.',
      'Confirm home-aquarium breeding details and a reliable fry first-food schedule.'
    ],
    sources: [
      { label: 'Tropical Fish & Aquariums — Denison Barb care guide', url: 'https://tropicalfishandaquariums.com/barbs/denison-barb/' },
      { label: 'Seriously Fish — Dawkinsia denisonii', url: 'https://www.seriouslyfish.com/species/dawkinsia-denisonii/' },
      { label: 'FishBase — Dawkinsia denisonii', url: 'https://www.fishbase.org/summary/Sahyadria-denisonii.html' },
      { label: 'Fluval — Denison Barb species spotlight', url: 'https://fluvalaquatics.com/us/wp-content/uploads/2024/01/Species-Spotlight_Denison-Barb_EN.pdf' },
      { label: 'Fishipedia — Dawkinsia denisonii species sheet', url: 'https://www.fishi-pedia.com/fishes/sahyadria-denisonii' }
    ],
    appliedResearchNotes: [
      {
        section: 'Tropical Fish & Aquariums — batch 02 species comparison (2027-01-02)',
        notes: [
          'Added as a missing AA species after checking the canonical fish register and exclusion register. TF&A identifies it as Sahyadria denisonii; Seriously Fish reports the updated combination Dawkinsia denisonii. Keep the older name as a synonym, not a second fish.',
          'TF&A gives 10–15 cm, 21–25°C, pH 6.5–7.5, GH 4–12 dGH and KH 3–8 dKH; it recommends 55 US gal / 208 L for six fish, a 120 cm tank length and 75 US gal for eight or more. Fluval independently supports a 55 US gal setup and high oxygenation.',
          'Seriously Fish gives 110 mm standard length (not total length), 120 × 45 cm, 15–25°C, pH 6.5–7.8 and GH 5–25 dGH. The cross-source overlap is 21–25°C, pH 6.5–7.5 and GH 5–12 dGH. KH remains a single-source value.'
        ]
      }
    ]
  }
};
