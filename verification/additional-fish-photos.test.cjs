const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const migration = fs.readFileSync('supabase/migrations/20261229120000_catalogue_fish_additional_photos.sql', 'utf8');

test('additional fish photos use independent photo IDs and preserve attribution/licence metadata', () => {
  assert.ok(migration.includes('photo_id uuid primary key'));
  for (const field of ['fish_id', 'storage_path', 'public_url', 'attribution', 'source_url', 'licence_name', 'licence_url', 'image_kind', 'match_type', 'uploaded_by']) {
    assert.ok(migration.includes(field), 'missing field: ' + field);
  }
});

test('database enforces five additional photos per fish, separate from the main photo', () => {
  assert.ok(migration.includes('active_count >= 5'));
  assert.ok(migration.includes('main photo is separate'));
  assert.ok(migration.includes('pg_advisory_xact_lock'));
});

test('additional photos are publicly readable only while active and writes are administrator-only', () => {
  assert.ok(migration.includes('using (is_active = true)'));
  assert.ok(migration.includes('for insert'));
  assert.ok(migration.includes('for update'));
  assert.ok(migration.includes('for delete'));
  assert.ok(migration.includes("lower(uploaded_by) = 'spanseg@gmail.com'"));
  assert.ok(migration.includes('enable row level security'));
});

test('existing single-photo override table is not altered by the additional-photo migration', () => {
  assert.ok(!migration.includes('alter table public.catalogue_image_overrides'));
  assert.ok(!migration.includes('drop table public.catalogue_image_overrides'));
});
