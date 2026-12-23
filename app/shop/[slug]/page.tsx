import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ProductImageZoom } from "@/components/commerce/product-image-zoom";
import {
  getStorefrontProductBySlug,
  getStorefrontProductSlugs
} from "@/lib/commerce/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { shopifyProductUrl } from "@/lib/shopify";
import { whatsappMessages, whatsappUrl } from "@/lib/contact";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getStorefrontProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStorefrontProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found"
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Ceynavera`,
      description: product.shortDescription,
      images: [product.image]
    }
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getStorefrontProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <section className="product-detail-intro">
        <div className="house-wrap grid items-center gap-8 py-10 md:grid-cols-[minmax(0,1.08fr)_0.92fr] md:gap-14 md:py-16">
        <ProductImageZoom
          src={product.image}
          alt={product.imageAlt}
          imagePosition={product.imagePosition}
          priority
        />
        <div className="self-center">
          <Button asChild variant="ghost" className="mb-5 flex w-fit px-0 text-white/70 hover:bg-transparent hover:text-white">
            <Link href="/shop">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to products
            </Link>
          </Button>
          <Badge className="mb-3 border-white/25 bg-transparent text-gold-300">
            {product.category}
          </Badge>
          <h1 className="font-display text-6xl leading-[.98] text-white md:text-7xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/75">
            {product.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {product.weight ? (
              <p className="rounded-full bg-gold-100 px-4 py-2 text-sm font-semibold text-cinnamon-800">
                {product.weight}
              </p>
            ) : null}
            <p className="text-sm text-white/70">Retail checkout is handled securely by Shopify.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-[#d6b27c] text-cinnamon-900 hover:bg-[#e7c999]">
              <a href={shopifyProductUrl(product.slug)} target="_blank" rel="noreferrer">
                Shop this product <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/40 bg-transparent text-white hover:bg-white hover:text-cinnamon-900">
              <a href={whatsappUrl(whatsappMessages.retail)} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> Ask on WhatsApp
              </a>
            </Button>
          </div>
        </div>
        </div>
      </section>

      <section className="house-wrap grid gap-6 py-16 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent className="p-7">
            <h2 className="font-display text-3xl text-cinnamon-900">Tasting and use notes</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {product.notes.map((note) => (
                <div key={note} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800">
                    <Check className="h-4 w-4" />
                  </span>
                  {note}
                </div>
              ))}
            </div>
            <Separator className="my-7" />
            <h3 className="font-display text-2xl text-cinnamon-900">Best for</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.uses.map((use) => (
                <span key={use} className="rounded-full border bg-white px-4 py-2 text-sm text-cinnamon-800">
                  {use}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-7">
            <h2 className="font-display text-3xl text-cinnamon-900">Product details</h2>
            <div className="mt-5 space-y-4">
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{spec.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
