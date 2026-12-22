import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kaizen Kids",
    short_name: "Kaizen Kids",
    description: "Adaptive maths for kids, one topic at a time.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff6e8",
    theme_color: "#ff6b6b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
