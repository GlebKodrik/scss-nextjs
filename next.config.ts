import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: '@use "app/styles" as *;',
  },
};

export default nextConfig;
