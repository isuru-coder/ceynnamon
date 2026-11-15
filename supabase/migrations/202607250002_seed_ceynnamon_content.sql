insert into public.categories (name, slug, description, sort_order)
values
  ('Cinnamon Sticks', 'cinnamon-sticks', 'Hand-rolled Ceylon cinnamon quills for tea, cooking, and gifting.', 10),
  ('Cinnamon Powder', 'cinnamon-powder', 'Freshly milled Ceylon cinnamon powder for everyday pantry use.', 20),
  ('Essential Oils', 'essential-oils', 'Steam-distilled cinnamon leaf oil for aromatic and formulation use.', 30),
  ('Bulk Ingredients', 'bulk-ingredients', 'Export-ready cinnamon formats for tea brands, spice mills, and food makers.', 40)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.products (
  name,
  slug,
  short_description,
  description,
  category_id,
  product_type,
  price,
  currency,
  weight,
  stock_quantity,
  moq,
  origin,
  grade,
  is_featured,
  is_active
)
values
  (
    'Ceylon Cinnamon Sticks',
    'ceylon-cinnamon-sticks',
    'Hand-rolled Alba and C5 grade quills with a naturally sweet, delicate aroma.',
    'Ceynavera cinnamon sticks are sourced from small Sri Lankan growers and cured for a clean, fragrant cup or simmer. The quills are thin, layered, and easy to break by hand, which is one of the hallmarks of true Ceylon cinnamon.',
    (select id from public.categories where slug = 'cinnamon-sticks'),
    'both',
    18.00,
    'USD',
    '75 g pouch',
    120,
    25,
    'Sri Lanka',
    'Alba / C5 Special',
    true,
    true
  ),
  (
    'Ceylon Cinnamon Powder',
    'ceylon-cinnamon-powder',
    'Freshly milled Ceylon cinnamon powder for coffee, baking, smoothies, and oats.',
    'Milled in small batches from fragrant Ceylon quills, this powder is designed for daily pantry use without the sharp heat of cassia. It blends smoothly into warm drinks and gives desserts a soft, rounded finish.',
    (select id from public.categories where slug = 'cinnamon-powder'),
    'both',
    14.00,
    'USD',
    '100 g jar',
    180,
    50,
    'Sri Lanka',
    'Fine ground quill powder',
    true,
    true
  ),
  (
    'Cinnamon Leaf Oil',
    'cinnamon-leaf-oil',
    'Steam-distilled cinnamon leaf oil for aromatic, cosmetic, and formulation use.',
    'Our cinnamon leaf oil is produced from carefully selected leaves and held for quality review before release. It is suited to professional buyers and makers who need a warm spice profile with clear documentation and responsible handling guidance.',
    (select id from public.categories where slug = 'essential-oils'),
    'both',
    22.00,
    'USD',
    '15 ml bottle',
    80,
    100,
    'Sri Lanka',
    'Steam-distilled leaf oil',
    true,
    true
  ),
  (
    'Cinnamon Feathering',
    'cinnamon-feathering',
    'Aromatic feathering from trimmed Ceylon cinnamon bark for tea, extracts, and spice blends.',
    'Cinnamon feathering is the fine bark trim collected during quill preparation. Ceynavera supplies clean, aromatic feathering for bulk tea houses, extract makers, spice mills, and brands that need dependable Ceylon cinnamon character at scale.',
    (select id from public.categories where slug = 'bulk-ingredients'),
    'bulk',
    null,
    'USD',
    '5 kg and 25 kg cartons',
    0,
    25,
    'Sri Lanka',
    'Clean bark feathering',
    true,
    true
  )
on conflict (slug) do update set
  name = excluded.name,
  short_description = excluded.short_description,
  description = excluded.description,
  category_id = excluded.category_id,
  product_type = excluded.product_type,
  price = excluded.price,
  currency = excluded.currency,
  weight = excluded.weight,
  stock_quantity = excluded.stock_quantity,
  moq = excluded.moq,
  origin = excluded.origin,
  grade = excluded.grade,
  is_featured = excluded.is_featured,
  is_active = excluded.is_active,
  updated_at = now();

insert into public.product_images (product_id, storage_path, alt_text, sort_order, is_primary)
select
  products.id,
  image_defaults.storage_path,
  image_defaults.alt_text,
  10,
  true
