-- Add onboarded flag to gate the new-user onboarding flow
alter table public.profiles
  add column if not exists onboarded boolean not null default false;
