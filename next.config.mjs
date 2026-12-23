/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/webp"],
    qualities: [75, 80, 90, 95, 100],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
  poweredByHeader: false,
};

export default nextConfig;
