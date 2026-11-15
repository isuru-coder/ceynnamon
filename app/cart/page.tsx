import { redirect } from "next/navigation";
import { shopifyCollectionUrl } from "@/lib/shopify";

export default function CartRedirectPage() {
  redirect(shopifyCollectionUrl);
}
