const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const component = fs.readFileSync('src/components/MyAquarium.tsx', 'utf8');
const styles = fs.readFileSync('src/styles.css', 'utf8');

test('My Aquarium has one searchable add-and-check workflow rather than separate proposed and added searches', () => {
  assert.match(component, /function ProposedInhabitantCheck/);
  assert.match(component, /Search the catalogue<input type="search"/);
  assert.match(component, /Check against this tank/);
  assert.match(component, /Add to My Aquarium/);
  assert.doesNotMatch(component, /Find an inhabitant/);
  assert.doesNotMatch(component, /Add inhabitant/);
});

test('My Aquarium checks one proposed item against the whole existing tank and offers add after review', () => {
  assert.match(component, /function ProposedInhabitantCheck\(\{tank,onSave\}/);
  assert.match(component, /Search the catalogue<input type="search"/);
  assert.match(component, /Check against this tank/);
  assert.match(component, /toggle\('tools-'\+t\.id\)/);
  assert.match(component, /<strong>Tools<\/strong>/);
  assert.match(component, /isProposedAddition:true/);
  assert.match(component, /subjects=\{candidateSubjects\}/);
  assert.match(component, /Add to My Aquarium/);
  assert.match(component, /<ProposedInhabitantCheck tank=\{t\} onSave=/);
  assert.doesNotMatch(component, /onCheckAddition/);
});

test('plant picker supports typing, catalogue selection and custom plant names', () => {
  assert.match(component, /Search plants by common name, scientific name or alias<input type="search"/);
  assert.match(component, /Or enter an unlisted plant<input/);
  assert.match(component, /type="button" className="primary-button" disabled=\{!selected&&!name\.trim\(\)\} onClick=\{add\}/);
  assert.match(component, /Matching aquarium plants/);
});

test('search results have a non-empty fallback label and mobile controls fill the available width', () => {
  assert.match(component, /record\.commonName\|\|record\.scientificName\|\|record\.id/);
  assert.match(styles, /@media\(max-width:640px\)\{\.inhabitant-search-form,\.plant-search-form\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(styles, /\.inhabitant-search-result\{display:flex/);
});
