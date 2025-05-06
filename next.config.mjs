/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  images: {
    remotePatterns: [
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
