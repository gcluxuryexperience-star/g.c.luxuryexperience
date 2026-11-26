import { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2E3036] to-[#232429] text-[#B4B6BE] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Volume2 className="w-8 h-8 mb-2 text-[#F4F4F5]/70" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-tight text-[#F4F4F5]/80">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
