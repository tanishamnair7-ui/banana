"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/database";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const mainImage = product.product_images?.sort(
    (a, b) => a.sort_order - b.sort_order
  )[0];
  const isSoldOut = product.inventory_count === 0;

  return (
    <Link
      href={`/shop/${product.category}/${product.slug}`}
      className="group block"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-secondary mb-4">
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={mainImage.alt || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            No image
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.is_limited_edition && (
            <Badge variant="luxury">Limited Edition</Badge>
          )}
          {isSoldOut && (
            <Badge variant="secondary">Sold Out</Badge>
          )}
        </div>

        {/* Compare at price badge */}
        {product.compare_at_price_eur && (
          <div className="absolute top-3 right-3">
            <Badge variant="outline" className="bg-background/90 backdrop-blur-sm">
              Save {formatPrice(product.compare_at_price_eur - product.price_eur)}
            </Badge>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-xs text-muted-foreground tracking-wider uppercase">
          {product.maker_region}
        </p>
        <h3 className="font-serif text-lg font-medium group-hover:text-muted-foreground transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{formatPrice(product.price_eur)}</span>
          {product.compare_at_price_eur && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compare_at_price_eur)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
