/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "edyug.com",
        port: "",
        pathname: "/img/**", // Allows images from the /img directory
      },
      {
        protocol: 'https',
        // hostname: "*",
        hostname: 's3.eu-west-2.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/admin/chats',
        destination: '/organization/chats',
      },
    ]
  },
}

export default nextConfig
