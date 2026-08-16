import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KeiWay",
    short_name: "KeiWay",
    description: "State-aware kei truck import planning.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ee",
    theme_color: "#173d32",
  };
}
