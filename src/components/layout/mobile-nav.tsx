"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect } from "react";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-background shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <span className="font-serif text-xl font-semibold tracking-wider">AMARA</span>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 text-foreground hover:text-muted-foreground transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 py-6 px-6 space-y-1" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block py-3 text-lg tracking-wide text-foreground hover:text-muted-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-border space-y-2">
          <Link
            href="/contact"
            onClick={onClose}
            className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
          <Link
            href="/faq"
            onClick={onClose}
            className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}
