alter table public.orders
  add column if not exists payhere_payment_id text,
  add column if not exists payhere_status_code text,
  add column if not exists payhere_status_message text,
  add column if not exists payhere_method text;

create index if not exists orders_payhere_payment_id_idx
  on public.orders (payhere_payment_id);

create index if not exists orders_payhere_status_code_idx
  on public.orders (payhere_status_code);
