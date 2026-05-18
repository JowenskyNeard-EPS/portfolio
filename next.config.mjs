import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
  openAnalyzer: false,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['framer-motion', 'gsap', 'd3-force'],
  },
  webpack: (config) => {
    config.module.rules.unshift({
      test: /\.(glsl|vert|frag)$/i,
      type: 'asset/source',
    })

    return config
  },
}

export default withBundleAnalyzer(nextConfig)
