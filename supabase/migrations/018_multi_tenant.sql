-- Migration 018: Multi-Tenant Architecture (Organization -> Branches -> Staff)

-- 1. Organizations (businesses)
-- Add subscription and billing fields
alter table businesses add column if not exists subscription_plan text default 'Starter';
alter table businesses add column if not exists billing_status text default 'active';

-- 2. Branches (locations)
-- Move operational settings from organizations to branches
alter table locations add column if not exists enable_queue boolean default false;
alter table locations add column if not exists allow_eat_in boolean default true;
alter table locations add column if not exists allow_take_out boolean default true;
alter table locations add column if not exists allow_delivery boolean default false;
alter table locations add column if not exists packaging_fee numeric default 0;
alter table locations add column if not exists theme_color text default '#fb8500';
alter table locations add column if not exists logo_url text;

-- 3. Menu Items
-- Allow menus to be specific to branches, defaulting to null (org-wide inherited) initially
alter table menu_items add column if not exists location_id uuid references locations(id) on delete cascade;

-- 4. Staff (waiters)
-- Rename the concept of waiters to staff and add roles
alter table waiters rename to staff;
alter table staff add column if not exists role text default 'staff';
alter table staff add column if not exists branch_id uuid references locations(id) on delete cascade;

-- Ensure business_id represents organization_id for Staff
alter index if exists idx_waiters_business rename to idx_staff_organization;

-- Fix table references in orders
alter table orders rename column waiter_id to staff_id;

-- Add location_id to orders
alter table orders add column if not exists location_id uuid references locations(id) on delete cascade;

-- Populate location_id in orders based on conversation_id
update orders o
set location_id = c.location_id
from conversations c
where o.conversation_id = c.id
  and o.location_id is null;

-- 5. Drop old policies for Staff (waiters) and rebuild them for the multi-tenant model
drop policy if exists "owner manages waiters" on staff;
drop policy if exists "waiters read own profile" on staff;
drop policy if exists "users can insert themselves into waiters" on staff;

create policy "org owner manages staff"
  on staff for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

create policy "org admins manage staff"
  on staff for all
  using (
    business_id in (
      select business_id from staff where id = auth.uid() and (role = 'org_admin' or role = 'org_owner')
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

create policy "staff read branch orders"
  on orders for select
  using (
    -- Org Admins/Owners can read all orders in the org
    business_id in (
      select business_id from staff where id = auth.uid() and role in ('org_admin', 'org_owner')
    )
    OR
    -- Branch Staff can only read orders for their specific branch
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
