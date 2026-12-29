const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');
const path = require('node:path');

const app = readFileSync(path.join(__dirname, '../src/App.tsx'), 'utf8');
const styles = readFileSync(path.join(__dirname, '../src/styles.css'), 'utf8');

test('admin photo management opens from the photo slot instead of a bottom upload panel', () => {
  assert.match(app, /className="fish-photo-manage-trigger"/);
  assert.match(app, /Tap photo to manage/);
  assert.match(app, /className="fish-photo-action-dialog"/);
  assert.match(app, /photoAvailable \? 'Replace photo' : 'Add photo'/);
  assert.doesNotMatch(app, /<FishPhotoUploadPanel record=\{withImageOverride\(record, imageOverrides\[record\.id\]\)\} \/>/);
});

test('photo upload is contained in a phone-friendly modal', () => {
  assert.match(app, /className="fish-photo-upload-dialog"/);
  assert.match(styles, /\.fish-photo-dialog-backdrop/);
  assert.match(styles, /max-height:min\(88dvh,760px\)/);
  assert.match(styles, /@media\(max-width:640px\).*fish-photo-upload-dialog/s);
});
