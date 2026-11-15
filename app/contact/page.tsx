import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const contactAddress =
  "No 230, Near Junior School, Yatagala, Uragasmanhandiya, Karandeniya, Sri Lanka";
const locationCoordinates = "6.342694,80.100472";
const encodedLocation = encodeURIComponent(locationCoordinates);
const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodedLocation}&output=embed`;
const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;

export const metadata: Metadata = {
  title: "Contact Ceynavera",
  description:
    "Contact Ceynavera for retail orders, wholesale cinnamon supply, samples, export questions, and brand partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what kind of cinnamon supply you need."
        copy="Whether you are buying for your kitchen, a specialty store, a tea blend, or a food manufacturing program, share the details and we will guide you toward the right Ceylon cinnamon format."
        imageSrc="/images/ceynavera-leaf-oil.png"
        imageAlt="Cinnamon leaf oil bottle for Ceynavera inquiries"
        imagePosition="center"
      />

      <section className="container grid gap-8 py-20 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-md border bg-white p-7 shadow-sm">
          <h2 className="font-display text-3xl text-cinnamon-900">
            Contact details
          </h2>
          <div className="mt-6 space-y-5 text-sm text-muted-foreground">
            {[
              [Mail, "info@ceynnamonglobal.com"],
              [Phone, "+94 765 477 557 / +94 717 402 537"],
              [MapPin, contactAddress],
              [
                MessageSquare,
                "Retail, wholesale, private label, and export inquiries",
              ],
            ].map(([Icon, text]) => (
              <div key={text as string} className="flex items-start gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="leading-6">{text as string}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 overflow-hidden rounded-md border bg-cinnamon-50">
            <iframe
              title="Ceynavera location on Google Maps"
              src={googleMapsEmbedUrl}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <Button asChild variant="secondary" className="mt-4 w-full">
            <a href={googleMapsLink} target="_blank" rel="noreferrer">
              Open in Google Maps
              <MapPin className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <form className="rounded-md border bg-white p-7 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input placeholder="Full name" aria-label="Full name" />
            <Input placeholder="Company" aria-label="Company" />
            <Input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
            />
            <Input placeholder="Order type" aria-label="Order type" />
          </div>
          <textarea
            className="mt-4 min-h-36 w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            placeholder="Tell us about product format, estimated volume, market, packing needs, or retail question."
            aria-label="Message"
          />
          <Button className="mt-4" type="submit">
            Send inquiry
          </Button>
        </form>
      </section>
    </>
  );
}
