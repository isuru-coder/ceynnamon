import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";
import { contactEmail, whatsappMessages, whatsappUrl } from "@/lib/contact";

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
        title="Talk to our cinnamon house."
        copy="Whether you are buying for your kitchen, a specialty store, a tea blend, or a food manufacturing program, share the details and we will guide you toward the right Ceylon cinnamon format."
        imageSrc="/images/ceynavera-leaf-oil.png"
        imageAlt="Cinnamon leaf oil bottle for Ceynavera inquiries"
        imagePosition="center"
      />

      <section className="container grid gap-8 py-20 md:grid-cols-[0.9fr_1.1fr]">
        <div className="border-t border-cinnamon-300 pt-6">
          <h2 className="font-display text-3xl text-cinnamon-900">
            Contact details
          </h2>
          <div className="mt-6 space-y-5 text-sm text-muted-foreground">
            {[
              { icon: Mail, text: contactEmail, href: `mailto:${contactEmail}` },
              { icon: Phone, text: "+94 765 477 557 / +94 717 402 537" },
              { icon: MapPin, text: contactAddress },
              { icon: MessageSquare, text: "Retail, wholesale, private label, and export inquiries" },
            ].map(({ icon: Icon, text, href }) => (
              <div key={text} className="flex items-start gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="leading-6">
                  {href ? <a className="underline" href={href}>{text}</a> : text}
                </span>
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
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Button asChild className="w-full bg-[#168c48] text-white hover:bg-[#11763b]">
              <a href={whatsappUrl(whatsappMessages.retail)} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> Retail WhatsApp
              </a>
            </Button>
            <Button asChild variant="secondary" className="w-full">
              <a href={whatsappUrl(whatsappMessages.business)} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> Business WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <ContactForm />
      </section>
    </>
  );
}
