create table if not exists public.live_locations (
  share_id uuid primary key,
  write_token_hash text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  location_name text not null default 'Vị trí đang được chia sẻ',
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null
);

alter table public.live_locations enable row level security;
revoke all on public.live_locations from anon, authenticated;
grant all on public.live_locations to service_role;
