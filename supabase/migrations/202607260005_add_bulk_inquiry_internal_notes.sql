alter table public.bulk_inquiries
  add column if not exists internal_notes text;
