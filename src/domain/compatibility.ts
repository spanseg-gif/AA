import { AQUARIUM_CATALOG, type FishPreviewRecord, type PlantCatalogueRecord } from '../data/aquarium-catalog';

export type CompatibilitySubject = { name: string; group?: string; quantity?: number; catalogueId?: string; isProposedAddition?: boolean };
export type CompatibilityTank = {
  name?: string; waterType?: string; volume?: string; length?: string; width?: string; height?: string;
  parameters?: Record<string, string>;
};
export type CompatibilityFinding = {
  severity: 'high concern' | 'caution' | 'information' | 'unknown';
  topic: string;
  organisms: string[];
  explanation: string;
  evidence: string;
};
export type CompatibilityAssessment = {
  headline: string;
  findings: CompatibilityFinding[];
  unknownOrganisms: string[];
  limitations: string[];
  sources: { label: string; url: string }[];
};

const normalise = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
export function findPreviewSpecies(name: string, catalogueId?: string): FishPreviewRecord | undefined {
  const query = normalise(name);
  if (catalogueId) {
    const exact = AQUARIUM_CATALOG.find(item => item.id === catalogueId && item.kind === 'species');
    if (exact) return exact.sourceRecord as FishPreviewRecord;
    return undefined;
  }
  if (!query) return undefined;
  const species = AQUARIUM_CATALOG.filter(item => item.kind === 'species');
  return species.map(item => item.sourceRecord as FishPreviewRecord).find(record =>
    [record.commonName, record.scientificName, ...(record.formerNames || [])].some(alias => normalise(alias) === query)
  );
}
function range(value: string): [number, number] | null {
  const numbers = (value.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (!numbers.length) return null;
  return numbers.length === 1 ? [numbers[0], numbers[0]] : [Math.min(numbers[0], numbers[1]), Math.max(numbers[0], numbers[1])];
}
function overlap(a: [number,number], b: [number,number]) { return Math.max(a[0],b[0]) <= Math.min(a[1],b[1]); }


export function assessPlantCompatibility(plant: PlantCatalogueRecord | undefined, plantName: string, inhabitants: CompatibilitySubject[], tank?: CompatibilityTank): CompatibilityAssessment {
  const findings: CompatibilityFinding[] = [];
  const name = plant?.commonName || plantName || 'Unidentified plant';
  const add = (finding: CompatibilityFinding) => findings.push(finding);
  if (!plant) {
    add({severity:'unknown',topic:'Plant identity and care evidence unavailable',organisms:[name],explanation:'This plant is not matched to a catalogue research record. Its identity, water tolerance, lighting, growth requirements and interaction with tank animals are unknown. Do not treat the absence of a recorded conflict as compatibility.',evidence:'No matching plant research profile'});
  } else {
    if (tank?.waterType) {
      if (plant.waterTypes.length && !plant.waterTypes.includes(tank.waterType as 'Freshwater'|'Brackish'|'Marine')) add({severity:'high concern',topic:'Plant water-type mismatch',organisms:[name],explanation:`The plant profile lists ${plant.waterTypes.join(', ')} rather than ${tank.waterType}. Check the exact species and habitat requirements before adding it.`,evidence:plant.evidenceLabel+' · '+plant.evidenceUrl});
      else if (!plant.waterTypes.length) add({severity:'unknown',topic:'Plant water type not established',organisms:[name],explanation:'The plant record does not establish a suitable water type for this tank.',evidence:plant.evidenceLabel});
    } else add({severity:'unknown',topic:'Tank water type not recorded',organisms:[name],explanation:'Enter the tank water type before assessing whether this plant is suitable for freshwater, brackish or marine conditions.',evidence:'Tank water type not supplied'});
    const lighting=(tank?.parameters?.lighting||'').toLowerCase();
    const demand=(plant.care.lightDemand||'').toLowerCase();
    if (!lighting) add({severity:'unknown',topic:'Lighting match not established',organisms:[name],explanation:`The plant is listed as having ${plant.care.lightDemand||'unspecified'} light demand, but the tank lighting details are not recorded. Check fixture output, intensity and photoperiod.`,evidence:plant.evidenceLabel});
    else if (demand && !lighting.includes(demand.split(/[ /,]/)[0]) && !/adjustable|programmable|par/i.test(lighting)) add({severity:'information',topic:'Check lighting against plant demand',organisms:[name],explanation:`Plant light demand: ${plant.care.lightDemand}. Tank lighting note: ${tank?.parameters?.lighting}. Compare actual intensity and photoperiod; the text notes alone cannot establish a match.`,evidence:plant.evidenceLabel});
    const co2=(tank?.parameters?.co2||'').trim();
    if (/medium|high|very high/i.test(plant.care.co2Demand||'') && !co2) add({severity:'caution',topic:'CO₂ demand may not be met',organisms:[name],explanation:`The plant profile lists ${plant.care.co2Demand} CO₂ demand, but no CO₂ information is recorded for this tank. Confirm whether supplementation is needed and keep animal safety in mind.`,evidence:plant.evidenceLabel});
    else if (!co2) add({severity:'information',topic:'CO₂ setup not recorded',organisms:[name],explanation:`Plant CO₂ demand: ${plant.care.co2Demand||'not specified'}. The tank has no CO₂ note, so confirm whether ambient CO₂ is sufficient for this plant.`,evidence:plant.evidenceLabel});
    add({severity:'information',topic:'Plant care preview',organisms:[name],explanation:`Growth form: ${plant.care.growthForm}. Placement: ${plant.care.placement}. Growth rate: ${plant.care.growthRate}. Light: ${plant.care.lightDemand}. CO₂: ${plant.care.co2Demand}. ${plant.care.plantingOrAttachment}`,evidence:plant.evidenceLabel+' · '+plant.evidenceUrl});
  }
  if (!inhabitants.length) add({severity:'information',topic:'No existing animals recorded',organisms:[name],explanation:'No animals are currently listed in this tank, so animal-related plant damage or predation risks cannot be assessed.',evidence:'Current My Aquarium tank record'});
  const risky = inhabitants.filter(item => /crayfish|freshwater crab|goldfish|koi|silver dollar|scat|mbuna|tilapia|pleco|common carp|grass carp|plant.?eating|herbivor/i.test((item.name+' '+(item.group||''))));
  for (const animal of risky) {
    const crustacean = /crayfish|freshwater crab/i.test(animal.name+' '+(animal.group||''));
    add({severity:crustacean?'high concern':'caution',topic:crustacean?'Plant uprooting and damage from crayfish or crabs':'Possible plant grazing or damage',organisms:[name,animal.name],explanation:crustacean?'Crayfish and freshwater crabs may uproot, cut, carry or consume aquarium plants. Risk varies by exact species, plant toughness, feeding and access to shelter; do not assume a planted tank will remain intact.':`This tank contains ${animal.name}, a group commonly associated with plant grazing or damage. The risk depends on the exact species, diet, plant toughness and individual behaviour; this is a caution, not proof that every plant will be eaten.`,evidence:plant?.evidenceLabel||'General interaction risk; exact species-specific plant evidence not connected'});
  }
  const unknown = inhabitants.filter(item => !item.catalogueId || !AQUARIUM_CATALOG.some(record=>record.id===item.catalogueId));
  if (unknown.length) add({severity:'unknown',topic:'Some animal identities lack linked catalogue records',organisms:unknown.map(item=>item.name),explanation:'Plant interaction risks cannot be checked reliably for every recorded animal because one or more entries are not linked to a catalogue record. Verify the exact animal identity and its feeding behaviour.',evidence:'My Aquarium inhabitant records'});
  add({severity:'unknown',topic:'Limits of the plant interaction check',organisms:[name],explanation:'The current plant records do not provide a complete set of species-specific temperature, pH, hardness, toxicity, grazing or allelopathy data. Review the exact plant and each animal before relying on this result. A lack of a flagged interaction is not confirmation of safety.',evidence:plant?.evidenceLabel||'Plant research not available'});
  const headline=findings.some(item=>item.severity==='high concern'||item.severity==='caution')?'Potential plant and tank compatibility concerns identified':'Plant compatibility remains preliminary — verify the missing care and interaction evidence';
  return {headline,findings,unknownOrganisms:plant?[]:[name],limitations:['Plant catalogue entries are research previews, not completed care profiles.','The tank lighting and CO₂ fields are free-text notes; they are not measured PAR, dissolved CO₂ or a verified plant-care match.','Animal plant-grazing and damage warnings are screening flags, not a species-specific guarantee.','Temperature, pH, hardness, toxicity and detailed plant-animal interactions are not comprehensively covered.'],sources:plant?[{label:plant.evidenceLabel,url:plant.evidenceUrl}]:[]};
}

export function assessCompatibility(subjects: CompatibilitySubject[], tank?: CompatibilityTank): CompatibilityAssessment {
  const unique = subjects.filter(s => s.name.trim()).filter((s,i,all) => all.findIndex(x=>normalise(x.name)===normalise(s.name))===i);
  const records = unique.map(subject => ({ subject, record: findPreviewSpecies(subject.name, subject.catalogueId) }));
  const findings: CompatibilityFinding[] = [];
  const unknownOrganisms = records.filter(x=>!x.record).map(x=>x.subject.name);
  const add = (finding: CompatibilityFinding) => findings.push(finding);

  for (let i=0;i<records.length;i++) for(let j=i+1;j<records.length;j++) {
    if (!records[i].subject.isProposedAddition && !records[j].subject.isProposedAddition) continue;
    const a=records[i], b=records[j];
    if(!a.record || !b.record) continue;
    const left=a.record, right=b.record;
    const tempA=range(left.temperature), tempB=range(right.temperature);
    const phA=range(left.pH), phB=range(right.pH);
    const ghA=range(left.hardness), ghB=range(right.hardness);
    if(tempA && tempB && !overlap(tempA,tempB)) add({severity:'high concern',topic:'Temperature requirements',organisms:[left.commonName,right.commonName],explanation:`The published temperature ranges in these preview profiles do not overlap (${left.temperature} vs ${right.temperature}). Do not assume one stable temperature suits both.`,evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    else if(tempA && tempB && overlap(tempA,tempB) && Math.min(tempA[1],tempB[1])-Math.max(tempA[0],tempB[0])<2) add({severity:'caution',topic:'Narrow temperature overlap',organisms:[left.commonName,right.commonName],explanation:'The listed temperature ranges overlap only narrowly. Actual locality, stock history and acclimation may change the appropriate target.',evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    if(phA && phB && !overlap(phA,phB)) add({severity:'high concern',topic:'pH requirements',organisms:[left.commonName,right.commonName],explanation:`The published pH ranges do not overlap (${left.pH} vs ${right.pH}). A compromise value is not supported by these records.`,evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    if(ghA && ghB && !overlap(ghA,ghB)) add({severity:'caution',topic:'Hardness requirements',organisms:[left.commonName,right.commonName],explanation:`The listed general-hardness ranges do not overlap (${left.hardness} vs ${right.hardness}). Confirm the actual source populations and mineral requirements before mixing.`,evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    const combined=(left.temperament+' '+right.temperament+' '+left.beginnerNote+' '+right.beginnerNote).toLowerCase();
    if((/territorial|aggressive|fighting/.test(left.temperament.toLowerCase()) && /fin|flowing fins/.test(right.temperament.toLowerCase()+' '+right.beginnerNote.toLowerCase())) ||
       (/territorial|aggressive|fighting/.test(right.temperament.toLowerCase()) && /fin|flowing fins/.test(left.temperament.toLowerCase()+' '+left.beginnerNote.toLowerCase()))) {
      add({severity:'caution',topic:'Territorial behaviour and fin vulnerability',organisms:[left.commonName,right.commonName],explanation:'One profile describes territorial behaviour and the other describes fin vulnerability or flowing fins. This combination can create chasing, harassment or fin damage; individual behaviour and tank layout matter.',evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    } else if(/fin.nip|fin nipp|harass/.test(combined)) {
      add({severity:'caution',topic:'Fin-nipping or harassment',organisms:[left.commonName,right.commonName],explanation:'At least one profile flags fin-nipping or harassment as a relevant behaviour. Monitor for repeated chasing, torn fins and exclusion from food.',evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    }
    if(/shoaling|schooling|group/.test(left.socialNeeds.toLowerCase()) || /shoaling|schooling|group/.test(right.socialNeeds.toLowerCase())) {
      add({severity:'information',topic:'Social and group needs',organisms:[left.commonName,right.commonName],explanation:`Group requirements still need checking for each species. ${left.commonName}: ${left.socialNeeds}. ${right.commonName}: ${right.socialNeeds}. Quantity in the tank record is not automatically proof of an adequate group.`,evidence:`${left.evidenceLabel}; ${right.evidenceLabel}`});
    }
  }

  for(const {subject,record} of records) {
    const catalogueRecord = subject.catalogueId ? AQUARIUM_CATALOG.find(item=>item.id===subject.catalogueId) : AQUARIUM_CATALOG.find(item=>normalise(item.commonName)===normalise(subject.name));
    if(tank?.waterType) {
      const supportedWaterTypes = catalogueRecord?.waterTypes || [];
      if(supportedWaterTypes.length && !supportedWaterTypes.includes(tank.waterType)) add({severity:'high concern',topic:'Water-type suitability mismatch',organisms:[subject.name],explanation:`The catalogue currently lists this organism for ${supportedWaterTypes.join(', ')}, not ${tank.waterType}. Do not assume it can be kept in the selected water type. Check identity, habitat evidence and the exact salinity range.`,evidence:catalogueRecord?.evidenceUrl || 'Canonical catalogue water-type mapping'});
      else if(!supportedWaterTypes.length) add({severity:'unknown',topic:'Water-type suitability not established',organisms:[subject.name],explanation:`No confirmed water-type mapping is available for this organism, so suitability for ${tank.waterType} cannot be established from the current catalogue.`,evidence:'No confirmed water-type mapping'});
    }
    if(!record) continue;
    for(const [key,label,profileValue] of [['temperature','Temperature',record.temperature],['ph','pH',record.pH],['gh','GH / hardness',record.hardness]] as const) {
      const measured=tank?.parameters?.[key];
      const expected=range(profileValue), actual=measured ? range(measured) : null;
      if(expected && actual && (actual[0]<expected[0] || actual[1]>expected[1])) add({severity:'caution',topic:`Tank ${label} reading`,organisms:[record.commonName],explanation:`The recorded tank ${label} (${measured}) is outside this preview profile's stated range (${profileValue}). Check units, test accuracy, stability and species/locality details.`,evidence:record.evidenceLabel});
    }
  }

  const subjectNames = unique.map(item => normalise(item.name));
  const shrimpSubjects = unique.filter(item => /shrimp|neocaridina|caridina/.test(normalise(item.name)));
  const fishSubjects = unique.filter(item => {
    const record = findPreviewSpecies(item.name, item.catalogueId);
    return record && /fish|tetra|rasbora|cory|pleco|gourami|betta|livebearer|danio|barb|loach|cichlid/i.test(record.group + ' ' + record.subcategory);
  });
  if (shrimpSubjects.length && fishSubjects.length) {
    add({
      severity: 'caution',
      topic: 'Shrimp predation and shrimplet survival',
      organisms: [...shrimpSubjects.map(x=>x.name), ...fishSubjects.map(x=>x.name)],
      explanation: 'Adult shrimp may coexist with some small, peaceful fish, but fish can still eat shrimplets. A growing shrimp colony needs dense fine-leaved plant or moss cover, and a shrimp-only setup gives young shrimp the best chance. Check adult mouth size, hunting behaviour and feeding competition for each exact species.',
      evidence: 'Tropical Fish & Aquariums — https://tropicalfishandaquariums.com/shrimp/ and https://tropicalfishandaquariums.com/invertebrates/'
    });
  }
  const neoColours = ['cherry','blue dream','yellow','rili','orange','green jade','black rose'].filter(colour => subjectNames.some(name => name.includes(colour)));
  if (neoColours.length > 1 && shrimpSubjects.length > 1) {
    add({
      severity: 'caution',
      topic: 'Mixed Neocaridina colour lines',
      organisms: shrimpSubjects.map(x=>x.name),
      explanation: 'Different Neocaridina davidi colour lines can interbreed. Mixed-colour colonies may produce offspring with less predictable or wild-type coloration over generations. Keep one selected colour line if maintaining a consistent colour strain is the goal; confirm that each listed shrimp is actually Neocaridina before applying this warning.',
      evidence: 'Tropical Fish & Aquariums — https://tropicalfishandaquariums.com/shrimp/types-of-aquarium-shrimp/'
    });
  }
  const crayfishSubjects = unique.filter(item => /crayfish|freshwater crab/.test(normalise(item.name)));
  if (crayfishSubjects.length && (fishSubjects.length || shrimpSubjects.length)) {
    add({
      severity: 'caution',
      topic: 'Crayfish or crab predation risk',
      organisms: [...crayfishSubjects.map(x=>x.name), ...fishSubjects.map(x=>x.name), ...shrimpSubjects.map(x=>x.name)],
      explanation: 'Crayfish and crabs may catch slow, resting or bottom-dwelling tank mates, particularly at night. Compatibility depends on the exact species, adult size, hiding places and behaviour; do not treat a generic community label as proof of safety.',
      evidence: 'Tropical Fish & Aquariums — https://tropicalfishandaquariums.com/invertebrates/'
    });
  }
  const snailSubjects = unique.filter(item => /snail/.test(normalise(item.name)));
  const shellPredators = unique.filter(item => /puffer|clown loach|yoyo loach|yo yo loach|botia/.test(normalise(item.name)));
  if (snailSubjects.length && shellPredators.length) {
    add({
      severity: 'high concern',
      topic: 'Snail predation',
      organisms: [...snailSubjects.map(x=>x.name), ...shellPredators.map(x=>x.name)],
      explanation: 'Puffers and several loaches are known snail predators. Do not assume a snail is a safe tank mate for these fish; confirm the exact predator and snail species before mixing.',
      evidence: 'Tropical Fish & Aquariums — https://tropicalfishandaquariums.com/snails/'
    });
  }

  for(const {record} of records) if(record) {
    add({severity:'information',topic:`Profile limitations — ${record.commonName}`,organisms:[record.commonName],explanation:`This is a research preview, not a completed or published care profile. Adult size: ${record.adultSize}. Social needs: ${record.socialNeeds}. Behaviour: ${record.temperament}. These notes alone cannot establish whole-tank suitability.`,evidence:`${record.evidenceLabel} · evidence level: ${record.evidenceLevel}`});
  }
  if(unknownOrganisms.length) add({severity:'unknown',topic:'Organisms without a connected evidence profile',organisms:unknownOrganisms,explanation:'No matching reviewed preview profile was found for these names. This does not mean they are compatible or incompatible. Identity, taxonomy, adult size, care and behaviour evidence must be researched before any conclusion.',evidence:'No connected species evidence record'});
  if(unique.length<2) add({severity:'unknown',topic:'Not enough organisms to compare',organisms:unique.map(x=>x.name),explanation:'Add at least two organisms, or select a tank containing recorded inhabitants, for a comparison.',evidence:'Input validation'});
  if(!tank) add({severity:'information',topic:'Tank context not supplied',organisms:[],explanation:'This is a species-only comparison. Tank footprint, usable volume, water type, measured water values, habitat and group sizes can materially change the assessment.',evidence:'Tank context not supplied'});
  else if(tank.waterType && !tank.name && !tank.volume && !tank.parameters) add({severity:'information',topic:'Selected aquarium water type',organisms:unique.map(x=>x.name),explanation:`The comparison is checking catalogue water-type suitability for ${tank.waterType}. No tank dimensions, volume or measured readings were supplied.`,evidence:'User-selected water type and canonical catalogue habitat mapping'});
  if(!findings.length) add({severity:'unknown',topic:'No evidence-backed pairwise conclusion',organisms:unique.map(x=>x.name),explanation:'The connected preview dataset does not contain enough matched species evidence to assess these organisms. No conflict detected is not the same as confirmed compatible.',evidence:'Limited preview dataset'});
  const concernCount=findings.filter(f=>f.severity==='high concern'||f.severity==='caution').length;
  const headline=concernCount?'Potential compatibility concerns identified':unknownOrganisms.length?'Insufficient species evidence for a reliable conclusion':'No specific conflict identified in the connected preview data — this is not confirmation of safety';
  const limitations=['Detailed pairwise behaviour and care rules currently use only connected research-preview fish records; most catalogue groups, plants, shrimp, snails, corals and invertebrates are not yet covered. Water-type screening uses the canonical catalogue waterTypes mapping where present, but this is not a complete salinity or habitat assessment.','The rules compare selected profile fields and cannot observe individual behaviour, actual adult size, sex, life stage, disease, territoriality or hidden tank conditions.','Research previews are not completed care profiles and must not be treated as stocking approval.'];
  return {headline,findings,unknownOrganisms,limitations,sources:records.flatMap(x=>x.record?[{label:x.record.evidenceLabel,url:x.record.evidenceUrl}]:[]).filter((x,i,a)=>a.findIndex(y=>y.url===x.url)===i)};
}
