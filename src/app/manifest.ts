import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TaxCheck PK",
    short_name: "TaxCheck",
    description: "Pakistani tax reality checker: your real take-home, the 75% salary trap, and what Non-Filers lose.",
    start_url: "/",
    display: "standalone",
    background_color: "#f1f5f2",
    theme_color: "#04472b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
