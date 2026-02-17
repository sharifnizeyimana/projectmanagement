-- Project Command Center schema for Supabase

create table if not exists public.projects (
  id text primary key,
  user_id uuid not null references auth.users(id),
  name text not null,
  owner text not null,
  stage text not null,
  start date not null,
  "end" date not null,
  progress integer not null,
  nextMilestone date not null,
  tags text[] not null,
  members text[] not null,
  timeline jsonb not null
);

alter table public.projects enable row level security;

create policy "public read" on public.projects
  for select using (auth.uid() = user_id);

create policy "public insert" on public.projects
  for insert with check (auth.uid() = user_id);

create policy "public update" on public.projects
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "public delete" on public.projects
  for delete using (auth.uid() = user_id);
