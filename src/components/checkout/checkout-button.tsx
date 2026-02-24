"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { createCheckoutSession } from "@/lib/actions/checkout";
import { Lock } from "lucide-react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const items = useCartStore((s) => s.items);

  async function handleCheckout() {
    setLoading(true);
    try {
      const result = await createCheckoutSession(items);
      if (result.url) {
        window.location.href = result.url;
      } else if (result.error) {
        alert(result.error);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="luxury"
      size="xl"
      className="w-full"
      onClick={handleCheckout}
      disabled={loading || items.length === 0}
    >
      {loading ? (
        "Processing..."
      ) : (
        <>
          <Lock className="mr-2 h-4 w-4" />
          Proceed to Checkout
        </>
      )}
    </Button>
  );
}
