import type { NextConfig } from "next";
import { basePath } from "./lib/basePath";

const config: NextConfig = {
  devIndicators: false,
  basePath,
  images: { unoptimized: true },
  ...(process.env.NODE_ENV === "production"
    ? { output: "export", trailingSlash: true }
    : {
        async redirects() {
          return [
            { source: "/a", destination: "/globo", permanent: false },
            { source: "/c", destination: "/cubo", permanent: false },
          ];
        },
      }),
};
export default config;
