import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "AMARA — Rare Handcrafted Indian Luxury",
    template: "%s | AMARA",
  },
  description:
    "Discover rare, handcrafted Indian luxury objects and textiles. Bidri, Dhokra, Kansa, heirloom silks, and artisan fragrances — curated in Sweden, delivered across the EU.",
  keywords: [
    "luxury Indian crafts",
    "handcrafted objects",
    "heirloom textiles",
    "Bidri",
    "Dhokra",
    "artisan fragrance",
    "luxury home objects",
    "Indian textiles",
    "Sweden luxury",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "AMARA",
    title: "AMARA — Rare Handcrafted Indian Luxury",
    description:
      "Discover rare, handcrafted Indian luxury objects and textiles, curated in Sweden and delivered across the EU.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMARA — Rare Handcrafted Indian Luxury",
    description:
      "Discover rare, handcrafted Indian luxury objects and textiles, curated in Sweden and delivered across the EU.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
