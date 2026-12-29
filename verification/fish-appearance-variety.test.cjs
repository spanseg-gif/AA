const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const appearance = fs.readFileSync(path.join(root, 'src/data/fish-appearance-profiles.ts'), 'utf8');
const app = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
const congoResearch = fs.readFileSync(path.join(root, 'src/data/fish-research-profiles.ts'), 'utf8');

test('appearance profiles cover guppy, zebra danio and Congo tetra without inventing photos', () => {
  for (const id of ['poecilia-reticulata', 'danio-rerio', 'phenacogrammus-interruptus', 'apistogramma-agassizii', 'apistogramma-panduro-trade-pandurini', 'alestopetersius-caudalis']) {
    assert.match(appearance, new RegExp("'" + id + "'\\s*:"));
  }
  assert.match(appearance, /Tail shapes/);
  assert.match(appearance, /Mosaic/);
  assert.match(appearance, /GloFish/);
  assert.match(appearance, /Albino Congo Tetra/);
  assert.match(appearance, /male example — the existing image source identifies a male/i);
  assert.match(appearance, /7\.5 cm standard length/);
  assert.match(appearance, /elongated median caudal rays/);
  assert.match(appearance, /photos:\s*\[\]/);
});

test('appearance photographs require real assets and verified display metadata', () => {
  assert.match(appearance, /url:\s*string/);
  assert.match(appearance, /sourceUrl:\s*string/);
  assert.match(appearance, /credit:\s*string/);
  assert.match(appearance, /license:\s*string/);
  assert.match(app, /Boolean\(photo\.url && photo\.sourceUrl && photo\.credit && photo\.license\)/);
  assert.match(app, /displayablePhotos\.length > 0/);
});

test('fish photo slots do not render empty or unavailable-photo placeholders', () => {
  const start = app.indexOf('function FishPhotoSlot(');
  const end = app.indexOf('function FishAppearancePhotoCard', start);
  const photoSlot = app.slice(start, end);
  assert.ok(photoSlot.includes('if (!photoAvailable && !canManage) return <div className="fish-photo-composite"><FishAdditionalPhotoGallery record={record} hasPrimary={false} /></div>;'));
  assert.doesNotMatch(photoSlot, /Photo coming soon|No reusable image found yet|Photo permission required/);
});

test('Congo tetra research records adult sexual dimorphism and albino form under one species', () => {
  const start = congoResearch.indexOf("'phenacogrammus-interruptus': {");
  assert.ok(start >= 0);
  const end = congoResearch.indexOf("\n  'scatophagus-tetracanthus': {", start);
  const congo = congoResearch.slice(start, end);
  assert.match(congo, /mature males are generally larger/i);
  assert.match(congo, /females are usually smaller/i);
  assert.match(congo, /Albino Congo Tetra is a captive-bred colour form/i);
  assert.match(congo, /seriouslyfish\.com\/species\/phenacogrammus-interruptus/);
});
