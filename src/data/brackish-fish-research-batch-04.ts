import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;

const feeding = [
  'Adult feeding frequency: No species-specific captive schedule was verified. One small, measured evening feeding daily is a practical starting point only; adjust to body condition and uneaten food.',
  'Juvenile feeding frequency: No verified juvenile schedule was found. Offer small, suitably sized meals daily during active growth and confirm that food reaches the fish.',
  'Fry feeding frequency: Captive breeding and fry-rearing schedules are not documented in the sources reviewed.',
  'Suitable food types: Benthic invertebrates are the documented natural food category. Aquarium foods reported include bloodworm, brine shrimp and finely chopped seafood; offer appropriately sized sinking foods.',
  'Feeding behaviour and method: A bottom-feeding, cryptic sole. It feeds mainly in the evening according to aquarium trade observations; use target feeding to place food directly on the sand near the fish.',
  'Portion sizes: No measured species-specific ration is available. Begin with a small portion that is consumed promptly and adjust using body condition and observed intake.',
  'Feeding access in community aquariums: Slow feeding makes it vulnerable to being outcompeted. Choose calm, non-competitive tankmates and ensure the sole receives food before faster fish remove it.',
  'Leftover food and removal: Remove uneaten meaty food promptly from the sand and siphon trapped organic waste without disturbing the fish unnecessarily.',
  'Signs of underfeeding: Progressive thinning, poor body condition, reduced activity or repeated failure to locate food; check competition and health as well as ration size.',
  'Signs of overfeeding: Persistent food remains, excess organic debris, fouled sand or declining water quality. Do not leave meaty foods to decay in the substrate.'
];

const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({
  id,
  status: 'research-incomplete',
  ...data,
});

export const BRACKISH_FISH_RESEARCH_BATCH_04: Record<string, Draft> = {
  'brachirus-panoides': profile('brachirus-panoides', {
    reviewedOn: '2026-12-27',
    identification: 'Indian Tongue Sole — Brachirus panoides (Bleeker, 1851), a true sole in the family Soleidae. Aquarium trade names include Freshwater Sole, False Freshwater Sole, False Pan Sole and Tonguefish. Older combinations include Euryglossa panoides and Synaptura panoides; retain these as search aliases, not separate catalogue entries.',
    adultSizeAndFootprint: 'Maximum recorded length is about 20 cm total length. It is a flat, bottom-dwelling fish, so usable floor area matters more than tank height. A specialist atlas recommends a large aquarium in the 151–341 L class, with a typical example around 284 L and a 122 × 46 cm base. Treat this as a conservative specialist recommendation, not a scientifically validated minimum.',
    originAndHabitat: 'Recorded from Thailand to Indonesia. It lives on the bottom in estuaries and lower river reaches, including freshwater-influenced river mouths. Adults are commonly reported from river mouths; juveniles have been collected in freshwater. Do not assume every specimen has been collected at the same salinity.',
    waterAndStability: 'Euryhaline, with freshwater and brackish habitat records. Aquarium specialist guidance favours a slight salt addition for long-term keeping, while juvenile specimens have been collected in pure freshwater. No reliable species-specific SG, ppt, temperature, pH or hardness target was established in the reviewed sources. Do not copy a general brackish range or prescribe a fixed salinity without confirming collection history and acclimation.',
    flowOxygenSubstrate: 'Provide a broad, open bottom with fine, soft sand that the fish can rest on or partly bury in. Maintain clean, well-filtered, well-oxygenated water. Its natural habitat includes estuary bottoms and lower river channels; a precise aquarium current target is not established, so avoid assuming it requires strong flow.',
    socialBehaviour: 'A cryptic, slow-moving bottom fish. Aquarium observations describe it as peaceful, but it is a slow feeder and can lose food to fast tankmates. A minimum group size and conspecific social requirements are not documented; do not invent a shoal requirement.',
    dietAndHealth: 'Natural diet is benthic invertebrates. Aquarium feeding reports include bloodworm, brine shrimp and finely chopped seafood. Feed sinking foods near the fish, preferably when activity increases in the evening, and confirm that it is actually eating. Species-specific disease patterns and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum recorded length is approximately 20 cm TL. Captive lifespan, growth rate and captive-breeding availability were not verified. Trade labels can be broad; confirm the specimen against Brachirus panoides rather than assuming every fish sold as “freshwater sole” is this species.',
    breeding: 'Courtship, spawning, eggs, larval development and captive breeding are not documented in the sources reviewed. Do not infer a breeding protocol from other soles or flatfish.',
    communitySuitability: {
      verdict: 'Conditional',
      reason: 'Potentially suitable only with calm tankmates that will not outcompete a slow, bottom-feeding fish and with a broad soft-sand footprint. Avoid fast, boisterous feeders and small benthic invertebrates that may be taken as food. Match salinity to the specimen’s collection and acclimation history; do not treat freshwater trade acclimation as proof that all adults should be kept permanently in freshwater.'
    },
    southAfricaLegal: 'Current South African import, possession, transport and invasive-species requirements have not been verified against official schedules. Check before acquisition or movement; never release aquarium fish.',
    unresolved: [
      'Verify the exact salinity and acclimation history of individual traded specimens; no universal SG or ppt target is established.',
      'Confirm species-specific temperature, pH, GH and KH ranges from primary field data.',
      'Establish a defensible minimum footprint and adult bioload recommendation; the large-tank figure is a specialist recommendation only.',
      'Verify captive lifespan, growth rate, sex differences and health sensitivities.',
      'Research species-specific reproductive biology and whether captive breeding has ever been documented.',
      'Check current South African import, possession and invasive-species requirements.'
    ],
    sources: [
      { label: 'FishBase — Brachirus panoides', url: 'https://www.fishbase.se/summary/Brachirus_panoides.html' },
      { label: 'Aquarist Atlas — Brachirus panoides', url: 'https://www.aquaristatlas.com/oddballs/brachirus-panoides/' },
      { label: 'Aquarium Glaser — Euryglossa panoides', url: 'https://www.aquariumglaser.de/en/26-flatfishes/euryglossa_panoides_en/' },
      { label: 'Eschmeyer’s Catalog of Fishes — Brachirus panoides', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=57489' },
      { label: 'Wazeer’s Aquariums — Freshwater Sole', url: 'https://www.wazeersaquariums.co.za/tropical/brackish-water-fish/monos-archers-assorted/sole-fish' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult maximum is approximately 20 cm TL. Prioritise a broad sand-covered footprint; a specialist recommendation is 151–341 L, with a typical example around 284 L and a 122 × 46 cm base. This is not a validated minimum.'] },
      { section: '4. Water parameters', notes: ['Naturally euryhaline; recorded in freshwater and brackish lower rivers/estuaries. Juveniles have been collected in freshwater, while adult river-mouth records support a slight salt addition as a long-term option. No exact SG/ppt or species-specific temperature/pH/hardness range is verified.'] },
      { section: '6. Feeding and nutrition', notes: feeding },
      { section: '9. Breeding and reproduction', notes: ['No verified species-specific courtship, spawning, egg, larval or captive-breeding information was found. Keep these fields unresolved rather than borrowing from other flatfish.'] }
    ]
  })
};
