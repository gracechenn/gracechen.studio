import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Grace Chen",
    short_name: "Grace Chen",
    description:
      "Original oil paintings and prints by artist Grace Chen — seascapes, gardens, and quiet everyday scenes, plus the Splendid Mail Club.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        // Served by the app/icon.png file convention (422×422).
        src: "/icon.png",
        sizes: "422x422",
        type: "image/png",
      },
    ],
  };
}
