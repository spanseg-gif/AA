const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const worker = fs.readFileSync('scripts/sync-catalogue-photos.mjs', 'utf8');
const edge = fs.readFileSync('supabase/functions/aa-photo-sync-status/index.ts', 'utf8');

test('photo sync worker drains both primary and additional-photo queues', () => {
  assert.match(worker, /catalogue_image_overrides\\?select=\\*&sync_status=eq\\.pending/);
  assert.match(worker, /catalogue_fish_additional_photos\\?select=\\*&is_active=eq\\.true&sync_status=eq\\.pending/);
  assert.match(worker, /photo_id/);
  assert.match(worker, /if\\(!row\\._additional\\)/);
});

test('additional gallery assets receive unique GitHub filenames and do not replace the primary registry image', () => {
  assert.match(worker, /row\\.photo_id\\|\\|'main'/);
  assert.match(worker, /ready\\.push\\(\\{row,file,url,web,sha,additional:!!row\\._additional\\}\\)/);
  assert.match(worker, /photoId:row\\.photo_id\\|\\|null/);
});

test('sync callback keeps GitHub OIDC restrictions and updates the correct photo table row', () => {
  assert.match(edge, /jwtVerify/);
  assert.match(edge, /workflow_ref!==WORKFLOW/);
  assert.match(edge, /catalogue_fish_additional_photos/);
  assert.match(edge, /eq\\("photo_id",photoId\\)/);
  assert.match(edge, /catalogue_image_overrides/);
});
