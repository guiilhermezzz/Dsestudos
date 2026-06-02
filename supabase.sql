-- Supabase SQL schema for DSestudos
-- Sem armazenamento interno: somente autenticação e tabelas de dados relacionais.

create extension if not exists "pgcrypto";

-- Perfis dos usuários conectados via auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.profiles_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql stable;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
before update on public.profiles
for each row execute procedure public.profiles_updated_at();

-- Matérias de estudo do usuário
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.subjects_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql stable;

drop trigger if exists subjects_updated_at on public.subjects;
create trigger subjects_updated_at
before update on public.subjects
for each row execute procedure public.subjects_updated_at();

-- Tópicos vinculados a matérias
create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects(id) on delete cascade,
  title text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists topics_subject_id_idx on public.topics(subject_id);
create index if not exists subjects_user_id_idx on public.subjects(user_id);

-- ====================================
-- Row Level Security (RLS) Policies
-- ====================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.subjects enable row level security;
alter table public.topics enable row level security;

-- Profiles: users can read their own profile
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Profiles: users can update their own profile
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Profiles: users can insert their own profile (signup)
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Subjects: users can read their own subjects
drop policy if exists "Users can read own subjects" on public.subjects;
create policy "Users can read own subjects"
  on public.subjects for select
  using (auth.uid() = user_id);

-- Subjects: users can insert their own subjects
drop policy if exists "Users can insert own subjects" on public.subjects;
create policy "Users can insert own subjects"
  on public.subjects for insert
  with check (auth.uid() = user_id);

-- Subjects: users can update their own subjects
drop policy if exists "Users can update own subjects" on public.subjects;
create policy "Users can update own subjects"
  on public.subjects for update
  using (auth.uid() = user_id);

-- Subjects: users can delete their own subjects
drop policy if exists "Users can delete own subjects" on public.subjects;
create policy "Users can delete own subjects"
  on public.subjects for delete
  using (auth.uid() = user_id);

-- Topics: users can read topics from their own subjects (via subject_id -> user_id)
drop policy if exists "Users can read own topics" on public.topics;
create policy "Users can read own topics"
  on public.topics for select
  using (
    exists (
      select 1 from public.subjects
      where subjects.id = topics.subject_id
        and subjects.user_id = auth.uid()
    )
  );

-- Topics: users can insert topics in their own subjects
drop policy if exists "Users can insert own topics" on public.topics;
create policy "Users can insert own topics"
  on public.topics for insert
  with check (
    exists (
      select 1 from public.subjects
      where subjects.id = subject_id
        and subjects.user_id = auth.uid()
    )
  );

-- Topics: users can update topics in their own subjects
drop policy if exists "Users can update own topics" on public.topics;
create policy "Users can update own topics"
  on public.topics for update
  using (
    exists (
      select 1 from public.subjects
      where subjects.id = topics.subject_id
        and subjects.user_id = auth.uid()
    )
  );

-- Topics: users can delete topics in their own subjects
drop policy if exists "Users can delete own topics" on public.topics;
create policy "Users can delete own topics"
  on public.topics for delete
  using (
    exists (
      select 1 from public.subjects
      where subjects.id = topics.subject_id
        and subjects.user_id = auth.uid()
    )
  );
