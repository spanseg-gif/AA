const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '..', 'src', 'App.tsx'), 'utf8');

test('public fish profiles do not display home-keeping permit status or legal references', () => {
  assert.match(app, /11: \[\], \/\/ Home-keeping permit labels are omitted from fish profiles/);
  assert.doesNotMatch(app, /\['Can I keep it in my aquarium\?',\s*getHomeKeepingLegalSummary\(profile\.southAfricaLegal\)\]/);
  assert.doesNotMatch(app, /researchProfile\.sources\.map\(source =>/);
  assert.doesNotMatch(app, /<h4>References<\/h4>/);
});

test('internal prohibited-species safeguards remain active without public legal labels', () => {
  assert.ok(app.includes('.filter(record => !isHomeKeepingProhibited('));
  assert.ok(app.includes('BASE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => !isHomeKeepingProhibited('));
  assert.ok(app.includes('function isHomeKeepingProhibited'));
});
