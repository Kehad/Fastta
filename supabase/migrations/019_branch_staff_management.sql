-- 019_branch_staff_management.sql

-- 1. Add staff_invite_code to locations
alter table locations add column if not exists staff_invite_code text unique;

-- 2. Populate existing locations with a unique invite code
update locations set staff_invite_code = gen_random_uuid()::text where staff_invite_code is null;

-- 3. Update RLS on staff table to support branch_manager roles
-- Drop the policy we created in 018
drop policy if exists "org owner manages staff" on staff;

-- Org Owner / Admin Policy
create policy "org owner manages staff"
  on staff for all
  using (
    exists (
      select 1 from businesses
      where businesses.id = staff.business_id
      and businesses.owner_id = auth.uid()
    )
    or
    exists (
      select 1 from staff as s
      where s.id = auth.uid()
      and s.business_id = staff.business_id
      and s.role in ('org_admin', 'org_owner')
    )
  );

-- Branch Manager Policy
-- Branch managers can manage staff within their own branch
create policy "branch manager manages branch staff"
  on staff for all
  using (
    exists (
      select 1 from staff as mgr
      where mgr.id = auth.uid()
      and mgr.branch_id = staff.branch_id
      and mgr.role = 'branch_manager'
    )
  );

-- Branch managers can read their branch location to see the staff_invite_code
create policy "branch managers can read their branch"
  on locations for select
  using (
    exists (
      select 1 from staff as mgr
      where mgr.id = auth.uid()
      and mgr.branch_id = locations.id
      and mgr.role = 'branch_manager'
    )
  );
