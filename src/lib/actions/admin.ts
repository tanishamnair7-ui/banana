"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { productSchema, blogPostSchema } from "@/lib/validators";
import { revalidatePath } from "next/cache";

// Product CRUD
export async function createProduct(data: unknown) {
  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid product data." };
  }

  const supabase = createAdminClient();
  const { data: product, error } = await supabase
    .from("products")
    .insert(parsed.data)
    .select()
    .single();

  if (error) {
    console.error("Create product error:", error);
    return { error: "Failed to create product." };
  }

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true, product };
}

export async function updateProduct(id: string, data: unknown) {
  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid product data." };
  }

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("products")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    console.error("Update product error:", error);
    return { error: "Failed to update product." };
  }

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    console.error("Delete product error:", error);
    return { error: "Failed to delete product." };
  }

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function toggleProductFeatured(id: string, featured: boolean) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("products")
    .update({ featured })
    .eq("id", id);

  if (error) return { error: "Failed to update product." };

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

export async function toggleProductStatus(id: string, status: "draft" | "published") {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("products")
    .update({ status })
    .eq("id", id);

  if (error) return { error: "Failed to update product." };

  revalidatePath("/shop");
  revalidatePath("/admin/products");
  return { success: true };
}

// Product Images
export async function addProductImage(productId: string, url: string, alt: string, sortOrder: number) {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("product_images")
    .insert({ product_id: productId, url, alt, sort_order: sortOrder });

  if (error) return { error: "Failed to add image." };

  revalidatePath("/admin/products");
  return { success: true };
}

export async function deleteProductImage(imageId: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("product_images").delete().eq("id", imageId);

  if (error) return { error: "Failed to delete image." };

  revalidatePath("/admin/products");
  return { success: true };
}

// Blog CRUD
export async function createBlogPost(data: unknown) {
  const parsed = blogPostSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid blog post data." };
  }

  const supabase = createAdminClient();
  const insertData = {
    ...parsed.data,
    published_at: parsed.data.status === "published" ? new Date().toISOString() : null,
  };
  const { data: post, error } = await supabase
    .from("blog_posts")
    .insert(insertData)
    .select()
    .single();

  if (error) {
    console.error("Create blog post error:", error);
    return { error: "Failed to create blog post." };
  }

  revalidatePath("/journal");
  revalidatePath("/admin/blog");
  return { success: true, post };
}

export async function updateBlogPost(id: string, data: unknown) {
  const parsed = blogPostSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid blog post data." };
  }

  const supabase = createAdminClient();
  const updateData = {
    ...parsed.data,
    published_at: parsed.data.status === "published" ? new Date().toISOString() : null,
  };
  const { error } = await supabase
    .from("blog_posts")
    .update(updateData)
    .eq("id", id);

  if (error) {
    console.error("Update blog post error:", error);
    return { error: "Failed to update blog post." };
  }

  revalidatePath("/journal");
  revalidatePath("/admin/blog");
  return { success: true };
}

export async function deleteBlogPost(id: string) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);

  if (error) return { error: "Failed to delete blog post." };

  revalidatePath("/journal");
  revalidatePath("/admin/blog");
  return { success: true };
}

// Analytics
export async function getAdminStats() {
  const supabase = createAdminClient();

  const [ordersResult, revenueResult, newsletterResult] = await Promise.all([
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("total").eq("status", "paid"),
    supabase.from("newsletter_signups").select("id", { count: "exact", head: true }),
  ]);

  const totalOrders = ordersResult.count || 0;
  const totalRevenue =
    revenueResult.data?.reduce(
      (sum: number, o: { total: number }) => sum + Number(o.total),
      0
    ) || 0;
  const totalSignups = newsletterResult.count || 0;

  return { totalOrders, totalRevenue, totalSignups };
}
