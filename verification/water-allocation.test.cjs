const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const register = fs.readFileSync(path.join(root, 'docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md'), 'utf8');
const catalogue = fs.readFileSync(path.join(root, 'src/data/aquarium-catalog.ts'), 'utf8');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const imageCandidates = JSON.parse(fs.readFileSync(path.join(root, 'src/data/research-image-candidates.json'), 'utf8'));
const brackishProfiles = fs.readFileSync(path.join(root, 'src/data/brackish-fish-research-batch-04.ts'), 'utf8');
const profileAggregator = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');
const start = register.indexOf('## Complete fish inventory');
const end = register.indexOf('## Verification status', start);
assert.ok(start >= 0 && end > start, 'Canonical fish inventory boundaries must exist');
const section = register.slice(start, end);
const pattern = /^- \*\*(.+?)\*\* — \*(.+?)\* · (.+?) · (Freshwater(?:, Brackish)?(?:, Marine)?|Brackish(?:, Marine)?|Marine|Water type to confirm) · \`([^\`]+)\`$/gm;
const entries = [...section.matchAll(pattern)].map(match => ({
  name: match[1],
  group: match[3],
  water: match[4],
  id: match[5],
  waterTypes: match[4] === 'Water type to confirm' ? [] : match[4].split(', '),
}));

test('all 831 canonical fish have one unique ID and a recorded water allocation', () => {
  assert.equal(entries.length, 831);
  assert.equal(new Set(entries.map(entry => entry.id)).size, 831);
  assert.equal(entries.filter(entry => entry.waterTypes.length === 0).length, 0);
  assert.equal(entries.filter(entry => entry.water === 'Water type to confirm').length, 0);
  assert.match(catalogue, /waterTypes: entry\.waterTypes/);
  assert.match(catalogue, /waterTypeAssignmentPending: entry\.waterTypes\.length === 0/);
});

test('current overlapping water-type totals reconcile to the canonical inventory', () => {
  const count = type => entries.filter(entry => entry.waterTypes.includes(type)).length;
  assert.equal(count('Freshwater'), 797);
  assert.equal(count('Brackish'), 102);
  assert.equal(count('Marine'), 59);
  const memberships = entries.reduce((sum, entry) => sum + entry.waterTypes.length, 0);
  assert.equal(memberships, 958);
  assert.ok(memberships > entries.length, 'Overlapping habitat assignments must not be summed as unique fish');
});

test('allocation combinations are explicit and expose the current marine-only coverage gap', () => {
  const count = value => entries.filter(entry => entry.water === value).length;
  assert.equal(count('Freshwater'), 729);
  assert.equal(count('Brackish'), 8);
  assert.equal(count('Marine'), 0);
  assert.equal(count('Freshwater, Brackish'), 35);
  assert.equal(count('Freshwater, Marine'), 0);
  assert.equal(count('Brackish, Marine'), 26);
  assert.equal(count('Freshwater, Brackish, Marine'), 33);
  assert.equal(entries.filter(entry => entry.waterTypes.includes('Marine') && !entry.waterTypes.includes('Brackish')).length, 0);
});

test('pending fish are not silently listed as confirmed freshwater', () => {
  assert.match(app, /record\.mainCategory === 'Fish' && record\.waterTypeAssignmentPending === true && waterType === 'Freshwater'/);
  assert.match(app, /Freshwater entries awaiting water-type confirmation are shown separately and marked in each listing/);
  assert.equal(entries.filter(entry => entry.waterTypes.length === 0).length, 0);
});

test('Brackish Batch 01 promotes three existing researched identities with exact attributed provisional images', () => {
  const expected = [
    ['allenbatrachus-grunniens', 'Allenbatrachus grunniens', 'CC0 1.0'],
    ['brachirus-panoides', 'Brachirus panoides', 'CC BY-SA 4.0'],
    ['datnioides-polota', 'Datnioides polota', 'CC BY-SA 4.0'],
  ];
  for (const [id, scientificName, licence] of expected) {
    assert.equal(entries.filter(entry => entry.id === id).length, 1, id + ' must have exactly one canonical register row');
    assert.ok(brackishProfiles.includes("'" + id + "': profile('" + id + "'"), id + ' must reuse its full research profile');
    const image = imageCandidates[id];
    assert.ok(image, id + ' must have an assigned image candidate');
    assert.equal(image.imageTargetId, id);
    assert.equal(image.imageTargetScientificName, scientificName);
    assert.equal(image.imageMatchType, 'exact');
    assert.equal(image.imageStatus, 'needs_review');
    assert.equal(image.imageLicense, licence);
    assert.ok(image.imageUrl && image.imageSourceUrl && image.imageCredit, id + ' image must retain source, creator and URL');
  }
  assert.ok(profileAggregator.includes("import { BRACKISH_FISH_RESEARCH_BATCH_04 }"), 'Batch 04 profiles must be connected to the shared profile map');
});
