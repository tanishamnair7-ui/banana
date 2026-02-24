import { getAdminStats } from "@/lib/actions/admin";
import { formatPrice } from "@/lib/utils";
import { DollarSign, ShoppingCart, Mail, Package } from "lucide-react";

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  const cards = [
    {
      label: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
      icon: DollarSign,
    },
    {
      label: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
    },
    {
      label: "Newsletter Signups",
      value: stats.totalSignups.toString(),
      icon: Mail,
    },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-medium mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <Icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-2xl font-semibold">{card.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
