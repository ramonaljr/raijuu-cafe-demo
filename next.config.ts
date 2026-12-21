import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/cafe-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/cafe-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
