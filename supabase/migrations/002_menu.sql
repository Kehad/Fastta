-- Menu items table
create table if not exists menu_items (
  id            uuid primary key default gen_random_uuid(),
  business_id   uuid references businesses(id) on delete cascade,
  location_slug text,
  name          text not null,
  description   text,
  price         numeric(10,2) not null,
  category      text default 'Other',
  image_url     text,
  available     boolean default true,
  created_at    timestamptz default now()
);

create index if not exists idx_menu_items_business  on menu_items(business_id);
create index if not exists idx_menu_items_location  on menu_items(location_slug);

alter table menu_items enable row level security;

-- Business owner can manage their menu
drop policy if exists "owner manages menu" on menu_items;
create policy "owner manages menu"
  on menu_items for all
  using (
    business_id in (
      select id from businesses where owner_id = auth.uid()
    )
  );

-- Anyone (customers) can read available items
drop policy if exists "public read menu" on menu_items;
create policy "public read menu"
  on menu_items for select
  using (available = true);

alter publication supabase_realtime add table menu_items;
