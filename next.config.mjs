/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // fully static HTML — fastest possible on Vercel's CDN
  trailingSlash: true, // keeps the exact WordPress URL format (/manned-guarding/)
  images: { unoptimized: true }, // images are pre-optimised to WebP at import time
  poweredByHeader: false,
};

export default nextConfig;
