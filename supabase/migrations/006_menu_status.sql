alter table menu_items add column status text default 'available';

-- Set existing unavailable items to hidden
update menu_items set status = 'hidden' where available = false;
