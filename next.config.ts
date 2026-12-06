import type { NextConfig } from "next";
import { shortLinks } from "./src/data/shortLinks";

const nextConfig: NextConfig = {
  // Short links like minianon.in/resume, minianon.in/chai (see src/data/shortLinks.ts)
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.minianon.in' }], destination: 'https://minianon.in/:path*', permanent: true },
      ...Object.entries(shortLinks).map(([key, destination]) => ({ source: `/${key}`, destination, permanent: false })),
    ];
  },
};

export default nextConfig;