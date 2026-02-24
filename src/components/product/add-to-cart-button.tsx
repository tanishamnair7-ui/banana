"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { ShoppingBag, Check, Minus, Plus } from "lucide-react";
import type { Product } from "@/types/database";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const isSoldOut = product.inventory_count === 0;
  const maxQty = product.is_limited_edition ? 1 : product.inventory_count;
  const mainImage = product.product_images?.sort((a, b) => a.sort_order - b.sort_order)[0];

  function handleAdd() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        product_id: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        price_eur: product.price_eur,
        image_url: mainImage?.url || "",
        image_alt: mainImage?.alt || product.name,
        inventory_count: product.inventory_count,
        is_limited_edition: product.is_limited_edition,
        edition_numbering_text: product.edition_numbering_text,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      {!product.is_limited_edition && !isSoldOut && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Quantity</span>
          <div className="flex items-center border border-border rounded-xl">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 hover:bg-secondary transition-colors rounded-l-xl"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-4 text-sm font-medium min-w-[2rem] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(Math.min(maxQty, quantity + 1))}
              className="p-2 hover:bg-secondary transition-colors rounded-r-xl"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <Button
        variant="luxury"
        size="xl"
        className="w-full"
        onClick={handleAdd}
        disabled={isSoldOut}
      >
        {isSoldOut ? (
          "Sold Out"
        ) : added ? (
          <>
            <Check className="mr-2 h-4 w-4" />
            Added to Bag
          </>
        ) : (
          <>
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add to Bag
          </>
        )}
      </Button>
    </div>
  );
}
