import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/queries/products";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { ProductCard } from "@/components/shared/product-card";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { ProductImageGallery } from "@/components/product/product-image-gallery";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { formatPrice } from "@/lib/utils";
import type { ProductCategory } from "@/types/database";

const categoryLabels: Record<ProductCategory, string> = {
  "home-objects": "Home Objects",
  "heirloom-textiles": "Heirloom Textiles",
  fragrance: "Fragrance",
};

interface ProductPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const mainImage = product.product_images?.sort((a, b) => a.sort_order - b.sort_order)[0];
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: mainImage ? [mainImage.url] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category, slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || product.category !== category) {
    notFound();
  }

  const images = (product.product_images || []).sort((a, b) => a.sort_order - b.sort_order);
  const catLabel = categoryLabels[product.category];
  const isSoldOut = product.inventory_count === 0;

  const relatedProducts = await getProducts({
    category: product.category,
    limit: 4,
  });
  const related = relatedProducts.filter((p) => p.id !== product.id).slice(0, 4);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: images[0]?.url,
          brand: { "@type": "Brand", name: "AMARA" },
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: product.price_eur,
            availability: isSoldOut
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
            url: `${siteUrl}/shop/${product.category}/${product.slug}`,
          },
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: catLabel, href: `/shop/${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Image gallery */}
          <div className="lg:col-span-3">
            <ProductImageGallery images={images} productName={product.name} />
          </div>

          {/* Product info */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
                {product.maker_region} · {product.technique}
              </p>

              <h1 className="font-serif text-3xl md:text-4xl font-medium mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl font-medium">
                  {formatPrice(product.price_eur)}
                </span>
                {product.compare_at_price_eur && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.compare_at_price_eur)}
                  </span>
                )}
              </div>

              {/* Badges */}
              <div className="flex gap-2 mb-6">
                {product.is_limited_edition && (
                  <Badge variant="luxury">
                    Limited Edition
                    {product.edition_numbering_text
                      ? ` · ${product.edition_numbering_text}`
                      : product.edition_total
                        ? ` · ${product.edition_total} pieces`
                        : ""}
                  </Badge>
                )}
                {isSoldOut && <Badge variant="secondary">Sold Out</Badge>}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              <AddToCartButton product={product} />

              {/* Details accordion */}
              <div className="mt-10">
                <Accordion>
                  <AccordionItem value="provenance">
                    <AccordionTrigger>Object Biography</AccordionTrigger>
                    <AccordionContent>
                      <p className="leading-relaxed">{product.provenance}</p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="maker">
                    <AccordionTrigger>The Maker</AccordionTrigger>
                    <AccordionContent>
                      <p className="font-medium text-foreground mb-1">
                        {product.maker_name}
                      </p>
                      <p className="leading-relaxed">
                        {product.maker_region} · {product.technique}
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="materials">
                    <AccordionTrigger>Materials & Dimensions</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        <p>
                          <span className="font-medium text-foreground">Materials:</span>{" "}
                          {product.materials}
                        </p>
                        <p>
                          <span className="font-medium text-foreground">Dimensions:</span>{" "}
                          {product.dimensions}
                        </p>
                        <p>
                          <span className="font-medium text-foreground">Weight:</span>{" "}
                          {product.weight_kg} kg
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="care">
                    <AccordionTrigger>Care Instructions</AccordionTrigger>
                    <AccordionContent>
                      <p className="leading-relaxed">{product.care}</p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="shipping">
                    <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2">
                        <p>
                          Complimentary EU shipping on orders over &euro;150. Standard
                          delivery 5-10 business days from Stockholm, Sweden.
                        </p>
                        <p>
                          14-day returns in accordance with EU consumer rights.{" "}
                          <Link href="/returns" className="underline hover:text-foreground">
                            Read our full returns policy
                          </Link>
                          .
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="authenticity">
                    <AccordionTrigger>Authenticity</AccordionTrigger>
                    <AccordionContent>
                      <p className="leading-relaxed">
                        Every AMARA piece ships with a certificate of authenticity, the
                        maker&apos;s story card, and care documentation. Limited edition
                        pieces include individual numbering.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20 lg:mt-28">
            <h2 className="font-serif text-2xl md:text-3xl font-medium mb-8">
              You May Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
