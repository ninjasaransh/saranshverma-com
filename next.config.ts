import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/tenders",
        destination: "http://127.0.0.1:3099/api/tenders",
      },
      {
        source: "/api/stats",
        destination: "http://127.0.0.1:3099/api/stats",
      },
    ];
  },
};

export default nextConfig;
