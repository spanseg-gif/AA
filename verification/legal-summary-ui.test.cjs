const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '..', 'src', 'App.tsx'), 'utf8');

test('public fish profiles omit home-keeping status and research references', () => {
  assert.match(app, /11: \[\], \/\/ Home-keeping permit labels are omitted from fish profiles/);
  assert.doesNotMatch(app, /\['Can I keep it in my aquarium\?',\s*getHomeKeepingLegalSummary\(profile\.southAfricaLegal\)\]/);
  assert.doesNotMatch(app, /researchProfile\.sources\.map\(source =>/);
  assert.doesNotMatch(app, /<h4>References<\/h4>/);
});

test('freshwater and brackish plant profiles do not render home-keeping status or legal notices', () => {
  assert.doesNotMatch(app, /Can I keep it in my aquarium\?/);
  assert.doesNotMatch(app, /South African legal status before publication/);
  assert.doesNotMatch(app, /active legal or biosecurity hold/);
});

test('marine plant profiles do not render home-keeping status or legal references', () => {
  assert.doesNotMatch(app, /getHomeKeepingLegalSummary\(plant\.southAfricaRegulatoryReview\)/);
  assert.doesNotMatch(app, /getHomeKeepingLegalSummary\(\(record\.sourceRecord as any\)\?\.southAfricaRegulatoryReview\)/);
});

test('public research-candidate cards do not expose source references, raw legal research or legal review labels', () => {
  assert.doesNotMatch(app, /candidate\.references/);
  assert.doesNotMatch(app, /candidate\.originalResearch/);
  assert.doesNotMatch(app, /candidate-references/);
  assert.doesNotMatch(app, /organism-profile-references/);
});

test('internal prohibited-species safeguards remain active without public legal labels', () => {
  assert.ok(app.includes('.filter(record => !isHomeKeepingProhibited('));
  assert.ok(app.includes('BASE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => !isHomeKeepingProhibited('));
  assert.ok(app.includes('function isHomeKeepingProhibited'));
  assert.ok(app.includes("record.status !== 'legal-review'"));
});
