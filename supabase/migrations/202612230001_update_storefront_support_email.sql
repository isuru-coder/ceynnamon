update public.website_settings
set value = jsonb_set(value, '{supportEmail}', '"info@ceynavera.com"'::jsonb)
where key = 'storefront'
  and value->>'supportEmail' is distinct from 'info@ceynavera.com';
