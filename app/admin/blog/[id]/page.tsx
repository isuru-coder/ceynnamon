import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { BlogForm } from "@/components/admin/blog-form";
import { Button } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Edit Blog Post",
  description: "Edit and publish a Ceynnamon blog post."
};

type PageProps = { params: Promise<{ id: string }> };

async function getPost(id: string) {
  if (!hasSupabaseAdminEnv()) return null;
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id).single();
  if (error) return null;
  return data as Tables<"blog_posts">;
}

export default async function EditBlogPage({ params }: PageProps) {
  const user = await requireAdmin();
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <AdminShell userEmail={user.email}>
      <Button asChild variant="ghost" className="mb-6 px-0"><Link href="/admin/blog">Back to blog</Link></Button>
      <BlogForm post={post} />
    </AdminShell>
  );
}
