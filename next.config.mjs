/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/ui",
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

export default nextConfig
