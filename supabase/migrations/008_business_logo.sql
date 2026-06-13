-- Add logo_url to businesses
alter table businesses add column logo_url text;

-- Create bucket for business logos
insert into storage.buckets (id, name, public) values ('business-logos', 'business-logos', true);

-- Policies for business-logos
create policy "Public Access to Logos"
on storage.objects for select
using ( bucket_id = 'business-logos' );

create policy "Auth Insert for Logos"
on storage.objects for insert
with check ( bucket_id = 'business-logos' and auth.role() = 'authenticated' );

create policy "Auth Update for Logos"
on storage.objects for update
with check ( bucket_id = 'business-logos' and auth.role() = 'authenticated' );

create policy "Auth Delete for Logos"
on storage.objects for delete
using ( bucket_id = 'business-logos' and auth.role() = 'authenticated' );
