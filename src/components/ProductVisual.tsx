import { useEffect, useState } from 'react';
import type { Product, ProductColor, ProductGalleryView } from '../types/store';
import { GarmentArtwork } from './GarmentArtwork';

interface ProductVisualProps {
  product: Product;
  color: ProductColor;
  viewMode?: ProductGalleryView['mode'];
  showColorTag?: boolean;
  compact?: boolean;
  className?: string;
}

export function ProductVisual({
  product,
  color,
  viewMode = 'photo',
  showColorTag = false,
  compact = false,
  className = '',
}: ProductVisualProps) {
  const activePhotoSrc =
    product.colorImages?.[color] ?? (color === product.defaultColor ? product.image : undefined);

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [activePhotoSrc]);

  if (viewMode === 'back-svg' || viewMode === 'fabric-svg' || !activePhotoSrc || imgError) {
    const mappedArtwork =
      product.artworkId ??
      (product.gender === 'men' && product.categoryLabel.includes('Bottoms')
        ? 'sand-trouser'
        : product.gender === 'women' && product.categoryLabel.includes('Layering')
          ? 'butter-vest'
          : 'lavender-crew');

    const fallbackViewMode =
      !activePhotoSrc && (viewMode === 'photo' || viewMode === 'zoom') ? viewMode : viewMode;

    return (
      <div className={`h-full w-full ${className}`}>
        <GarmentArtwork
          artworkId={mappedArtwork}
          productName={product.name}
          color={color}
          viewMode={fallbackViewMode}
          compact={compact}
        />
      </div>
    );
  }

  const zoomClass = viewMode === 'zoom' ? 'scale-[1.55] object-[50%_30%]' : 'object-top';

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#F1ECE4] ${className}`}>
      <img
        src={activePhotoSrc}
        alt={`${product.name} in ${color}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ${zoomClass}`}
      />
      {showColorTag && (
        <span className="absolute right-3 bottom-3 rounded bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-[#111111] shadow-sm backdrop-blur-sm">
          {color}
        </span>
      )}
    </div>
  );
}
