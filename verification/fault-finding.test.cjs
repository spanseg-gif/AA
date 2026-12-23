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
  generateFaultPlan,
  loadFaultPlans,
  saveFaultPlan,
  updateActionStatus,
} = loadedModule.exports;

const makeInvestigation = overrides => ({
  id: 'investigation-1',
  tankId: 'tank-1',
  tankName: 'Reef tank',
  waterType: 'Freshwater',
  concern: 'Animals',
  symptom: 'Several fish are breathing quickly',
  affected: 'Two fish',
  started: 'Today',
  progress: 'Worsening',
  changes: 'Filter was cleaned yesterday',
  readings: {},
  urgentSigns: [],
  createdAt: '2026-12-23T12:00:00.000Z',
  ...overrides,
});

function memoryStorage(initial = null) {
  const values = new Map(initial === null ? [] : [['aa-fault-finding-plans-v1', initial]]);
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('creates a conservative plan without claiming a suspected cause is confirmed', () => {
  const investigation = makeInvestigation({ symptom: 'Leaves are melting', concern: 'Plants' });
  const plan = generateFaultPlan(investigation);
  assert.equal(plan.urgent, false);
  assert.match(plan.suspectedCauses[0].title, /Possible/);
  assert.match(plan.suspectedCauses[0].why, /Further checks are needed/i);
  assert.ok(plan.actions.some(item => /Inspect the affected plant/.test(item.title)));
  assert.ok(plan.actions.some(item => /Monitor and reassess/.test(item.title)));
});

test('prioritises reported urgent signs and measurable ammonia/nitrite results', () => {
  const plan = generateFaultPlan(makeInvestigation({
    readings: { ammonia: '0.25 ppm' },
    urgentSigns: ['Gasping or rapid breathing'],
  }));
  assert.equal(plan.urgent, true);
  assert.equal(plan.actions[0].title, 'Respond to the reported urgent signs');
  assert.ok(plan.suspectedCauses.some(cause => /water-quality stress/i.test(cause.title)));
  assert.ok(plan.suspectedCauses.every(cause => /possible/i.test(cause.title)));
});

test('includes salinity verification for marine and brackish plans', () => {
  for (const waterType of ['Marine', 'Brackish']) {
    const plan = generateFaultPlan(makeInvestigation({ waterType, concern: 'Not sure' }));
    assert.ok(plan.actions.some(item => /verify salinity with a calibrated instrument/i.test(item.instructions)));
  }
});

test('appends plans, action changes and reassessments without replacing history', () => {
  const storage = memoryStorage();
  const investigation = makeInvestigation();
  const generated = generateFaultPlan(investigation);
  const firstPlan = { ...generated, id: 'plan-1', createdAt: '2026-12-23T12:00:00.000Z', progress: [] };
  saveFaultPlan(storage, firstPlan);
  const secondPlan = { ...generated, id: 'plan-2', investigation: { ...investigation, id: 'investigation-2' }, progress: [] };
  saveFaultPlan(storage, secondPlan);
  updateActionStatus(storage, 'tank-1', 'plan-1', firstPlan.actions[0].id, 'in_progress', {
    id: 'entry-1', createdAt: '2026-12-23T13:00:00.000Z', kind: 'action_status', actionId: firstPlan.actions[0].id,
    status: 'in_progress', note: 'Started the first check.',
  });
  addReassessment(storage, 'tank-1', 'plan-1', {
    id: 'entry-2', createdAt: '2026-12-23T14:00:00.000Z', kind: 'reassessment', outcome: 'unchanged', note: 'No clear change yet.',
  });

  const plans = loadFaultPlans(storage);
  assert.equal(plans.length, 2);
  assert.equal(plans.find(item => item.id === 'plan-1').actions[0].status, 'in_progress');
  assert.deepEqual(plans.find(item => item.id === 'plan-1').progress.map(entry => entry.id), ['entry-2', 'entry-1']);
  assert.equal(plans.find(item => item.id === 'plan-2').progress.length, 0);
});

test('does not overwrite malformed existing plan data', () => {
  const storage = memoryStorage('not valid JSON');
  assert.throws(() => loadFaultPlans(storage));
  assert.equal(storage.getItem('aa-fault-finding-plans-v1'), 'not valid JSON');
});
