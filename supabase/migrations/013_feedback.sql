-- Create feedback table for storing post-order customer reviews
create table if not exists feedback (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references businesses(id) not null,
  conversation_id uuid references conversations(id) not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS
alter table feedback enable row level security;

create policy "Businesses can view their own feedback"
  on feedback for select
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

create policy "Anyone can insert feedback for a conversation"
  on feedback for insert
  with check (true);
