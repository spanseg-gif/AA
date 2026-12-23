const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const sourcePath = path.join(__dirname, '../src/domain/faultFinding.ts');
const source = fs.readFileSync(sourcePath, 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const loadedModule = { exports: {} };
new Function('module', 'exports', outputText)(loadedModule, loadedModule.exports);
const {
  addReassessment,
  describeInvestigationFindings,
  FAULT_PLANS_STORAGE_KEY,
  generateFaultPlan,
  getArchivedFaultPlans,
  getReadingValidationErrors,
  getTankIdentityIssues,
  LEGACY_FAULT_REPORTS_STORAGE_KEY,
  loadFaultPlans,
  parseLegacyFaultReports,
  PLANT_HEALTH_LOG_STORAGE_KEY,
  saveFaultPlan,
  updateActionStatus,
} = loadedModule.exports;

const makeInvestigation = overrides => ({
  id: 'investigation-1',
  tankId: 'tank-original',
  tankName: 'Original aquarium',
  waterType: 'Freshwater',
  concern: 'Animals',
  symptom: 'Several fish are breathing quickly',
  affected: 'Two fish',
  started: 'Today',
  progress: 'Worsening',
  changes: 'Filter was cleaned yesterday',
  readings: {},
  readingUnits: {},
  additionalReadings: '',
  testMethod: '',
  measurementNotes: '',
  urgentSigns: [],
  createdAt: '2026-12-23T12:00:00.000Z',
  ...overrides,
});

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
  };
}

function makePlan(investigation = makeInvestigation(), id = 'plan-1') {
  return {
    ...generateFaultPlan(investigation),
    id,
    createdAt: '2026-12-23T12:00:00.000Z',
    progress: [],
  };
}

test('parses a full legacy report without rewriting its stored record', () => {
  const legacy = {
    id: 'legacy-1',
    tankName: 'Original aquarium',
    symptom: 'Fish are gasping',
    affected: 'Two fish',
    started: 'This morning',
    progress: 'Worsening',
    changes: 'Filter cleaning',
    readings: 'Ammonia 0.2 ppm, kit X',
    createdAt: '2026-12-20T08:00:00.000Z',
    customNote: 'Keep this legacy property too',
  };
  const storage = memoryStorage({ [LEGACY_FAULT_REPORTS_STORAGE_KEY]: JSON.stringify([legacy]) });
  const rawBefore = storage.getItem(LEGACY_FAULT_REPORTS_STORAGE_KEY);
  const [report] = parseLegacyFaultReports(rawBefore);

  assert.equal(report.started, legacy.started);
  assert.equal(report.affected, legacy.affected);
  assert.equal(report.progress, legacy.progress);
  assert.equal(report.changes, legacy.changes);
  assert.equal(report.readings, legacy.readings);
  assert.deepEqual(report.storedRecord, legacy);
  assert.equal(storage.getItem(LEGACY_FAULT_REPORTS_STORAGE_KEY), rawBefore);
});

test('returns every legacy report, including more than ten', () => {
  const legacyReports = Array.from({ length: 17 }, (_, index) => ({
    id: `legacy-${index}`,
    tankName: `Tank ${index}`,
    symptom: `Symptom ${index}`,
    affected: '',
    started: '',
    progress: '',
    changes: '',
    readings: '',
    createdAt: `2026-12-${String(index + 1).padStart(2, '0')}T08:00:00.000Z`,
  }));
  const parsed = parseLegacyFaultReports(JSON.stringify(legacyReports));

  assert.equal(parsed.length, 17);
  assert.deepEqual(parsed.map(report => report.id), legacyReports.map(report => report.id));
});

