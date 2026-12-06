import type { ProductVisualId } from '../../types/bundle';

interface ProductThumbnailProps {
  visualId: ProductVisualId;
  imageSrc?: string;
  alt?: string;
  variantId?: string;
  className?: string;
}

function getBodyColors(variantId?: string): {
  shell: string;
  shade: string;
  stroke: string;
} {
  if (variantId === 'black') {
    return { shell: '#262932', shade: '#181a20', stroke: '#0f172a' };
  }
  if (variantId === 'gray') {
    return { shell: '#94a3b8', shade: '#64748b', stroke: '#475569' };
  }
  return { shell: '#f8fafc', shade: '#e2e8f0', stroke: '#cbd5e1' };
}

export function ProductThumbnail({
  visualId,
  imageSrc,
  alt = '',
  variantId,
  className = 'h-20 w-20',
}: ProductThumbnailProps) {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={`${className} object-contain`}
      />
    );
  }

  const { shell, shade, stroke } = getBodyColors(variantId);

  switch (visualId) {
    case 'cam-v4':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect x="33" y="72" width="30" height="6" rx="3" fill={shade} stroke={stroke} strokeWidth="1.5" />
          <path d="M44 58 L40 72 L56 72 L52 58 Z" fill={shade} stroke={stroke} strokeWidth="1.5" />
          <rect x="26" y="16" width="44" height="44" rx="10" fill={shell} stroke={stroke} strokeWidth="1.8" />
          <circle cx="48" cy="38" r="14" fill="#1e293b" />
          <circle cx="48" cy="38" r="8" fill="#0f172a" />
          <circle cx="45" cy="35" r="2.5" fill="#60a5fa" opacity="0.65" />
          <circle cx="48" cy="24" r="1.8" fill="#22c55e" />
        </svg>
      );

    case 'cam-pan-v3':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <ellipse cx="48" cy="77" rx="18" ry="4" fill={shade} stroke={stroke} strokeWidth="1.3" />
          <rect x="32" y="52" width="32" height="24" rx="5" fill={shell} stroke={stroke} strokeWidth="1.6" />
          <path d="M29 48 C29 30, 34 22, 48 22 C62 22, 67 30, 67 48 Z" fill={shell} stroke={stroke} strokeWidth="1.6" />
          <rect x="33" y="20" width="30" height="28" rx="8" fill={shell} stroke={stroke} strokeWidth="1.8" />
          <circle cx="48" cy="34" r="9" fill="#0f172a" />
          <circle cx="48" cy="34" r="4.5" fill="#334155" />
          <circle cx="46" cy="32" r="1.5" fill="#93c5fd" />
          {/* 180 / 360 subtle pan arcs */}
          <path d="M20 35 C20 22, 30 14, 40 13" fill="none" stroke="#64748b" strokeWidth="1.3" strokeDasharray="2 2" />
          <path d="M24 73 C32 82, 64 82, 72 73" fill="none" stroke="#64748b" strokeWidth="1.3" />
        </svg>
      );

    case 'cam-floodlight-v2':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="40" r="16" fill={shade} stroke={stroke} strokeWidth="1.5" />
          <rect x="14" y="20" width="26" height="19" rx="4" transform="rotate(-14 27 29)" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect x="56" y="20" width="26" height="19" rx="4" transform="rotate(14 69 29)" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect x="39" y="42" width="18" height="24" rx="5" fill={shell} stroke={stroke} strokeWidth="1.6" />
          <circle cx="48" cy="54" r="6" fill="#0f172a" />
          <circle cx="47" cy="53" r="1.5" fill="#60a5fa" />
        </svg>
      );

    case 'duo-cam-doorbell':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect x="26" y="14" width="26" height="64" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx="39" cy="27" r="6" fill="#0f172a" stroke="#475569" strokeWidth="1.4" />
          <circle cx="39" cy="45" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1.4" />
          <circle cx="39" cy="64" r="6.5" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
          <rect x="56" y="44" width="18" height="32" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="1.5" />
          <circle cx="65" cy="54" r="2" fill="#94a3b8" />
        </svg>
      );

    case 'battery-cam-pro':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <ellipse cx="56" cy="44" rx="18" ry="20" fill={shade} stroke={stroke} strokeWidth="1.4" />
          <rect x="28" y="24" width="34" height="44" rx="9" fill={shell} stroke={stroke} strokeWidth="1.8" />
          <rect x="34" y="30" width="22" height="30" rx="6" fill="#0f172a" />
          <circle cx="45" cy="43" r="6.5" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <circle cx="43.5" cy="41.5" r="1.8" fill="#60a5fa" opacity="0.7" />
        </svg>
      );

    case 'motion-sensor':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect x="26" y="22" width="44" height="52" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
          <rect x="35" y="34" width="26" height="22" rx="6" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="48" cy="64" r="2" fill="#94a3b8" />
        </svg>
      );

    case 'sense-hub':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <rect x="20" y="28" width="56" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
          <line x1="34" y1="16" x2="34" y2="28" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="16" x2="62" y2="28" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="48" r="2.2" fill="#6366f1" />
          <circle cx="48" cy="48" r="2.2" fill="#cbd5e1" />
          <circle cx="58" cy="48" r="2.2" fill="#cbd5e1" />
        </svg>
      );

    case 'microsd-256':
      return (
        <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
          <path
            d="M28 20 H60 L68 28 V76 H28 Z"
            fill="#1e293b"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <rect x="34" y="36" width="28" height="24" rx="2" fill="#f8fafc" />
          <text x="48" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4f46e5">
            256GB
          </text>
          <text x="48" y="56" textAnchor="middle" fontSize="6" fontWeight="600" fill="#64748b">
            WYZE
          </text>
        </svg>
      );
  }
}
