import { useState } from 'react';
import { Train } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackGradient: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackGradient,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} p-6 text-slate-600 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
          <Train className="h-6 w-6 text-sky-600" />
        </div>
        <p className="mt-3 text-center text-xs font-medium text-slate-600">{alt}</p>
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
