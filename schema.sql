create table if not exists public.player_progress (
  device_id text primary key check (char_length(device_id) between 8 and 80),
  completed_mission_ids jsonb not null default '[]'::jsonb,
  wanted_level smallint not null default 1 check (wanted_level between 0 and 6),
  updated_at timestamptz not null default now()
);

create index if not exists player_progress_updated_at_idx
  on public.player_progress (updated_at desc);

alter table public.player_progress enable row level security;

-- The app uses its server-side DATABASE_URL connection for these operations.
-- No anonymous browser role is granted direct access to this table.
