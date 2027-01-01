export type AquariumWaterType = 'Freshwater' | 'Marine' | 'Brackish';
export type FaultConcern = 'Animals' | 'Invertebrates' | 'Plants' | 'Water appearance' | 'Equipment' | 'Algae' | 'Not sure';
export type ActionStatus = 'not_started' | 'in_progress' | 'completed' | 'not_applicable';
export type ProgressOutcome = 'improved' | 'unchanged' | 'worsened' | 'unclear';

export type FaultInvestigation = {
  id: string;
  tankId: string;
  tankName: string;
  waterType: AquariumWaterType;
  concern: FaultConcern;
  symptom: string;
  affected: string;
  started: string;
  progress: string;
  changes: string;
  readings: Record<string, string>;
  readingUnits: Record<string, string>;
  additionalReadings: string;
  testMethod: string;
  measurementNotes: string;
  urgentSigns: string[];
  createdAt: string;
};

export type FaultAction = {
  id: string;
  priority: number;
  title: string;
  instructions: string;
  why: string;
  status: ActionStatus;
};

export type SuspectedCause = { title: string; why: string };
export type ProgressEntry = {
  id: string;
  createdAt: string;
  kind: 'action_status' | 'reassessment';
  actionId?: string;
  actionTitle?: string;
  status?: ActionStatus;
  outcome?: ProgressOutcome;
  note: string;
};

export type FaultPlan = {
  id: string;
  tankId: string;
  tankName: string;
  investigation: FaultInvestigation;
  createdAt: string;
  urgent: boolean;
  suspectedCauses: SuspectedCause[];
  actions: FaultAction[];
  progress: ProgressEntry[];
};

export type LegacyFaultReport = {
  id: string;
  tankName: string;
  symptom: string;
  affected: string;
  started: string;
  progress: string;
  changes: string;
  readings: string;
  createdAt: string;
  storedRecord: Record<string, unknown>;
  [key: string]: unknown;
};

export type TankIdentity = { id?: unknown; name?: string };

export const FAULT_PLANS_STORAGE_KEY = 'aa-fault-finding-plans-v1';
export const LEGACY_FAULT_REPORTS_STORAGE_KEY = 'aa-preview-fault-reports-v1';
export const PLANT_HEALTH_LOG_STORAGE_KEY = 'aa-plant-health-progress-log-v1';
export const URGENT_SIGNS = ['Gasping or rapid breathing', 'One or more deaths', 'Severe or rapidly worsening distress'] as const;

export const READING_UNITS: Record<string, readonly string[]> = {
  ammonia: ['ppm', 'mg/L'],
  nitrite: ['ppm', 'mg/L'],
  nitrate: ['ppm', 'mg/L'],
  temperature: ['°C', '°F'],
  ph: ['pH'],
  gh: ['°dGH', 'mg/L as CaCO₃'],
  kh: ['°dKH', 'mg/L as CaCO₃'],
  tds: ['ppm', 'µS/cm'],
  salinity: ['ppt', 'SG'],
};

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

const text = (value: string) => value.trim();

function isStrictNonNegativeNumber(value: string | undefined): boolean {
  return typeof value === 'string'
    && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value.trim())
    && Number.isFinite(Number(value))
    && Number(value) >= 0;
}

function inlineMeasurement(value: string, parameter: string): { value: string; unit: string } | null {
  const units = READING_UNITS[parameter] || [];
  for (const unit of units) {
    const suffix = ` ${unit}`;
    if (!value.endsWith(suffix)) continue;
    const numericValue = value.slice(0, -suffix.length).trim();
    if (isStrictNonNegativeNumber(numericValue)) return { value: numericValue, unit };
  }
  return null;
}

function validatedReadingValue(value: string, unit: string, parameter: string): number | null {
  if (!READING_UNITS[parameter]) return null;
  if (isStrictNonNegativeNumber(value) && READING_UNITS[parameter].includes(unit)) return Number(value);
  if (!unit) {
    const inline = inlineMeasurement(value.trim(), parameter);
    if (inline) return Number(inline.value);
  }
  return null;
}

