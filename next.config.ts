import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  basePath: "/my-hompage",
  images: { unoptimized: true },
};

export default nextConfig;
