import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { OrderStatusForm } from "@/components/admin/status-forms";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Order Management",
  description: "View and update Ceynavera retail orders."
};

type OrderWithItems = Tables<"orders"> & { items: Tables<"order_items">[] };

async function getOrders() {
  if (!hasSupabaseAdminEnv()) return [];
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as OrderWithItems[];
}

export default async function AdminOrdersPage() {
  const user = await requireAdmin();
  const orders = await getOrders();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Orders</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Retail orders.</h1>
      </div>
      <div className="grid gap-5">
        {orders.map((order) => (
          <Card key={order.id} className="bg-white">
            <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-3xl text-cinnamon-900">{order.order_number}</h2>
                  <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-cinnamon-800">{order.status}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{order.customer_name} | {order.customer_email}</p>
                <p className="mt-2 text-sm font-semibold text-cinnamon-800">{order.currency} {order.total}</p>
                <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  {order.items.map((item) => (
                    <p key={item.id}>{item.quantity} x {item.product_name} | {item.currency} {item.line_total}</p>
                  ))}
                </div>
              </div>
              <OrderStatusForm orderId={order.id} status={order.status} />
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}
