alter table public.orders
  add column if not exists stripe_checkout_session_id text unique,
  add column if not exists stripe_payment_intent_id text,
  add column if not exists payment_provider text,
  add column if not exists paid_at timestamptz;

create index if not exists orders_stripe_checkout_session_idx
  on public.orders (stripe_checkout_session_id);

create index if not exists orders_payment_provider_idx
  on public.orders (payment_provider);
