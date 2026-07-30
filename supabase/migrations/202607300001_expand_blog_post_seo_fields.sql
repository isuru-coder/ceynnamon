alter table public.blog_posts
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists focus_keyword text,
  add column if not exists og_title text,
  add column if not exists og_description text,
  add column if not exists og_image text,
  add column if not exists canonical_url text,
  add column if not exists cover_image_alt text,
  add column if not exists faq_items jsonb not null default '[]'::jsonb,
  add column if not exists related_product_slugs text[] not null default '{}'::text[],
  add column if not exists reading_time text,
  add column if not exists status text not null default 'published';

alter table public.blog_posts
  add constraint blog_posts_status_check
  check (status in ('draft', 'published', 'archived'))
  not valid;

alter table public.blog_posts
  validate constraint blog_posts_status_check;

update public.blog_posts
set
  status = case when is_published then 'published' else 'draft' end,
  seo_title = coalesce(seo_title, title),
  seo_description = coalesce(seo_description, excerpt),
  og_title = coalesce(og_title, title),
  og_description = coalesce(og_description, excerpt),
  cover_image_alt = coalesce(cover_image_alt, title || ' cover image'),
  reading_time = coalesce(reading_time, '6 min read')
where seo_title is null
   or seo_description is null
   or og_title is null
   or og_description is null
   or cover_image_alt is null
   or reading_time is null;

create index if not exists blog_posts_status_published_idx
  on public.blog_posts (status, published_at desc);
