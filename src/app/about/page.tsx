import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "AMARA bridges the worlds of Indian master craftsmanship and Scandinavian design sensibility. Learn about our mission to preserve and celebrate ancient craft traditions.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "About" }]} />

      {/* Hero */}
      <section className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-28">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Story
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6">
            Where Ancient
            <br />
            Craft Meets
            <br />
            Modern Living
          </h1>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              AMARA was born from a simple conviction: the world&apos;s most extraordinary
              objects are not made in factories. They are born in the hands of artisans who
              have inherited centuries of knowledge — techniques refined over generations,
              materials chosen with reverence, and forms shaped by cultural memory.
            </p>
            <p>
              Registered in Sweden and rooted in Indian craft heritage, AMARA curates rare,
              handcrafted luxury objects and textiles for discerning homes across the
              European Union. Every piece in our collection tells a story of its maker, its
              material, and its tradition.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
          <Image
            src="https://placehold.co/800x1000/c9b8a8/1a1a1a?text=Our+Story"
            alt="Artisan workshop in India"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Our Mission */}
      <section className="mb-20 lg:mb-28">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            To preserve and celebrate India&apos;s living craft traditions by bringing the
            work of master artisans to a global audience — ensuring fair compensation,
            cultural dignity, and the continuation of techniques that might otherwise be
            lost.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="grid md:grid-cols-3 gap-10 mb-20 lg:mb-28">
        {[
          {
            title: "Direct Sourcing",
            description:
              "We work directly with artisan families and cooperatives in India's most celebrated craft regions — Bidar, Bastar, Kerala, Varanasi, and beyond. No middlemen means fair prices for makers and authenticity for you.",
          },
          {
            title: "Sustainability",
            description:
              "Handcraft is inherently sustainable. Our objects are made with natural materials, traditional techniques, and human energy — not factory lines. They are built to last generations, not seasons.",
          },
          {
            title: "Authenticity",
            description:
              "Every piece ships with a certificate of authenticity, the maker's story, and care documentation. Limited edition pieces are individually numbered. You know exactly what you're acquiring.",
          },
        ].map((value) => (
          <div key={value.title}>
            <h3 className="font-serif text-xl font-medium mb-3">{value.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              {value.description}
            </p>
          </div>
        ))}
      </section>

      {/* Craft Regions */}
      <section className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-28">
        <div className="relative aspect-square rounded-2xl overflow-hidden">
          <Image
            src="https://placehold.co/800x800/d4c5b5/1a1a1a?text=Craft+Regions"
            alt="Map of Indian craft regions"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6">
            Our Craft Regions
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Our network spans the subcontinent&apos;s richest craft traditions. Bidriware
              artisans in Karnataka, Dhokra metal casters in Chhattisgarh, Kansa bell metal
              workers in Kerala, silk weavers in Varanasi, and block printers in Rajasthan.
            </p>
            <p>
              Each region has its own centuries-old techniques, materials, and aesthetics.
              We travel regularly to these communities, building relationships that go
              beyond transactions — understanding the craft, the maker, and the cultural
              context that gives each object its soul.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 lg:py-20">
        <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
          Explore the Collection
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Discover objects that carry the warmth of human hands and the weight of centuries.
        </p>
        <Button variant="luxury" size="lg" asChild>
          <Link href="/shop">Shop Now</Link>
        </Button>
      </section>
    </div>
  );
}
