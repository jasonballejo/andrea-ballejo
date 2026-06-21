import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Local images in /public are optimized automatically.
    // To use a remote CDN (e.g. the client's photo host) add it here:
    // remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
