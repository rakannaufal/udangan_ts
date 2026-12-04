-- Skema database Supabase untuk fitur Ucapan & Doa Undangan Pernikahan
-- Jalankan SQL ini melalui Supabase Dashboard -> SQL Editor -> New Query

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 50),
  message text not null check (char_length(trim(message)) between 3 and 300),
  attendance text not null check (attendance in ('hadir', 'tidak_hadir', 'ragu')),
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_wishes_visible_created_at
  on public.wishes (is_visible, created_at desc);

alter table public.wishes enable row level security;

-- Guests may read visible wishes and submit after H-7 only.
revoke all on table public.wishes from public, anon, authenticated;
grant select, insert on public.wishes to anon;

drop policy if exists "anon dapat membaca ucapan yang tampil" on public.wishes;
drop policy if exists "anon hanya dapat membaca ucapan yang tampil" on public.wishes;
drop policy if exists "anon dapat menambah ucapan" on public.wishes;
drop policy if exists "anon dapat menambah ucapan mulai H-7" on public.wishes;
drop policy if exists "anon hanya dapat menambah ucapan mulai H-7" on public.wishes;

create policy "anon dapat membaca ucapan yang tampil"
  on public.wishes
  as permissive
  for select
  to anon
  using (is_visible = true);

create policy "anon hanya dapat membaca ucapan yang tampil"
  on public.wishes
  as restrictive
  for select
  to anon
  using (is_visible = true);

create policy "anon dapat menambah ucapan mulai H-7"
  on public.wishes
  as permissive
  for insert
  to anon
  with check (
    is_visible = true
    and statement_timestamp() >= timestamptz '2027-01-16 17:00:00+00'
  );

-- Restrictive policy prevents another permissive policy from bypassing H-7.
create policy "anon hanya dapat menambah ucapan mulai H-7"
  on public.wishes
  as restrictive
  for insert
  to anon
  with check (
    is_visible = true
    and statement_timestamp() >= timestamptz '2027-01-16 17:00:00+00'
  );

comment on table public.wishes is
  'Public wedding wishes and RSVP. Anonymous inserts open 2027-01-17 00:00 Asia/Jakarta.';

comment on policy "anon hanya dapat menambah ucapan mulai H-7" on public.wishes is
  'Database-enforced opening time: 2027-01-17 00:00 Asia/Jakarta.';

-- Tanpa policy UPDATE/DELETE: tamu tidak bisa mengubah atau menghapus ucapan.
-- Moderasi dapat menyembunyikan ucapan dengan mengubah is_visible melalui dashboard.
-- Untuk instalasi yang tabelnya sudah ada, jalankan migration H-7 di direktori migrations.