export function getReadingValidationErrors(
  readings: Record<string, string>,
  readingUnits: Record<string, string>,
): string[] {
  const errors: string[] = [];
  for (const [parameter, value] of Object.entries(readings)) {
    if (typeof value !== 'string') {
      errors.push(`${parameter}: the saved value is invalid. Re-enter it or clear it.`);
      continue;
    }
    if (!value.trim()) continue;
    if (!READING_UNITS[parameter]) {
      errors.push(`${parameter}: this parameter is not supported as a numeric reading.`);
      continue;
    }
    if (!isStrictNonNegativeNumber(value) && !(value && !readingUnits[parameter] && inlineMeasurement(value.trim(), parameter))) {
      errors.push(`${parameter}: enter a non-negative number using a decimal point, or clear the value.`);
    }
    if (validatedReadingValue(value, readingUnits[parameter] || '', parameter) === null) {
      errors.push(`${parameter}: choose a supported unit, or clear the value.`);
    }
  }
  return errors;
}

function hasValidatedPositiveReading(investigation: FaultInvestigation, parameter: 'ammonia' | 'nitrite'): boolean {
  const value = investigation.readings?.[parameter];
  const unit = investigation.readingUnits?.[parameter];
  return typeof value === 'string' && (validatedReadingValue(value, unit || '', parameter) ?? 0) > 0;
}

export function getTankIdentityIssues(tanks: readonly TankIdentity[]): string[] {
  const seen = new Set<string>();
  const duplicateIds = new Set<string>();
  const issues: string[] = [];
  for (const [index, tank] of tanks.entries()) {
    if (!tank || typeof tank !== 'object') {
      issues.push(`Tank at position ${index + 1} is not a valid record.`);
      continue;
    }
    if (typeof tank.id !== 'string' || !tank.id.trim()) {
      issues.push(`Tank at position ${index + 1} has a missing or invalid ID.`);
      continue;
    }
    if (tank.id !== tank.id.trim()) {
      issues.push(`Tank ID at position ${index + 1} contains surrounding whitespace and is invalid.`);
      continue;
    }
    if (seen.has(tank.id)) duplicateIds.add(tank.id);
    seen.add(tank.id);
  }
  for (const id of duplicateIds) issues.push(`Tank ID "${id}" is duplicated.`);
  return issues;
}

export function getArchivedFaultPlans(plans: readonly FaultPlan[], tanks: readonly TankIdentity[]): FaultPlan[] {
  const duplicateIds = new Set<string>();
  const seen = new Set<string>();
  for (const tank of tanks) {
    if (!tank || typeof tank !== 'object') continue;
    if (typeof tank.id !== 'string' || !tank.id.trim() || tank.id !== tank.id.trim()) continue;
    if (seen.has(tank.id)) duplicateIds.add(tank.id);
    seen.add(tank.id);
  }
  const activeIds = new Set([...seen].filter(id => !duplicateIds.has(id)));
  return plans.filter(plan => !activeIds.has(plan.tankId));
}

export function parseLegacyFaultReports(raw: string | null): LegacyFaultReport[] {
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error('Earlier Fault Finding reports are invalid. They were left untouched.');
  return parsed.map((entry, index) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new Error(`Earlier Fault Finding report ${index + 1} is invalid. All saved reports were left untouched.`);
    }
    const report = entry as Record<string, unknown>;
    const value = (key: string) => typeof report[key] === 'string' ? report[key] as string : '';
    return {
      ...report,
      storedRecord: report,
      id: value('id') || `legacy-report-${index + 1}`,
      tankName: value('tankName'),
      symptom: value('symptom'),
      affected: value('affected'),
      started: value('started'),
      progress: value('progress'),
      changes: value('changes'),
      readings: value('readings'),
      createdAt: value('createdAt'),
    };
  });
};

function action(priority: number, title: string, instructions: string, why: string): FaultAction {
  return { id: `action-${priority}`, priority, title, instructions, why, status: 'not_started' };
}

