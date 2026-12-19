import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Screens and icons move from a project card to its page.
    viewTransition: true,
    // English and Arabic each have their own root layout, so the 404 page needs its own document.
    globalNotFound: true,
  },
};

export default nextConfig;
