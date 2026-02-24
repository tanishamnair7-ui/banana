export type ProductCategory = "home-objects" | "heirloom-textiles" | "fragrance";
export type ProductStatus = "draft" | "published";
export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";
export type BlogStatus = "draft" | "published";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: ProductCategory;
  subcategory: string | null;
  price_eur: number;
  compare_at_price_eur: number | null;
  currency: string;
  inventory_count: number;
  is_limited_edition: boolean;
  edition_total: number | null;
  edition_numbering_text: string | null;
  materials: string;
  dimensions: string;
  weight_kg: number;
  care: string;
  provenance: string;
  maker_name: string;
  maker_region: string;
  technique: string;
  tags: string[];
  featured: boolean;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
  product_images?: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt: string;
  sort_order: number;
}

export interface Order {
  id: string;
  stripe_session_id: string;
  email: string;
  shipping_name: string;
  shipping_address: ShippingAddress;
  subtotal: number;
  shipping_fee: number;
  taxes: number;
  total: number;
  currency: string;
  status: OrderStatus;
  created_at: string;
  order_items?: OrderItem[];
}

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  price_eur: number;
  quantity: number;
}

export interface NewsletterSignup {
  id: string;
  email: string;
  country: string | null;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content_md: string;
  cover_image_url: string;
  published_at: string | null;
  status: BlogStatus;
  created_at: string;
  updated_at: string;
}
