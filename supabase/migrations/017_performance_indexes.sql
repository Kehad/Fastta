-- Add missing indexes to drastically improve Row Level Security (RLS) performance
-- Without these, queries with RLS fall back to full sequential table scans and nested loops.

-- Indexes for foreign keys frequently used in RLS joins
create index if not exists idx_locations_business on locations(business_id);
create index if not exists idx_businesses_owner on businesses(owner_id);
create index if not exists idx_waiters_business on waiters(business_id);

-- Indexes for columns used in ORDER BY and date filtering on the dashboard
create index if not exists idx_conversations_created_at on conversations(created_at);
create index if not exists idx_conversations_last_message on conversations(last_message_at);
create index if not exists idx_messages_created_at on messages(created_at);

-- Index for status filtering on the dashboard
create index if not exists idx_conversations_status on conversations(status);
