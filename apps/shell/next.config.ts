import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  transpilePackages: ['@slotboard/contracts', '@slotboard/fixtures', '@slotboard/ui']
}

export default nextConfig
