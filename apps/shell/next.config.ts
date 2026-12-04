import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  agentRules: false,
  allowedDevOrigins: ['127.0.0.1'],
  transpilePackages: ['@slotboard/contracts', '@slotboard/fixtures', '@slotboard/ui']
}

export default nextConfig
