import React, { useState } from 'react';

interface BlurImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

// Low-quality SVG data URI placeholder for instant zero-CLS rendering
const DEFAULT_BLUR_DATA =
  'data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23E6DFD5" opacity="0.6"/%3E%3C/svg%3E';

export const BlurImage: React.FC<BlurImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#E6DFD5]/40 ${containerClassName}`}>
      {/* Blurred Low-Res SVG Skeleton Placeholder */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-0' : 'opacity-100 blur-md scale-105 animate-pulse'
        }`}
        style={{ backgroundImage: `url("${DEFAULT_BLUR_DATA}")` }}
      />

      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-sm'
        } ${className}`}
        {...props}
      />
    </div>
  );
};
