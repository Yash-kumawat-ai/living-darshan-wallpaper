create table if not exists wallpapers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_hindi text not null,
  deity text not null,
  deity_png_url text not null,
  aura_png_url text not null,
  background_url text not null,
  thumbnail_url text not null,
  tier_required text not null default 'free',
  is_featured boolean default false,
  downloads integer default 0,
  created_at timestamptz default now()
);

-- RLS
alter table wallpapers enable row level security;

-- Everyone can read
create policy "Public read"
on wallpapers for select
using (true);

-- Only admin can write
create policy "Admin write"
on wallpapers for all
using (
  exists (
    select 1 from user_profiles
    where id = auth.uid()
    and role = 'admin'
  )
);

-- ---------------------------------------------------------------------------
-- Storage bucket: wallpapers (public)
-- Structure: wallpapers/{wallpaper-id}/{deity.png, aura.png, background.jpg, thumbnail.jpg}
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('wallpapers', 'wallpapers', true)
on conflict (id) do nothing;

-- Public read access to wallpaper assets
create policy "Wallpaper assets public read"
on storage.objects for select
using (bucket_id = 'wallpapers');

-- Only admins can upload / modify wallpaper assets
create policy "Wallpaper assets admin write"
on storage.objects for all
using (
  bucket_id = 'wallpapers'
  and exists (
    select 1 from user_profiles
    where id = auth.uid()
    and role = 'admin'
  )
);
