import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatPrice, formatDate } from "@/lib/utils";
import type { Order, OrderItem, ShippingAddress } from "@/types/database";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminOrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const supabase = createAdminClient();

  const { data: order, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("id", id)
    .single();

  if (error || !order) {
    notFound();
  }

  const o = order as Order;
  const items = (order as Order & { order_items: OrderItem[] }).order_items || [];
  const address = o.shipping_address as ShippingAddress;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-medium">Order Details</h1>
        <Badge>{o.status}</Badge>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
        {/* Order info */}
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Order ID</p>
            <p className="font-mono text-xs mt-1">{o.id}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Date</p>
            <p className="mt-1">{formatDate(o.created_at)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Customer</p>
            <p className="mt-1">{o.email}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Stripe Session</p>
            <p className="font-mono text-xs mt-1 truncate">{o.stripe_session_id}</p>
          </div>
        </div>

        <Separator />

        {/* Shipping address */}
        {address && (
          <>
            <div>
              <h3 className="text-sm font-medium mb-2">Shipping Address</h3>
              <div className="text-sm text-muted-foreground">
                <p>{o.shipping_name}</p>
                {address.line1 && <p>{address.line1}</p>}
                {address.line2 && <p>{address.line2}</p>}
                <p>
                  {[address.postal_code, address.city].filter(Boolean).join(" ")}
                </p>
                {address.country && <p>{address.country}</p>}
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Items */}
        <div>
          <h3 className="text-sm font-medium mb-3">Items</h3>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <div>
                  <p className="font-medium">{item.product_name}</p>
                  <p className="text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p>{formatPrice(item.price_eur * item.quantity)}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Totals */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(o.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>{formatPrice(o.shipping_fee)}</span>
          </div>
          {o.taxes > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes</span>
              <span>{formatPrice(o.taxes)}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between font-medium text-base">
            <span>Total</span>
            <span>{formatPrice(o.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
