"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    if (sessionId) {
      clearCart();
    }
  }, [sessionId, clearCart]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
      <CheckCircle className="h-16 w-16 mx-auto text-accent mb-6" />

      <h1 className="font-serif text-3xl md:text-4xl font-medium mb-4">
        Thank You for Your Order
      </h1>
      <p className="text-muted-foreground leading-relaxed mb-2">
        Your order has been confirmed and is being prepared with care.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        You will receive an order confirmation and tracking information by email shortly.
      </p>

      {sessionId && (
        <p className="text-xs text-muted-foreground mb-8">
          Reference: {sessionId}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="luxury" size="lg" asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </div>
  );
}
