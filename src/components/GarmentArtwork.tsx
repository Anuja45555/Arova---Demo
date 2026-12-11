import type { GarmentArtworkId, ProductColor } from '../types/store';

interface GarmentArtworkProps {
  artworkId: GarmentArtworkId;
  productName: string;
  color?: ProductColor;
  viewMode?: 'photo' | 'zoom' | 'back-svg' | 'fabric-svg';
  compact?: boolean;
}

const COLOR_PALETTES: Record<
  ProductColor,
  { main: string; shade: string; stroke: string; bgFrom: string; bgTo: string; ink: string }
> = {
  Black: {
    main: '#27272A',
    shade: '#18181B',
    stroke: '#09090B',
    bgFrom: '#EAE8E4',
    bgTo: '#DCD8D0',
    ink: '#E4E4E7',
  },
  White: {
    main: '#FAF8F5',
    shade: '#ECE8E0',
    stroke: '#BDB5A8',
    bgFrom: '#F5F2EC',
    bgTo: '#EAE4DA',
    ink: '#3F3C37',
  },
  Beige: {
    main: '#DFD2BE',
    shade: '#CBBAA0',
    stroke: '#9B8A70',
    bgFrom: '#F5F1EA',
    bgTo: '#E6DDD0',
    ink: '#4B4236',
  },
  Blue: {
    main: '#345E87',
    shade: '#264869',
    stroke: '#1B354F',
    bgFrom: '#EAF0F6',
    bgTo: '#D7E3EE',
    ink: '#E6EFF8',
  },
};

