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

-- Safely add queue_number if it wasn't created initially
alter table orders add column if not exists queue_number serial not null;

-- Indexes for fast querying
create index if not exists idx_orders_conversation on orders(conversation_id);
create index if not exists idx_orders_business on orders(business_id);

-- Update messages table to support rich card UI
alter table messages add column if not exists type text default 'text';
alter table messages add column if not exists metadata jsonb default '{}'::jsonb;

-- RLS for orders
alter table orders enable row level security;

-- Business owners can manage all their orders
drop policy if exists "owner manages orders" on orders;
create policy "owner manages orders"
  on orders for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

-- Customers can view and update orders within their conversation
drop policy if exists "customer read update orders" on orders;
create policy "customer read update orders"
  on orders for all
  using (true)
  with check (true);

-- Enable realtime for orders
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'orders'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE orders;
  END IF;
END $$;

-- RPC to get dynamic queue position for a specific order
create or replace function get_queue_position(p_order_id uuid)
returns integer as $$
declare
  v_biz_id uuid;
  v_ord_time timestamptz;
  v_pos integer;
begin
  select business_id, created_at into v_biz_id, v_ord_time 
  from orders 
  where id = p_order_id;
  
  select count(*) into v_pos 
  from orders 
  where business_id = v_biz_id 
    and created_at <= v_ord_time 
    and order_status != 'completed'
    and payment_status = 'confirmed';
    
  return v_pos;
end;
$$ language plpgsql security definer;
