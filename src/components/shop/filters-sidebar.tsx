"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { ProductCategory } from "@/types/database";

const categories: { value: ProductCategory; label: string }[] = [
  { value: "home-objects", label: "Home Objects" },
  { value: "heirloom-textiles", label: "Heirloom Textiles" },
  { value: "fragrance", label: "Fragrance" },
];

const priceRanges = [
  { label: "Under €100", min: 0, max: 100 },
  { label: "€100 – €250", min: 100, max: 250 },
  { label: "€250 – €500", min: 250, max: 500 },
  { label: "€500+", min: 500, max: undefined },
];

export function FiltersSidebar({ tags }: { tags: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "";
  const activeMinPrice = searchParams.get("minPrice") || "";
  const activeMaxPrice = searchParams.get("maxPrice") || "";
  const activeLimited = searchParams.get("limited") === "true";
  const activeTags = searchParams.getAll("tag");

  function updateParams(updates: Record<string, string | string[] | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, val]) => {
      params.delete(key);
      if (val !== undefined && val !== "") {
        if (Array.isArray(val)) {
          val.forEach((v) => params.append(key, v));
        } else {
          params.set(key, val);
        }
      }
    });
    router.push(`/shop?${params.toString()}`);
  }

  function clearAll() {
    router.push("/shop");
  }

  const hasFilters = activeCategory || activeMinPrice || activeMaxPrice || activeLimited || activeTags.length > 0;

  return (
    <aside className="space-y-6" aria-label="Product filters">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-wider uppercase">Filters</h3>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
          >
            Clear all
          </button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div>
        <h4 className="text-sm font-medium mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() =>
                updateParams({
                  category: activeCategory === cat.value ? undefined : cat.value,
                })
              }
              className={`block text-sm transition-colors ${
                activeCategory === cat.value
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-medium mb-3">Price</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => {
            const isActive =
              activeMinPrice === String(range.min) &&
              (range.max ? activeMaxPrice === String(range.max) : !activeMaxPrice);
            return (
              <button
                key={range.label}
                onClick={() =>
                  updateParams({
                    minPrice: isActive ? undefined : String(range.min),
                    maxPrice: isActive ? undefined : range.max ? String(range.max) : undefined,
                  })
                }
                className={`block text-sm transition-colors ${
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Limited Edition */}
      <div>
        <button
          onClick={() =>
            updateParams({ limited: activeLimited ? undefined : "true" })
          }
          className={`text-sm transition-colors ${
            activeLimited
              ? "text-foreground font-medium"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          ✦ Limited Editions Only
        </button>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <>
          <Separator />
          <div>
            <h4 className="text-sm font-medium mb-3">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const isActive = activeTags.includes(tag);
                return (
                  <Button
                    key={tag}
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      const newTags = isActive
                        ? activeTags.filter((t) => t !== tag)
                        : [...activeTags, tag];
                      updateParams({ tag: newTags.length ? newTags : undefined });
                    }}
                    className="text-xs"
                  >
                    {tag}
                  </Button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
