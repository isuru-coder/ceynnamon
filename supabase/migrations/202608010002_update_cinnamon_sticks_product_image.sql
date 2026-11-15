update public.product_images
set
  storage_path = '/images/ceynnamon-cinnamon-sticks-pack.png',
  alt_text = 'Ceynavera premium Ceylon cinnamon sticks pack with Sri Lankan cinnamon quills'
from public.products
where product_images.product_id = products.id
  and products.slug = 'ceylon-cinnamon-sticks'
  and product_images.is_primary = true;
