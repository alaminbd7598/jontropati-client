import type { MetadataRoute } from "next";

/** Lets people add the site to their phone's home screen and open it like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jontropati",
    short_name: "Jontropati",
    description: "Rent equipment by the day, week or month.",
    start_url: "/",
    display: "standalone",
    background_color: "#edf0f2",
    theme_color: "#112a4a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
