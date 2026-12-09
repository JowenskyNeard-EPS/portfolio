import Image from 'next/image'

import { IMAGE_BLUR_DATA_URL } from '@/lib/imagePlaceholder'

interface WorkDetailVisualProps {
  src: string
  alt: string
  className: string
}

const isVideoPath = (path: string): boolean =>
  path.endsWith('.mp4') || path.endsWith('.webm')

export const WorkDetailVisual = ({ src, alt, className }: WorkDetailVisualProps) => {
  if (isVideoPath(src)) {
    return (
      <video
        className={className}
        src={src}
        preload="none"
        autoPlay
        muted
        loop
        playsInline
      />
    )
  }

  return (
    <Image
      className={className}
      src={src}
      alt={alt}
      fill
      priority
      placeholder="blur"
      blurDataURL={IMAGE_BLUR_DATA_URL}
      sizes="100vw"
    />
  )
}
