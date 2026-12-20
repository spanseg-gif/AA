import type { WaterType } from './taxonomy';

/**
 * Evidence-first species profile contract.
 * A field is never represented by a bare string/number: its research state and
 * supporting sources travel with the value into the UI and publication review.
 */
export type ResearchConfidence = 'high' | 'moderate' | 'limited';
export type ResearchFieldStatus =
  | 'supported'
  | 'conflicting'
  | 'provisional'
  | 'not-researched'
  | 'not-applicable';

export interface ProfileEvidence {
  id: string;
  title: string;
  publisher?: string;
  author?: string;
  url: string;
  publishedAt?: string;
  accessedAt: string;
  sourceType: 'primary-study' | 'scientific-reference' | 'specialist-husbandry' | 'government' | 'conservation' | 'other';
  supports: string[];
  limitations?: string;
}

export type ResearchField<T> =
  | { status: 'supported' | 'provisional'; value: T; evidenceIds: string[]; confidence: ResearchConfidence; note?: string }
  | { status: 'conflicting'; alternatives: Array<{ value: T; evidenceIds: string[]; note?: string }>; resolutionNote?: string }
  | { status: 'not-researched'; reason?: string }
  | { status: 'not-applicable'; reason: string };

export interface NumericRange {
  minimum?: number;
  maximum?: number;
  preferredMinimum?: number;
  preferredMaximum?: number;
  unit: string;
  context?: string;
}

export interface OrganismIdentity {
  canonicalId: string;
  commonName: string;
  acceptedScientificName?: string;
  synonyms: string[];
  tradeNames?: string[];
  identificationNotes?: string;
  organismGroup: 'fish' | 'shrimp' | 'crustacean' | 'snail' | 'mollusc' | 'plant' | 'coral' | 'anemone' | 'other';
  nativeRange?: string;
  naturalHabitat?: string;
}

export interface WaterRequirements {
  waterTypes: ResearchField<WaterType[]>;
  temperatureC: ResearchField<NumericRange>;
  pH: ResearchField<NumericRange>;
  gh: ResearchField<NumericRange>;
  kh: ResearchField<NumericRange>;
  salinity: ResearchField<NumericRange>;
  flow: ResearchField<string>;
  oxygenation: ResearchField<string>;
  stability: ResearchField<string>;
}

export interface AquariumRequirements {
  adultSize: ResearchField<{ value: number; unit: string; measurement: 'standard-length' | 'total-length' | 'height' | 'shell-length' | 'spread' | 'other'; note?: string }>;
  lifespan: ResearchField<{ minimum?: number; maximum?: number; unit: 'months' | 'years'; conditions?: string }>;
  minimumFootprint: ResearchField<{ length: number; width: number; unit: 'cm' | 'mm'; volumeLitres?: number; context: string }>;
  substrate: ResearchField<string>;
  plantingAndCover: ResearchField<string>;
  lighting: ResearchField<string>;
  filtration: ResearchField<string>;
  activityZone: ResearchField<string>;
}

export interface FeedingRequirements {
  dietaryGuild: ResearchField<string[]>;
  naturalDiet: ResearchField<string>;
  preparedFoods: ResearchField<string[]>;
  frozenFoods: ResearchField<string[]>;
  liveFoods: ResearchField<string[]>;
  plantAndAlgaeFoods: ResearchField<string[]>;
  feedingZone: ResearchField<string>;
  frequencyAndPortion: ResearchField<string>;
  nutritionalCautions: ResearchField<string>;
}

export interface BehaviourRequirements {
  temperament: ResearchField<string>;
  activity: ResearchField<string>;
  socialSystem: ResearchField<string>;
  minimumGroupOrSexRatio: ResearchField<string>;
  territoriality: ResearchField<string>;
  aggressionAndFinNipping: ResearchField<string>;
  predationAndTankmateRisks: ResearchField<string>;
  breedingRelatedBehaviour: ResearchField<string>;
}

export interface BreedingRequirements {
  reproductiveMode: ResearchField<string>;
  sexualDifferences: ResearchField<string>;
  maturity: ResearchField<string>;
  courtship: ResearchField<string>;
  matingOrSpawningSequence: ResearchField<string>;
  triggersAndConditions: ResearchField<string>;
  eggsOrEmbryos: ResearchField<string>;
  gestationOrIncubation: ResearchField<string>;
  hatchingOrBirth: ResearchField<string>;
  larvalOrFryDevelopment: ResearchField<string>;
  parentalCare: ResearchField<string>;
  offspringDietAndRearing: ResearchField<string>;
  broodSizeAndFrequency: ResearchField<string>;
  hybridisationRisk: ResearchField<string>;
  breedingDifficulty: ResearchField<'easy' | 'moderate' | 'difficult' | 'specialist' | 'not-assessed'>;
  commonBreedingFailures: ResearchField<string>;
}

