import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { requireAdmin } from "@/lib/admin/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Product Management",
  description: "Create and manage Ceynavera retail and bulk products."
};

async function getData() {
  if (!hasSupabaseAdminEnv()) {
    return { products: [], categories: [] };
  }

  const supabase = createAdminClient();
  const [{ data: products, error: productsError }, { data: categories, error: categoriesError }] =
    await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("sort_order", { ascending: true })
    ]);

  if (productsError) throw productsError;
  if (categoriesError) throw categoriesError;

  return {
    products: products as Tables<"products">[],
    categories: categories as Tables<"categories">[]
  };
}

export default async function AdminProductsPage() {
  const user = await requireAdmin();
  const { products, categories } = await getData();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Products</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Product management.</h1>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        <div className="grid gap-4">
          {products.map((product) => (
            <Card key={product.id} className="bg-white">
              <CardContent className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
                    {product.product_type}
                  </p>
                  <h2 className="font-display text-2xl text-cinnamon-900">{product.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {product.currency} {product.price ?? "Quote"} | Stock {product.stock_quantity} | MOQ {product.moq ?? "-"}
                  </p>
                </div>
                <Button asChild variant="outline">
                  <Link href={`/admin/products/${product.id}`}>Edit</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <ProductForm categories={categories} />
      </div>
    </AdminShell>
  );
}
