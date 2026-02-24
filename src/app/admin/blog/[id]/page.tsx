import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { BlogForm } from "@/components/admin/blog-form";
import type { BlogPost } from "@/types/database";

interface EditBlogPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditBlogPage({ params }: EditBlogPageProps) {
  const { id } = await params;
  const supabase = createAdminClient();

  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !post) {
    notFound();
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-medium mb-6">
        Edit: {(post as BlogPost).title}
      </h1>
      <BlogForm post={post as BlogPost} />
    </div>
  );
}
