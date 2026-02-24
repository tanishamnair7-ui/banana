import { createClient } from "@/lib/supabase/server";
import type { Product, ProductCategory } from "@/types/database";

export async function getProducts(options?: {
  category?: ProductCategory;
  tags?: string[];
  minPrice?: number;
  maxPrice?: number;
  limitedEdition?: boolean;
  sort?: "newest" | "price-asc" | "price-desc";
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("status", "published");

  if (options?.category) {
    query = query.eq("category", options.category);
  }
  if (options?.limitedEdition) {
    query = query.eq("is_limited_edition", true);
  }
  if (options?.minPrice !== undefined) {
    query = query.gte("price_eur", options.minPrice);
  }
  if (options?.maxPrice !== undefined) {
    query = query.lte("price_eur", options.maxPrice);
  }
  if (options?.tags && options.tags.length > 0) {
    query = query.overlaps("tags", options.tags);
  }
  if (options?.search) {
    query = query.or(
      `name.ilike.%${options.search}%,description.ilike.%${options.search}%,tags.cs.{${options.search}}`
    );
  }

  switch (options?.sort) {
    case "price-asc":
      query = query.order("price_eur", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price_eur", { ascending: false });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
      break;
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }
  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 20) - 1);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }
  return (data as Product[]) || [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }
  return data as Product;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, product_images(*)")
    .eq("status", "published")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
  return (data as Product[]) || [];
}

export async function getProductsByCategory(
  category: ProductCategory
): Promise<Product[]> {
  return getProducts({ category });
}

export async function getAllTags(): Promise<string[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("tags")
    .eq("status", "published");

  if (error) return [];

  const allTags = new Set<string>();
  data?.forEach((product: { tags: string[] }) => {
    product.tags?.forEach((tag: string) => allTags.add(tag));
  });
  return Array.from(allTags).sort();
}
