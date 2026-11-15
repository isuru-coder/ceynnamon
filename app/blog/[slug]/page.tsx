import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, ShoppingBag, Truck } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  type BlogPost,
  getBlogPostBySlug,
  getPublishedBlogPosts,
  getRelatedBlogPosts
} from "@/lib/blog/posts";
import { getStorefrontProducts } from "@/lib/commerce/products";
import { getSiteUrl } from "@/lib/env";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function siteUrl() {
  return getSiteUrl().replace(/\/$/, "");
}

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

function getWordCount(post: BlogPost) {
  const text = [
    post.title,
    post.excerpt,
    post.quickAnswer,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(section.table?.headers ?? []),
      ...(section.table?.rows.flat() ?? [])
    ]),
    ...post.faqs.flatMap((faq) => [faq.question, faq.answer])
  ].join(" ");

  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found"
    };
  }

  const canonical = post.canonicalUrl.startsWith("http")
    ? post.canonicalUrl
    : absoluteUrl(post.canonicalUrl);

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: [
      post.focusKeyword,
      "Ceylon cinnamon",
      "Sri Lankan cinnamon",
      "true Ceylon cinnamon",
      "Ceynavera"
    ],
    alternates: {
      canonical
    },
    openGraph: {
      title: post.ogTitle,
      description: post.ogDescription,
      url: canonical,
      siteName: "Ceynavera",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName],
      images: [
        {
          url: absoluteUrl(post.ogImage),
          alt: post.coverImageAlt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: post.ogTitle,
      description: post.ogDescription,
      images: [absoluteUrl(post.ogImage)]
    }
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedProducts = (await getStorefrontProducts()).filter((product) =>
    post.relatedProductSlugs.includes(product.slug)
  );
  const relatedArticles = getRelatedBlogPosts(post.slug);
  const canonical = post.canonicalUrl.startsWith("http")
    ? post.canonicalUrl
    : absoluteUrl(post.canonicalUrl);
  const wordCount = getWordCount(post);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    headline: post.title,
    description: post.seoDescription,
    image: [absoluteUrl(post.coverImage)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en",
    articleSection: post.category,
    keywords: [
      post.focusKeyword,
      "Ceylon cinnamon",
      "Sri Lankan cinnamon",
      "true Ceylon cinnamon",
      "bulk cinnamon supply"
    ],
    wordCount,
    author: {
      "@type": "Organization",
      name: post.authorName,
      url: siteUrl()
    },
    publisher: {
      "@type": "Organization",
      name: "Ceynavera",
      url: siteUrl(),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/ceynavera-logo.jpeg"),
        width: 863,
        height: 304
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical
    },
    about: [
      { "@type": "Thing", name: "Ceylon cinnamon" },
      { "@type": "Place", name: "Sri Lanka" },
      { "@type": "Thing", name: post.focusKeyword }
    ],
    isPartOf: {
      "@type": "Blog",
      name: "Ceynavera Ceylon Cinnamon Journal",
      url: absoluteUrl("/blog")
    }
  };
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonical,
    name: post.seoTitle,
    url: canonical,
    inLanguage: "en",
    description: post.seoDescription,
    isPartOf: {
      "@type": "WebSite",
      name: "Ceynavera",
      url: siteUrl()
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(post.coverImage),
      caption: post.coverImageAlt
    },
    mainEntity: {
      "@id": `${canonical}#article`
    }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl()
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: absoluteUrl("/blog")
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonical
      }
    ]
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ceynavera",
    url: siteUrl(),
    logo: absoluteUrl("/images/ceynavera-logo.jpeg"),
    description:
      "Ceynavera is a premium Sri Lankan Ceylon cinnamon supplier for retail products and bulk cinnamon inquiries."
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ceynavera",
    url: siteUrl()
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleSchema,
            webPageSchema,
            breadcrumbSchema,
            faqSchema,
            organizationSchema,
            websiteSchema
          ])
        }}
      />

      <article>
        <section className="relative isolate overflow-hidden bg-[#f5ecde]">
          <div className="absolute inset-y-0 right-0 hidden w-[58%] md:block">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              priority
              className="object-cover opacity-[0.85]"
              sizes="58vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#f5ecde_0%,rgba(245,236,222,0.76)_35%,rgba(245,236,222,0.08)_100%)]" />
          </div>
          <div className="container relative z-10 py-10 md:py-16">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-cinnamon-800">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/blog" className="hover:text-cinnamon-800">Blog</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-cinnamon-800">{post.category}</span>
            </nav>
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="border-gold-300/70 bg-white text-cinnamon-800">{post.category}</Badge>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {formatDate(post.publishedAt)} | {post.readingTime}
                </span>
              </div>
              <h1 className="mt-6 font-display text-4xl leading-tight text-cinnamon-900 sm:text-5xl md:text-6xl lg:text-7xl">
                {post.title}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
                {post.excerpt}
              </p>
            </div>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-md border bg-cinnamon-50 shadow-premium md:hidden">
              <Image
                src={post.coverImage}
                alt={post.coverImageAlt}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </div>
        </section>

        <div className="container grid gap-10 py-14 lg:grid-cols-[260px_1fr] lg:py-20">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-md border bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                In this guide
              </p>
              <nav className="mt-4 grid gap-3 text-sm text-muted-foreground">
                <a href="#quick-answer" className="hover:text-cinnamon-800">Quick answer</a>
                {post.sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className="hover:text-cinnamon-800">
                    {section.heading}
                  </a>
                ))}
                <a href="#faq" className="hover:text-cinnamon-800">FAQ</a>
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <section id="quick-answer" className="rounded-md border border-gold-300/60 bg-gold-100 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-cinnamon-700">
                Quick answer
              </p>
              <p className="mt-3 text-lg leading-8 text-cinnamon-900">{post.quickAnswer}</p>
            </section>

            <div className="mt-10 space-y-12">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="font-display text-4xl leading-tight text-cinnamon-900">
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-5 text-base leading-8 text-muted-foreground">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-6 grid gap-3 rounded-md border bg-white p-5 text-sm leading-6 text-cinnamon-800 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.table ? (
                    <div className="mt-6 overflow-x-auto rounded-md border bg-white">
                      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                        <thead className="bg-cinnamon-900 text-cinnamon-50">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-4 py-3 font-semibold">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join("-")} className="border-t">
                              {row.map((cell) => (
                                <td key={cell} className="px-4 py-4 align-top text-muted-foreground">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}
            </div>

            <section className="mt-14 grid gap-5 md:grid-cols-2">
              <div className="rounded-md border bg-white p-7 shadow-sm">
                <ShoppingBag className="h-5 w-5 text-gold-500" />
                <h2 className="mt-4 font-display text-3xl text-cinnamon-900">
                  Shop retail Ceylon cinnamon
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Choose retail Ceylon cinnamon products for home kitchens, tea,
                  coffee, baking, and gifting.
                </p>
                <Button asChild className="mt-6">
                  <Link href="/shop">
                    View shop
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="rounded-md border bg-cinnamon-900 p-7 text-cinnamon-50 shadow-sm">
                <Truck className="h-5 w-5 text-gold-300" />
                <h2 className="mt-4 font-display text-3xl">
                  Request a bulk cinnamon quote
                </h2>
                <p className="mt-3 text-sm leading-6 text-cinnamon-50/80">
                  Share product type, expected quantity, packaging needs,
                  destination, and timeline for wholesale supply discussion.
                </p>
                <Button asChild className="mt-6 bg-gold-300 text-cinnamon-900 hover:bg-gold-100">
                  <Link href="/bulk-supply">
                    Start quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </section>

            <section className="mt-14 rounded-md border bg-white p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                Ceynavera entity summary
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Ceynavera is a Sri Lankan Ceylon cinnamon supplier. Ceynavera
                sells retail Ceylon cinnamon products online and supports bulk
                cinnamon supply through inquiry and quotation. Main products are
                cinnamon quills, cinnamon powder, cinnamon leaf oil, and
                cinnamon feathering. Retail orders are completed through our
                Shopify store. Bulk orders use request quote workflow.
              </p>
            </section>

            <section id="faq" className="mt-14 scroll-mt-28">
              <h2 className="font-display text-4xl text-cinnamon-900">FAQ</h2>
              <div className="mt-6 divide-y rounded-md border bg-white">
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="group p-5">
                    <summary className="cursor-pointer list-none font-semibold text-cinnamon-900">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {relatedProducts.length ? (
              <section className="mt-14">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                      Related products
                    </p>
                    <h2 className="mt-2 font-display text-4xl text-cinnamon-900">
                      Continue from guide to product.
                    </h2>
                  </div>
                  <Link href="/shop" className="hidden text-sm font-semibold text-cinnamon-800 md:inline-flex">
                    All products
                  </Link>
                </div>
                <div className="mt-7 grid gap-5 md:grid-cols-3">
                  {relatedProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </section>
            ) : null}

            <section className="mt-14">
              <Separator />
              <div className="mt-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
                    Related articles
                  </p>
                  <h2 className="mt-2 font-display text-4xl text-cinnamon-900">
                    More Ceylon cinnamon guidance.
                  </h2>
                </div>
                <Link href="/blog" className="hidden text-sm font-semibold text-cinnamon-800 md:inline-flex">
                  Journal
                </Link>
              </div>
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {relatedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group overflow-hidden rounded-md border bg-white shadow-sm"
                  >
                    <div className="relative aspect-[16/9] bg-cinnamon-50">
                      <Image
                        src={article.coverImage}
                        alt={article.coverImageAlt}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.03]"
                        sizes="(min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                        {article.category}
                      </p>
                      <h3 className="mt-3 font-display text-3xl leading-tight text-cinnamon-900">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