export interface HealthAndStewardship {
  healthSensitivities: ResearchField<string>;
  conservationStatus: ResearchField<{ category: string; assessedAt?: string; populationNote?: string }>;
  southAfricanLegalStatus: ResearchField<string>;
  invasiveAndBiosecurityRisk: ResearchField<string>;
  sourcingAndCaptiveBreeding: ResearchField<string>;
}

export interface PlantRequirements {
  growthForm: ResearchField<string>;
  placement: ResearchField<string>;
  lightDemand: ResearchField<string>;
  co2Demand: ResearchField<string>;
  nutrientDemand: ResearchField<string>;
  growthRate: ResearchField<string>;
  propagation: ResearchField<string>;
  emersedAndSubmersedForms: ResearchField<string>;
}

export interface ShrimpAndCrustaceanRequirements {
  moultingAndMinerals: ResearchField<string>;
  larvalStagesAndSalinity: ResearchField<string>;
  aggressionAndPredation: ResearchField<string>;
  groupAndSexStructure: ResearchField<string>;
}

export interface SnailAndMolluscRequirements {
  shellAndCalciumNeeds: ResearchField<string>;
  eggOrLarvalDevelopment: ResearchField<string>;
  freshwaterOrMarineBreedingLimitations: ResearchField<string>;
  captiveBreedingPracticality: ResearchField<string>;
}

export interface CoralAndAnemoneRequirements {
  photosyntheticStatus: ResearchField<string>;
  parAndLighting: ResearchField<string>;
  flowAndPlacement: ResearchField<string>;
  feeding: ResearchField<string>;
  aggressionAndStinging: ResearchField<string>;
  symbiosis: ResearchField<string>;
  propagation: ResearchField<string>;
  acclimationAndReefRisks: ResearchField<string>;
}

export interface SpeciesImage {
  url?: string;
  sourcePageUrl?: string;
  creator?: string;
  licenceName?: string;
  licenceUrl?: string;
  attribution?: string;
  identityConfidence: 'verified' | 'probable' | 'unverified';
  depictedSexOrLifeStage?: string;
  morphOrLocality?: string;
  status: 'cleared' | 'permission-required' | 'pending-verification' | 'placeholder';
  placeholderLabel?: string;
}

export type SpeciesProfileLifecycle =
  | 'discovery-candidate'
  | 'research-in-progress'
  | 'review-required'
  | 'reviewed'
  | 'published'
  | 'retired';

export interface StructuredSpeciesProfile {
  identity: OrganismIdentity;
  lifecycle: SpeciesProfileLifecycle;
  water: WaterRequirements;
  aquarium: AquariumRequirements;
  feeding: FeedingRequirements;
  behaviour: BehaviourRequirements;
  breeding: BreedingRequirements;
  stewardship: HealthAndStewardship;
  plant?: PlantRequirements;
  shrimpOrCrustacean?: ShrimpAndCrustaceanRequirements;
  snailOrMollusc?: SnailAndMolluscRequirements;
  coralOrAnemone?: CoralAndAnemoneRequirements;
  images: SpeciesImage[];
  evidence: ProfileEvidence[];
  lastResearchedAt?: string;
  reviewer?: string;
  reviewedAt?: string;
  unresolvedQuestions: string[];
  /** Concise, sourced research notes displayed within the app's own profile. */
  researchSummary?: string[];
}

export interface ProfileCoverage {
  total: number;
  supported: number;
  provisional: number;
  conflicting: number;
  notResearched: number;
  notApplicable: number;
}

/** Counts the research state of fields without treating unknown as complete. */
export function getProfileCoverage(fields: ResearchField<unknown>[]): ProfileCoverage {
  const coverage: ProfileCoverage = {
    total: fields.length,
    supported: 0,
    provisional: 0,
    conflicting: 0,
    notResearched: 0,
    notApplicable: 0,
  };
  for (const field of fields) {
    switch (field.status) {
      case 'supported': coverage.supported += 1; break;
      case 'provisional': coverage.provisional += 1; break;
      case 'conflicting': coverage.conflicting += 1; break;
      case 'not-researched': coverage.notResearched += 1; break;
      case 'not-applicable': coverage.notApplicable += 1; break;
    }
  }
  return coverage;
}
