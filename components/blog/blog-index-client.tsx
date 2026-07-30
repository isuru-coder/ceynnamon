"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { BlogPost } from "@/lib/blog/posts";

export function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts]
  );

  const visiblePosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return posts.filter((post) => {
      const categoryMatch = activeCategory === "All" || post.category === activeCategory;
      const queryMatch =
        !normalizedQuery ||
        [post.title, post.excerpt, post.focusKeyword, post.category]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return categoryMatch && queryMatch;
    });
  }, [activeCategory, posts, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-md border bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              type="button"
              variant={category === activeCategory ? "default" : "secondary"}
              size="sm"
              className="rounded-full"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-9"
            placeholder="Search cinnamon guides"
            aria-label="Search blog articles"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {visiblePosts.map((post) => (
          <article key={post.slug} className="group overflow-hidden rounded-md border bg-white shadow-sm">
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[4/3] bg-cinnamon-50">
                <Image
                  src={post.coverImage}
                  alt={post.coverImageAlt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
            </Link>
            <div className="p-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-gold-300/70 bg-white text-cinnamon-800">
                  {post.category}
                </Badge>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {new Intl.DateTimeFormat("en", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  }).format(new Date(post.publishedAt))}{" "}
                  | {post.readingTime}
                </span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h2 className="mt-4 font-display text-3xl leading-tight text-cinnamon-900 transition group-hover:text-cinnamon-700">
                  {post.title}
                </h2>
              </Link>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-6 inline-flex items-center text-sm font-semibold text-cinnamon-800"
              >
                Read article
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {!visiblePosts.length ? (
        <p className="mt-8 rounded-md border bg-white p-6 text-sm text-muted-foreground">
          No articles match that search yet. Try another product, country, or sourcing term.
        </p>
      ) : null}
    </div>
  );
}
