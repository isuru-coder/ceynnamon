import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartDrawer } from "@/components/commerce/cart-drawer";
import { CartProvider } from "@/components/commerce/cart-provider";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ceynnamonglobal.com"),
  title: {
    default: "Ceynnamon | Pure Ceylon Cinnamon",
    template: "%s | Ceynnamon"
  },
  description:
    "Premium Sri Lankan Ceylon cinnamon, sourced with care and crafted for daily wellness rituals.",
  icons: {
    icon: [
      {
        url: "/images/ceynnamon-favicon-logo.png",
        type: "image/png",
        sizes: "800x800"
      }
    ],
    shortcut: "/images/ceynnamon-favicon-logo.png",
    apple: "/images/ceynnamon-favicon-logo.png"
  },
  openGraph: {
    title: "Ceynnamon | Pure Ceylon Cinnamon",
    description:
      "Premium Sri Lankan Ceylon cinnamon for considered kitchens and wellness rituals.",
    url: "/",
    siteName: "Ceynnamon",
    images: ["/images/ceylon-cinnamon-spices.jpg"],
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

