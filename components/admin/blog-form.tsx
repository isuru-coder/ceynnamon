import { createBlogPostAction, updateBlogPostAction } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckboxField, Field, TextArea, TextInput } from "@/components/admin/admin-fields";
import type { Tables } from "@/lib/supabase/database.types";

export function BlogForm({ post }: { post?: Tables<"blog_posts"> }) {
  const action = post ? updateBlogPostAction.bind(null, post.id) : createBlogPostAction;

  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <h2 className="font-display text-3xl text-cinnamon-900">{post ? "Edit post" : "Create post"}</h2>
        <form action={action} className="mt-6 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Title"><TextInput name="title" defaultValue={post?.title} required /></Field>
            <Field label="Slug"><TextInput name="slug" defaultValue={post?.slug} required /></Field>
          </div>
          <Field label="Excerpt"><TextArea name="excerpt" defaultValue={post?.excerpt} rows={3} /></Field>
          <Field label="Content"><TextArea name="content" defaultValue={post?.content} rows={10} /></Field>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Author"><TextInput name="author_name" defaultValue={post?.author_name ?? "Ceynnamon Team"} /></Field>
            <Field label="Category"><TextInput name="category" defaultValue={post?.category} /></Field>
            <Field label="Cover image path"><TextInput name="cover_image_path" defaultValue={post?.cover_image_path} /></Field>
          </div>
          <CheckboxField name="is_published" label="Published" defaultChecked={post?.is_published} />
          <Button className="w-fit">{post ? "Save post" : "Create post"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
