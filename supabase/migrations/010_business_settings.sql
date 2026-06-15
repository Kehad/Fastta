-- Add queue configuration to businesses
alter table businesses add column if not exists enable_queue boolean default false;
