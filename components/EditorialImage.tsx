'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import { cn, getToneFilterClass } from '@/lib/utils';
import type { ImageTone } from '@/lib/types';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  tone?: ImageTone;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  objectPosition = 'center center',
  tone,
  priority = false,
  fallbackTitle,
}: EditorialImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(priority);
  const [failed, setFailed] = useState(false);

  // Immediately mark already-cached browser images as loaded without shimmer flicker
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      queueMicrotask(() => setLoaded(true));
    }
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-[#EAE4DA] text-[#5F5A53] px-6 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Camera className="h-6 w-6 text-[#B89A69] mb-2" strokeWidth={1.5} />
        <p className="font-editorial text-lg text-[#191919]">{fallbackTitle || 'LUMORA Archive'}</p>
        <p className="text-xs text-[#5F5A53] mt-1">Sample visual plate</p>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#EAE4DA]', className)}>
      {/* Subtle skeleton shimmer only while image is actively loading */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="lumora-skeleton absolute inset-0 pointer-events-none"
        />
      )}

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        style={{ objectPosition }}
        className={cn(
          'h-full w-full object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          loaded ? 'opacity-100' : 'opacity-0',
          getToneFilterClass(tone),
          imgClassName
        )}
      />
    </div>
  );
}
