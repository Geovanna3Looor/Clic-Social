import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackBg?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Clic Social',
  fallbackBg = '#F3EDFF',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center text-[#0E1238] ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 opacity-60 mb-1.5" />
        <span className="font-display font-bold text-xs opacity-80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
