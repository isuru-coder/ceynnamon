import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import "./house.css";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ceynavera.com"),
  title: {
    default: "Ceynavera | Ceylon Cinnamon from Sri Lanka",
    template: "%s | Ceynavera"
  },
  description:
    "A Sri Lankan Ceylon cinnamon house creating refined retail products and dependable bulk supply.",
  icons: {
    icon: [
      {
        url: "/images/ceynavera-logo.jpeg",
        type: "image/jpeg"
      }
    ],
    shortcut: "/images/ceynavera-logo.jpeg",
    apple: "/images/ceynavera-logo.jpeg"
  },
  openGraph: {
    title: "Ceynavera | From Lankan lands, in trusted hands",
    description:
      "Discover the Ceynavera portfolio of Ceylon cinnamon sticks, powder and leaf oil from Sri Lanka.",
    url: "/",
    siteName: "Ceynavera",
    images: ["/images/ceynavera-heritage-pouches.png"],
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