test('retains free-text readings, test method and measurement notes as keeper-reported data', () => {
  const investigation = makeInvestigation({
    readings: { ammonia: '0.25', temperature: '25' },
    readingUnits: { ammonia: 'ppm', temperature: '°C' },
    additionalReadings: 'Conductivity 480 µS/cm; source water nitrate <5 mg/L',
    testMethod: 'Liquid kit ABC, checked twice',
    measurementNotes: 'Sample collected before feeding',
  });
  const storage = memoryStorage();
  const plan = makePlan(investigation);
  saveFaultPlan(storage, plan);
  const [saved] = loadFaultPlans(storage);
  const findings = describeInvestigationFindings(saved.investigation);

  assert.equal(saved.investigation.additionalReadings, investigation.additionalReadings);
  assert.equal(saved.investigation.testMethod, investigation.testMethod);
  assert.equal(saved.investigation.measurementNotes, investigation.measurementNotes);
  assert.ok(findings.some(item => item.includes('Keeper-reported ammonia: 0.25 ppm')));
  assert.ok(findings.some(item => item.includes('Keeper-reported additional readings:')));
  assert.ok(findings.some(item => item.includes('Keeper-reported test method:')));
  assert.ok(findings.some(item => item.includes('Keeper-reported measurement notes:')));
});

test('keeps deleted-tank plans in an ID-specific accessible archive', () => {
  const storage = memoryStorage();
  const plan = makePlan();
  saveFaultPlan(storage, plan);
  updateActionStatus(storage, plan.tankId, plan.id, plan.actions[0].id, 'completed', {
    id: 'status-1',
    createdAt: '2026-12-23T13:00:00.000Z',
    kind: 'action_status',
    actionId: plan.actions[0].id,
    actionTitle: plan.actions[0].title,
    status: 'completed',
    note: 'Completed in the original tank.',
  });
  const storedBeforeArchive = storage.getItem(FAULT_PLANS_STORAGE_KEY);
  const replacementTankWithSameName = { id: 'tank-new-id', name: 'Original aquarium' };
  const archived = getArchivedFaultPlans(loadFaultPlans(storage), [replacementTankWithSameName]);

  assert.equal(archived.length, 1);
  assert.equal(archived[0].tankName, 'Original aquarium');
  assert.equal(archived[0].tankId, 'tank-original');
  assert.equal(archived[0].investigation.id, 'investigation-1');
  assert.equal(archived[0].progress[0].note, 'Completed in the original tank.');
  assert.equal(storage.getItem(FAULT_PLANS_STORAGE_KEY), storedBeforeArchive);
});

test('detects duplicate or invalid tank IDs and rejects invalid plan references', () => {
  const issues = getTankIdentityIssues([
    { id: 'duplicate' },
    { id: 'duplicate' },
    { id: '  padded  ' },
    {},
  ]);
  assert.ok(issues.some(issue => issue.includes('duplicated')));
  assert.ok(issues.some(issue => issue.includes('whitespace')));
  assert.ok(issues.some(issue => issue.includes('missing or invalid ID')));

  const storage = memoryStorage();
  const invalidPlan = { ...makePlan(), tankId: 'different-tank' };
  assert.throws(() => saveFaultPlan(storage, invalidPlan), /matching, non-empty tank and investigation IDs/);
  const unlinkedPlan = {
    ...makePlan(makeInvestigation({ tankId: '' })),
    tankId: '',
  };
  assert.throws(() => saveFaultPlan(storage, unlinkedPlan), /matching, non-empty tank and investigation IDs/);
  assert.equal(storage.getItem(FAULT_PLANS_STORAGE_KEY), null);
});

test('uses only strictly numeric readings with supported units for urgency', () => {
  const invalidFormats = [
    { value: '0.25 ppm', unit: 'ppm' },
    { value: '-0.25', unit: 'ppm' },
    { value: '1e3', unit: 'ppm' },
    { value: '0.25', unit: 'mg/L as CaCO3' },
  ];
  for (const { value, unit } of invalidFormats) {
    const investigation = makeInvestigation({
      readings: { ammonia: value },
      readingUnits: { ammonia: unit },
    });
    assert.ok(getReadingValidationErrors(investigation.readings, investigation.readingUnits).length > 0);
    assert.equal(generateFaultPlan(investigation).urgent, false);
  }

  const valid = makeInvestigation({ readings: { ammonia: '0.25' }, readingUnits: { ammonia: 'mg/L' } });
  assert.deepEqual(getReadingValidationErrors(valid.readings, valid.readingUnits), []);
  assert.equal(generateFaultPlan(valid).urgent, true);

  const additionalTextOnly = makeInvestigation({ additionalReadings: 'ammonia 2 ppm' });
  assert.equal(generateFaultPlan(additionalTextOnly).urgent, false);
});

