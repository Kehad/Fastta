-- Fix the dashboard showing all accounts by restricting the public read policies
-- to ONLY unauthenticated (anon) users. This prevents the public policy from
-- overriding the staff's strict filtering policies.

drop policy if exists "public read businesses" on businesses;
create policy "public read businesses"
  on businesses for select
  using (auth.role() = 'anon');

drop policy if exists "public read locations" on locations;
create policy "public read locations"
  on locations for select
  using (auth.role() = 'anon');

drop policy if exists "public read messages" on messages;
create policy "public read messages"
  on messages for select
  using (auth.role() = 'anon');

drop policy if exists "public read conversations" on conversations;
create policy "public read conversations"
  on conversations for select
  using (auth.role() = 'anon');
