update public.product_images
set
  storage_path = image_defaults.storage_path,
  alt_text = image_defaults.alt_text
from public.products
join (
  values
    ('ceylon-cinnamon-sticks', '/images/ceynnamon-cinnamon-sticks-pack.png', 'Ceynavera premium Ceylon cinnamon sticks pack with Sri Lankan cinnamon quills'),
    ('ceylon-cinnamon-powder', '/images/ceylon-cinnamon-powder.jpg', 'Ceylon cinnamon powder in a bowl'),
    ('cinnamon-leaf-oil', '/images/cinnamon-leaf-oil.jpg', 'Cinnamon leaf oil bottle'),
    ('cinnamon-feathering', '/images/sri-lanka-cinnamon-peeling.jpg', 'Sri Lankan cinnamon bark being peeled for Ceylon cinnamon production')
) as image_defaults(product_slug, storage_path, alt_text)
  on image_defaults.product_slug = products.slug
where product_images.product_id = products.id
  and product_images.is_primary = true;
