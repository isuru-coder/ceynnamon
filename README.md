# Ceynnamon

Premium ecommerce website for a Sri Lankan Ceylon cinnamon brand.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- Supabase for database, CMS content, auth, and image storage
- Stripe and PayHere retail checkout preparation
- Vercel-ready deployment

## Getting Started

```bash
yarn install
yarn dev
```

Copy `.env.example` to `.env.local` and fill in the required Supabase, payment, and email values.

## Supabase Setup

1. Create a Supabase project.
2. Run the SQL files in `supabase/migrations`.
3. Create a public storage bucket named `product-images`.
4. Add product, category, blog, testimonial, and website setting records.
5. Configure Supabase Auth for admin users.

## Deploy

Import the repository into Vercel, add the environment variables from `.env.example`, and deploy.
