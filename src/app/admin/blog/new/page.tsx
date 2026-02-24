import { BlogForm } from "@/components/admin/blog-form";

export default function AdminNewBlogPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl font-medium mb-6">New Blog Post</h1>
      <BlogForm />
    </div>
  );
}
