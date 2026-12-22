import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SnapMark",
    short_name: "SnapMark",
    description: "Kod ve metinleri paylaşılabilir görsel kartlara çevirir.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#FF4F00",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