export function generateFaultPlan(investigation: FaultInvestigation): Omit<FaultPlan, 'id' | 'createdAt' | 'progress'> {
  const description = `${investigation.symptom} ${investigation.affected} ${investigation.progress}`.toLowerCase();
  const elevatedRisk = investigation.urgentSigns.some(sign => URGENT_SIGNS.includes(sign as typeof URGENT_SIGNS[number]))
    || hasValidatedPositiveReading(investigation, 'ammonia')
    || hasValidatedPositiveReading(investigation, 'nitrite');
  const actions: FaultAction[] = [];

  if (elevatedRisk) {
    actions.push(action(
      1,
      'Respond to the reported urgent signs',
      'Check affected animals and confirm that the filter, circulation and heater/chiller are operating. If animals are gasping and it is safe for this setup, improve surface movement/aeration. Repeat any unexpected ammonia or nitrite result with a suitable aquarium test. Do not wait for this plan if distress is severe or worsening.',
      'Gasping, rapid decline, deaths, or a reported detectable ammonia/nitrite result can require prompt attention. The report is not an independent diagnosis.',
    ));
  }

  if (hasValidatedPositiveReading(investigation, 'ammonia') || hasValidatedPositiveReading(investigation, 'nitrite')) {
    actions.push(action(
      actions.length + 1,
      'Respond to a confirmed ammonia or nitrite reading',
      'Repeat the test to confirm the result and check the kit instructions, units and expiry. If the result is confirmed above zero in a stocked aquarium, make a partial water change using properly conditioned replacement water matched to the aquarium temperature. For marine or brackish systems, prepare replacement water to the correct salinity as well. Retest after the change, check filter flow and preserve established biological filter media; do not deep-clean or replace all media.',
      'Ammonia and nitrite are harmful to aquatic animals. A partial, correctly prepared water change can reduce exposure while the cause is investigated. The amount and follow-up depend on the actual system and inhabitants.',
    ));
  }

  const nextPriority = () => actions.length + 1;
  actions.push(action(
    nextPriority(),
    'Check the tank and livestock safely',
    `Observe affected and unaffected inhabitants, note breathing, swimming, appetite, visible changes and how many are affected. Check filter flow, temperature with a thermometer, circulation and aeration. In ${investigation.waterType.toLowerCase()} water, compare conditions with the needs of the actual inhabitants; for marine or brackish tanks, also verify salinity with a calibrated instrument.`,
    'Basic observations and functioning equipment help separate a system-wide stressor from a problem affecting one organism. Salinity context is important in marine and brackish systems.',
  ));
  actions.push(action(
    nextPriority(),
    'Verify relevant water readings',
    'If available, test ammonia, nitrite, nitrate, temperature and pH using the test instructions; record units, method and time. Repeat surprising results and compare with previous readings and source water where relevant. Check GH/KH when they matter to the species and water source. Do not enter an untested value as zero.',
    'A single value, unknown unit or test error can mislead. Water requirements vary by species, life stage, salinity and system; there is no one target suitable for every aquarium.',
  ));
  actions.push(action(
    nextPriority(),
    'Compare the timeline with recent changes',
    'Write down when the issue began and any recent additions, water changes, filter cleaning, power interruptions, maintenance, feeding changes or product use. Compare the tank water with replacement/source water if a change preceded the symptoms.',
    'Timing can support or weaken a suspected connection, but does not prove a cause by itself.',
  ));

  const targeted = targetedCheck(investigation.concern, description);
  actions.push(action(nextPriority(), targeted.title, targeted.instructions, targeted.why));
  actions.push(action(
    nextPriority(),
    'Monitor and reassess',
    'Keep a dated note of the same symptoms, number affected, behaviour and repeat readings using the same method. Recheck regularly over the next 24–48 hours and after each measured change; seek help sooner if the condition worsens. Change one non-urgent factor at a time so the response can be assessed.',
    'A trend is more useful than one snapshot and helps show whether a step is helping. Rapid deterioration needs prompt expert assessment rather than waiting for routine reassessment.',
  ));

  return {
    tankId: investigation.tankId,
    tankName: investigation.tankName,
    investigation,
    urgent: elevatedRisk,
    suspectedCauses: buildSuspectedCauses(investigation, description),
    actions,
  };
}

