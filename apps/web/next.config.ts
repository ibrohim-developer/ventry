import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "1337", pathname: "/**" },
      { protocol: "https", hostname: "**.ventry.uz", pathname: "/**" },
    ],
  },
  experimental: {
    typedRoutes: false,
  },
};

export default withNextIntl(config);
