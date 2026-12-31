const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '..', 'src', 'App.tsx'), 'utf8');

test('home-keeping answer is explicit and blank when unverified', () => {
  const start = app.indexOf('function getHomeKeepingLegalSummary');
  const end = app.indexOf('function CandidateResearchCard', start);
  assert.ok(start >= 0 && end > start, 'home-keeping summary helper exists');
  const helper = app.slice(start, end);
  assert.match(helper, /return 'No'/);
  assert.match(helper, /return 'With a permit'/);
  assert.match(helper, /return 'Yes'/);
  assert.match(helper, /return ''/);
  assert.match(helper, /function isHomeKeepingProhibited/);
  assert.doesNotMatch(helper, /regulation/);
});

test('confirmed home-keeping prohibitions are removed from active catalogues', () => {
  assert.ok(app.includes('.filter(record => !isHomeKeepingProhibited('));
  assert.ok(app.includes('BASE_CATALOGUE_RESEARCH_CANDIDATES.filter(candidate => !isHomeKeepingProhibited('));
});

test('long legal prose is not rendered in the fish legal category', () => {
  assert.match(app, /const notes = categoryNumber === 11 \? \[\] :/);
  assert.match(app, /\['Can I keep it at home\?', getHomeKeepingLegalSummary\(record\.waterTypes\.some\(water => \/marine\/i\.test\(water\)\) \? 'HOME KEEPING: NEED A PERMIT — Regulation 24\(1\)\(a\)' : profile\.southAfricaLegal\)\]/);
});

test('items marked No are excluded from public catalogue and selection lists', () => {
  assert.match(app, /getHomeKeepingLegalSummary\(record\.researchProfile\?\.southAfricaLegal\) !== 'No'/);
  assert.match(app, /getHomeKeepingLegalSummary\(candidate\.profile\?\.southAfricaStatus\) !== 'No'/);
  assert.match(app, /getHomeKeepingLegalSummary\(record\.southAfricaRegulatoryReview\) !== 'No'/);
});