function targetedCheck(concern: FaultConcern, description: string) {
  if (concern === 'Animals' || concern === 'Invertebrates') {
    return {
      title: 'Look for patterns without naming a disease',
      instructions: 'Record which individuals are affected, visible signs, breathing, appetite and whether signs are spreading. If spots, wounds, rubbing or unusual growths are present, take clear dated photos and compare affected and unaffected animals. Check species-specific salinity and water needs before considering isolation.',
      why: 'Several water, environmental and health problems can look alike. A pattern and clear observations help an aquatic veterinarian or experienced specialist assess the issue; appearance alone cannot confirm a disease.',
    };
  }
  if (concern === 'Plants') {
    return {
      title: 'Inspect the affected plant and growing conditions',
      instructions: 'Note whether older or new growth is affected, whether tissue is firm or decaying, and whether a crown/rhizome is buried. Record light schedule, CO₂ use, substrate, circulation and recent changes. Remove only clearly decomposing tissue with clean tools; avoid changing lighting, nutrients and CO₂ all at once.',
      why: 'Plant transition, damage, planting depth, light, nutrients, CO₂ and water conditions can produce overlapping signs. A leaf symptom alone does not confirm a deficiency or infection.',
    };
  }
  if (concern === 'Equipment') {
    return {
      title: 'Inspect equipment and its actual output',
      instructions: 'Check the filter outlet and intake, heater/chiller operation, air pump, lights and visible leaks. Compare water temperature to a separate thermometer; do not rely only on a device setting. Avoid opening electrical equipment near water unless it is safely unplugged and you know how to inspect it.',
      why: 'A device can appear powered while flow or temperature control is inadequate. A safe output check can identify a system issue without replacing equipment unnecessarily.',
    };
  }
  if (concern === 'Algae' || (concern === 'Water appearance' && /green|algae|film|foam|cloudy|milky|brown|yellow|smell|odor/.test(description))) {
    return {
      title: 'Describe the water change before trying to clear it',
      instructions: 'Record the colour, texture, location and whether particles settle; take a photo in consistent light. Check filter flow, recent cleaning, light duration, feeding and water-change history. For marine/brackish water, also record salinity. Avoid algaecides, clarifiers or sudden large changes until the cause and livestock safety are known.',
      why: 'Algae, suspended debris, bacterial blooms, dissolved organics and source-water effects can look similar. A product or drastic intervention may stress livestock or obscure the cause.',
    };
  }
  return {
    title: 'Narrow the problem with one useful observation',
    instructions: 'Note whether the issue affects the whole tank or one area/organism, when it occurs, and what changes when equipment starts or stops. Take dated photos if useful. Include the water type and measured salinity for marine or brackish systems.',
    why: 'A specific pattern can guide the next check while avoiding a guess based on an incomplete description.',
  };
}

function buildSuspectedCauses(investigation: FaultInvestigation, description: string): SuspectedCause[] {
  const causes: SuspectedCause[] = [];
  if (hasValidatedPositiveReading(investigation, 'ammonia') || hasValidatedPositiveReading(investigation, 'nitrite')) {
    causes.push({
      title: 'Possible water-quality stress',
      why: 'A user-entered ammonia or nitrite result is above zero. Confirm the result and interpret it with pH, temperature, salinity and the test method; it does not by itself establish the cause of every symptom.',
    });
  }
  if (investigation.urgentSigns.some(sign => /gasp|breath|death|rapid/i.test(sign)) || /gasp|rapid breathing|breathing hard/.test(description)) {
    causes.push({
      title: 'Possible oxygenation or circulation problem',
      why: 'Reported gasping or rapid breathing can occur with low oxygen, water-quality stress, temperature problems or illness. Check equipment and water; the sign is not specific to one cause.',
    });
  }
  if (investigation.concern === 'Animals' || investigation.concern === 'Invertebrates') {
    causes.push({
      title: 'Possible health issue or environmental stress',
      why: 'Reported animal symptoms can have environmental, injury-related or infectious causes. The information provided is not sufficient to diagnose or select a treatment.',
    });
  } else if (investigation.concern === 'Plants') {
    causes.push({
      title: 'Possible transition or growing-condition stress',
      why: 'Plant age, planting position, light, nutrients, CO₂ and water conditions can overlap in appearance. Further checks are needed before attributing symptoms to a deficiency or infection.',
    });
  } else if (investigation.concern === 'Equipment') {
    causes.push({
      title: 'Possible equipment or circulation issue',
      why: 'The reported concern involves equipment, but output and water conditions need checking before concluding that a device caused the symptoms.',
    });
  } else if (investigation.concern === 'Algae' || investigation.concern === 'Water appearance') {
    causes.push({
      title: 'Possible change in suspended material, algae or dissolved organics',
      why: 'Water appearance has multiple possible causes. Colour and texture observations plus equipment and maintenance history are needed to distinguish them.',
    });
  } else {
    causes.push({
      title: 'Cause not yet established',
      why: 'The current description does not identify a specific mechanism. Use the checks below to gather evidence before changing the aquarium.',
    });
  }
  return causes;
}

function parsePlans(raw: string | null): FaultPlan[] {
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.some(item =>
    !item || typeof item !== 'object'
    || typeof item.id !== 'string' || !item.id.trim()
    || typeof item.tankId !== 'string' || !item.tankId.trim()
    || !item.investigation || typeof item.investigation.id !== 'string' || !item.investigation.id.trim()
    || typeof item.investigation.tankId !== 'string' || !item.investigation.tankId.trim()
    || item.investigation.tankId !== item.tankId
    || !Array.isArray(item.actions)
    || !Array.isArray(item.progress)
  )) {
    throw new Error('Saved Fault Finding plans are invalid. They were left untouched.');
  }
  const ids = (parsed as FaultPlan[]).flatMap(plan => [plan.id, plan.investigation.id]);
  if (new Set(ids).size !== ids.length) {
    throw new Error('Saved Fault Finding plans contain duplicate plan or investigation IDs. They were left untouched.');
  }
  return parsed as FaultPlan[];
}

