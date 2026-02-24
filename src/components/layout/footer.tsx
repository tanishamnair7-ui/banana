import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const shopLinks = [
  { href: "/shop", label: "All Products" },
  { href: "/shop/home-objects", label: "Home Objects" },
  { href: "/shop/heirloom-textiles", label: "Heirloom Textiles" },
  { href: "/shop/fragrance", label: "Fragrance" },
];

const aboutLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/returns", label: "Returns Policy" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="font-serif text-2xl mb-3">Stay in the world of AMARA</h3>
          <p className="text-sm text-primary-foreground/70 mb-6">
            Receive updates on new collections, artisan stories, and exclusive previews.
          </p>
          <NewsletterForm />
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4 text-primary-foreground/60">
              Shop
            </h4>
            <ul className="space-y-2">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4 text-primary-foreground/60">
              About
            </h4>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4 text-primary-foreground/60">
              Legal
            </h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-4 text-primary-foreground/60">
              Shipping
            </h4>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Ships from Stockholm, Sweden.
              <br />
              EU-wide delivery.
              <br />
              No surprise customs fees.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} AMARA. All rights reserved. Registered in Sweden.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Handcrafted in India · Curated in Sweden
          </p>
        </div>
      </div>
    </footer>
  );
}
