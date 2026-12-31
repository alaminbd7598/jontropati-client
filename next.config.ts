import type { NextConfig } from "next";

const config: NextConfig = {
  serverExternalPackages: ["mongodb"],
  images: {
    // Owners may paste a direct link from any host, so photos load straight from their source.
    unoptimized: true,
  },
};

export default config;
