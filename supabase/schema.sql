-- Repurp.ai Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Projects table
create table public.projects (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null default 'Untitled project',
  source_type text not null check (source_type in ('upload', 'youtube')),
  source_url text,
  source_file_path text,
  transcript text,
  outputs jsonb default '[]'::jsonb,
  status text not null default 'uploading' check (status in ('uploading', 'transcribing', 'repurposing', 'completed', 'failed')),
  created_at timestamptz default now() not null
);

-- Row Level Security
alter table public.projects enable row level security;

-- Users can only see their own projects
create policy "Users can view own projects"
  on public.projects for select
  using (auth.uid() = user_id);

-- Users can only insert their own projects
create policy "Users can insert own projects"
  on public.projects for insert
  with check (auth.uid() = user_id);

-- Users can only update their own projects
create policy "Users can update own projects"
  on public.projects for update
  using (auth.uid() = user_id);

-- Users can only delete their own projects
create policy "Users can delete own projects"
  on public.projects for delete
  using (auth.uid() = user_id);

-- Storage bucket for video uploads
insert into storage.buckets (id, name, public)
values ('videos', 'videos', false)
on conflict (id) do nothing;

-- Storage policy: users can upload to their own folder
create policy "Users can upload videos"
  on storage.objects for insert
  with check (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Storage policy: users can read their own videos
create policy "Users can read own videos"
  on storage.objects for select
  using (bucket_id = 'videos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Index for faster queries
create index projects_user_id_idx on public.projects (user_id);
create index projects_status_idx on public.projects (status);
