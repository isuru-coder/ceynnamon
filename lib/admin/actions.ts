"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Database, Json, TablesInsert } from "@/lib/supabase/database.types";

type ProductType = Database["public"]["Enums"]["product_type"];
type OrderStatus = Database["public"]["Enums"]["order_status"];
type BulkInquiryStatus = Database["public"]["Enums"]["bulk_inquiry_status"];

function stringValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function nullableString(formData: FormData, key: string) {
  const value = stringValue(formData, key);
  return value || null;
}

function nullableNumber(formData: FormData, key: string) {
  const value = stringValue(formData, key);
  return value ? Number(value) : null;
}

function booleanValue(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export async function createProductAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const product: TablesInsert<"products"> = {
    name: stringValue(formData, "name"),
    slug: stringValue(formData, "slug"),
    short_description: stringValue(formData, "short_description"),
    description: stringValue(formData, "description"),
    category_id: nullableString(formData, "category_id"),
    product_type: stringValue(formData, "product_type") as ProductType,
    price: nullableNumber(formData, "price"),
    currency: stringValue(formData, "currency") || "USD",
    weight: nullableString(formData, "weight"),
    stock_quantity: Number(stringValue(formData, "stock_quantity") || 0),
    moq: nullableNumber(formData, "moq"),
    origin: stringValue(formData, "origin") || "Sri Lanka",
    grade: nullableString(formData, "grade"),
    is_featured: booleanValue(formData, "is_featured"),
    is_active: booleanValue(formData, "is_active")
  };

  const { error } = await supabase.from("products").insert(product as never);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function updateProductAction(productId: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const update = {
    name: stringValue(formData, "name"),
    slug: stringValue(formData, "slug"),
    short_description: stringValue(formData, "short_description"),
    description: stringValue(formData, "description"),
    category_id: nullableString(formData, "category_id"),
    product_type: stringValue(formData, "product_type") as ProductType,
    price: nullableNumber(formData, "price"),
    currency: stringValue(formData, "currency") || "USD",
    weight: nullableString(formData, "weight"),
    stock_quantity: Number(stringValue(formData, "stock_quantity") || 0),
    moq: nullableNumber(formData, "moq"),
    origin: stringValue(formData, "origin") || "Sri Lanka",
    grade: nullableString(formData, "grade"),
    is_featured: booleanValue(formData, "is_featured"),
    is_active: booleanValue(formData, "is_active")
  };

  const { error } = await supabase.from("products").update(update as never).eq("id", productId);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

export async function uploadProductImageAction(productId: string, formData: FormData) {
  await requireAdmin();
  const file = formData.get("image");

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Choose an image file to upload.");
  }

  const supabase = createAdminClient();
  const extension = file.name.split(".").pop() || "jpg";
  const storagePath = `${productId}/${globalThis.crypto.randomUUID()}.${extension}`;
  const { error: uploadError } = await supabase.storage
    .from("product-images")
    .upload(storagePath, file, {
      contentType: file.type,
      upsert: false
    });

  if (uploadError) throw uploadError;

  const { error } = await supabase.from("product_images").insert({
    product_id: productId,
    storage_path: storagePath,
    alt_text: stringValue(formData, "alt_text") || "Ceynnamon product image",
    sort_order: Number(stringValue(formData, "sort_order") || 0),
    is_primary: booleanValue(formData, "is_primary")
  } as never);

  if (error) throw error;
  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const orderId = stringValue(formData, "orderId");
  const status = stringValue(formData, "status") as OrderStatus;
  const { error } = await supabase.from("orders").update({ status } as never).eq("id", orderId);
  if (error) throw error;
  revalidatePath("/admin/orders");
}

export async function updateBulkInquiryAdminAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const inquiryId = stringValue(formData, "inquiryId");
  const status = stringValue(formData, "status") as BulkInquiryStatus;
  const internalNotes = nullableString(formData, "internal_notes");
  const { error } = await supabase
    .from("bulk_inquiries")
    .update({ status, internal_notes: internalNotes } as never)
    .eq("id", inquiryId);
  if (error) throw error;
  revalidatePath("/admin/bulk-inquiries");
}

export async function createBlogPostAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("blog_posts").insert({
    title: stringValue(formData, "title"),
    slug: stringValue(formData, "slug"),
    excerpt: stringValue(formData, "excerpt"),
    content: stringValue(formData, "content"),
    author_name: stringValue(formData, "author_name") || "Ceynnamon Team",
    category: nullableString(formData, "category"),
    cover_image_path: nullableString(formData, "cover_image_path"),
    is_published: booleanValue(formData, "is_published"),
    published_at: booleanValue(formData, "is_published") ? new Date().toISOString() : null
  } as never);
  if (error) throw error;
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
}

export async function updateBlogPostAction(postId: string, formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("blog_posts")
    .update({
      title: stringValue(formData, "title"),
      slug: stringValue(formData, "slug"),
      excerpt: stringValue(formData, "excerpt"),
      content: stringValue(formData, "content"),
      author_name: stringValue(formData, "author_name") || "Ceynnamon Team",
      category: nullableString(formData, "category"),
      cover_image_path: nullableString(formData, "cover_image_path"),
      is_published: booleanValue(formData, "is_published"),
      published_at: booleanValue(formData, "is_published") ? new Date().toISOString() : null
    } as never)
    .eq("id", postId);
  if (error) throw error;
  revalidatePath("/admin/blog");
  revalidatePath(`/admin/blog/${postId}`);
  revalidatePath("/blog");
}

export async function createTestimonialAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const { error } = await supabase.from("testimonials").insert({
    customer_name: stringValue(formData, "customer_name"),
    customer_title: nullableString(formData, "customer_title"),
    company_name: nullableString(formData, "company_name"),
    quote: stringValue(formData, "quote"),
    rating: nullableNumber(formData, "rating"),
    is_featured: booleanValue(formData, "is_featured"),
    is_active: booleanValue(formData, "is_active")
  } as never);
  if (error) throw error;
  revalidatePath("/admin/testimonials");
}

export async function updateWebsiteSettingAction(formData: FormData) {
  await requireAdmin();
  const supabase = createAdminClient();
  const key = stringValue(formData, "key");
  const valueText = stringValue(formData, "value");
  const value = JSON.parse(valueText) as Json;
  const { error } = await supabase
    .from("website_settings")
    .upsert({
      key,
      value,
      description: nullableString(formData, "description"),
      is_public: booleanValue(formData, "is_public")
    } as never, { onConflict: "key" });
  if (error) throw error;
  revalidatePath("/admin/settings");
}
