import { RESEARCHED_ORGANISM_NOTES } from './researched-organism-notes';
import type { CanonicalCatalogueRecord } from './aquarium-catalog';
import type { StructuredSpeciesProfile, ResearchField } from '../domain/species-profile';

const unknown = <T,>(): ResearchField<T> => ({ status: 'not-researched', reason: 'Unknown — follow-up research required.' });
const fields = (keys: string[]) => Object.fromEntries(keys.map(key => [key, unknown()]));
const WATER = ['waterTypes','temperatureC','pH','gh','kh','salinity','flow','oxygenation','stability'];
const AQUARIUM = ['adultSize','lifespan','minimumFootprint','substrate','plantingAndCover','lighting','filtration','activityZone'];
const FEEDING = ['dietaryGuild','naturalDiet','preparedFoods','frozenFoods','liveFoods','plantAndAlgaeFoods','feedingZone','frequencyAndPortion','nutritionalCautions'];
const BEHAVIOUR = ['temperament','activity','socialSystem','minimumGroupOrSexRatio','territoriality','aggressionAndFinNipping','predationAndTankmateRisks','breedingRelatedBehaviour'];
const BREEDING = ['reproductiveMode','sexualDifferences','maturity','courtship','matingOrSpawningSequence','triggersAndConditions','eggsOrEmbryos','gestationOrIncubation','hatchingOrBirth','larvalOrFryDevelopment','parentalCare','offspringDietAndRearing','broodSizeAndFrequency','hybridisationRisk','breedingDifficulty','commonBreedingFailures'];
const STEWARDSHIP = ['healthSensitivities','conservationStatus','southAfricanLegalStatus','invasiveAndBiosecurityRisk','sourcingAndCaptiveBreeding'];
const PLANT = ['growthForm','placement','lightDemand','co2Demand','nutrientDemand','growthRate','propagation','emersedAndSubmersedForms'];
const CRUSTACEAN = ['moultingAndMinerals','larvalStagesAndSalinity','aggressionAndPredation','groupAndSexStructure'];
const MOLLUSC = ['shellAndCalciumNeeds','eggOrLarvalDevelopment','freshwaterOrMarineBreedingLimitations','captiveBreedingPracticality'];
const CNIDARIAN = ['photosyntheticStatus','parAndLighting','flowAndPlacement','feeding','aggressionAndStinging','symbiosis','propagation','acclimationAndReefRisks'];

export function buildUnknownOrganismProfile(record: CanonicalCatalogueRecord): StructuredSpeciesProfile {
  const group = record.mainCategory.toLowerCase();
  const organismGroup = group.includes('plant') ? 'plant' : group.includes('snail') ? 'snail' : group.includes('crustacean') ? 'crustacean' : group.includes('coral') ? 'coral' : group.includes('anemone') ? 'anemone' : 'fish';
  const source = record.sourceRecord as {sourceUrl?:string; evidenceUrl?:string; references?:string[]; reviewedOn?:string; care?:{growthForm?:string;placement?:string;growthRate?:string;lightDemand?:string;co2Demand?:string;propagation?:string;notes?:string[]}; researchSummary?:string[]; researchReferences?:{title:string;publisher:string;url:string;supports:string[];limitations?:string}[]};
  const urls = [...new Set([source.sourceUrl,source.evidenceUrl,...(source.references||[]),record.evidenceUrl].filter((url):url is string=>Boolean(url)))];
  const researched = RESEARCHED_ORGANISM_NOTES[record.id];
  const plantEvidenceIds = (source.researchReferences || []).map((_,index)=>`${record.id}-plant-source-${index+1}`);
  const plantField = (value?:string):ResearchField<string> => value ? {status:'supported',value,evidenceIds:plantEvidenceIds,confidence:'moderate'} : unknown();
  const plantResearch = [...(source.researchSummary || []), ...(source.care?.notes || [])];
  return {
    identity: { canonicalId:record.id, commonName:record.commonName, acceptedScientificName:record.scientificName, synonyms:[...record.aliases], organismGroup, identificationNotes:'Accepted taxonomy, synonymy, locality/morph identity and diagnostic features require follow-up review.' },
    lifecycle:'research-in-progress',
    water:fields(WATER) as unknown as StructuredSpeciesProfile['water'],
    aquarium:fields(AQUARIUM) as unknown as StructuredSpeciesProfile['aquarium'],
    feeding:fields(FEEDING) as unknown as StructuredSpeciesProfile['feeding'],
    behaviour:fields(BEHAVIOUR) as unknown as StructuredSpeciesProfile['behaviour'],
    breeding:fields(BREEDING) as unknown as StructuredSpeciesProfile['breeding'],
    stewardship:fields(STEWARDSHIP) as unknown as StructuredSpeciesProfile['stewardship'],
    ...(organismGroup==='plant'?{plant:{growthForm:plantField(source.care?.growthForm),placement:plantField(source.care?.placement),lightDemand:plantField(source.care?.lightDemand),co2Demand:plantField(source.care?.co2Demand),nutrientDemand:unknown(),growthRate:plantField(source.care?.growthRate),propagation:plantField(source.care?.propagation),emersedAndSubmersedForms:plantField(plantResearch.length?plantResearch.join(' '):undefined)}}:{}),
    ...(organismGroup==='crustacean'?{shrimpOrCrustacean:fields(CRUSTACEAN) as unknown as StructuredSpeciesProfile['shrimpOrCrustacean']}:{}),
    ...(organismGroup==='snail'?{snailOrMollusc:fields(MOLLUSC) as unknown as StructuredSpeciesProfile['snailOrMollusc']}:{}),
    ...(['coral','anemone'].includes(organismGroup)?{coralOrAnemone:fields(CNIDARIAN) as unknown as StructuredSpeciesProfile['coralOrAnemone']}:{}),
    images:[{identityConfidence:'unverified',status:'placeholder',placeholderLabel:'Species-verified image and reuse licence unknown — follow-up required.'}],
    researchSummary: [...(researched?.notes || []), ...plantResearch],
    evidence:[
      ...urls.map((url,index)=>({id:`${record.id}-source-${index+1}`,title:`${record.commonName} — catalogue research lead`,publisher:'Catalogue research record',url,accessedAt:source.reviewedOn||'2026-12-19',sourceType:'other' as const,supports:['Discovery and follow-up research only; not mapped to individual profile fields.'],limitations:'Do not treat this source list as evidence for every care, compatibility, breeding, legal or conservation field.'})),
      ...(researched?.evidence || []).map(item=>({...item,accessedAt:'2026-12-19'})),
      ...(source.researchReferences || []).map((item,index)=>({id:`${record.id}-plant-source-${index+1}`,title:item.title,publisher:item.publisher,url:item.url,accessedAt:'2026-12-19',sourceType:'other' as const,supports:item.supports,limitations:item.limitations || 'Horticultural reference; confirm cultivar and local aquarium conditions.'})),
    ],
    unresolvedQuestions:[
      'Confirm accepted taxonomy, synonyms, trade names, locality forms and identification.',
      'Research natural range, habitat and ecology.',
      'Research water parameters, tolerances, aquarium footprint, lifespan and habitat setup.',
      'Research diet, feeding method, social behaviour, tankmate risks and health sensitivities.',
      'Research reproduction in detail: sex differences, maturity, courtship, mating/spawning, triggers, eggs/embryos, incubation/gestation, hatching/birth, larval/fry development, parental care, rearing, brood size/frequency, hybridisation and breeding failures.',
      'Check conservation, South African legal status, invasive/biosecurity risk and responsible sourcing.',
      'Verify species image identity, creator, licence and attribution.',
    ],
  };
}
