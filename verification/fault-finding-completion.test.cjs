const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const guides = read('src/data/learning-guides.ts');
const equipment = read('src/data/equipment-guides.ts');
const medical = read('src/components/Medical.tsx');
const prevention = read('src/data/fault-finding-prevention.ts');
const component = read('src/components/FaultFinding.tsx');

function objectsIn(source, startMarker, endMarker) {
  const section = source.slice(source.indexOf(startMarker), source.indexOf(endMarker));
  const starts = [...section.matchAll(/\n\s*\{\s*\n\s*id:\s*'([^']+)'/g)];
  return starts.map((match, index) => ({
    id: match[1],
    body: section.slice(match.index, starts[index + 1]?.index ?? section.length),
  }));
}

test('every treatment and equipment guide has separate corrective and preventative actions', () => {
  const treatmentGuides = objectsIn(guides, 'export const TREATMENT_GUIDES', 'export type FoodGuide');
  const equipmentGuides = objectsIn(equipment, 'export const EQUIPMENT_GUIDES', '___END___');
  const missing = [...treatmentGuides, ...equipmentGuides]
    .filter(item => !/correctiveActions\s*:/.test(item.body) || !/preventativeActions\s*:/.test(item.body))
    .map(item => item.id);
  assert.deepEqual(missing, []);
});

test('every fish and plant medical entry has explicit prevention guidance', () => {
  const medicalIds = [...medical.matchAll(/\{\s*id:'([^']+)'/g)].map(match => match[1]);
  const preventionIds = new Set([...prevention.matchAll(/^\s*'([^']+)':\s*\[/gm)].map(match => match[1]));
  assert.equal(medicalIds.length, 29);
  assert.deepEqual(medicalIds.filter(id => !preventionIds.has(id)), []);
});

test('Fault Finding exposes equipment, corrective and preventative sections', () => {
  assert.match(component, /Equipment &amp; filtration/);
  assert.match(component, /Corrective actions/);
  assert.match(component, /Preventative actions/);
  assert.match(component, /MEDICAL_PREVENTION_ACTIONS/);
  assert.match(component, /EQUIPMENT_GUIDES/);
});

test('Fault Finding keeps separate observations searchable in one description', () => {
  assert.match(component, /const searchGroups = normaliseSearch\(needle\)/);
  assert.match(component, /searchGroups\.some\(group => group\.every\(term => all\.includes\(term\)\)\)/);
  assert.match(component, /describe one problem or several things happening together/i);
});
