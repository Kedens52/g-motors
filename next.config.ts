import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "3fb394a7-cdc0-4e09-a75f-727196cc50fd.selcdn.net",
      },
      {
        protocol: "https",
        hostname: "**.selcdn.net",
      },
      {
        protocol: "https",
        hostname: "**.selstorage.ru",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/autopart-product/:id",
        destination: "/parts",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
