create policy "Anyone can create checkout orders"
  on public.orders for insert
  with check (
    user_id is null or auth.uid() = user_id
  );

create policy "Anyone can create checkout order items"
  on public.order_items for insert
  with check (
    exists (
      select 1
      from public.orders
      where orders.id = order_items.order_id
        and (orders.user_id is null or orders.user_id = auth.uid())
    )
  );
