import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { AddToCartButton } from "@/components/commerce/add-to-cart-button";
import {
  getStorefrontProductBySlug,
  getStorefrontProductSlugs
} from "@/lib/commerce/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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
      title: `${product.name} | Ceynnamon`,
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
      <section className="container grid gap-10 py-12 md:grid-cols-[1fr_0.9fr] md:py-20">
        <div className="relative min-h-[420px] overflow-hidden rounded-md bg-cinnamon-50 shadow-premium md:min-h-[620px]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            className="object-cover"
            style={{ objectPosition: product.imagePosition }}
            sizes="(min-width: 768px) 52vw, 100vw"
          />
        </div>
        <div className="self-center">
          <Button asChild variant="ghost" className="mb-5 px-0 text-muted-foreground hover:bg-transparent">
            <Link href="/shop">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to shop
            </Link>
          </Button>
          <Badge className="mb-5 border-gold-300/70 bg-white/80 text-cinnamon-700">
            {product.category}
          </Badge>
          <h1 className="font-display text-5xl leading-tight text-cinnamon-900 md:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <p className="font-display text-4xl text-cinnamon-800">{product.displayPrice}</p>
            {product.weight ? (
              <p className="rounded-full bg-gold-100 px-4 py-2 text-sm font-semibold text-cinnamon-800">
                {product.weight}
              </p>
            ) : null}
          </div>
          <AddToCartButton product={product} size="lg" className="mt-8 w-full sm:w-auto" />
        </div>
      </section>

      <section className="container grid gap-6 pb-20 md:grid-cols-3">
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
