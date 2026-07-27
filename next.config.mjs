/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/laser_machine_website",
  assetPrefix: "/laser_machine_website/",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
