import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { ProductImageForm } from "@/components/admin/product-image-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Edit Product",
  description: "Edit a Ceynnamon product and upload product images."
};

type PageProps = {
  params: Promise<{ id: string }>;
};

async function getData(id: string) {
  if (!hasSupabaseAdminEnv()) {
    return null;
  }

  const supabase = createAdminClient();
  const [productResult, categoriesResult, imagesResult] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
    supabase.from("product_images").select("*").eq("product_id", id).order("sort_order")
  ]);

  if (productResult.error) return null;
  if (categoriesResult.error) throw categoriesResult.error;
  if (imagesResult.error) throw imagesResult.error;

  return {
    product: productResult.data as Tables<"products">,
    categories: categoriesResult.data as Tables<"categories">[],
    images: imagesResult.data as Tables<"product_images">[]
  };
}

export default async function EditProductPage({ params }: PageProps) {
  const user = await requireAdmin();
  const { id } = await params;
  const data = await getData(id);

  if (!data) {
    notFound();
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-6">
        <Button asChild variant="ghost" className="px-0">
          <Link href="/admin/products">Back to products</Link>
        </Button>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">{data.product.name}</h1>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
        <ProductForm categories={data.categories} product={data.product} />
        <div className="grid h-fit gap-5">
          <ProductImageForm productId={data.product.id} />
          <Card className="bg-white">
            <CardContent className="p-6">
              <h2 className="font-display text-3xl text-cinnamon-900">Images</h2>
              <div className="mt-5 grid gap-4">
                {data.images.map((image) => {
                  const src = image.storage_path.startsWith("/") || image.storage_path.startsWith("http")
                    ? image.storage_path
                    : `${supabaseUrl}/storage/v1/object/public/product-images/${image.storage_path}`;
                  return (
                    <div key={image.id} className="grid grid-cols-[96px_1fr] gap-3">
                      <div className="relative aspect-square overflow-hidden rounded-md bg-cinnamon-50">
                        <Image src={src} alt={image.alt_text} fill className="object-cover" sizes="96px" />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-cinnamon-900">{image.is_primary ? "Primary" : "Gallery"}</p>
                        <p>{image.alt_text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}

