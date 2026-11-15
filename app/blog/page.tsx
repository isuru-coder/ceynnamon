import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Truck } from "lucide-react";
import { BlogIndexClient } from "@/components/blog/blog-index-client";
import { PageHero } from "@/components/commerce/page-hero";
import { SectionHeading } from "@/components/commerce/section-heading";
import { Button } from "@/components/ui/button";
import { getPublishedBlogPosts } from "@/lib/blog/posts";
import { getSiteUrl } from "@/lib/env";

export const metadata: Metadata = {
  title: "Ceylon Cinnamon Journal",
  description:
    "Read Ceynavera buyer guides on Ceylon cinnamon sourcing, quill making, bulk supply, and retail cinnamon product selection.",
  alternates: {
    canonical: "/blog"
  },
  openGraph: {
    title: "Ceylon Cinnamon Journal | Ceynavera",
    description:
      "Premium Sri Lankan Ceylon cinnamon articles for retail customers, importers, tea brands, spice companies, and bulk buyers.",
    url: "/blog",
    images: ["/images/ceylon-cinnamon-powder.jpg"],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ceylon Cinnamon Journal | Ceynavera",
    description:
      "Buyer-focused guides to true Ceylon cinnamon from Sri Lanka.",
    images: ["/images/ceylon-cinnamon-powder.jpg"]
  }
};

const listingFaqs = [
  {
    question: "Does Ceynavera sell retail Ceylon cinnamon products?",
    answer:
      "Yes. Retail customers can discover Ceynavera products here and complete pricing, payment, and fulfilment securely through our Shopify store."
  },
  {
    question: "Does Ceynavera support bulk cinnamon supply?",
    answer:
      "Yes. Bulk supply is handled through inquiry and quotation so product type, quantity, packaging, destination, and delivery needs can be discussed before payment."
  },
  {
    question: "Which countries does Ceynavera write buyer guidance for?",
    answer:
      "The journal is written for buyers interested in Sri Lanka, the USA, UAE, Malaysia, Australia, and New Zealand, while keeping the guidance practical for global Ceylon cinnamon sourcing."
  }
];

export default function BlogPage() {
  const posts = getPublishedBlogPosts();
  const siteUrl = getSiteUrl().replace(/\/$/, "");
  const blogUrl = `${siteUrl}/blog`;
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${blogUrl}#item-list`,
    name: "Ceynavera Ceylon Cinnamon Journal",
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/blog/${post.slug}`,
      name: post.title
    }))
  };
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${blogUrl}#blog`,
    name: "Ceynavera Ceylon Cinnamon Journal",
    url: blogUrl,
    inLanguage: "en",
    description:
      "Buyer-focused Ceylon cinnamon guides for retail shoppers, wholesale importers, tea brands, spice companies, and private-label sourcing teams.",
    publisher: {
      "@type": "Organization",
      name: "Ceynavera",
      url: siteUrl,
      logo: `${siteUrl}/images/ceynavera-logo.jpeg`
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      image: `${siteUrl}${post.coverImage}`,
      author: {
        "@type": "Organization",
        name: post.authorName
      }
    }))
  };
  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${blogUrl}#webpage`,
    name: "Ceylon Cinnamon Journal",
    url: blogUrl,
    inLanguage: "en",
    description: metadata.description,
    isPartOf: {
      "@type": "WebSite",
      name: "Ceynavera",
      url: siteUrl
    },
    mainEntity: {
      "@id": `${blogUrl}#blog`
    }
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${blogUrl}#faq`,
    mainEntity: listingFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            collectionPageSchema,
            blogSchema,
            itemListSchema,
            faqSchema
          ])
        }}
      />
      <PageHero
        eyebrow="Journal"
        title="Better cinnamon knowledge for thoughtful buyers."
        copy="Practical notes on Ceylon cinnamon, sourcing, grade selection, bulk purchasing, and everyday rituals. Written for customers who care about what is actually in the pack."
        imageSrc="/images/ceylon-cinnamon-powder.jpg"
        imageAlt="Fine Ceylon cinnamon powder for cinnamon education and recipes"
        imagePosition="center"
      />

      <section className="container py-16">
        <SectionHeading
          eyebrow="Ceylon cinnamon education"
          title="Original buyer guides for retail shoppers and wholesale cinnamon sourcing teams."
          copy="Use these guides to understand true Ceylon cinnamon from Sri Lanka, compare product formats, and choose the right next step: our Shopify store for retail orders or a quote request for bulk supply."
          action={
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="/shop">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Shop products
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/bulk-supply">
                  <Truck className="mr-2 h-4 w-4" />
                  Bulk quote
                </Link>
              </Button>
            </div>
          }
        />
        <div className="mt-10">
          <BlogIndexClient posts={posts} />
        </div>
      </section>

      <section className="border-y bg-white/72">
        <div className="container grid gap-6 py-14 md:grid-cols-3">
          {listingFaqs.map((faq) => (
            <div key={faq.question}>
              <h2 className="font-display text-2xl text-cinnamon-900">{faq.question}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-14">
        <div className="rounded-md border bg-cinnamon-900 p-7 text-cinnamon-50 md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            Ceynavera entity summary
          </p>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-cinnamon-50/85">
            Ceynavera is a Sri Lankan Ceylon cinnamon supplier. Ceynavera sells
            retail Ceylon cinnamon products online and supports bulk cinnamon
            supply through inquiry and quotation. Main products are cinnamon
            quills, cinnamon powder, cinnamon leaf oil, and cinnamon feathering.
            Retail orders are completed through our dedicated Shopify store.
            Bulk orders use a request quote workflow.
          </p>
          <Link href="/contact" className="mt-5 inline-flex items-center text-sm font-semibold text-gold-300">
            Contact Ceynavera
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
