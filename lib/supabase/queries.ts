import { createClient } from "@/lib/supabase/server";
import type { Database, Json, Tables, TablesInsert } from "@/lib/supabase/database.types";

type CeynaveraClient = Awaited<ReturnType<typeof createClient>>;

export type Category = Tables<"categories">;
export type Product = Tables<"products">;
export type ProductImage = Tables<"product_images">;
export type BulkInquiry = Tables<"bulk_inquiries">;
export type BlogPost = Tables<"blog_posts">;
export type Testimonial = Tables<"testimonials">;
export type WebsiteSetting = Tables<"website_settings">;
export type Cart = Tables<"carts">;
export type CartItem = Tables<"cart_items">;
export type Order = Tables<"orders">;
export type OrderItem = Tables<"order_items">;

export type ProductWithRelations = Product & {
  category: Category | null;
  images: ProductImage[];
};

export type CartWithItems = Cart & {
  items: Array<CartItem & { product: Product | null }>;
};

export type OrderWithItems = Order & {
  items: OrderItem[];
};

export type BulkInquiryInput = Pick<
  TablesInsert<"bulk_inquiries">,
  | "buyer_name"
  | "company_name"
  | "email"
  | "phone"
  | "country"
  | "product_interest"
  | "quantity"
  | "packaging_requirement"
  | "delivery_requirement"
  | "message"
>;

export type CreateOrderInput = {
  order: TablesInsert<"orders">;
  items: Array<Omit<TablesInsert<"order_items">, "order_id"> & { order_id?: string }>;
};

export type MarkPayPalOrderPaidInput = {
  paypalOrderId: string;
  paypalCaptureId?: string | null;
  paypalStatus?: string | null;
};

async function getClient(client?: CeynaveraClient): Promise<CeynaveraClient> {
  return client ?? (await createClient());
}

function mapProduct(product: Product & { category: Category | null; images: ProductImage[] }) {
  return product as ProductWithRelations;
}

export async function getCategories(client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) throw error;
  return data as Category[];
}

export async function getProducts(
  filters: {
    categorySlug?: string;
    featured?: boolean;
    productType?: Database["public"]["Enums"]["product_type"];
  } = {},
  client?: CeynaveraClient
) {
  const supabase = await getClient(client);
  let categoryId: string | undefined;

  if (filters.categorySlug) {
    const { data: category, error } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", filters.categorySlug)
      .eq("is_active", true)
      .single();

    if (error) throw error;
    categoryId = (category as Pick<Category, "id">).id;
  }

  let query = supabase
    .from("products")
    .select("*, category:categories(*), images:product_images(*)")
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  if (typeof filters.featured === "boolean") {
    query = query.eq("is_featured", filters.featured);
  }

  if (filters.productType) {
    query = query.in("product_type", [filters.productType, "both"]);
  }

  const { data, error } = await query;

  if (error) throw error;
  return (data as Array<Product & { category: Category | null; images: ProductImage[] }>).map(
    mapProduct
  );
}

export async function getFeaturedProducts(client?: CeynaveraClient) {
  return getProducts({ featured: true }, client);
}

export async function getProductBySlug(slug: string, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("products")
    .select("*, category:categories(*), images:product_images(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) throw error;
  return mapProduct(data as Product & { category: Category | null; images: ProductImage[] });
}

export async function getProductImages(productId: string, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", productId)
    .order("is_primary", { ascending: false })
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data as ProductImage[];
}

export async function submitBulkInquiry(input: BulkInquiryInput, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("bulk_inquiries")
    .insert(input as never)
    .select("*")
    .single();

  if (error) throw error;
  return data as BulkInquiry;
}

export async function getPublishedBlogPosts(client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false });

  if (error) throw error;
  return data as BlogPost[];
}

export async function getBlogPostBySlug(slug: string, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .lte("published_at", new Date().toISOString())
    .single();

  if (error) throw error;
  return data as BlogPost;
}

export async function getFeaturedTestimonials(client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data as Testimonial[];
}

export async function getPublicWebsiteSettings(client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("website_settings")
    .select("*")
    .eq("is_public", true)
    .order("key", { ascending: true });

  if (error) throw error;

  return (data as WebsiteSetting[]).reduce<Record<string, Json>>((settings, item) => {
    settings[item.key] = item.value;
    return settings;
  }, {});
}

export async function getUserCart(userId: string, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("carts")
    .select("*, items:cart_items(*, product:products(*))")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return data as CartWithItems | null;
}

export async function createUserCart(
  input: TablesInsert<"carts">,
  client?: CeynaveraClient
) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("carts")
    .insert(input as never)
    .select("*")
    .single();

  if (error) throw error;
  return data as Cart;
}

export async function upsertCartItem(
  input: TablesInsert<"cart_items">,
  client?: CeynaveraClient
) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("cart_items")
    .upsert(input as never, { onConflict: "cart_id,product_id" })
    .select("*, product:products(*)")
    .single();

  if (error) throw error;
  return data as CartItem & { product: Product | null };
}

export async function getOrderByNumber(orderNumber: string, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("order_number", orderNumber)
    .single();

  if (error) throw error;
  return data as OrderWithItems;
}

export async function createOrder(input: CreateOrderInput, client?: CeynaveraClient) {
  const supabase = await getClient(client);
  const order = {
    ...input.order,
    id: input.order.id ?? globalThis.crypto.randomUUID()
  };

  const { error: orderError } = await supabase
    .from("orders")
    .insert(order as never);

  if (orderError) throw orderError;

  const orderItems = input.items.map((item) => ({
    ...item,
    id: item.id ?? globalThis.crypto.randomUUID(),
    order_id: order.id
  }));

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems as never);

  if (itemsError) throw itemsError;

  return {
    ...(order as Order),
    items: orderItems as OrderItem[]
  } satisfies OrderWithItems;
}

export async function updateOrderPayPalOrder(
  orderId: string,
  paypalOrderId: string,
  paypalStatus?: string | null,
  client?: CeynaveraClient
) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("orders")
    .update({
      paypal_order_id: paypalOrderId,
      paypal_status: paypalStatus ?? null,
      payment_provider: "paypal"
    } as never)
    .eq("id", orderId)
    .select("*")
    .single();

  if (error) throw error;
  return data as Order;
}

export async function markPayPalOrderPaid(
  input: MarkPayPalOrderPaidInput,
  client?: CeynaveraClient
) {
  const supabase = await getClient(client);
  const { data, error } = await supabase
    .from("orders")
    .update({
      status: "paid",
      paypal_capture_id: input.paypalCaptureId ?? null,
      paypal_status: input.paypalStatus ?? "COMPLETED",
      payment_provider: "paypal",
      paid_at: new Date().toISOString()
    } as never)
    .eq("paypal_order_id", input.paypalOrderId)
    .select("*")
    .single();

  if (error) throw error;
  return data as Order;
}







