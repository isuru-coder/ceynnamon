alter table public.orders
  add column if not exists paypal_order_id text unique,
  add column if not exists paypal_capture_id text,
  add column if not exists paypal_status text;

create index if not exists orders_paypal_order_id_idx
  on public.orders (paypal_order_id);

create index if not exists orders_paypal_capture_id_idx
  on public.orders (paypal_capture_id);

drop index if exists public.orders_stripe_checkout_session_idx;

alter table public.orders
  drop column if exists stripe_checkout_session_id,
  drop column if exists stripe_payment_intent_id;
