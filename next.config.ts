import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Security headers applied across all routes.
  headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    }];
  },
  redirects() {
    return [{ source: "/portfolio", destination: "/", permanent: true }];
  },
};

export default config;
