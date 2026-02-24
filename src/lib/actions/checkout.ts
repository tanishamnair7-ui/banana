"use server";

import Stripe from "stripe";
import type { CartItem } from "@/types/cart";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-01-28.clover",
});

export async function createCheckoutSession(items: CartItem[]) {
  if (!items.length) {
    return { error: "Cart is empty" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      currency: "eur",
      shipping_address_collection: {
        allowed_countries: [
          "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR",
          "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
          "PL", "PT", "RO", "SK", "SI", "ES", "SE",
        ],
      },
      line_items: items.map((item) => ({
        price_data: {
          currency: "eur",
          product_data: {
            name: item.name,
            images: [item.image_url],
            metadata: {
              product_id: item.product_id,
            },
          },
          unit_amount: Math.round(item.price_eur * 100),
        },
        quantity: item.quantity,
      })),
      metadata: {
        items: JSON.stringify(
          items.map((i) => ({
            product_id: i.product_id,
            name: i.name,
            price_eur: i.price_eur,
            quantity: i.quantity,
          }))
        ),
      },
      success_url: `${siteUrl}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,
    });

    return { url: session.url };
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return { error: "Failed to create checkout session. Please try again." };
  }
}