from public.products
join (
  values
    ('ceylon-cinnamon-sticks', '/images/ceynnamon-cinnamon-sticks-pack.png', 'Ceynavera premium Ceylon cinnamon sticks pack with Sri Lankan cinnamon quills'),
    ('ceylon-cinnamon-powder', '/images/ceylon-cinnamon-powder.jpg', 'Ceylon cinnamon powder in a bowl'),
    ('cinnamon-leaf-oil', '/images/cinnamon-leaf-oil.jpg', 'Cinnamon leaf oil bottle'),
    ('cinnamon-feathering', '/images/sri-lanka-cinnamon-peeling.jpg', 'Sri Lankan cinnamon bark being peeled for Ceylon cinnamon production')
) as image_defaults(product_slug, storage_path, alt_text)
  on image_defaults.product_slug = products.slug
on conflict do nothing;

insert into public.blog_posts (
  title,
  slug,
  excerpt,
  content,
  category,
  is_published,
  published_at
)
values
  (
    'Ceylon Cinnamon vs Cassia: What Premium Buyers Should Know',
    'ceylon-vs-cassia',
    'A practical guide to aroma, texture, coumarin levels, and why true Ceylon cinnamon behaves differently in daily wellness rituals.',
    'True Ceylon cinnamon is thin, layered, and naturally sweet. Cassia is usually thicker, darker, and sharper. For premium wellness and pantry brands, the distinction matters because it changes flavor, positioning, and customer trust.',
    'Education',
    true,
    now() - interval '90 days'
  ),
  (
    'How Ceylon Cinnamon Quills Are Peeled, Rolled, and Cured',
    'how-cinnamon-quills-are-made',
    'Inside the craft behind thin, layered Sri Lankan quills, from careful bark selection to patient drying and grading.',
    'Ceylon cinnamon quills are shaped by skilled peelers who work with fresh bark, layer it by hand, and dry it patiently. The result is a delicate quill that breaks easily and carries a soft citrus-spice aroma.',
    'Process',
    true,
    now() - interval '60 days'
  ),
  (
    'A Bulk Buyer Checklist for Sri Lankan Cinnamon',
    'bulk-cinnamon-sourcing',
    'Questions to ask before placing a wholesale order, including grade, moisture, packing, traceability, and documentation.',
    'Bulk cinnamon buying should start with format, grade, target use, packing, lead time, and documentation. Ceynavera helps buyers align these details before samples are shipped or commercial lots are reserved.',
    'Bulk supply',
    true,
    now() - interval '30 days'
  )
on conflict (slug) do update set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  category = excluded.category,
  is_published = excluded.is_published,
  published_at = excluded.published_at,
  updated_at = now();

insert into public.testimonials (
  customer_name,
  customer_title,
  company_name,
  quote,
  rating,
  is_featured,
  is_active
)
values
  (
    'Amara Jayasinghe',
    'Founder',
    'Morning Ritual Pantry',
    'The aroma is soft, clean, and unmistakably Ceylon. Ceynavera feels polished enough for retail and practical enough for sourcing conversations.',
    5,
    true,
    true
  ),
  (
    'Daniel Perera',
    'Tea Buyer',
    'Small Batch Tea Co.',
    'Their feathering sample performed beautifully in our spiced black tea trials, and the communication around packing and lead time was clear.',
    5,
    true,
    true
  )
on conflict do nothing;

insert into public.website_settings (key, value, description, is_public)
values
  (
    'storefront',
    '{
      "brandName": "Ceynavera",
      "supportEmail": "info@ceynnamonglobal.com",
      "origin": "Sri Lanka",
      "defaultCurrency": "USD"
    }'::jsonb,
    'Public storefront defaults used by the website and CMS.',
    true
  ),
  (
    'bulk_supply',
    '{
      "minimumLeadTimeDays": 14,
      "sampleProgram": true,
      "availableFormats": ["quills", "powder", "leaf oil", "feathering"]
    }'::jsonb,
    'Bulk supply messaging and inquiry defaults.',
    true
  )
on conflict (key) do update set
  value = excluded.value,
  description = excluded.description,
  is_public = excluded.is_public,
  updated_at = now();
