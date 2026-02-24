import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getPostBySlug } from "@/lib/queries/blog";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: post.cover_image_url ? [post.cover_image_url] : [],
      type: "article",
      publishedTime: post.published_at || undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          image: post.cover_image_url,
          datePublished: post.published_at,
          publisher: {
            "@type": "Organization",
            name: "AMARA",
            url: siteUrl,
          },
        }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Journal", href: "/journal" },
            { label: post.title },
          ]}
        />

        {/* Header */}
        <header className="mb-10">
          {post.published_at && (
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
              {formatDate(post.published_at)}
            </p>
          )}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Cover image */}
        {post.cover_image_url && (
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10">
            <Image
              src={post.cover_image_url}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-neutral max-w-none prose-headings:font-serif prose-headings:font-medium prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:underline prose-a:text-foreground hover:prose-a:text-muted-foreground prose-img:rounded-xl">
          <ReactMarkdown>{post.content_md}</ReactMarkdown>
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-border">
          <Link
            href="/journal"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Back to Journal
          </Link>
        </div>
      </article>
    </>
  );
}