export function GarmentArtwork({
  artworkId,
  productName,
  color = 'Beige',
  viewMode = 'photo',
  compact = false,
}: GarmentArtworkProps) {
  const palette = COLOR_PALETTES[color];

  if (viewMode === 'fabric-svg') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4"
        style={{ background: `linear-gradient(135deg, ${palette.main}, ${palette.shade})` }}
        role="img"
        aria-label={`${productName} 220 GSM cotton weave macro in ${color}`}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full opacity-45">
          <defs>
            <pattern id={`weave-${artworkId}-${color}-${compact ? 'sm' : 'lg'}`} width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M 0 6 L 12 6 M 6 0 L 6 12" stroke={palette.stroke} strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#weave-${artworkId}-${color}-${compact ? 'sm' : 'lg'})`} />
        </svg>
        {!compact && (
          <div className="absolute inset-x-6 bottom-6 rounded-lg border border-black/10 bg-white/90 px-4 py-3 backdrop-blur-sm">
            <p className="text-[11px] font-semibold tracking-wide text-[#5F5951]">220 GSM Fabric Detail</p>
            <p className="mt-0.5 text-sm font-bold text-[#111111]">
              100% Premium Cotton · {color}
            </p>
          </div>
        )}
      </div>
    );
  }

  const zoomClass = viewMode === 'zoom' ? 'scale-[1.35] translate-y-6' : '';
  const isBack = viewMode === 'back-svg';

  if (artworkId === 'lavender-crew') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
        style={{ background: `linear-gradient(180deg, ${palette.bgFrom}, ${palette.bgTo})` }}
        role="img"
        aria-label={`${productName} ${isBack ? 'back view' : 'studio flat-lay'} in ${color}`}
      >
        <svg
          viewBox="0 0 260 320"
          className={`h-[82%] w-[82%] transition-transform duration-300 drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)] ${zoomClass}`}
        >
          <path
            d="M84 52 C98 66 162 66 176 52 L212 72 L242 186 L206 196 L186 122 L184 268 L76 268 L74 122 L54 196 L18 186 L48 72 Z"
            fill={palette.main}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <path
            d={
              isBack
                ? 'M84 52 C104 58 156 58 176 52 C164 44 96 44 84 52 Z'
                : 'M84 52 C98 69 162 69 176 52 C164 42 96 42 84 52 Z'
            }
            fill={palette.shade}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <rect x="76" y="252" width="108" height="16" rx="2" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          <path d="M18 186 L54 196 L51 206 L15 196 Z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          <path d="M242 186 L206 196 L209 206 L245 196 Z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
          <path d="M76 122 L92 64" stroke={palette.stroke} strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
          <path d="M184 122 L168 64" stroke={palette.stroke} strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
          {!isBack ? (
            <text
              x="152"
              y="124"
              fontSize="9"
              fontWeight="600"
              letterSpacing="2"
              fill={palette.ink}
              textAnchor="middle"
            >
              AROVA
            </text>
          ) : (
            <rect x="114" y="66" width="32" height="10" rx="1" fill={palette.shade} stroke={palette.stroke} strokeWidth="0.8" />
          )}
        </svg>
      </div>
    );
  }

  if (artworkId === 'sand-trouser') {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
        style={{ background: `linear-gradient(180deg, ${palette.bgFrom}, ${palette.bgTo})` }}
        role="img"
        aria-label={`${productName} ${isBack ? 'back view' : 'studio flat-lay'} in ${color}`}
      >
        <svg
          viewBox="0 0 260 320"
          className={`h-[85%] w-[85%] transition-transform duration-300 drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)] ${zoomClass}`}
        >
          <path
            d="M72 36 L188 36 L198 112 L192 286 L142 286 L130 132 L118 286 L68 286 L62 112 Z"
            fill={palette.main}
            stroke={palette.stroke}
            strokeWidth="1.5"
          />
          <rect x="72" y="36" width="116" height="18" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.4" />
          <rect x="86" y="34" width="6" height="22" fill={palette.shade} stroke={palette.stroke} strokeWidth="1" />
          <rect x="168" y="34" width="6" height="22" fill={palette.shade} stroke={palette.stroke} strokeWidth="1" />
          {!isBack ? (
            <>
              <circle cx="130" cy="45" r="3.5" fill={palette.ink} />
              <path d="M98 54 L94 276" stroke={palette.stroke} strokeWidth="1.1" opacity="0.55" />
              <path d="M162 54 L166 276" stroke={palette.stroke} strokeWidth="1.1" opacity="0.55" />
              <path d="M130 54 L130 128" stroke={palette.stroke} strokeWidth="1.2" />
            </>
          ) : (
            <>
              <rect x="84" y="76" width="32" height="5" fill={palette.shade} stroke={palette.stroke} strokeWidth="1" />
              <rect x="144" y="76" width="32" height="5" fill={palette.shade} stroke={palette.stroke} strokeWidth="1" />
              <path d="M130 54 L130 132" stroke={palette.stroke} strokeWidth="1.2" />
            </>
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
      style={{ background: `linear-gradient(180deg, ${palette.bgFrom}, ${palette.bgTo})` }}
      role="img"
      aria-label={`${productName} ${isBack ? 'back view' : 'studio flat-lay'} in ${color}`}
    >
      <svg
        viewBox="0 0 260 320"
        className={`h-[84%] w-[84%] transition-transform duration-300 drop-shadow-[0_18px_28px_rgba(17,17,17,0.12)] ${zoomClass}`}
      >
        <path
          d="M84 44 L112 44 L130 92 L148 44 L176 44 L190 94 L182 142 L192 274 L68 274 L78 142 L70 94 Z"
          fill={palette.main}
          stroke={palette.stroke}
          strokeWidth="1.5"
        />
        {!isBack ? (
          <>
            <path d="M112 44 L96 106 L130 132 L130 92 Z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
            <path d="M148 44 L164 106 L130 132 L130 92 Z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
            <rect x="72" y="156" width="116" height="14" rx="2" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.3" />
            <circle cx="116" cy="144" r="3" fill={palette.ink} />
            <circle cx="144" cy="144" r="3" fill={palette.ink} />
          </>
        ) : (
          <>
            <path d="M84 44 C105 52 155 52 176 44" fill="none" stroke={palette.stroke} strokeWidth="1.4" />
            <path d="M78 118 L182 118 L178 164 L82 164 Z" fill={palette.shade} stroke={palette.stroke} strokeWidth="1.2" />
            <path d="M130 164 L130 274" stroke={palette.stroke} strokeWidth="1.1" strokeDasharray="4 4" />
          </>
        )}
      </svg>
    </div>
  );
}
