-- Fastta V1 — initial schema
-- Run via: supabase db push  OR paste into Supabase SQL editor

-- ─── Businesses ───────────────────────────────────────────────────────────────
create table if not exists businesses (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text unique not null,
  type        text not null default 'restaurant',
  owner_id    uuid references auth.users(id) on delete cascade,
  created_at  timestamptz default now()
);

-- ─── Locations ────────────────────────────────────────────────────────────────
create table if not exists locations (
  id          uuid primary key default gen_random_uuid(),
  business_id uuid references businesses(id) on delete cascade,
  name        text not null,
  slug        text unique not null,
  qr_url      text,
  created_at  timestamptz default now()
);

-- ─── Conversations ────────────────────────────────────────────────────────────
create table if not exists conversations (
  id              uuid primary key default gen_random_uuid(),
  location_id     uuid references locations(id) on delete cascade,
  customer_name   text,
  table_number    text,
  session_token   text unique not null,
  status          text not null default 'open',   -- open | resolved
  created_at      timestamptz default now(),
  last_message_at timestamptz default now()
);

-- ─── Messages ─────────────────────────────────────────────────────────────────
create table if not exists messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  sender          text not null check (sender in ('customer', 'staff')),
  body            text not null,
  created_at      timestamptz default now()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────
create index if not exists idx_conversations_location on conversations(location_id);
create index if not exists idx_messages_conversation  on messages(conversation_id);
create index if not exists idx_conversations_token    on conversations(session_token);
create index if not exists idx_locations_slug         on locations(slug);

-- ─── Row-level security ───────────────────────────────────────────────────────
alter table businesses    enable row level security;
alter table locations     enable row level security;
alter table conversations enable row level security;
alter table messages      enable row level security;

-- Businesses: owner can do everything
drop policy if exists "owner manages business" on businesses;
create policy "owner manages business"
  on businesses for all
  using (owner_id = auth.uid());

-- Locations: owner of the business can manage
drop policy if exists "owner manages locations" on locations;
create policy "owner manages locations"
  on locations for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

-- Conversations: staff (any authed user of the business) can read/update;
-- anonymous (customer) can insert via service role from API route
drop policy if exists "staff read conversations" on conversations;
create policy "staff read conversations"
  on conversations for select
  using (
    location_id in (
      select l.id from locations l
      join businesses b on b.id = l.business_id
      where b.owner_id = auth.uid()
    )
  );

drop policy if exists "staff update conversation status" on conversations;
create policy "staff update conversation status"
  on conversations for update
  using (
    location_id in (
      select l.id from locations l
      join businesses b on b.id = l.business_id
      where b.owner_id = auth.uid()
    )
  );

-- Messages: staff can read all; anyone with the session token can insert
drop policy if exists "staff read messages" on messages;
create policy "staff read messages"
  on messages for select
  using (
    conversation_id in (
      select c.id from conversations c
      join locations l on l.id = c.location_id
      join businesses b on b.id = l.business_id
      where b.owner_id = auth.uid()
    )
  );

drop policy if exists "staff send messages" on messages;
create policy "staff send messages"
  on messages for insert
  with check (
    sender = 'staff'
    and conversation_id in (
      select c.id from conversations c
      join locations l on l.id = c.location_id
      join businesses b on b.id = l.business_id
      where b.owner_id = auth.uid()
    )
  );

-- ─── Realtime ─────────────────────────────────────────────────────────────────
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE messages;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'conversations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE conversations;
  END IF;
END $$;

-- Allow customer messages (validated server-side via API route with session_token)
drop policy if exists "customer send messages" on messages;
create policy "customer send messages"
  on messages for insert
  with check (sender = 'customer');

-- Allow anonymous conversation creation (validated server-side)
drop policy if exists "customer create conversation" on conversations;
create policy "customer create conversation"
  on conversations for insert
  with check (true);
