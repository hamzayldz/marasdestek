import type { NextConfig } from "next";

const isGitHubPages = process.env.NEXT_PUBLIC_BASE_PATH === "/marasdestek";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: isGitHubPages ? "export" : undefined,
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    unoptimized: isGitHubPages,
  },
};

export default nextConfig;
