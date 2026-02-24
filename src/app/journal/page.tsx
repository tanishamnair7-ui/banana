import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/lib/queries/blog";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories of craft, culture, and the artisans behind AMARA's collection.",
};

export default async function JournalPage() {
  const posts = await getPosts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Journal" }]} />

      <div className="mb-10">
        <h1 className="font-serif text-4xl md:text-5xl font-medium mb-4">
          The AMARA Journal
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          Stories of craft, culture, and the hands behind the objects. Dispatches
          from India&apos;s most celebrated artisan communities.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-serif text-2xl text-muted-foreground">
            Stories coming soon.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            We are working on our first articles.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/journal/${post.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary mb-4">
                {post.cover_image_url ? (
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <div>
                {post.published_at && (
                  <p className="text-xs text-muted-foreground mb-2">
                    {formatDate(post.published_at)}
                  </p>
                )}
                <h2 className="font-serif text-xl font-medium group-hover:text-muted-foreground transition-colors duration-300 mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
