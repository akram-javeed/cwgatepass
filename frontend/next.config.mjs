/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  
  // Fixed dev indicators - removed deprecated options
  devIndicators: {
    position: 'bottom-right',
  },
  
  // For older Next.js versions, you might need to use webpack config
  webpack: (config, { dev, isServer }) => {
    // Modify webpack config if needed
    if (dev && !isServer) {
      // Allow connections from any IP in development
      config.devServer = {
        ...config.devServer,
        allowedHosts: 'all',
      }
    }
    return config
  },
  
  // Add CORS headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'X-Requested-With, Content-Type, Authorization',
          },
        ],
      },
    ]
  },
}

export default nextConfig