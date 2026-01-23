-- Create profiles table (extends auth.users)
create table public.profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  parent_email text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, parent_email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'parent_email');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call the function on insert
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Learning Paths
create table public.learning_paths (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  topic text not null,
  difficulty text not null,
  estimated_duration text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status text default 'active'
);

alter table public.learning_paths enable row level security;

create policy "Users can view own paths" on public.learning_paths
  for select using (auth.uid() = user_id);

create policy "Users can create own paths" on public.learning_paths
  for insert with check (auth.uid() = user_id);

-- Lessons
create table public.lessons (
  id uuid default gen_random_uuid() primary key,
  path_id uuid references public.learning_paths(id) on delete cascade not null,
  title text not null,
  description text,
  estimated_time text,
  outcome text,
  external_resources jsonb, -- array of links
  order_index integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.lessons enable row level security;

create policy "Users can insert own lessons" on public.lessons
  for insert with check (
    exists (
      select 1 from public.learning_paths
      where learning_paths.id = lessons.path_id
      and learning_paths.user_id = auth.uid()
    )
  );

-- Streak policies
create policy "Users can update own streak" on public.streaks
  for update using (auth.uid() = user_id);

create policy "Users can insert own streak" on public.streaks
  for insert with check (auth.uid() = user_id);

-- Points policies
create policy "Users can update own points" on public.points
  for update using (auth.uid() = user_id);

create policy "Users can insert own points" on public.points
  for insert with check (auth.uid() = user_id);

-- Lesson Parts (for chunking)
create table public.lesson_parts (
  id uuid default gen_random_uuid() primary key,
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  title text not null,
  summary text,
  order_index integer not null
);

alter table public.lesson_parts enable row level security;
-- (Add policies similar to lessons)

-- Checkpoint Questions
create table public.checkpoint_questions (
  id uuid default gen_random_uuid() primary key,
  lesson_part_id uuid references public.lesson_parts(id) on delete cascade not null,
  question text not null,
  options jsonb, -- array of strings (optional if open ended)
  correct_answer text, -- optional if simple validation
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.checkpoint_questions enable row level security;

-- Lesson Progress
create table public.lesson_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  lesson_id uuid references public.lessons(id) not null,
  completed boolean default false,
  completed_at timestamp with time zone,
  unique(user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

create policy "Users can view own progress" on public.lesson_progress
  for select using (auth.uid() = user_id);

create policy "Users can update own progress" on public.lesson_progress
  for insert with check (auth.uid() = user_id);

create policy "Users can modify own progress" on public.lesson_progress
  for update using (auth.uid() = user_id);

-- Streaks
create table public.streaks (
  user_id uuid references public.profiles(id) primary key,
  current_streak integer default 0,
  last_activity_date date,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.streaks enable row level security;

create policy "Users can view own streak" on public.streaks
  for select using (auth.uid() = user_id);

-- Points
create table public.points (
  user_id uuid references public.profiles(id) primary key,
  total_points integer default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.points enable row level security;

create policy "Users can view own points" on public.points
  for select using (auth.uid() = user_id);

-- Advanced Mode Status
create table public.advanced_mode_status (
  user_id uuid references public.profiles(id) primary key,
  is_active boolean default false,
  expires_at timestamp with time zone
);

alter table public.advanced_mode_status enable row level security;

create policy "Users can view own advanced status" on public.advanced_mode_status
  for select using (auth.uid() = user_id);
