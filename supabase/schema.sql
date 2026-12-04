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

-- Indeks untuk mempercepat urutan terbaru dan ringkasan kehadiran
create index if not exists idx_wishes_visible_created_at
  on public.wishes (is_visible, created_at desc);

alter table public.wishes enable row level security;

-- Pastikan peran anon memiliki izin membaca dan menambah pada API publik
grant select, insert on public.wishes to anon;

create policy "anon dapat membaca ucapan yang tampil"
  on public.wishes
  for select
  to anon
  using (is_visible = true);

create policy "anon dapat menambah ucapan"
  on public.wishes
  for insert
  to anon
  with check (is_visible = true);

-- Tanpa policy update/delete: tamu tidak bisa mengubah atau menghapus ucapan.
-- Moderasi: pemilik cukup mengubah kolom is_visible = false melalui Table Editor di dashboard Supabase.