export function loadFaultPlans(storage: StorageLike): FaultPlan[] {
  return parsePlans(storage.getItem(FAULT_PLANS_STORAGE_KEY));
}

export function saveFaultPlan(storage: StorageLike, plan: FaultPlan): void {
  if (!plan.id.trim() || plan.id !== plan.id.trim() || !plan.tankId.trim() || plan.tankId !== plan.tankId.trim()
    || !plan.investigation.id.trim() || plan.investigation.tankId !== plan.tankId) {
    throw new Error('An Action Plan must have matching, non-empty tank and investigation IDs.');
  }
  if (plan.id === plan.investigation.id) throw new Error('Plan and investigation IDs must be different.');
  const readingErrors = getReadingValidationErrors(plan.investigation.readings || {}, plan.investigation.readingUnits || {});
  if (readingErrors.length) throw new Error(`Keeper-reported numeric readings need clarification: ${readingErrors.join(' ')}`);
  const plans = loadFaultPlans(storage);
  const savedIds = new Set(plans.flatMap(existing => [existing.id, existing.investigation.id]));
  if (savedIds.has(plan.id) || savedIds.has(plan.investigation.id)) {
    throw new Error('This investigation already has a saved Action Plan.');
  }
  storage.setItem(FAULT_PLANS_STORAGE_KEY, JSON.stringify([plan, ...plans]));
}

export function updateActionStatus(
  storage: StorageLike,
  tankId: string,
  planId: string,
  actionId: string,
  status: ActionStatus,
  progressEntry: ProgressEntry,
): void {
  const plans = loadFaultPlans(storage);
  const planIndex = plans.findIndex(plan => plan.id === planId && plan.tankId === tankId);
  if (planIndex < 0) throw new Error('The saved Action Plan could not be found for this tank.');
  const plan = plans[planIndex];
  if (!plan.actions.some(item => item.id === actionId)) throw new Error('The selected action could not be found.');
  plans[planIndex] = {
    ...plan,
    actions: plan.actions.map(item => item.id === actionId ? { ...item, status } : item),
    progress: [progressEntry, ...plan.progress],
  };
  storage.setItem(FAULT_PLANS_STORAGE_KEY, JSON.stringify(plans));
}

export function addReassessment(
  storage: StorageLike,
  tankId: string,
  planId: string,
  progressEntry: ProgressEntry,
): void {
  const plans = loadFaultPlans(storage);
  const planIndex = plans.findIndex(plan => plan.id === planId && plan.tankId === tankId);
  if (planIndex < 0) throw new Error('The saved Action Plan could not be found for this tank.');
  plans[planIndex] = { ...plans[planIndex], progress: [progressEntry, ...plans[planIndex].progress] };
  storage.setItem(FAULT_PLANS_STORAGE_KEY, JSON.stringify(plans));
}

export function createProgressEntry(
  details: Omit<ProgressEntry, 'id' | 'createdAt'>,
  now = new Date(),
): ProgressEntry {
  return { ...details, id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`, createdAt: now.toISOString() };
}

export function describeInvestigationFindings(investigation: FaultInvestigation): string[] {
  const readings = Object.entries(investigation.readings || {})
    .filter(([, value]) => typeof value === 'string' && value.trim())
    .map(([parameter, value]) => {
      const unit = investigation.readingUnits?.[parameter];
      return `Keeper-reported ${parameter}: ${text(value)}${unit ? ` ${unit}` : ''} (repeat unexpected results)`;
    });
  const findings = [
    investigation.symptom && `Observed: ${text(investigation.symptom)}`,
    investigation.affected && `Affected: ${text(investigation.affected)}`,
    investigation.started && `Started: ${text(investigation.started)}`,
    investigation.progress && `Progress: ${text(investigation.progress)}`,
    investigation.changes && `Recent changes: ${text(investigation.changes)}`,
    ...readings,
    investigation.additionalReadings && `Keeper-reported additional readings: ${text(investigation.additionalReadings)}`,
    investigation.testMethod && `Keeper-reported test method: ${text(investigation.testMethod)}`,
    investigation.measurementNotes && `Keeper-reported measurement notes: ${text(investigation.measurementNotes)}`,
  ].filter((value): value is string => Boolean(value));
  return findings;
}
