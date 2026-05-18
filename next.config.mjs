import path from 'node:path'
import { fileURLToPath } from 'node:url'

import bundleAnalyzer from '@next/bundle-analyzer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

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
    const shaderPath = path.resolve(__dirname, 'src/shaders')

    config.module.rules.unshift({
      test: /\.(glsl|vert|frag)$/i,
      include: shaderPath,
      type: 'asset/source',
    })

    config.module.rules.unshift({
      test: /\.glsl$/i,
      include: shaderPath,
      resourceQuery: /raw/,
      type: 'asset/source',
    })

    return config
  },
}

export default withBundleAnalyzer(nextConfig)