test('retains existing progress entries when further status and reassessment events are added', () => {
  const storage = memoryStorage();
  const plan = makePlan();
  saveFaultPlan(storage, plan);
  const actionId = plan.actions[0].id;
  updateActionStatus(storage, plan.tankId, plan.id, actionId, 'in_progress', {
    id: 'status-1',
    createdAt: '2026-12-23T13:00:00.000Z',
    kind: 'action_status',
    actionId,
    actionTitle: plan.actions[0].title,
    status: 'in_progress',
    note: 'Started the check.',
  });
  addReassessment(storage, plan.tankId, plan.id, {
    id: 'reassessment-1',
    createdAt: '2026-12-23T14:00:00.000Z',
    kind: 'reassessment',
    outcome: 'unchanged',
    note: 'No clear change yet.',
  });
  updateActionStatus(storage, plan.tankId, plan.id, actionId, 'completed', {
    id: 'status-2',
    createdAt: '2026-12-23T15:00:00.000Z',
    kind: 'action_status',
    actionId,
    actionTitle: plan.actions[0].title,
    status: 'completed',
    note: 'Completed the check.',
  });

  const [saved] = loadFaultPlans(storage);
  assert.equal(saved.actions[0].status, 'completed');
  assert.deepEqual(saved.progress.map(entry => entry.id), ['status-2', 'reassessment-1', 'status-1']);
});

test('restores the linked investigation and progress from storage after a fresh reload', () => {
  const values = new Map();
  const createStorageView = () => ({
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
  });
  const storage = createStorageView();
  const investigation = makeInvestigation({
    readings: { ammonia: '0.25' },
    readingUnits: { ammonia: 'ppm' },
    testMethod: 'Liquid test kit',
    measurementNotes: 'Repeated once',
  });
  const plan = makePlan(investigation);
  saveFaultPlan(storage, plan);
  updateActionStatus(storage, plan.tankId, plan.id, plan.actions[0].id, 'in_progress', {
    id: 'status-1',
    createdAt: '2026-12-23T13:00:00.000Z',
    kind: 'action_status',
    actionId: plan.actions[0].id,
    actionTitle: plan.actions[0].title,
    status: 'in_progress',
    note: 'Started the check.',
  });
  addReassessment(storage, plan.tankId, plan.id, {
    id: 'reassessment-1',
    createdAt: '2026-12-23T14:00:00.000Z',
    kind: 'reassessment',
    outcome: 'unchanged',
    note: 'No clear change yet.',
  });

  const [restored] = loadFaultPlans(createStorageView());
  assert.equal(restored.tankId, 'tank-original');
  assert.equal(restored.investigation.id, 'investigation-1');
  assert.equal(restored.investigation.readings.ammonia, '0.25');
  assert.equal(restored.investigation.readingUnits.ammonia, 'ppm');
  assert.equal(restored.investigation.testMethod, 'Liquid test kit');
  assert.equal(restored.investigation.measurementNotes, 'Repeated once');
  assert.equal(restored.actions[0].status, 'in_progress');
  assert.deepEqual(restored.progress.map(entry => entry.id), ['reassessment-1', 'status-1']);
});

test('does not alter the separate Plant Health progress log', () => {
  const plantHistory = JSON.stringify([{ id: 'plant-1', plant: 'Anubias', symptoms: 'Melt' }]);
  const storage = memoryStorage({ [PLANT_HEALTH_LOG_STORAGE_KEY]: plantHistory });
  const plan = makePlan();
  saveFaultPlan(storage, plan);
  updateActionStatus(storage, plan.tankId, plan.id, plan.actions[0].id, 'in_progress', {
    id: 'status-1',
    createdAt: '2026-12-23T13:00:00.000Z',
    kind: 'action_status',
    actionId: plan.actions[0].id,
    actionTitle: plan.actions[0].title,
    status: 'in_progress',
    note: 'Started the check.',
  });

  assert.equal(storage.getItem(PLANT_HEALTH_LOG_STORAGE_KEY), plantHistory);
});
