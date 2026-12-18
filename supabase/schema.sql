-- Peranatomian · Supabase Schema (Auth + Anki Spaced Repetition + User Tracking)
-- Jalankan file ini di Supabase Dashboard -> SQL Editor -> New Query -> Run.

-- 1. Profil pengguna (disinkronkan otomatis saat login Google)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Trigger otomatis buat profil saat user baru mendaftar lewat Google
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name,
    avatar_url = excluded.avatar_url,
    last_seen_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Status Anki SM-2 per kartu per pengguna
create table if not exists public.card_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id text not null,
  card_id text not null,
  card_type text not null default 'basic',
  state text not null default 'new' check (state in ('new', 'learning', 'review', 'relearning')),
  step integer not null default 0,
  reps integer not null default 0,
  lapses integer not null default 0,
  interval_days double precision not null default 0,
  ease_factor double precision not null default 2.5,
  due_at timestamptz,
  last_reviewed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, session_id, card_id)
);

create index if not exists card_progress_due_idx
  on public.card_progress (user_id, session_id, due_at);

alter table public.card_progress enable row level security;

drop policy if exists "card_progress_select_own" on public.card_progress;
create policy "card_progress_select_own"
  on public.card_progress for select
  using (auth.uid() = user_id);

drop policy if exists "card_progress_insert_own" on public.card_progress;
create policy "card_progress_insert_own"
  on public.card_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "card_progress_update_own" on public.card_progress;
create policy "card_progress_update_own"
  on public.card_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "card_progress_delete_own" on public.card_progress;
create policy "card_progress_delete_own"
  on public.card_progress for delete
  using (auth.uid() = user_id);

-- 3. Log riwayat review untuk tracking streak, review harian, dan retensi
create table if not exists public.review_logs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  session_id text not null,
  card_id text not null,
  card_type text not null default 'basic',
  rating smallint not null check (rating between 1 and 4),
  state_before text not null,
  state_after text not null,
  interval_before double precision not null default 0,
  interval_after double precision not null default 0,
  ease_after double precision not null default 2.5,
  duration_ms integer,
  reviewed_at timestamptz not null default now()
);

create index if not exists review_logs_user_time_idx
  on public.review_logs (user_id, reviewed_at desc);

create index if not exists review_logs_user_session_time_idx
  on public.review_logs (user_id, session_id, reviewed_at desc);

alter table public.review_logs enable row level security;

drop policy if exists "review_logs_select_own" on public.review_logs;
create policy "review_logs_select_own"
  on public.review_logs for select
  using (auth.uid() = user_id);

drop policy if exists "review_logs_insert_own" on public.review_logs;
create policy "review_logs_insert_own"
  on public.review_logs for insert
  with check (auth.uid() = user_id);

drop policy if exists "review_logs_delete_own" on public.review_logs;
create policy "review_logs_delete_own"
  on public.review_logs for delete
  using (auth.uid() = user_id);
