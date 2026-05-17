import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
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

export default nextConfig
