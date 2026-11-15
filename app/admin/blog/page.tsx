import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { BlogForm } from "@/components/admin/blog-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Blog Management",
  description: "Create, edit, and publish Ceynavera blog posts."
};

async function getPosts() {
  if (!hasSupabaseAdminEnv()) return [];
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as Tables<"blog_posts">[];
}

export default async function AdminBlogPage() {
  const user = await requireAdmin();
  const posts = await getPosts();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Blog</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Blog management.</h1>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        <div className="grid gap-4">
          {posts.map((post) => (
            <Card key={post.id} className="bg-white">
              <CardContent className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center">
                <div>
                  <h2 className="font-display text-2xl text-cinnamon-900">{post.title}</h2>
                  <p className="text-sm text-muted-foreground">{post.is_published ? "Published" : "Draft"} | {post.category || "Uncategorized"}</p>
                </div>
                <Button asChild variant="outline"><Link href={`/admin/blog/${post.id}`}>Edit</Link></Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <BlogForm />
      </div>
    </AdminShell>
  );
}
