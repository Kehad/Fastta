-- Add new fields to businesses table
ALTER TABLE businesses 
  ADD COLUMN IF NOT EXISTS allow_delivery boolean default false,
  ADD COLUMN IF NOT EXISTS packaging_fee numeric default 0;

-- Create delivery_areas table
CREATE TABLE IF NOT EXISTS delivery_areas (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references businesses(id) not null,
  area_name text not null,
  delivery_fee numeric not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for delivery_areas
ALTER TABLE delivery_areas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON delivery_areas
  FOR SELECT USING (true);

CREATE POLICY "Enable all access for business owners" ON delivery_areas
  FOR ALL USING (
    business_id IN (
      SELECT id FROM businesses WHERE owner_id = auth.uid()
    )
  );

-- Update conversations order_type constraint
ALTER TABLE conversations DROP CONSTRAINT IF EXISTS conversations_order_type_check;
ALTER TABLE conversations ADD CONSTRAINT conversations_order_type_check CHECK (order_type in ('eat_in', 'take_out', 'delivery'));

-- Add new fields to conversations
ALTER TABLE conversations 
  ADD COLUMN IF NOT EXISTS delivery_area text,
  ADD COLUMN IF NOT EXISTS delivery_address text;

-- Add new fields to orders
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS packaging_fee numeric default 0,
  ADD COLUMN IF NOT EXISTS delivery_fee numeric default 0;
