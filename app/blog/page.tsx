import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { blogPosts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Ceylon Cinnamon Journal",
  description:
    "Read Ceynnamon articles on Ceylon cinnamon sourcing, quill making, bulk buying, and daily cinnamon rituals."
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Better cinnamon knowledge for thoughtful buyers."
        copy="Practical notes on Ceylon cinnamon, sourcing, grade selection, bulk purchasing, and everyday rituals. Written for customers who care about what is actually in the pack."
        imageSrc="/images/ceylon-cinnamon-powder.jpg"
        imageAlt="Fine Ceylon cinnamon powder for cinnamon education and recipes"
        imagePosition="center"
      />

      <section className="container grid gap-5 py-16 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-md border bg-white shadow-sm">
            <div className="relative aspect-[4/3] bg-cinnamon-50">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                className="object-cover transition duration-700 hover:scale-[1.03]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                {post.category} | {post.date}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-cinnamon-900">
                {post.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
              <Link href="/blog" className="mt-6 inline-flex items-center text-sm font-semibold text-cinnamon-800">
                Read article
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
