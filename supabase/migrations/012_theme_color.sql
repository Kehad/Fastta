-- Add theme color settings to businesses
alter table businesses
  add column if not exists theme_color text default '#fb8500';
