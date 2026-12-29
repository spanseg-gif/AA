const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const migration = fs.readFileSync('supabase/migrations/20261229120000_catalogue_fish_additional_photos.sql', 'utf8');

test('additional fish photos use independent photo IDs and preserve attribution/licence metadata', () => {
  assert.match(migration, /catalogue_fish_additional_photos/);
  assert.match(migration, /photo_id uuid primary key/);
  for (const field of ['fish_id', 'storage_path', 'public_url', 'attribution', 'source_url', 'licence_name', 'licence_url', 'image_kind', 'match_type', 'uploaded_by']) {
    assert.match(migration, new RegExp('\\b' + field + '\\b'));
  }
});

test('database enforces five additional photos per fish, separate from the main photo', () => {
  assert.match(migration, /active_count >= 5/);
  assert.match(migration, /main photo is separate/);
  assert.match(migration, /pg_advisory_xact_lock/);
});

test('additional photos are publicly readable only while active and writes are administrator-only', () => {
  assert.match(migration, /for select[\\s\\S]*using \\(is_active = true\\)/i);
  assert.match(migration, /for insert[\\s\\S]*spanseg@gmail\\.com/i);
  assert.match(migration, /for update[\\s\\S]*spanseg@gmail\\.com/i);
  assert.match(migration, /for delete[\\s\\S]*spanseg@gmail\\.com/i);
  assert.match(migration, /enable row level security/i);
});

test('existing single-photo override table is not altered by the additional-photo migration', () => {
  assert.doesNotMatch(migration, /alter table public\\.catalogue_image_overrides/i);
  assert.doesNotMatch(migration, /drop table public\\.catalogue_image_overrides/i);
});
