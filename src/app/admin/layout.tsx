import Link from "next/link";
import { LayoutDashboard, Package, FileText, ShoppingCart, LogOut } from "lucide-react";

const adminNavItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-primary-foreground shrink-0 hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link href="/admin" className="font-serif text-xl font-semibold tracking-wider">
            AMARA Admin
          </Link>
        </div>

        <nav className="flex-1 py-4" aria-label="Admin navigation">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-6 py-3 text-sm text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/5 transition-colors"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-2 py-2 text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Mobile admin header */}
        <div className="lg:hidden bg-primary text-primary-foreground p-4 flex items-center justify-between">
          <Link href="/admin" className="font-serif text-lg font-semibold tracking-wider">
            AMARA Admin
          </Link>
          <div className="flex gap-2">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  aria-label={item.label}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
