/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['*.tiktokcdn.com', 'tiktokcdn.com'],
  },
}

module.exports = nextConfig
