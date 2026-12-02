import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Project images are served from the existing WordPress media library.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ksrgreens.in",
        pathname: "/wp-content/uploads/**",
        search: "",
      },
    ],
    qualities: [70, 80],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
