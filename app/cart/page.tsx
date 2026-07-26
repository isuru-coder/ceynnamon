import type { Metadata } from "next";
import { CartPageClient } from "@/components/commerce/cart-page-client";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Review your Ceynnamon cart, update quantities, remove products, and continue to checkout."
};

export default function CartPage() {
  return <CartPageClient />;
}
