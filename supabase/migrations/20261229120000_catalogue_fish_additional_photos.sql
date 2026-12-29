create table if not exists public.catalogue_fish_additional_photos (
  photo_id uuid primary key default gen_random_uuid(),
  fish_id text not null,
  common_name text not null,
  storage_path text not null,
  public_url text not null,
  attribution text not null,
  source_url text,
  licence_name text not null,
  licence_url text,
  image_kind text not null check (image_kind in ('photograph', 'ai_generated')),
  match_type text not null check (match_type in ('exact', 'lookalike')),
  notes text,
  uploaded_by text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  sync_status text not null default 'pending' check (sync_status in ('pending', 'synced', 'failed')),
  github_commit_sha text,
  github_image_path text,
  synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists catalogue_fish_additional_photos_fish_active_idx
  on public.catalogue_fish_additional_photos (fish_id, sort_order, created_at)
  where is_active = true;

create index if not exists catalogue_fish_additional_photos_pending_idx
  on public.catalogue_fish_additional_photos (updated_at)
  where is_active = true and sync_status = 'pending';

create or replace function public.enforce_fish_additional_photo_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  active_count integer;
begin
  if new.is_active then
    perform pg_advisory_xact_lock(hashtextextended(new.fish_id, 0));
    select count(*) into active_count
      from public.catalogue_fish_additional_photos
      where fish_id = new.fish_id
        and is_active = true
        and photo_id <> coalesce(new.photo_id, '00000000-0000-0000-0000-000000000000'::uuid);
    if active_count >= 5 then
      raise exception 'A fish can have no more than five additional photos; the main photo is separate.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_fish_additional_photo_limit on public.catalogue_fish_additional_photos;
create trigger enforce_fish_additional_photo_limit
before insert or update of fish_id, is_active
on public.catalogue_fish_additional_photos
for each row execute function public.enforce_fish_additional_photo_limit();

alter table public.catalogue_fish_additional_photos enable row level security;

drop policy if exists "Public can read active additional fish photos" on public.catalogue_fish_additional_photos;
create policy "Public can read active additional fish photos"
  on public.catalogue_fish_additional_photos for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Only AA administrator can insert additional fish photos" on public.catalogue_fish_additional_photos;
create policy "Only AA administrator can insert additional fish photos"
  on public.catalogue_fish_additional_photos for insert
  to authenticated
  with check (
    lower(coalesce((select auth.jwt() ->> 'email'), '')) = 'spanseg@gmail.com'
    and lower(uploaded_by) = 'spanseg@gmail.com'
  );

drop policy if exists "Only AA administrator can update additional fish photos" on public.catalogue_fish_additional_photos;
create policy "Only AA administrator can update additional fish photos"
  on public.catalogue_fish_additional_photos for update
  to authenticated
  using (lower(coalesce((select auth.jwt() ->> 'email'), '')) = 'spanseg@gmail.com')
  with check (
    lower(coalesce((select auth.jwt() ->> 'email'), '')) = 'spanseg@gmail.com'
    and lower(uploaded_by) = 'spanseg@gmail.com'
  );

drop policy if exists "Only AA administrator can delete additional fish photos" on public.catalogue_fish_additional_photos;
create policy "Only AA administrator can delete additional fish photos"
  on public.catalogue_fish_additional_photos for delete
  to authenticated
  using (lower(coalesce((select auth.jwt() ->> 'email'), '')) = 'spanseg@gmail.com');

grant select on public.catalogue_fish_additional_photos to anon, authenticated;
grant insert, update, delete on public.catalogue_fish_additional_photos to authenticated;
