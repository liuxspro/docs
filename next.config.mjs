import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    // 允许的外部图像域名
    remotePatterns: [
      new URL("https://image.liuxs.pro/**"),
      new URL("https://img.shields.io/**"),
    ],
  },
};

export default withMDX(config);
