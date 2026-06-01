-- ============================================================
-- Celeste Beautypreneur Suite — Supabase Database Schema
-- Run this entire file in the Supabase SQL Editor
-- ============================================================


-- ── Profiles ────────────────────────────────────────────────
-- Extends auth.users. Auto-created on signup via trigger.

create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  role text not null
    check (role in ('student', 'professional', 'admin'))
    default 'student',
  avatar_url text,
  streak_count integer not null default 0,
  last_check_in date,
  beautypreneur_score integer not null default 0,
  exam_date date,
  onboarded boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'role', 'student')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- ── Courses ──────────────────────────────────────────────────

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null
    check (category in ('state_board', 'business', 'marketing')),
  total_lessons integer not null default 0,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Anyone can view active courses"
  on public.courses for select
  using (is_active = true);


-- ── Lessons ───────────────────────────────────────────────────

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  duration_minutes integer not null default 5,
  order_index integer not null,
  is_lesson_of_day boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.lessons enable row level security;

create policy "Anyone can view lessons"
  on public.lessons for select
  using (true);

-- Only one lesson of the day at a time
create unique index idx_lesson_of_day
  on public.lessons (is_lesson_of_day)
  where is_lesson_of_day = true;


-- ── User Progress ─────────────────────────────────────────────

create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

alter table public.user_progress enable row level security;

create policy "Users can manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id);

create index idx_user_progress_user on public.user_progress (user_id);


-- ── Exam Readiness ────────────────────────────────────────────

create table public.exam_readiness (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_name text not null,
  score integer not null default 0
    check (score >= 0 and score <= 100),
  updated_at timestamptz not null default now(),
  unique (user_id, topic_name)
);

alter table public.exam_readiness enable row level security;

create policy "Users can manage own readiness scores"
  on public.exam_readiness for all
  using (auth.uid() = user_id);


-- ── Attendance ────────────────────────────────────────────────

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  class_name text not null,
  class_date date not null,
  status text not null
    check (status in ('present', 'absent'))
    default 'present',
  created_at timestamptz not null default now()
);

alter table public.attendance enable row level security;

create policy "Users can view own attendance"
  on public.attendance for select
  using (auth.uid() = user_id);

create policy "Admins can view all attendance"
  on public.attendance for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "Admins can insert attendance"
  on public.attendance for insert
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create index idx_attendance_user on public.attendance (user_id);


-- ── Business Plan ─────────────────────────────────────────────

create table public.business_plan_sections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  section_name text not null,
  content text,
  is_complete boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, section_name)
);

alter table public.business_plan_sections enable row level security;

create policy "Users can manage own business plan"
  on public.business_plan_sections for all
  using (auth.uid() = user_id);

create index idx_business_plan_user on public.business_plan_sections (user_id);


-- ── Revenue Entries ───────────────────────────────────────────

create table public.revenue_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  service_description text not null,
  amount decimal(10, 2) not null check (amount > 0),
  entry_date date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.revenue_entries enable row level security;

create policy "Users can manage own revenue"
  on public.revenue_entries for all
  using (auth.uid() = user_id);

create index idx_revenue_user on public.revenue_entries (user_id, entry_date);


-- ── Grants ────────────────────────────────────────────────────

create table public.grants (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  amount_range text not null,
  deadline date,
  grant_type text not null,
  status text not null
    check (status in ('open', 'closed'))
    default 'open',
  created_at timestamptz not null default now()
);

alter table public.grants enable row level security;

create policy "Anyone can view grants"
  on public.grants for select
  using (true);


-- ── Grant Applications ────────────────────────────────────────

create table public.grant_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  grant_id uuid not null references public.grants(id) on delete cascade,
  status text not null
    check (status in ('pending', 'approved', 'rejected'))
    default 'pending',
  applied_at timestamptz not null default now(),
  unique (user_id, grant_id)
);

alter table public.grant_applications enable row level security;

create policy "Users can manage own applications"
  on public.grant_applications for all
  using (auth.uid() = user_id);

create policy "Admins can view all applications"
  on public.grant_applications for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );


-- ── Messages ──────────────────────────────────────────────────

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references auth.users(id),
  recipient_id uuid not null references auth.users(id) on delete cascade,
  sender_name text not null,
  sender_role text,
  content text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "Users can view their messages"
  on public.messages for select
  using (auth.uid() = recipient_id or auth.uid() = sender_id);

create policy "Authenticated users can send messages"
  on public.messages for insert
  with check (auth.uid() = sender_id);

create policy "Recipients can mark messages as read"
  on public.messages for update
  using (auth.uid() = recipient_id);

create index idx_messages_recipient on public.messages (recipient_id, created_at desc);


-- ── Events ────────────────────────────────────────────────────

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text,
  event_date date not null,
  spots_available integer,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;

create policy "Anyone can view active events"
  on public.events for select
  using (is_active = true);

create policy "Admins can manage events"
  on public.events for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );


-- ── Event RSVPs ───────────────────────────────────────────────

create table public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);

alter table public.event_rsvps enable row level security;

create policy "Users can manage own RSVPs"
  on public.event_rsvps for all
  using (auth.uid() = user_id);


-- ── Forum Posts ───────────────────────────────────────────────

create table public.forum_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references auth.users(id),
  author_name text not null,
  title text not null,
  reply_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.forum_posts enable row level security;

create policy "Anyone can view forum posts"
  on public.forum_posts for select
  using (true);

create policy "Authenticated users can post"
  on public.forum_posts for insert
  with check (auth.uid() = author_id);
