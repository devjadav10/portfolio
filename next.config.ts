import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/impact",
        destination: "/impact/index.html",
      },
      {
        source: "/impact/",
        destination: "/impact/index.html",
      },
    ];
  },
};

export default nextConfig;
