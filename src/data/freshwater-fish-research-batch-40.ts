import type { FishResearchProfile } from './fish-research-profiles';

export const FRESHWATER_FISH_RESEARCH_BATCH_40: Record<string, FishResearchProfile> = {
  'poeciliopsis-gracilis': {
    id: 'poeciliopsis-gracilis',
    status: 'research-incomplete',
    reviewedOn: '2027-01-02',
    identification: 'Porthole Livebearer — Poeciliopsis gracilis (Heckel, 1848), a small Central American poeciliid recognised by the row of rounded dark flank spots. It is a distinct species, not a Guppy, Endler or Mosquitofish.',
    adultSizeAndFootprint: 'Specialist sources report males around 4 cm standard length and females around 5 cm standard length. FishBase reports a maximum of 9 cm total length for male/unsexed specimens; these are different measurements and should not be treated as a direct conflict. A species-specific minimum aquarium volume is not established by the available evidence.',
    originAndHabitat: 'Native to southern Mexico through Honduras. Occurs in freshwater rivers and slow-moving waters including ditches and irrigation canals; introduced populations are also documented outside its native range.',
    waterAndStability: 'Freshwater: approximately 24–28°C and pH 6.5–7.8 from FishBase and TF&A species-level guidance. FishBase records tolerance of hard water up to about 25 dH, but a preferred GH/KH range is not established. Do not add aquarium salt by default; no brackish requirement is demonstrated.',
    flowOxygenSubstrate: 'Use a fully cycled, planted aquarium with gentle filtration, good oxygenation, dense vegetation or fine-leaved cover around the margins and open swimming space. Fit a secure lid because specialist keepers report jumping.',
    socialBehaviour: 'A generally peaceful, active livebearer. Keep a small group with enough females to reduce persistent male attention; TF&A gives the general livebearer ratio of one male to two or three females, but a species-specific optimum has not been established. Provide plant cover and watch for females being harassed.',
    dietAndHealth: 'Omnivorous. Accepts quality flake foods and small live or frozen foods such as baby brine shrimp and microworms; include vegetable matter as part of a varied poeciliid diet. Feed small measured portions once or twice daily and remove uneaten food. Do not assume it will accept every prepared food immediately.',
    lifespanGrowthSourcing: 'A dependable aquarium lifespan range and current South African trade availability were not established in this review. Verify the identity of specialist-bred stock because the species is less common than Guppies, Platies and Mollies.',
    breeding: 'Livebearer with internal fertilisation and free-swimming fry. FishBase reports broods of about 10–50 young; a specialist hobby account reports smaller broods in its own stock. Brood size varies with female size and condition. Provide dense plant cover for fry; do not promise a fixed birth interval or survival rate.',
    communitySuitability: {
      verdict: 'Conditional',
      reason: 'Potentially suitable with similarly small, peaceful freshwater fish that tolerate its temperature and water range. Avoid large predators, persistent fin-nippers and tankmates that outcompete it for food. Protect fry with dense vegetation; adult fish may eat some young.'
    },
    southAfricaLegal: '',
    unresolved: [
      'Typical adult size should be confirmed with additional captive-bred specimens; published maximum total length and standard-length measurements are not directly comparable.',
      'No multi-source preferred GH/KH range or species-specific minimum aquarium volume was established.',
      'Current South African captive-bred availability and trade identity were not verified.',
      'A dependable lifespan range and repeatable captive breeding schedule were not established.'
    ],
    appliedResearchNotes: [
      {
        section: 'Tropical Fish & Aquariums — Livebearer group comparison',
        notes: [
          'Use the species-specific temperature, pH and hardness evidence rather than applying one broad livebearer range to every species. This record remains Freshwater-only; salt tolerance in other livebearers is not a reason to create a second water-category entry.',
          'A female-biased group can reduce persistent courtship pressure, but the exact ratio should be adjusted to the species and observed behaviour. Provide dense plant cover and watch for females being harassed.',
          'Livebearers are omnivorous. Combine quality prepared foods with plant/spirulina foods and appropriately sized live or frozen invertebrates; feed measured adult portions and give fry several small feeds with suitably tiny first foods.',
          'Livebearers give birth to free-swimming young after internal fertilisation. Brood size and intervals vary by species, and adults may eat fry; plant cover improves survival but does not guarantee a self-sustaining colony.',
          'Maintain species identity: Guppies and Endlers can hybridise, while platies and swordtails may also hybridise. Keep pure lines separate where identity matters.'
        ]
      }
    ],
    sources: [
      { label: 'Tropical Fish & Aquariums — Livebearers', url: 'https://tropicalfishandaquariums.com/livebearers/' },
      { label: 'FishBase — Poeciliopsis gracilis', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=3229&lang=English' },
      { label: 'GBIF — Poeciliopsis gracilis', url: 'https://www.gbif.org/taxon/4KSTG' },
      { label: 'Chicago Livebearer Association — Porthole Livebearer', url: 'https://www.chicagolivebearer.com/index.php/livebearer-profiles/49-poecilopsis-gracilus' },
      { label: 'U.S. Fish and Wildlife Service — Porthole Livebearer ecological profile', url: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Porthole-Livebearer.pdf' }
    ]
  }
};
