import legacyRoutes from "./legacy-routes.json";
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
          return Object.entries(legacyRoutes).map(([from, to]) => ({
            source: "/" + from,
            destination: "/" + to,
            permanent: false,
          }));
        },
      }),
};
export default config;
