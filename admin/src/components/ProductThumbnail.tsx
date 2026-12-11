import { useState } from 'react';
import type { Product } from '../types/store';

interface ProductThumbnailProps {
  product: Pick<Product, 'name' | 'images' | 'colour' | 'fallbackStyle'>;
  size?: 'sm' | 'md' | 'lg';
}

export function ProductThumbnail({
  product,
  size = 'md',
}: ProductThumbnailProps) {
  const [imgError, setImgError] = useState(false);
  const primaryImage = product.images.find((img) => Boolean(img)) ?? null;

  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 rounded-md'
      : size === 'lg'
        ? 'w-14 h-14 rounded-lg'
        : 'w-11 h-11 rounded-lg';

  if (primaryImage && !imgError) {
    return (
      <div
        className={`${sizeClass} shrink-0 overflow-hidden bg-zinc-100 border border-zinc-200`}
      >
        <img
          src={primaryImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Bespoke studio garment SVG illustration when no photo is uploaded
  const isOxford =
    product.fallbackStyle === 'oxford-blue' || product.colour === 'Blue';
  const isKnit =
    product.fallbackStyle === 'knit-black' || product.colour === 'Black';

  const bgTone = isOxford
    ? 'bg-sky-50 border-sky-200 text-sky-900'
    : product.colour === 'Beige'
      ? 'bg-stone-100 border-stone-200 text-stone-800'
      : product.colour === 'White'
        ? 'bg-zinc-50 border-zinc-200 text-zinc-700'
        : 'bg-zinc-100 border-zinc-200 text-zinc-800';

  const fillMain = isOxford
    ? '#93C5FD'
    : isKnit
      ? '#18181B'
      : product.colour === 'Beige'
        ? '#D6D3CD'
        : '#E4E4E7';
  const strokeMain = isOxford
    ? '#1D4ED8'
    : isKnit
      ? '#09090B'
      : '#52525B';

  return (
    <div
      className={`${sizeClass} shrink-0 border flex items-center justify-center ${bgTone}`}
      aria-label={`${product.name} preview`}
    >
      <svg
        viewBox="0 0 40 40"
        className="w-7 h-7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {isOxford ? (
          <path
            d="M14 7L20 10L26 7L32 10L35 19L30 21L28 15V33H12V15L10 21L5 19L8 10L14 7Z"
            fill={fillMain}
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M15 8C16.5 10.5 23.5 10.5 25 8L31 10.5L35 18L29.5 20L27.5 15.5V32.5H12.5V15.5L10.5 20L5 18L9 10.5L15 8Z"
            fill={fillMain}
            stroke={strokeMain}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )}
        <path
          d="M20 10V18"
          stroke={isKnit ? '#A1A1AA' : strokeMain}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
