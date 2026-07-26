update public.website_settings
set
  value = jsonb_set(value, '{supportEmail}', '"info@ceynnamonglobal.com"'::jsonb),
  updated_at = now()
where key = 'storefront';
