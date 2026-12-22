import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /[\\/]threeui[\\/]lib-dist[\\/]shaders[\\/]gallery[\\/]Gallery\.js$/,
      enforce: "pre",
      use: [fileURLToPath(new URL("./threeui-inline-assets-loader.cjs", import.meta.url))],
    });
    return config;
  },
};

export default nextConfig;
