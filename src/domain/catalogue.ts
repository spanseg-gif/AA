import type { WaterType } from './taxonomy';

export type CatalogueLifecycle =
  | 'candidate'
  | 'draft'
  | 'in_review'
  | 'reviewed'
  | 'published'
  | 'retired';

export type WaterSuitabilityStatus =
  | 'confirmed'
  | 'conditional'
  | 'unsupported'
  | 'unknown';

export type DifficultyLevel = 'beginner' | 'moderate' | 'advanced' | 'not_assessed';

export interface EvidenceReference {
  id: string;
  title: string;
  publisher?: string;
  url?: string;
  publicationDate?: string;
  accessedAt: string;
  evidenceNotes: string;
  confidence: 'high' | 'moderate' | 'limited' | 'conflicting';
}

export interface WaterSuitability {
  waterType: WaterType;
  status: WaterSuitabilityStatus;
  salinityMinimum?: number;
  salinityMaximum?: number;
  salinityUnit?: string;
  lifeStageNotes?: string;
  evidenceIds: string[];
  reviewedAt?: string;
}

export interface CanonicalOrganism {
  id: string;
  commonName: string;
  scientificName?: string;
  acceptedNameStatus: 'accepted' | 'synonym' | 'unresolved' | 'trade_name_only';
  synonyms: string[];
  tradeNames: string[];
  directoryGroups: string[];
  waterSuitability: WaterSuitability[];
  lifecycle: CatalogueLifecycle;
  evidence: EvidenceReference[];
  createdAt: string;
  updatedAt: string;
}

export interface DifficultyAssessment {
  level: DifficultyLevel;
  rationale: string;
  conditions: string[];
  evidenceIds: string[];
  reviewedAt?: string;
}

export interface SpeciesProfile {
  organismId: string;
  adultSize?: string;
  lifespan?: string;
  tankFootprintNotes?: string;
  behaviour?: string;
  diet?: string;
  breeding?: string;
  healthNotes?: string;
  compatibilityNotes?: string;
  difficulty?: DifficultyAssessment;
  lastReviewedAt?: string;
}

export interface ImageRightsRecord {
  assetId: string;
  sourceUrl: string;
  creator?: string;
  licenceName: string;
  licenceUrl?: string;
  attributionText?: string;
  commercialUseAllowed: boolean;
  modificationsAllowed: boolean;
  reviewedAt: string;
}
