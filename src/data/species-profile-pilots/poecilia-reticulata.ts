import type { StructuredSpeciesProfile, ResearchField } from '../../domain/species-profile';

const unknown = <T,>(): ResearchField<T> => ({
  status: 'not-researched',
  reason: 'Not yet researched to the required evidence standard.',
});

/**
 * First structured research pilot. This is deliberately not a reviewed or
 * published profile. Conflicting brood-size figures remain visible rather
 * than being averaged into a misleading single number.
 */
export const GUPPY_PROFILE_PILOT: StructuredSpeciesProfile = {
  identity: {
    canonicalId: 'poecilia-reticulata',
    commonName: 'Guppy',
    acceptedScientificName: 'Poecilia reticulata',
    synonyms: [],
    tradeNames: ['Fancy guppy'],
    organismGroup: 'fish',
    nativeRange: 'Northern South America and parts of the southern Caribbean; verify locality-specific records before using a narrower range.',
    identificationNotes: 'Males are generally smaller and more colourful, with a gonopodium (modified anal fin); females are larger and deeper-bodied. Selectively bred strains vary substantially.',
  },
  lifecycle: 'research-in-progress',
  water: {
    waterTypes: { status: 'supported', value: ['Freshwater'], evidenceIds: ['sf-guppy', 'fluval-guppy'], confidence: 'high', note: 'Some populations tolerate brackish conditions; this freshwater pilot does not establish a universal salinity tolerance.' },
    temperatureC: { status: 'supported', value: { minimum: 17, maximum: 28, unit: '°C', context: 'Seriously Fish species profile range; captive strains and locality may differ.' }, evidenceIds: ['sf-guppy'], confidence: 'moderate' },
    pH: { status: 'supported', value: { minimum: 7, maximum: 8.5, unit: 'pH' }, evidenceIds: ['sf-guppy'], confidence: 'moderate' },
    gh: { status: 'supported', value: { minimum: 8, maximum: 30, unit: 'dGH' }, evidenceIds: ['sf-guppy'], confidence: 'moderate' },
    kh: unknown(),
    salinity: unknown(),
    flow: { status: 'supported', value: 'Avoid strong currents; calmer planted water is preferred.', evidenceIds: ['sf-guppy', 'aquainfo-guppy'], confidence: 'moderate' },
    oxygenation: unknown(),
    stability: unknown(),
  },
  aquarium: {
    adultSize: { status: 'supported', value: { value: 60, unit: 'mm', measurement: 'standard-length', note: 'Maximum figure reported by Seriously Fish; typical ornamental strains may be smaller.' }, evidenceIds: ['sf-guppy'], confidence: 'moderate' },
    lifespan: unknown(),
    minimumFootprint: { status: 'supported', value: { length: 45, width: 30, unit: 'cm', volumeLitres: 41, context: 'Seriously Fish recommendation; reproduction rate means additional grow-out space may be needed.' }, evidenceIds: ['sf-guppy'], confidence: 'moderate' },
    substrate: unknown(),
    plantingAndCover: { status: 'supported', value: 'Dense planting and floating vegetation provide cover for fry and improve their chances of survival.', evidenceIds: ['sf-guppy', 'fluval-guppy', 'aquainfo-guppy'], confidence: 'high' },
    lighting: unknown(),
    filtration: unknown(),
    activityZone: unknown(),
  },
  feeding: {
    dietaryGuild: { status: 'supported', value: ['Omnivore', 'Primarily insectivorous in the wild'], evidenceIds: ['sf-guppy', 'fws-guppy'], confidence: 'moderate' },
    naturalDiet: { status: 'supported', value: 'Wild diet includes small insects/invertebrates and other small food items; sources also report algae and detritus.', evidenceIds: ['fws-guppy', 'gisd-guppy'], confidence: 'moderate' },
    preparedFoods: { status: 'supported', value: ['Small quality flakes', 'Micro pellets'], evidenceIds: ['fluval-guppy', 'aquainfo-guppy'], confidence: 'moderate' },
    frozenFoods: { status: 'supported', value: ['Suitable small frozen invertebrate foods'], evidenceIds: ['fluval-guppy'], confidence: 'limited' },
    liveFoods: { status: 'supported', value: ['Suitable small live invertebrates'], evidenceIds: ['fluval-guppy'], confidence: 'limited' },
    plantAndAlgaeFoods: unknown(),
    feedingZone: unknown(),
    frequencyAndPortion: unknown(),
    nutritionalCautions: unknown(),
  },
  behaviour: {
    temperament: { status: 'supported', value: 'Generally peaceful, but persistent male courtship can harass females; individual and strain differences occur.', evidenceIds: ['sf-guppy', 'fluval-guppy'], confidence: 'moderate' },
    activity: { status: 'supported', value: 'Active swimmer.', evidenceIds: ['fluval-guppy'], confidence: 'moderate' },
    socialSystem: { status: 'supported', value: 'Social livebearer; plan for mixed-sex groups to avoid excessive pressure on individual females and for rapid population growth.', evidenceIds: ['sf-guppy', 'fluval-guppy'], confidence: 'moderate' },
    minimumGroupOrSexRatio: { status: 'supported', value: 'Several females per male are recommended by specialist husbandry guidance; one manufacturer guide specifies at least two females per male. Treat exact ratio as husbandry guidance, not a fixed biological threshold.', evidenceIds: ['sf-guppy', 'fluval-guppy'], confidence: 'moderate' },
    territoriality: unknown(),
    aggressionAndFinNipping: unknown(),
    predationAndTankmateRisks: { status: 'supported', value: 'Adults may consume their own fry. Do not assume newborns are safe in a community tank.', evidenceIds: ['sf-guppy', 'fws-guppy'], confidence: 'high' },
    breedingRelatedBehaviour: { status: 'supported', value: 'Males repeatedly pursue females and attempt mating; persistent courtship can become stressful when females cannot avoid males.', evidenceIds: ['sf-guppy', 'fws-guppy'], confidence: 'high' },
  },
  breeding: {
    reproductiveMode: { status: 'supported', value: 'Internal fertilisation and livebearing (viviparous/livebearing poeciliid). Embryos develop inside the female; she gives birth to free-swimming young rather than laying an external egg clutch.', evidenceIds: ['sf-guppy', 'fws-guppy', 'aquainfo-guppy'], confidence: 'high' },
    sexualDifferences: { status: 'supported', value: 'Males are usually smaller and more colourful, with a modified anal fin called a gonopodium used to transfer sperm. Females are larger and deeper-bodied; a dark gravid spot may become conspicuous during pregnancy. Selective breeding can make colour alone unreliable.', evidenceIds: ['sf-guppy', 'fws-guppy'], confidence: 'high' },
    maturity: { status: 'supported', value: 'A US Fish and Wildlife Service summary citing Froese and Pauly reports males maturing at about 2 months and females at about 3 months; maturity varies with population and conditions.', evidenceIds: ['fws-guppy'], confidence: 'moderate' },
    courtship: { status: 'supported', value: 'Males continuously pursue females and make repeated mating attempts. Provide multiple females per male and visual refuge so one female is not subjected to constant attention.', evidenceIds: ['sf-guppy', 'fws-guppy'], confidence: 'high' },
    matingOrSpawningSequence: { status: 'supported', value: 'The male uses the gonopodium to transfer sperm during internal fertilisation. There is no external spawning display, nest or egg deposition.', evidenceIds: ['fws-guppy', 'gisd-guppy', 'aquainfo-guppy'], confidence: 'high' },
    triggersAndConditions: { status: 'supported', value: 'No special spawning trigger is normally required. A healthy mature female housed with a male may reproduce repeatedly. AquaInfo cautions that deliberate temperature manipulation is not beneficial and prolonged high temperatures may harm health.', evidenceIds: ['aquainfo-guppy', 'sf-guppy'], confidence: 'moderate' },
    eggsOrEmbryos: { status: 'supported', value: 'Embryos develop internally in the female; there is no external egg clutch to collect or incubate.', evidenceIds: ['aquainfo-guppy', 'fws-guppy'], confidence: 'high' },
    gestationOrIncubation: { status: 'supported', value: 'Approximately 4–6 weeks is reported by FishBase-derived and specialist sources; temperature, female condition and population/strain can affect timing.', evidenceIds: ['sf-guppy', 'fws-guppy', 'aquainfo-guppy'], confidence: 'high' },
    hatchingOrBirth: { status: 'supported', value: 'The female gives birth to live, free-swimming fry. Young generally swim soon after birth.', evidenceIds: ['aquainfo-guppy', 'fws-guppy'], confidence: 'high' },
    larvalOrFryDevelopment: { status: 'supported', value: 'Fry are miniature free-swimming fish rather than an aquatic larval stage requiring a saltwater or planktonic phase. Separate rearing space or dense fine-leaved/floating plants can improve survival.', evidenceIds: ['sf-guppy', 'aquainfo-guppy'], confidence: 'moderate' },
    parentalCare: { status: 'supported', value: 'No parental care is provided. Adults, including the mother, may eat the fry. Dense cover or separation is needed if the goal is to maximise survival.', evidenceIds: ['sf-guppy', 'fws-guppy', 'fluval-guppy'], confidence: 'high' },
    offspringDietAndRearing: { status: 'supported', value: 'Specialist aquarium guidance reports fry can take finely crushed flake and appropriately sized live/frozen foods such as baby brine shrimp. Keep water clean and stable and provide adequate grow-out space.', evidenceIds: ['tropicalfreshwater-guppy', 'stonehouse-guppy'], confidence: 'moderate' },
    broodSizeAndFrequency: {
      status: 'conflicting',
      alternatives: [
        { value: '5–100 young per brood', evidenceIds: ['sf-guppy'], note: 'Broad range reported in the Seriously Fish species profile.' },
        { value: '20–40 live young per brood', evidenceIds: ['fws-guppy'], note: 'Fish and Wildlife summary citing FishBase-derived literature.' },
      ],
      resolutionNote: 'Do not average these figures. Brood size varies with female size, age, condition, population and husbandry; retain both reported ranges pending a stronger population-specific synthesis. Females may store sperm and produce later broods without a new mating.',
    },
    hybridisationRisk: unknown(),
    breedingDifficulty: { status: 'supported', value: 'easy', evidenceIds: ['sf-guppy', 'stonehouse-guppy'], confidence: 'high', note: 'Easy to reproduce; controlling population growth and maintaining selected strains are separate challenges.' },
    commonBreedingFailures: { status: 'supported', value: 'Likely practical problems include fry being eaten, persistent male harassment of females, insufficient grow-out capacity, and unplanned reproduction because females can retain viable sperm after mating.', evidenceIds: ['sf-guppy', 'aquainfo-guppy'], confidence: 'moderate' },
  },
  stewardship: {
    healthSensitivities: { status: 'provisional', value: 'Seriously Fish warns that some commercially bred guppies may be weakened by inbreeding and intensive production. This is a trade-quality caution, not a diagnosis for every strain.', evidenceIds: ['sf-guppy'], confidence: 'limited' },
    conservationStatus: unknown(),
    southAfricanLegalStatus: unknown(),
    invasiveAndBiosecurityRisk: { status: 'supported', value: 'Guppies have been introduced outside their native range. Never release aquarium fish or fry into natural waters.', evidenceIds: ['sf-guppy', 'gisd-guppy'], confidence: 'high' },
    sourcingAndCaptiveBreeding: { status: 'supported', value: 'Most aquarium guppies are commercially captive-bred; verify supplier provenance and stock health. Wild-type populations and ornamental strains should not be assumed interchangeable.', evidenceIds: ['sf-guppy'], confidence: 'moderate' },
  },
  images: [{
    identityConfidence: 'unverified',
    status: 'pending-verification',
    placeholderLabel: 'Guppy photograph pending species/morph and image-rights verification',
  }],
  evidence: [
    { id: 'sf-guppy', title: 'Poecilia reticulata (Guppy)', publisher: 'Seriously Fish', url: 'https://www.seriouslyfish.com/species/poecilia-reticulata', accessedAt: '2026-12-19', sourceType: 'specialist-husbandry', supports: ['water', 'aquarium', 'diet', 'behaviour', 'breeding', 'stewardship'], limitations: 'Specialist aquarium species profile; brood-size range is broad and should not be treated as a guaranteed typical litter.' },
    { id: 'fws-guppy', title: 'Ecological Risk Screening Summary: Guppy (Poecilia reticulata)', publisher: 'US Fish and Wildlife Service', url: 'https://www.fws.gov/sites/default/files/documents/2026-08/ecological-risk-screening-summary-guppy-jun-2026.pdf', accessedAt: '2026-12-19', sourceType: 'government', supports: ['sexual dimorphism', 'maturity', 'internal fertilisation', 'sperm storage', 'gestation', 'live birth', 'parental care'], limitations: 'Secondary summary drawing on cited biological literature; its reported brood-size figure differs from Seriously Fish.' },
    { id: 'fluval-guppy', title: 'Species Spotlight: Guppy', publisher: 'Fluval', url: 'https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Guppy_EN.pdf', accessedAt: '2026-12-19', sourceType: 'specialist-husbandry', supports: ['diet', 'behaviour', 'sex ratio', 'fry predation', 'water'], limitations: 'Manufacturer care sheet; used as supporting husbandry guidance, not as sole authority for reproductive biology.' },
    { id: 'aquainfo-guppy', title: 'Guppy (Poecilia reticulata): care and breeding', publisher: 'AquaInfo', url: 'https://aquainfo.nl/en/article/poecilia-reticulata-guppy/', accessedAt: '2026-12-19', sourceType: 'specialist-husbandry', supports: ['internal embryo development', 'gestation', 'birth', 'sperm storage', 'breeding triggers', 'fry survival'], limitations: 'Specialist secondary source; exact timing varies by strain and conditions.' },
    { id: 'gisd-guppy', title: 'Global Invasive Species Database: Poecilia reticulata', publisher: 'IUCN/SSC Invasive Species Specialist Group', url: 'https://www.iucngisd.org/gisd/speciesname/Poecilia%2Breticulata', accessedAt: '2026-12-19', sourceType: 'conservation', supports: ['reproductive biology', 'introduced range', 'invasive risk'], limitations: 'Older compiled invasive-species account; its reproductive summary cites FishBase.' },
    { id: 'tropicalfreshwater-guppy', title: 'Guppy (Poecilia reticulata)', publisher: 'Tropical Freshwater Fish', url: 'https://tropicalfreshwaterfish.com/species/Poecilia_reticulata.html', accessedAt: '2026-12-19', sourceType: 'specialist-husbandry', supports: ['fry diet', 'fry rearing'], limitations: 'Hobby husbandry source; used only as supporting guidance.' },
    { id: 'stonehouse-guppy', title: 'Breeding Guppy', publisher: 'Stonehouse Aquatics', url: 'https://stonehouseaquatics.co.uk/breeding/guppy/', accessedAt: '2026-12-19', sourceType: 'specialist-husbandry', supports: ['breeding difficulty', 'fry feeding', 'population growth'], limitations: 'Hobby breeder source; not used as the sole authority for biological ranges.' },
  ],
  lastResearchedAt: '2026-12-19',
  unresolvedQuestions: [
    'Verify South African invasive-species and possession/transport status from current official legislation.',
    'Review population-specific and selectively bred strain differences.',
    'Add a peer-reviewed primary source synthesis for brood size and reproductive interval.',
    'Verify image identity, depicted strain/sex and commercial-use licence before using a photograph.',
    'Complete lifespan, KH, oxygenation, health and full aquarium setup fields.',
  ],
};
