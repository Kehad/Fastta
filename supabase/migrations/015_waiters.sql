-- Add waiter_invite_code to businesses
alter table businesses add column if not exists waiter_invite_code text unique;

-- Backfill existing businesses with a default invite code using gen_random_uuid
update businesses set waiter_invite_code = gen_random_uuid()::text where waiter_invite_code is null;

-- Create waiters table
create table if not exists waiters (
  id uuid primary key references auth.users(id) on delete cascade,
  business_id uuid references businesses(id) on delete cascade,
  name text not null,
  created_at timestamptz default now()
);

-- Update orders table to track waiter acceptance
alter table orders add column if not exists waiter_id uuid references waiters(id) on delete set null;
alter table orders add column if not exists accepted_at timestamptz;

-- Set up RLS for waiters
alter table waiters enable row level security;

-- Business owners can manage waiters in their business
drop policy if exists "owner manages waiters" on waiters;
create policy "owner manages waiters"
  on waiters for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

-- Waiters can read their own profile
drop policy if exists "waiters read own profile" on waiters;
create policy "waiters read own profile"
  on waiters for select
  using (id = auth.uid());

-- Allow Waiters to read business details
drop policy if exists "waiters read business" on businesses;
create policy "waiters read business"
  on businesses for select
  using (
    id in (
      select business_id from waiters where id = auth.uid()
    )
  );

-- Allow Waiters to read locations for their business
drop policy if exists "waiters read locations" on locations;
create policy "waiters read locations"
  on locations for select
  using (
    business_id in (
      select business_id from waiters where id = auth.uid()
    )
  );

-- Waiters can read/update orders for their business
drop policy if exists "waiters read orders" on orders;
create policy "waiters read orders"
  on orders for select
  using (
    business_id in (
      select business_id from waiters where id = auth.uid()
    )
  );

drop policy if exists "waiters update orders" on orders;
create policy "waiters update orders"
  on orders for update
  using (
    business_id in (
      select business_id from waiters where id = auth.uid()
    )
  );

-- Also give Waiters read/write access to conversations/messages like owners/staff
-- (The existing policies for conversations and messages use 'staff (any authed user of the business)'.
-- Let's add policies specifically checking the waiters table)

-- Waiter read/update conversations
drop policy if exists "waiters read conversations" on conversations;
create policy "waiters read conversations"
  on conversations for select
  using (
    location_id in (
      select l.id from locations l
      join waiters w on w.business_id = l.business_id
      where w.id = auth.uid()
    )
  );

drop policy if exists "waiters update conversation status" on conversations;
create policy "waiters update conversation status"
  on conversations for update
  using (
    location_id in (
      select l.id from locations l
      join waiters w on w.business_id = l.business_id
      where w.id = auth.uid()
    )
  );

-- Waiter read/send messages
drop policy if exists "waiters read messages" on messages;
create policy "waiters read messages"
  on messages for select
  using (
    conversation_id in (
      select c.id from conversations c
      join locations l on l.id = c.location_id
      join waiters w on w.business_id = l.business_id
      where w.id = auth.uid()
    )
  );

drop policy if exists "waiters send messages" on messages;
create policy "waiters send messages"
  on messages for insert
  with check (
    sender = 'staff'
    and conversation_id in (
      select c.id from conversations c
      join locations l on l.id = c.location_id
      join waiters w on w.business_id = l.business_id
      where w.id = auth.uid()
    )
  );

-- Create a policy so that public can register a waiter if they know the invite code.
-- Usually, inserting into 'waiters' via API needs permission if the user is authenticated as the new waiter.
-- So we allow users to insert into waiters if their auth.uid() matches the row id.
drop policy if exists "users can insert themselves into waiters" on waiters;
create policy "users can insert themselves into waiters"
  on waiters for insert
  with check (id = auth.uid());
