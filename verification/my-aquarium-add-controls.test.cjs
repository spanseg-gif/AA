const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const component = fs.readFileSync('src/components/MyAquarium.tsx', 'utf8');
const assessment = fs.readFileSync('src/components/CompatibilityAssessment.tsx', 'utf8');
const domain = fs.readFileSync('src/domain/compatibility.ts', 'utf8');
const styles = fs.readFileSync('src/styles.css', 'utf8');

test('My Aquarium has one searchable add-and-check workflow rather than separate proposed and added searches', () => {
  assert.match(component, /function ProposedInhabitantCheck/);
  assert.match(component, /Search the catalogue<input type="search"/);
  assert.match(component, /Check against this tank/);
  assert.match(component, /Add to My Aquarium/);
  assert.doesNotMatch(component, /Find an inhabitant/);
  assert.doesNotMatch(component, /Add inhabitant/);
});

test('My Aquarium checks one proposed animal against the whole existing tank and offers add after review', () => {
  assert.match(component, /function ProposedInhabitantCheck\(\{tank,onSave\}/);
  assert.match(component, /toggle\('tools-'\+t\.id\)/);
  assert.match(component, /isProposedAddition:true/);
  assert.match(component, /<ProposedInhabitantCheck tank=\{t\} onSave=/);
  assert.doesNotMatch(component, /onCheckAddition/);
});

test('plant add-on checks one selected or custom plant against tank animals and tank conditions before adding', () => {
  assert.match(component, /function PlantEditor\(\{tank,entries,onSave\}/);
  assert.match(component, /Check plant against this tank/);
  assert.match(component, /proposedPlantName=\{plantName\}/);
  assert.match(component, /proposedPlant=\{selected\?\.sourceRecord as PlantCatalogueRecord\|undefined\}/);
  assert.match(component, /if\(!plantName\|\|!checked\)return/);
  assert.match(component, /Add to My Aquarium/);
  assert.match(component, /tankSubjects=tank\.fish\.map/);
  assert.match(component, /<PlantEditor tank=\{t\}/);
});

test('plant assessment reports water-type, lighting, CO2 and animal damage uncertainty', () => {
  assert.match(domain, /export function assessPlantCompatibility/);
  assert.match(domain, /Plant water-type mismatch/);
  assert.match(domain, /Lighting match not established/);
  assert.match(domain, /CO₂ demand may not be met/);
  assert.match(domain, /Plant uprooting and damage from crayfish or crabs/);
  assert.match(assessment, /assessPlantCompatibility/);
});

test('plant picker still supports catalogue search and custom plant names', () => {
  assert.match(component, /Search plants by common name, scientific name or alias<input type="search"/);
  assert.match(component, /Or enter an unlisted plant<input/);
  assert.match(component, /Matching aquarium plants/);
});

test('search results have a non-empty fallback label and mobile controls fill the available width', () => {
  assert.match(component, /record\.commonName\|\|record\.scientificName\|\|record\.id/);
  assert.match(styles, /@media\(max-width:640px\)\{\.inhabitant-search-form,\.plant-search-form\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(styles, /\.inhabitant-search-result\{display:flex/);
});
