-- ============================================================
-- Greenlight — Sync Log Table
-- Tracks every automated recall sync run for auditing/debugging
-- ============================================================

create table if not exists public.sync_log (
  id           uuid        primary key default gen_random_uuid(),
  source       text        not null check (source in ('cpsc', 'health_canada')),
  ran_at       timestamptz not null default now(),
  new_recalls  int         not null default 0,
  errors       text,
  raw_summary  jsonb
);

-- Index for quick queries by source and date
create index if not exists sync_log_source_ran_at
  on public.sync_log (source, ran_at desc);

-- Add a unique constraint to the recalls table to prevent duplicate inserts.
-- Covers the case where recall_number is known (CPSC).
-- A separate partial unique index handles the null case (Health Canada).
alter table public.recalls
  add column if not exists external_id text;

create unique index if not exists recalls_external_id_unique
  on public.recalls (external_id)
  where external_id is not null;
