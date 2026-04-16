'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ImageWithFallbackProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  fill?: boolean
  priority?: boolean
}

export function ImageWithFallback({
  src,
  alt,
  className,
  width,
  height,
  fill = false,
  priority = false
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div className={`bg-gray-200 flex items-center justify-center ${className}`}>
        <span className="text-gray-400 text-sm">Image not available</span>
      </div>
    )
  }

  // For external URLs or when fill is true, use Next.js Image component
  if (src.startsWith('http') || fill) {
    return (
      <Image
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
        fill={fill}
        priority={priority}
        onError={() => setError(true)}
      />
    )
  }

  // For local images, use regular img tag
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  )
}
