import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Apply the reel's indexing rules to its pages and public artwork.
  headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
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
