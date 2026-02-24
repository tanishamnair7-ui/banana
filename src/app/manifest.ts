import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AMARA — Rare Handcrafted Indian Luxury",
    short_name: "AMARA",
    description:
      "Discover rare, handcrafted Indian luxury objects and textiles, curated in Sweden.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#1a1a1a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
