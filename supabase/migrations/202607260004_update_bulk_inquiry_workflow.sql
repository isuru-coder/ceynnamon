alter type public.bulk_inquiry_status add value if not exists 'contacted';
alter type public.bulk_inquiry_status add value if not exists 'negotiating';

alter table public.bulk_inquiries
  add column if not exists delivery_requirement text;

create index if not exists bulk_inquiries_product_interest_idx
  on public.bulk_inquiries (product_interest);
