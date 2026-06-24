-- Safe execution block to handle renaming if it hasn't happened yet
DO $$ 
BEGIN
  -- Check if 'waiters' table exists and rename it to 'staff'
  IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'waiters') THEN
    ALTER TABLE waiters RENAME TO staff;
  END IF;

  -- Rename 'waiter_id' to 'staff_id' in 'orders' if it hasn't been renamed
  IF EXISTS (SELECT FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'waiter_id') THEN
    ALTER TABLE orders RENAME COLUMN waiter_id TO staff_id;
  END IF;
END $$;

-- Now we are guaranteed that 'staff' table exists.
-- Let's apply all the schema updates from 018 and 019 safely.

-- 1. Organizations (businesses)
alter table businesses add column if not exists subscription_plan text default 'Starter';
alter table businesses add column if not exists billing_status text default 'active';

-- 2. Branches (locations)
alter table locations add column if not exists enable_queue boolean default false;
alter table locations add column if not exists allow_eat_in boolean default true;
alter table locations add column if not exists allow_take_out boolean default true;
alter table locations add column if not exists allow_delivery boolean default false;
alter table locations add column if not exists packaging_fee numeric default 0;
alter table locations add column if not exists theme_color text default '#fb8500';
alter table locations add column if not exists logo_url text;
alter table locations add column if not exists staff_invite_code text unique;

-- Populate existing locations with a unique invite code
update locations set staff_invite_code = gen_random_uuid()::text where staff_invite_code is null;

-- 3. Menu Items
alter table menu_items add column if not exists location_id uuid references locations(id) on delete cascade;

-- 4. Staff Columns
alter table staff add column if not exists role text default 'staff';
alter table staff add column if not exists branch_id uuid references locations(id) on delete cascade;

-- Rename index if the old one exists
DO $$ 
BEGIN
  IF EXISTS (SELECT 1 FROM pg_class WHERE relname = 'idx_waiters_business') THEN
    ALTER INDEX idx_waiters_business RENAME TO idx_staff_organization;
  END IF;
END $$;

-- 5. Orders Columns
alter table orders add column if not exists location_id uuid references locations(id) on delete cascade;

update orders o
set location_id = c.location_id
from conversations c
where o.conversation_id = c.id
  and o.location_id is null;

-- 6. Rebuild Policies
drop policy if exists "owner manages waiters" on staff;
drop policy if exists "waiters read own profile" on staff;
drop policy if exists "users can insert themselves into waiters" on staff;
drop policy if exists "org owner manages staff" on staff;
drop policy if exists "org admins manage staff" on staff;
drop policy if exists "staff read own profile" on staff;
drop policy if exists "users can insert themselves into staff" on staff;
drop policy if exists "branch manager manages branch staff" on staff;
drop policy if exists "branch managers can read their branch" on locations;

-- Org Owner / Admin Policy
create policy "org owner manages staff"
  on staff for all
  using (
    exists (
      select 1 from businesses
      where businesses.id = staff.business_id
      and businesses.owner_id = auth.uid()
    )
    or
    exists (
      select 1 from staff as s
      where s.id = auth.uid()
      and s.business_id = staff.business_id
      and s.role in ('org_admin', 'org_owner')
    )
  );

-- Branch Manager Policy
create policy "branch manager manages branch staff"
  on staff for all
  using (
    exists (
      select 1 from staff as mgr
      where mgr.id = auth.uid()
      and mgr.branch_id = staff.branch_id
      and mgr.role = 'branch_manager'
    )
  );

create policy "branch managers can read their branch"
  on locations for select
  using (
    exists (
      select 1 from staff as mgr
      where mgr.id = auth.uid()
      and mgr.branch_id = locations.id
      and mgr.role = 'branch_manager'
    )
  );

create policy "staff read own profile"
  on staff for select
  using (id = auth.uid());

create policy "users can insert themselves into staff"
  on staff for insert
  with check (id = auth.uid());

-- Update Orders policies for branch-level isolation
drop policy if exists "waiters read orders" on orders;
drop policy if exists "waiters update orders" on orders;
drop policy if exists "staff read branch orders" on orders;
drop policy if exists "staff update branch orders" on orders;

create policy "staff read branch orders"
  on orders for select
  using (
    business_id in (
      select business_id from staff where id = auth.uid() and role in ('org_admin', 'org_owner')
    )
    OR
    location_id in (
      select branch_id from staff where id = auth.uid()
    )
  );

create policy "staff update branch orders"
  on orders for update
  using (
    business_id in (
      select business_id from staff where id = auth.uid() and role in ('org_admin', 'org_owner')
    )
    OR
    location_id in (
      select branch_id from staff where id = auth.uid()
    )
  );

-- Update Conversations & Messages for branch-level isolation
drop policy if exists "waiters read conversations" on conversations;
drop policy if exists "waiters update conversation status" on conversations;
drop policy if exists "waiters read messages" on messages;
drop policy if exists "waiters send messages" on messages;
drop policy if exists "staff read branch conversations" on conversations;
drop policy if exists "staff update branch conversations" on conversations;
drop policy if exists "staff read branch messages" on messages;
drop policy if exists "staff send branch messages" on messages;

create policy "staff read branch conversations"
  on conversations for select
  using (
    location_id in (
      select l.id from locations l
      join staff s on s.business_id = l.business_id
      where s.id = auth.uid() and s.role in ('org_admin', 'org_owner')
    )
    OR
    location_id in (
      select branch_id from staff where id = auth.uid()
    )
  );

create policy "staff update branch conversations"
  on conversations for update
  using (
    location_id in (
      select l.id from locations l
      join staff s on s.business_id = l.business_id
      where s.id = auth.uid() and s.role in ('org_admin', 'org_owner')
    )
    OR
    location_id in (
      select branch_id from staff where id = auth.uid()
    )
  );

create policy "staff read branch messages"
  on messages for select
  using (
    conversation_id in (
      select c.id from conversations c
      join locations l on l.id = c.location_id
      join staff s on s.business_id = l.business_id
      where s.id = auth.uid() and s.role in ('org_admin', 'org_owner')
    )
    OR
    conversation_id in (
      select c.id from conversations c
      where c.location_id in (
        select branch_id from staff where id = auth.uid()
      )
    )
  );

create policy "staff send branch messages"
  on messages for insert
  with check (
    sender = 'staff'
    AND (
      conversation_id in (
        select c.id from conversations c
        join locations l on l.id = c.location_id
        join staff s on s.business_id = l.business_id
        where s.id = auth.uid() and s.role in ('org_admin', 'org_owner')
      )
      OR
      conversation_id in (
        select c.id from conversations c
        where c.location_id in (
          select branch_id from staff where id = auth.uid()
        )
      )
    )
  );

-- Fix PL/pgSQL function from 016 that hardcoded 'waiters' table
create or replace function public.is_waiter_for_business(biz_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from staff
    where business_id = biz_id and id = auth.uid()
  );
end;
$$ language plpgsql security definer set search_path = public;

-- Drop old policy and recreate it with the correct name for consistency
drop policy if exists "waiters read business" on businesses;
drop policy if exists "staff read business" on businesses;

create policy "staff read business"
  on businesses for select
  using ( public.is_waiter_for_business(id) );

-- We can also safely replace the old waiters read locations policy
drop policy if exists "waiters read locations" on locations;
drop policy if exists "staff read locations" on locations;

create policy "staff read locations"
  on locations for select
  using ( business_id in (
      select business_id from staff where id = auth.uid()
  ));
