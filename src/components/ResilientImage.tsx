import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDE4D3] p-6 text-center text-[#344B35] ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B96343]"
        >
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 22C12 17.5817 15.5817 14 20 14C24.4183 14 28 17.5817 28 22H12Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="9" y1="25.5" x2="31" y2="25.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-serif text-base font-medium text-[#292820]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#5A574D]">The Courtyard Kitchen</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
