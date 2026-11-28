import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  title,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-zinc-100 text-zinc-500 p-6 text-center ${className}`}
      >
        <ImageIcon className="w-6 h-6 mb-2 text-zinc-400" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-600">{title ?? alt}</span>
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
