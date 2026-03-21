import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@mlb-stats/mlb-api", "@mlb-stats/types"],
};

export default nextConfig;
