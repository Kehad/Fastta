-- Add order type settings to businesses
alter table businesses
  add column if not exists allow_eat_in boolean default true,
  add column if not exists allow_take_out boolean default true;

-- Add order details to conversations
alter table conversations
  add column if not exists guest_count integer default 1,
  add column if not exists order_type text check (order_type in ('eat_in', 'take_out'));
