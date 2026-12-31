const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const app = fs.readFileSync('src/App.tsx', 'utf8');
const gallery = fs.readFileSync('src/components/FishAdditionalPhotoGallery.tsx', 'utf8');
const styles = fs.readFileSync('src/styles.css', 'utf8');

test('main photo and additional assets are composed into one shared fish detail collage', () => {
  assert.ok(app.includes("import FishAdditionalPhotoGallery from './components/FishAdditionalPhotoGallery'"));
  assert.ok(app.includes('<FishAdditionalPhotoGallery record={record} hasPrimary={photoAvailable} />'));
  assert.ok(app.includes('className="fish-photo-composite"'));
  assert.ok(app.includes("aa-additional-photo-open"));
});

test('gallery supports independent add, replace and remove actions without empty placeholders', () => {
  assert.ok(gallery.includes("from('catalogue_fish_additional_photos')"));
  assert.ok(gallery.includes(".insert({"));
  assert.ok(gallery.includes(".update(values)"));
  assert.ok(gallery.includes("is_active: false"));
  assert.ok(gallery.includes('Add another photo'));
  assert.ok(gallery.includes('Replace this photo'));
  assert.ok(gallery.includes('Remove this photo'));
  assert.ok(!gallery.includes('Photo coming soon'));
});

test('gallery enforces the five-additional-photo limit and retains upload rights metadata', () => {
  assert.ok(gallery.includes('const MAX_ADDITIONAL = 5'));
  assert.ok(gallery.includes('photos.length >= MAX_ADDITIONAL'));
  for (const field of ['attribution:', 'source_url:', 'licence_name:', 'licence_url:', 'image_kind:', 'match_type:', 'uploaded_by:']) {
    assert.ok(gallery.includes(field), 'missing upload metadata: ' + field);
  }
  assert.ok(gallery.includes('rightsConfirmed'));
  assert.ok(gallery.includes('aa-catalogue-images'));
});

test('collage CSS has explicit layouts for one through six photos and remains phone responsive', () => {
  assert.ok(styles.includes('.fish-photo-composite'));
  assert.ok(styles.includes('.fish-photo-composite:not(:has(.fish-additional-photo-tile))'));
  for (const count of [2, 3, 4, 5, 6]) {
    assert.ok(
      styles.includes(`.fish-photo-composite:has(.fish-additional-gallery.total-${count})`),
      'missing responsive collage layout for ' + count + ' total photos',
    );
  }
  for (const count of [3, 4, 5, 6]) {
    assert.ok(
      styles.includes(`.fish-photo-composite:has(.fish-additional-gallery.total-${count}) .fish-photo-slot`),
      'main photo should span the collage for ' + count + ' total photos',
    );
  }
  assert.ok(styles.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'));
  assert.ok(styles.includes('@media (max-width: 420px)'));
  assert.ok(styles.includes('fish-additional-photo-tile'));
});


test('catalogue listings preserve complete source images and keep admin thumbnails consistent', () => {
  for (const selector of [
    '.species-visual-photo img',
    '.fish-preview-photo img',
    '.plant-catalogue-photo img',
    '.candidate-research-photo img',
    '.fish-photo-composite .fish-additional-photo-tile img',
    '.fish-photo-manage-trigger.fish-photo-slot-compact-trigger img',
  ]) {
    assert.ok(styles.includes(selector), 'missing full-image framing rule: ' + selector);
  }
  assert.ok(styles.includes('object-fit: contain;'));
  assert.ok(styles.includes('.fish-photo-manage-trigger.fish-photo-slot-compact-trigger {'));
});
