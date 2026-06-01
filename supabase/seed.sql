-- ============================================================
-- Celeste Beautypreneur Suite — Seed Data
-- Run AFTER schema.sql in the Supabase SQL Editor
-- ============================================================


-- ── Courses ───────────────────────────────────────────────────

insert into public.courses (id, title, category, total_lessons, description) values
(
  'c1000000-0000-0000-0000-000000000001',
  'State Board Cosmetology Prep',
  'state_board',
  24,
  'Complete preparation for the North Carolina state board cosmetology exam. Covers all written and practical exam topics.'
),
(
  'c1000000-0000-0000-0000-000000000002',
  'Entrepreneurship 101',
  'business',
  16,
  'Build the foundations of your beauty business — from legal structure to opening day.'
),
(
  'c1000000-0000-0000-0000-000000000003',
  'Branding & Marketing Basics',
  'marketing',
  12,
  'Create a memorable brand identity and learn how to attract and retain clients.'
),
(
  'c1000000-0000-0000-0000-000000000004',
  'Pricing & Financial Planning',
  'business',
  10,
  'Learn how to price your services for profit and build a financially healthy business.'
),
(
  'c1000000-0000-0000-0000-000000000005',
  'Client Experience & CRM',
  'business',
  8,
  'Deliver exceptional client experiences and build a loyal clientele using CRM tools.'
);


-- ── Lessons (State Board Prep) ────────────────────────────────

insert into public.lessons (course_id, title, duration_minutes, order_index, is_lesson_of_day) values
('c1000000-0000-0000-0000-000000000001', 'Introduction to Cosmetology Law', 5, 1, false),
('c1000000-0000-0000-0000-000000000001', 'Sanitation & Infection Control', 6, 2, false),
('c1000000-0000-0000-0000-000000000001', 'Hair Structure & Growth Cycles', 5, 3, false),
('c1000000-0000-0000-0000-000000000001', 'Scalp & Hair Analysis', 4, 4, false),
('c1000000-0000-0000-0000-000000000001', 'Shampooing & Conditioning', 4, 5, false),
('c1000000-0000-0000-0000-000000000001', 'Haircutting Fundamentals', 6, 6, false),
('c1000000-0000-0000-0000-000000000001', 'Hairstyling & Thermal Tools', 5, 7, false),
('c1000000-0000-0000-0000-000000000001', 'Braiding & Natural Hair Techniques', 6, 8, false),
('c1000000-0000-0000-0000-000000000001', 'Hair Color Theory', 6, 9, false),
('c1000000-0000-0000-0000-000000000001', 'Hair Porosity & Chemical Processing', 4, 10, true),
('c1000000-0000-0000-0000-000000000001', 'Permanent Waving', 5, 11, false),
('c1000000-0000-0000-0000-000000000001', 'Chemical Relaxers & Texturizers', 5, 12, false),
('c1000000-0000-0000-0000-000000000001', 'Skin Anatomy & Disorders', 5, 13, false),
('c1000000-0000-0000-0000-000000000001', 'Facials & Skin Care Basics', 4, 14, false),
('c1000000-0000-0000-0000-000000000001', 'Hair Removal Techniques', 4, 15, false),
('c1000000-0000-0000-0000-000000000001', 'Nail Structure & Disorders', 4, 16, false),
('c1000000-0000-0000-0000-000000000001', 'Manicuring & Pedicuring', 5, 17, false),
('c1000000-0000-0000-0000-000000000001', 'Nail Enhancements & Acrylics', 6, 18, false),
('c1000000-0000-0000-0000-000000000001', 'Electricity & Light Therapy', 4, 19, false),
('c1000000-0000-0000-0000-000000000001', 'Chemistry for Cosmetologists', 5, 20, false),
('c1000000-0000-0000-0000-000000000001', 'Salon Business & Management', 4, 21, false),
('c1000000-0000-0000-0000-000000000001', 'Mock Written Exam — Part 1', 15, 22, false),
('c1000000-0000-0000-0000-000000000001', 'Mock Written Exam — Part 2', 15, 23, false),
('c1000000-0000-0000-0000-000000000001', 'Practical Skills Review', 20, 24, false);


-- ── Lessons (Entrepreneurship 101) ───────────────────────────

insert into public.lessons (course_id, title, duration_minutes, order_index) values
('c1000000-0000-0000-0000-000000000002', 'The Beautypreneur Mindset', 4, 1),
('c1000000-0000-0000-0000-000000000002', 'Choosing Your Business Structure', 5, 2),
('c1000000-0000-0000-0000-000000000002', 'Business Licensing & Registration', 5, 3),
('c1000000-0000-0000-0000-000000000002', 'Writing Your Executive Summary', 4, 4),
('c1000000-0000-0000-0000-000000000002', 'Identifying Your Target Market', 5, 5),
('c1000000-0000-0000-0000-000000000002', 'Competitive Analysis', 4, 6),
('c1000000-0000-0000-0000-000000000002', 'Services Menu & Specialty', 4, 7),
('c1000000-0000-0000-0000-000000000002', 'Startup Costs & Funding', 6, 8),
('c1000000-0000-0000-0000-000000000002', 'Finding Investors & Grants', 5, 9),
('c1000000-0000-0000-0000-000000000002', 'Opening Your Salon or Suite', 6, 10),
('c1000000-0000-0000-0000-000000000002', 'Hiring & Managing Staff', 5, 11),
('c1000000-0000-0000-0000-000000000002', 'Client Retention Strategies', 4, 12),
('c1000000-0000-0000-0000-000000000002', 'Retail Sales in Your Business', 4, 13),
('c1000000-0000-0000-0000-000000000002', 'Digital Presence & Website', 4, 14),
('c1000000-0000-0000-0000-000000000002', 'Taxes & Bookkeeping Basics', 5, 15),
('c1000000-0000-0000-0000-000000000002', 'Scaling Your Business', 5, 16);


-- ── Grants ────────────────────────────────────────────────────

insert into public.grants (title, amount_range, deadline, grant_type, status) values
(
  'CBA Launch Fund',
  '$500–$2,000',
  current_date + interval '29 days',
  'Grant',
  'open'
),
(
  'Beauty Entrepreneur Award',
  '$1,500',
  current_date + interval '44 days',
  'Scholarship',
  'open'
),
(
  'Workforce Development Grant',
  'Up to $5,000',
  current_date + interval '61 days',
  'Grant',
  'open'
),
(
  'Celeste Excellence Award',
  '$750',
  current_date - interval '10 days',
  'Award',
  'closed'
);


-- ── Events ────────────────────────────────────────────────────

insert into public.events (title, location, event_date, spots_available) values
(
  'CBA Summer Bootcamp',
  'Charlotte, NC',
  current_date + interval '9 days',
  8
),
(
  'Pop-Up Boutique',
  'CBA Charlotte',
  current_date + interval '7 days',
  null
),
(
  'Networking Night',
  'CBA Charlotte',
  current_date + interval '17 days',
  20
),
(
  'State Board Prep Workshop',
  'Online',
  current_date + interval '21 days',
  30
);


-- ── Forum Posts ───────────────────────────────────────────────
-- These are placeholder posts. Real posts will be created by users.
-- Requires at least one user in the system before inserting.
-- Insert manually after your first user signs up if needed.
