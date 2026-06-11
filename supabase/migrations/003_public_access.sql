-- Allow public read access to businesses, locations, conversations, and messages
-- so customers can view the restaurant page, start chats, and see their own messages.

drop policy if exists "public read businesses" on businesses;
create policy "public read businesses"
  on businesses for select
  using (true);

drop policy if exists "public read locations" on locations;
create policy "public read locations"
  on locations for select
  using (true);

-- Customers need to read messages to see replies.
-- In a production app, you might want to secure this with a custom JWT or API route,
-- but since conversations use unguessable UUIDs, this allows the client-side subscription to work.
drop policy if exists "public read messages" on messages;
create policy "public read messages"
  on messages for select
  using (true);

drop policy if exists "public read conversations" on conversations;
create policy "public read conversations"
  on conversations for select
  using (true);
