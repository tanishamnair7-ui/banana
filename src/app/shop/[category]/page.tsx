import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductsByCategory } from "@/lib/queries/products";
import { ProductGrid } from "@/components/shop/product-grid";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import type { ProductCategory } from "@/types/database";

const categoryMeta: Record<ProductCategory, { title: string; description: string }> = {
  "home-objects": {
    title: "Home Objects",
    description:
      "Bidri, Dhokra, Kansa, and more — timeless handcrafted objects for considered living.",
  },
  "heirloom-textiles": {
    title: "Heirloom Textiles",
    description:
      "Banarasi silks, Chanderi weaves, Kantha, and more — threads of heritage for your home.",
  },
  fragrance: {
    title: "Fragrance",
    description:
      "Sandalwood, attar, and sacred botanicals — artisan scents crafted in the Indian tradition.",
  },
};

const validCategories: ProductCategory[] = ["home-objects", "heirloom-textiles", "fragrance"];

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return validCategories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = categoryMeta[category as ProductCategory];
  if (!meta) return { title: "Shop" };
  return { title: meta.title, description: meta.description };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!validCategories.includes(category as ProductCategory)) {
    notFound();
  }

  const cat = category as ProductCategory;
  const meta = categoryMeta[cat];
  const products = await getProductsByCategory(cat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: meta.title },
        ]}
      />

      <div className="mb-10">
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-4">
          {meta.title}
        </h1>
        <p className="text-muted-foreground max-w-2xl leading-relaxed">
          {meta.description}
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
