import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 72, 75, 78, 80, 82],
    deviceSizes: [480, 768, 1080, 1440, 1920, 2400],
  },
};

export default nextConfig;
