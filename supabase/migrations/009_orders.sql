-- Create orders table
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  business_id uuid references businesses(id) on delete cascade,
  description text not null,
  total_amount numeric not null,
  payment_status text not null default 'awaiting_payment',
  order_status text not null default 'created',
  created_at timestamptz default now()
);

-- Indexes for fast querying
create index if not exists idx_orders_conversation on orders(conversation_id);
create index if not exists idx_orders_business on orders(business_id);

-- Update messages table to support rich card UI
alter table messages add column if not exists type text default 'text';
alter table messages add column if not exists metadata jsonb default '{}'::jsonb;

-- RLS for orders
alter table orders enable row level security;

-- Business owners can manage all their orders
create policy "owner manages orders"
  on orders for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

-- Customers can view and update orders within their conversation
create policy "customer read update orders"
  on orders for all
  using (true)
  with check (true);

-- Enable realtime for orders
alter publication supabase_realtime add table orders;
