import { redirect } from "next/navigation";
import { shopifyCollectionUrl } from "@/lib/shopify";

export default function CheckoutRedirectPage() {
  redirect(shopifyCollectionUrl);
}
