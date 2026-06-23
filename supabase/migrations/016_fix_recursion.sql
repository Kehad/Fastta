-- Fix infinite recursion between businesses and waiters policies
-- By using security definer functions, we bypass RLS during policy evaluation, breaking the cycle.

-- 1. Function to check if user is a business owner safely
create or replace function public.is_business_owner(biz_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from businesses 
    where id = biz_id and owner_id = auth.uid()
  );
end;
$$ language plpgsql security definer set search_path = public;

-- 2. Function to check if user is a waiter for a business safely
create or replace function public.is_waiter_for_business(biz_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from waiters
    where business_id = biz_id and id = auth.uid()
  );
end;
$$ language plpgsql security definer set search_path = public;

-- 3. Replace circular "owner manages waiters" policy
drop policy if exists "owner manages waiters" on waiters;
create policy "owner manages waiters"
  on waiters for all
  using ( public.is_business_owner(business_id) );

-- 4. Replace circular "waiters read business" policy
drop policy if exists "waiters read business" on businesses;
create policy "waiters read business"
  on businesses for select
  using ( public.is_waiter_for_business(id) );
