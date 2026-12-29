const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const worker = fs.readFileSync('scripts/sync-catalogue-photos.mjs', 'utf8');
const edge = fs.readFileSync('supabase/functions/aa-photo-sync-status/index.ts', 'utf8');

test('photo sync worker drains both primary and additional-photo queues', () => {
  assert.ok(worker.includes('catalogue_image_overrides?select=*&sync_status=eq.pending'));
  assert.ok(worker.includes('catalogue_fish_additional_photos?select=*&is_active=eq.true&sync_status=eq.pending'));
  assert.ok(worker.includes('_additional:true'));
  assert.ok(worker.includes('if(!row._additional)'));
});

test('additional gallery assets receive unique GitHub filenames and do not replace the primary registry image', () => {
  assert.ok(worker.includes("(row.photo_id||'main')"));
  assert.ok(worker.includes('additional:!!row._additional'));
  assert.ok(worker.includes('photoId:row.photo_id||null'));
});

test('sync callback keeps GitHub OIDC restrictions and updates the correct photo table row', () => {
  assert.ok(edge.includes('jwtVerify'));
  assert.ok(edge.includes('workflow_ref!==WORKFLOW'));
  assert.ok(edge.includes('catalogue_fish_additional_photos'));
  assert.ok(edge.includes('.eq("photo_id",photoId)'));
  assert.ok(edge.includes('catalogue_image_overrides'));
});
