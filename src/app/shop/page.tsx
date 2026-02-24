import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts, getAllTags } from "@/lib/queries/products";
import { ProductGrid } from "@/components/shop/product-grid";
import { FiltersSidebar } from "@/components/shop/filters-sidebar";
import { SearchBar } from "@/components/shop/search-bar";
import { SortSelect } from "@/components/shop/sort-select";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Skeleton } from "@/components/ui/skeleton";
import type { ProductCategory } from "@/types/database";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Explore our curated collection of rare, handcrafted Indian luxury objects, heirloom textiles, and artisan fragrances.",
};

interface ShopPageProps {
  searchParams: Promise<{
    category?: ProductCategory;
    minPrice?: string;
    maxPrice?: string;
    limited?: string;
    tag?: string | string[];
    sort?: "newest" | "price-asc" | "price-desc";
    search?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const tags = params.tag
    ? Array.isArray(params.tag)
      ? params.tag
      : [params.tag]
    : undefined;

  const [products, allTags] = await Promise.all([
    getProducts({
      category: params.category,
      minPrice: params.minPrice ? Number(params.minPrice) : undefined,
      maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
      limitedEdition: params.limited === "true" ? true : undefined,
      tags,
      sort: params.sort,
      search: params.search,
    }),
    getAllTags(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Shop" }]} />

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar */}
        <div className="w-full lg:w-64 shrink-0">
          <Suspense fallback={<Skeleton className="h-96 w-full" />}>
            <FiltersSidebar tags={allTags} />
          </Suspense>
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-serif text-3xl md:text-4xl font-medium">
                The Collection
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {products.length} {products.length === 1 ? "piece" : "pieces"}
              </p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Suspense fallback={<Skeleton className="h-10 w-40" />}>
                <SearchBar />
              </Suspense>
              <Suspense fallback={<Skeleton className="h-10 w-32" />}>
                <SortSelect />
              </Suspense>
            </div>
          </div>

          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
