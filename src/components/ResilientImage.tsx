import React, { useState } from 'react';
import { EclatLotusMark } from './BrandIcons';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  draggable?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  style,
  fallbackLabel,
  loading = 'lazy',
  draggable = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B141B] via-[#1B0D11] to-[#12080B] text-[#E593A2]/75 p-6 text-center ${className}`}
        style={style}
      >
        <EclatLotusMark className="w-10 h-7 mb-3 opacity-80" />
        <span className="font-editorial text-lg text-[#F7EAE4]/90">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      draggable={draggable}
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
};
