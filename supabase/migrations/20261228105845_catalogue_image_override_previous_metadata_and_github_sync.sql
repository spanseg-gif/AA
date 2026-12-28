alter table public.catalogue_image_overrides
  add column if not exists previous_attribution text,
  add column if not exists previous_source_url text,
  add column if not exists previous_licence_name text,
  add column if not exists previous_licence_url text,
  add column if not exists previous_image_kind text,
  add column if not exists previous_match_type text,
  add column if not exists previous_notes text,
  add column if not exists sync_status text not null default 'pending',
  add column if not exists github_commit_sha text,
  add column if not exists github_image_path text,
  add column if not exists synced_at timestamp with time zone;
