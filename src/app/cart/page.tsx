"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/stores/cart-store";
import { useCartCount, useCartTotal } from "@/stores/cart-store";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Separator } from "@/components/ui/separator";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { CheckoutButton } from "@/components/checkout/checkout-button";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cartCount = useCartCount();
  const cartTotal = useCartTotal();
  const FREE_SHIPPING_THRESHOLD = 150;
  const shippingFee = cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const orderTotal = cartTotal + shippingFee;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <Breadcrumbs items={[{ label: "Cart" }]} />
        <div className="text-center py-20">
          <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h1 className="font-serif text-3xl font-medium mb-2">
            Your bag is empty
          </h1>
          <p className="text-muted-foreground mb-8">
            Discover our curated collection of rare, handcrafted luxury.
          </p>
          <Button variant="luxury" size="lg" asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <Breadcrumbs items={[{ label: "Cart" }]} />

      <h1 className="font-serif text-3xl md:text-4xl font-medium mb-8">
        Your Bag ({cartCount})
      </h1>

      <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-0 divide-y divide-border">
          {items.map((item) => (
            <div key={item.product_id} className="flex gap-4 py-6 first:pt-0">
              <Link
                href={`/shop/${item.category}/${item.slug}`}
                className="relative w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden bg-secondary shrink-0"
              >
                {item.image_url ? (
                  <Image
                    src={item.image_url}
                    alt={item.image_alt}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
                    No image
                  </div>
                )}
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  href={`/shop/${item.category}/${item.slug}`}
                  className="font-serif text-base font-medium hover:text-muted-foreground transition-colors"
                >
                  {item.name}
                </Link>
                {item.is_limited_edition && item.edition_numbering_text && (
                  <p className="text-xs text-accent mt-0.5">
                    Limited Edition &middot; {item.edition_numbering_text}
                  </p>
                )}
                <p className="text-sm font-medium mt-2">
                  {formatPrice(item.price_eur)}
                </p>

                <div className="flex items-center justify-between mt-4">
                  {item.is_limited_edition ? (
                    <span className="text-xs text-muted-foreground">Qty: 1</span>
                  ) : (
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product_id, item.quantity - 1)
                        }
                        className="p-1.5 hover:bg-secondary transition-colors rounded-l-lg"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-medium min-w-[1.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product_id, item.quantity + 1)
                        }
                        className="p-1.5 hover:bg-secondary transition-colors rounded-r-lg"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removeItem(item.product_id)}
                    className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary rounded-2xl p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-xl font-medium mb-4">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="text-accent">Complimentary</span>
                  ) : (
                    formatPrice(shippingFee)
                  )}
                </span>
              </div>
              {cartTotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-muted-foreground">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - cartTotal)} more for
                  free shipping.
                </p>
              )}
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between font-medium text-base mb-6">
              <span>Total</span>
              <span>{formatPrice(orderTotal)}</span>
            </div>

            <CheckoutButton />

            <p className="text-xs text-muted-foreground text-center mt-4">
              Taxes calculated at checkout. 14-day returns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
