create extension if not exists "pgcrypto";

do $$ begin
  create type public.product_type as enum ('retail', 'bulk', 'both');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.order_status as enum (
    'pending',
    'paid',
    'processing',
    'shipped',
    'completed',
    'cancelled',
    'refunded'
  );
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.bulk_inquiry_status as enum (
    'new',
    'reviewing',
    'quoted',
    'sample_sent',
    'won',
    'lost',
    'archived'
  );
exception
  when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  short_description text not null,
  description text not null,
  category_id uuid references public.categories(id) on delete set null,
  product_type public.product_type not null default 'retail',
  price numeric(12, 2),
  currency char(3) not null default 'USD',
  weight text,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  moq integer check (moq is null or moq > 0),
  origin text not null default 'Sri Lanka',
  grade text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null,
  sort_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  anonymous_session_id text,
  currency char(3) not null default 'USD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint carts_owner_check check (
    user_id is not null or anonymous_session_id is not null
  )
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (cart_id, product_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  customer_name text not null,
  customer_phone text,
  shipping_address jsonb not null default '{}'::jsonb,
  billing_address jsonb not null default '{}'::jsonb,
  status public.order_status not null default 'pending',
  currency char(3) not null default 'USD',
  subtotal numeric(12, 2) not null default 0,
  shipping_total numeric(12, 2) not null default 0,
  tax_total numeric(12, 2) not null default 0,
  discount_total numeric(12, 2) not null default 0,
  total numeric(12, 2) not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_slug text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null,
  currency char(3) not null default 'USD',
  line_total numeric(12, 2) not null,
  created_at timestamptz not null default now()
);

create table public.bulk_inquiries (
  id uuid primary key default gen_random_uuid(),
  buyer_name text not null,
  company_name text,
  email text not null,
  phone text,
  country text,
  product_interest text not null,
  quantity text,
  packaging_requirement text,
  message text,
  status public.bulk_inquiry_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  author_name text not null default 'Ceynnamon Team',
  cover_image_path text,
  category text,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_title text,
  company_name text,
  quote text not null,
  rating integer check (rating between 1 and 5),
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.website_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}'::jsonb,
  description text,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index categories_active_sort_idx on public.categories (is_active, sort_order, name);
create index products_active_featured_idx on public.products (is_active, is_featured, created_at desc);
create index products_category_idx on public.products (category_id);
create index products_product_type_idx on public.products (product_type);
create index product_images_product_sort_idx on public.product_images (product_id, is_primary desc, sort_order);
create index carts_user_idx on public.carts (user_id);
create index carts_anonymous_session_idx on public.carts (anonymous_session_id);
create index cart_items_cart_idx on public.cart_items (cart_id);
create index orders_user_created_idx on public.orders (user_id, created_at desc);
create index orders_email_created_idx on public.orders (customer_email, created_at desc);
create index order_items_order_idx on public.order_items (order_id);
create index bulk_inquiries_status_created_idx on public.bulk_inquiries (status, created_at desc);
create index blog_posts_published_idx on public.blog_posts (is_published, published_at desc);
create index testimonials_featured_idx on public.testimonials (is_active, is_featured);
create index website_settings_public_idx on public.website_settings (is_public);

create trigger categories_set_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create trigger carts_set_updated_at
  before update on public.carts
  for each row execute function public.set_updated_at();

create trigger cart_items_set_updated_at
  before update on public.cart_items
  for each row execute function public.set_updated_at();

create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create trigger bulk_inquiries_set_updated_at
  before update on public.bulk_inquiries
  for each row execute function public.set_updated_at();

create trigger blog_posts_set_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

create trigger website_settings_set_updated_at
  before update on public.website_settings
  for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.bulk_inquiries enable row level security;
alter table public.blog_posts enable row level security;
alter table public.testimonials enable row level security;
alter table public.website_settings enable row level security;

create policy "Active categories are public"
  on public.categories for select
  using (is_active = true);

create policy "Active products are public"
  on public.products for select
  using (is_active = true);

create policy "Images for active products are public"
  on public.product_images for select
  using (
    exists (
      select 1
      from public.products
      where products.id = product_images.product_id
        and products.is_active = true
    )
  );

create policy "Users can read their carts"
  on public.carts for select
  using (auth.uid() = user_id);

create policy "Users can insert their carts"
  on public.carts for insert
  with check (auth.uid() = user_id);

create policy "Users can update their carts"
  on public.carts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can read their cart items"
  on public.cart_items for select
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id
        and carts.user_id = auth.uid()
    )
  );

create policy "Users can manage their cart items"
  on public.cart_items for all
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id
        and carts.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id
        and carts.user_id = auth.uid()
    )
  );

create policy "Users can read their orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can read their order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

create policy "Anyone can create a bulk inquiry"
  on public.bulk_inquiries for insert
  with check (true);

create policy "Published blog posts are public"
  on public.blog_posts for select
  using (is_published = true and published_at <= now());

create policy "Active testimonials are public"
  on public.testimonials for select
  using (is_active = true);

create policy "Public website settings are public"
  on public.website_settings for select
  using (is_public = true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public product images are readable"
  on storage.objects for select
  using (bucket_id = 'product-images');
