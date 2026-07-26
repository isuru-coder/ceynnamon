with ranked_carts as (
  select
    id,
    user_id,
    first_value(id) over (
      partition by user_id
      order by updated_at desc, created_at desc, id
    ) as keeper_cart_id
  from public.carts
  where user_id is not null
),
duplicate_cart_items as (
  select
    ranked_carts.keeper_cart_id as cart_id,
    cart_items.product_id,
    sum(cart_items.quantity)::integer as quantity
  from ranked_carts
  join public.cart_items on cart_items.cart_id = ranked_carts.id
  where ranked_carts.id <> ranked_carts.keeper_cart_id
  group by ranked_carts.keeper_cart_id, cart_items.product_id
),
upserted_items as (
  insert into public.cart_items (cart_id, product_id, quantity)
  select cart_id, product_id, quantity
  from duplicate_cart_items
  on conflict (cart_id, product_id)
  do update set
    quantity = public.cart_items.quantity + excluded.quantity,
    updated_at = now()
  returning id
)
delete from public.carts
using ranked_carts
where public.carts.id = ranked_carts.id
  and ranked_carts.id <> ranked_carts.keeper_cart_id;

create unique index if not exists carts_user_unique_idx
  on public.carts (user_id)
  where user_id is not null;
