import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { getFeaturedProducts } from "@/lib/queries/products";
import { JsonLd } from "@/components/shared/json-ld";

const categories = [
  {
    name: "Home Objects",
    slug: "home-objects",
    description: "Bidri, Dhokra, Kansa — timeless artistry for considered living",
    image: "https://placehold.co/600x800/d4c5b5/1a1a1a?text=Home+Objects",
  },
  {
    name: "Heirloom Textiles",
    slug: "heirloom-textiles",
    description: "Banarasi silks, Chanderi weaves, Kantha — threads of heritage",
    image: "https://placehold.co/600x800/c9b8a8/1a1a1a?text=Heirloom+Textiles",
  },
  {
    name: "Fragrance",
    slug: "fragrance",
    description: "Sandalwood, attar, and sacred botanicals — scents that linger",
    image: "https://placehold.co/600x800/bfae9e/1a1a1a?text=Fragrance",
  },
];

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AMARA",
          url: process.env.NEXT_PUBLIC_SITE_URL,
          description:
            "Rare, handcrafted Indian luxury objects and textiles, curated in Sweden.",
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] lg:min-h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://placehold.co/1920x1080/d4c5b5/1a1a1a?text=AMARA"
            alt="AMARA luxury handcrafted Indian objects"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Curated in Sweden · Handcrafted in India
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight mb-6">
              Objects of
              <br />
              Eternal Craft
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              Rare, handcrafted luxury from India&apos;s master artisans.
              Each piece carries centuries of tradition, made for a lifetime of beauty.
            </p>
            <div className="flex gap-4">
              <Button variant="luxury" size="lg" asChild>
                <Link href="/shop">Explore the Collection</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <SectionHeading
          title="The Collection"
          subtitle="Three worlds of Indian artisanship, each with its own story and soul."
        />
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <h3 className="font-serif text-2xl text-white mb-2">{cat.name}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Drop */}
      {featuredProducts.length > 0 && (
        <section className="bg-secondary py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Featured"
              subtitle="Our latest curated selection of exceptional pieces."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/shop">View All Products</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Craft & Provenance Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="https://placehold.co/800x1000/c9b8a8/1a1a1a?text=Artisan+at+Work"
              alt="Indian artisan at work"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Craft & Provenance
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-6">
              From the Hands
              <br />
              of Masters
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Every object in our collection is born from a living craft tradition — techniques
                passed through generations of artisans in India&apos;s most celebrated craft clusters.
              </p>
              <p>
                We work directly with master craftspeople in Bidar, Bastar, Kerala, Varanasi, and
                beyond. Each piece arrives with a certificate of authenticity, the maker&apos;s story,
                and the knowledge that your purchase directly sustains these ancient traditions.
              </p>
              <p>
                This is not mass production. It is considered creation, slow and intentional, resulting
                in objects that carry the warmth of human hands and the weight of centuries.
              </p>
            </div>
            <Button variant="luxury" size="lg" className="mt-8" asChild>
              <Link href="/about">Read Our Full Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-secondary py-20 lg:py-28">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="Join AMARA"
            subtitle="Be the first to know about new collections, artisan stories, and exclusive previews. No noise, just beauty."
          />
          <NewsletterForm className="max-w-md mx-auto" />
        </div>
      </section>
    </>
  );
}
