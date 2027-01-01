import type { FishResearchProfile } from './fish-research-profiles';

export const FRESHWATER_FISH_RESEARCH_BATCH_38: Record<string, FishResearchProfile> = {
  'balantiocheilos-melanopterus': {
    id: 'balantiocheilos-melanopterus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Bala Shark — Balantiocheilos melanopterus (Bleeker, 1851), a large, fast-swimming Southeast Asian cyprinid. It is not a true shark; the name refers to its torpedo shape and tall dorsal fin.',
    adultSizeAndFootprint: 'Usually 25–33 cm total length. TF&A gives 125 US gal as a minimum for a group; use a long aquarium around 180 cm or more with room for a school of at least five.',
    originAndHabitat: 'Southeast Asian river basins, including the Mekong and Chao Phraya systems, plus Borneo and Sumatra. Inhabits large rivers and open-water channels.',
    waterAndStability: 'Freshwater: 24–27°C, pH 6.5–7.5. TF&A gives a broad 24–27°C range; exact GH/KH targets need further specialist confirmation. Maintain clean, well-oxygenated water.',
    flowOxygenSubstrate: 'Long, open swimming aquarium with strong filtration, high oxygenation and a secure lid. This fish is fast and easily startled; leave a clear swimming lane and avoid sharp décor.',
    socialBehaviour: 'Active schooling fish. Keep at least five; small groups become nervous and may dash into glass or décor. Peaceful with similarly sized, robust fish that can tolerate its activity.',
    dietAndHealth: 'Omnivore. Feed quality sinking pellets, flakes, blanched vegetables and frozen/live invertebrates. Use measured portions once or twice daily and ensure all fish receive food.',
    lifespanGrowthSourcing: 'TF&A reports 8–10 years. Juveniles are commonly sold small but grow into large, fast fish that outgrow most aquariums.',
    breeding: 'Captive breeding is uncommon and detailed home-aquarium spawning information remains incomplete.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a large, long aquarium with a proper school. Avoid small tanks, very slow fish and delicate tankmates that cannot handle the constant movement.' },
    southAfricaLegal: '',
    unresolved: ['Exact GH/KH, breeding protocol and long-term group density need further corroboration.', 'The 125 US gal figure is a minimum for a group, not a comfortable long-term target for all schools.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Bala Shark', url: 'https://tropicalfishandaquariums.com/sharks/bala-shark/' },
      { label: 'FishBase — Balantiocheilos melanopterus', url: 'https://www.fishbase.se/summary/Balantiocheilos-melanopterus.html' }
    ]
  },
  'myxocyprinus-asiaticus': {
    id: 'myxocyprinus-asiaticus', status: 'research-incomplete', reviewedOn: '2027-01-01',
    identification: 'Chinese High-fin Banded Shark — Myxocyprinus asiaticus (Bleeker, 1864), a large freshwater sucker from the Yangtze basin. It is not a true shark and is not a tropical cyprinid.',
    adultSizeAndFootprint: 'Usually 60–90 cm in long-term care. TF&A gives 300 US gal as a minimum, but a very large cool-water aquarium or pond is the appropriate adult housing scale.',
    originAndHabitat: 'Yangtze River basin in China. Juveniles inhabit flowing, oxygen-rich river sections; adults move into larger river channels and deeper water.',
    waterAndStability: 'Cool freshwater: 15–24°C, pH 6.8–7.8. Do not house it permanently in a warm tropical aquarium. Maintain high oxygenation, stable water and very strong filtration.',
    flowOxygenSubstrate: 'Large cool-water system with open swimming space, strong current and high dissolved oxygen. A pond or very large aquarium is needed as the fish grows; avoid sharp décor and cramped turning space.',
    socialBehaviour: 'Generally peaceful but becomes enormous. Long-term social and group requirements are not sufficiently established for a typical home aquarium; do not buy a juvenile without adult pond-scale housing.',
    dietAndHealth: 'Omnivorous grazer. Provide algae/biofilm, sinking herbivore pellets, blanched vegetables and suitable invertebrate foods. Feed controlled portions and remove leftovers; the large adult produces substantial waste.',
    lifespanGrowthSourcing: 'TF&A reports 60–90 cm and describes it as a pond fish as an adult. Juveniles have a striking high dorsal fin that changes as the fish matures.',
    breeding: 'Reliable aquarium breeding details are incomplete; spawning is associated with large river systems and is not a routine home-aquarium event.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for an advanced keeper with a very large cool-water aquarium or pond. It is unsuitable for ordinary tropical community tanks.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult size, lifespan and long-term tank footprint vary by source.', 'Temperature requirements change with life stage; a single warm tropical target is inappropriate.', 'Group size and aquarium breeding details need additional specialist evidence.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Chinese High Fin Banded Shark', url: 'https://tropicalfishandaquariums.com/sharks/chinese-high-fin-banded-shark/' },
      { label: 'FishBase — Myxocyprinus asiaticus', url: 'https://www.fishbase.se/summary/Myxocyprinus-asiaticus.html' }
    ]
  }
};

const TFA_SHARKS_APPLIED_NOTES = [
  "The aquarium-trade label freshwater shark is a shape-based name, not a taxonomic group. Red-tail, rainbow and bala sharks are cyprinids; Columbian and iridescent sharks are catfish; Chinese high-fin banded shark is a sucker.",
  "Bala Sharks are active schooling fish and need a long aquarium and a group; red-tail and rainbow sharks are territorial bottom fish and are usually kept singly.",
  "The Chinese High-fin Banded Shark is a cool-water, very large sucker. Do not use a tropical temperature range or a small-tank juvenile estimate for adult planning.",
  "Garra and algae-eating cyprinids need clean, oxygen-rich water and grazing surfaces; the Chinese Algae Eater can become territorial as it grows.",
  "Columbian Shark is a brackish-tolerant catfish and should not inherit the freshwater water target of the cyprinid shark-shaped fish.",
  "All shark-shaped freshwater fish need adult-size planning before purchase; many juveniles are sold far smaller than their eventual size."
];
for (const profile of Object.values(FRESHWATER_FISH_RESEARCH_BATCH_38)) {
  profile.appliedResearchNotes = [{
    section: "Tropical Fish & Aquariums — Freshwater Sharks comparison",
    notes: TFA_SHARKS_APPLIED_NOTES
  }];
}
