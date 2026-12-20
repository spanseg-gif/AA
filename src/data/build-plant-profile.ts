import type { PlantCatalogueRecord } from './plant-catalogue';
import type { ResearchField, StructuredSpeciesProfile } from '../domain/species-profile';

const unknown = <T,>(reason: string): ResearchField<T> => ({ status: 'not-researched', reason });
const supported = <T,>(value: T, evidenceIds: string[], note?: string): ResearchField<T> =>
  ({ status: 'supported', value, evidenceIds, confidence: 'moderate', ...(note ? { note } : {}) });

/** Converts the plant catalogue's researched facts into the same in-app profile UI used by animals. */
export function buildPlantStructuredProfile(record: PlantCatalogueRecord): StructuredSpeciesProfile {
  const evidence = (record.researchReferences?.length
    ? record.researchReferences
    : [{ title: record.evidenceLabel, publisher: 'Aquarium Adventures research register', url: record.evidenceUrl, supports: ['Plant identity and care summary'], limitations: 'Evidence level is recorded on the catalogue entry; confirm source scope before publication.' }]
  ).map((source, index) => ({
    id: `${record.id}-plant-evidence-${index + 1}`,
    title: source.title,
    publisher: source.publisher,
    url: source.url,
    accessedAt: '2026-12-20',
    sourceType: 'specialist-husbandry' as const,
    supports: source.supports,
    limitations: source.limitations || 'Source scope and regional applicability require review.',
  }));
  const evidenceIds = evidence.map(item => item.id);
  const care = record.care;
  return {
    identity: {
      canonicalId: record.id,
      commonName: record.commonName,
      acceptedScientificName: record.scientificName,
      synonyms: record.aliases,
      organismGroup: 'plant',
      identificationNotes: record.summary,
    },
    lifecycle: 'research-in-progress',
    water: {
      waterTypes: supported(record.waterTypes, evidenceIds),
      temperatureC: unknown('Species-specific temperature range not yet verified.'),
      pH: unknown('Species-specific pH range not yet verified.'),
      gh: unknown('Hardness requirements not yet verified.'),
      kh: unknown('Carbonate hardness requirements not yet verified.'),
      salinity: unknown('Salinity tolerance not yet verified.'),
      flow: unknown('Flow preference not yet verified.'),
      oxygenation: unknown('Not applicable as a plant care field unless species-specific oxygen effects are documented.'),
      stability: unknown('Water stability requirements not yet verified.'),
    },
    aquarium: {
      adultSize: unknown('Plant height and spread are recorded in the plant-specific profile below, not as animal adult size.'),
      lifespan: unknown('Lifespan not yet verified.'),
      minimumFootprint: unknown('Minimum footprint not yet verified.'),
      substrate: unknown('Substrate needs require species-specific research.'),
      plantingAndCover: supported(care.plantingOrAttachment, evidenceIds),
      lighting: supported(care.lightDemand, evidenceIds),
      filtration: unknown('Filtration effects not yet researched.'),
      activityZone: supported(care.placement, evidenceIds),
    },
    feeding: {
      dietaryGuild: unknown('Plants are not assigned an animal dietary guild.'),
      naturalDiet: unknown('Not applicable to a photosynthetic plant.'),
      preparedFoods: unknown('Not applicable.'),
      frozenFoods: unknown('Not applicable.'),
      liveFoods: unknown('Not applicable.'),
      plantAndAlgaeFoods: unknown('Not applicable.'),
      feedingZone: unknown('Not applicable.'),
      frequencyAndPortion: unknown('Not applicable.'),
      nutritionalCautions: unknown('Plant nutrient requirements are recorded in the plant-specific profile.'),
    },
    behaviour: {
      temperament: unknown('Not applicable to plants.'),
      activity: unknown('Not applicable to plants.'),
      socialSystem: unknown('Not applicable to plants.'),
      minimumGroupOrSexRatio: unknown('Not applicable to plants.'),
      territoriality: unknown('Not applicable to plants.'),
      aggressionAndFinNipping: unknown('Not applicable to plants.'),
      predationAndTankmateRisks: unknown('Herbivory and plant-eating compatibility require species-specific review.'),
      breedingRelatedBehaviour: unknown('Not applicable to plants.'),
    },
    breeding: {
      reproductiveMode: supported('Vegetative propagation: ' + care.propagation, evidenceIds),
      sexualDifferences: unknown('Sexual reproduction and flower/seed biology not yet researched.'),
      maturity: unknown('Not yet researched.'),
      courtship: unknown('Not applicable unless species-specific sexual reproduction is documented.'),
      matingOrSpawningSequence: unknown('Not yet researched.'),
      triggersAndConditions: unknown('Propagation triggers require further research.'),
      eggsOrEmbryos: unknown('Not applicable to vegetative propagation.'),
      gestationOrIncubation: unknown('Not applicable to vegetative propagation.'),
      hatchingOrBirth: unknown('Not applicable to vegetative propagation.'),
      larvalOrFryDevelopment: unknown('Not applicable to vegetative propagation.'),
      parentalCare: unknown('Not applicable to vegetative propagation.'),
      offspringDietAndRearing: unknown('Not applicable.'),
      broodSizeAndFrequency: unknown('Not applicable.'),
      hybridisationRisk: unknown('Hybridisation/identification risk requires further research.'),
      breedingDifficulty: unknown('Propagation difficulty not assessed.'),
      commonBreedingFailures: unknown('Propagation failure modes not yet researched.'),
    },
    stewardship: {
      healthSensitivities: unknown('Plant health and pest sensitivities require further research.'),
      conservationStatus: unknown('Conservation status not yet assessed.'),
      southAfricanLegalStatus: supported(record.southAfricaRegulatoryReview, evidenceIds, record.regulatoryFlag || 'Regulatory review remains open; this is not a legal clearance.'),
      invasiveAndBiosecurityRisk: supported(record.regulatoryFlag || 'Biosecurity review pending; do not release aquarium plants into natural waterways.', evidenceIds),
      sourcingAndCaptiveBreeding: unknown('Responsible sourcing and nursery propagation status not yet verified.'),
    },
    plant: {
      growthForm: supported(care.growthForm, evidenceIds),
      placement: supported(care.placement, evidenceIds),
      lightDemand: supported(care.lightDemand, evidenceIds),
      co2Demand: supported(care.co2Demand, evidenceIds),
      nutrientDemand: unknown('Nutrient dosing and substrate demand require further verification.'),
      growthRate: supported(care.growthRate, evidenceIds),
      propagation: supported(care.propagation, evidenceIds),
      emersedAndSubmersedForms: supported(care.notes.join(' '), evidenceIds, care.typicalHeight),
    },
    images: [],
    evidence,
    lastResearchedAt: '2026-12-20',
    unresolvedQuestions: [
      ...(record.researchSummary || []),
      'Verify source evidence and accepted taxonomy before publication.',
      'Complete temperature, pH, hardness, nutrient, CO2, mature spread and legal review.',
    ],
    researchSummary: [record.summary, ...(record.researchSummary || []), `Growth rate: ${care.growthRate}; typical height: ${care.typicalHeight}; CO2: ${care.co2Demand}.`],
  };
}
