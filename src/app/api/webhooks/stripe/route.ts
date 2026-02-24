import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-01-28.clover",
});

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      const supabase = createAdminClient();

      const itemsJson = session.metadata?.items;
      const cartItems = itemsJson ? JSON.parse(itemsJson) : [];

      const subtotal = (session.amount_total || 0) / 100;
      const shipping = session.shipping_cost
        ? session.shipping_cost.amount_total / 100
        : 0;

      // Access shipping details from collected_information (Stripe 2026+ API)
      const sessionData = session as unknown as Record<string, unknown>;
      const collectedInfo = sessionData.collected_information as Record<string, unknown> | undefined;
      const shippingDetails = collectedInfo?.shipping_details as { name?: string; address?: Record<string, string> } | undefined;
      const shippingAddress = shippingDetails?.address
        ? {
            line1: shippingDetails.address.line1 || "",
            line2: shippingDetails.address.line2 || "",
            city: shippingDetails.address.city || "",
            state: shippingDetails.address.state || "",
            postal_code: shippingDetails.address.postal_code || "",
            country: shippingDetails.address.country || "",
          }
        : {};

      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          stripe_session_id: session.id,
          email: session.customer_details?.email || "",
          shipping_name: shippingDetails?.name || session.customer_details?.name || "",
          shipping_address: shippingAddress,
          subtotal: subtotal - shipping,
          shipping_fee: shipping,
          taxes: 0,
          total: subtotal,
          currency: session.currency || "eur",
          status: "paid",
        })
        .select()
        .single();

      if (orderError) {
        console.error("Error creating order:", orderError);
        return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
      }

      if (cartItems.length > 0 && order) {
        const orderItems = cartItems.map(
          (item: { product_id: string; name: string; price_eur: number; quantity: number }) => ({
            order_id: order.id,
            product_id: item.product_id,
            product_name: item.name,
            price_eur: item.price_eur,
            quantity: item.quantity,
          })
        );

        await supabase.from("order_items").insert(orderItems);

        for (const item of cartItems) {
          await supabase.rpc("decrement_inventory", {
            p_product_id: item.product_id,
            p_quantity: item.quantity,
          });
        }
      }
    } catch (err) {
      console.error("Error processing webhook:", err);
      return NextResponse.json({ error: "Processing failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
