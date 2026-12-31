import type { NextConfig } from "next";

const config: NextConfig = {
  images: { formats: ["image/webp"], qualities: [75, 90], minimumCacheTTL: 2678400 },
  turbopack: { root: __dirname },
};
export default config;
