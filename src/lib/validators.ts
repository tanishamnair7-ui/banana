import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  country: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(["home-objects", "heirloom-textiles", "fragrance"]),
  subcategory: z.string().nullable().optional(),
  price_eur: z.coerce.number().positive("Price must be positive"),
  compare_at_price_eur: z.coerce.number().positive().nullable().optional(),
  inventory_count: z.coerce.number().int().min(0),
  is_limited_edition: z.boolean().default(false),
  edition_total: z.coerce.number().int().positive().nullable().optional(),
  edition_numbering_text: z.string().nullable().optional(),
  materials: z.string().min(1, "Materials are required"),
  dimensions: z.string().min(1, "Dimensions are required"),
  weight_kg: z.coerce.number().positive(),
  care: z.string().min(1, "Care instructions are required"),
  provenance: z.string().min(1, "Provenance is required"),
  maker_name: z.string().min(1, "Maker name is required"),
  maker_region: z.string().min(1, "Maker region is required"),
  technique: z.string().min(1, "Technique is required"),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const blogPostSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().min(2, "Slug is required"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content_md: z.string().min(10, "Content is required"),
  cover_image_url: z.string().url("Must be a valid URL"),
  status: z.enum(["draft", "published"]).default("draft"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type BlogPostInput = z.infer<typeof blogPostSchema>;
