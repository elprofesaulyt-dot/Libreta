interface BrandLogoProps {
  size?: 'sm' | 'lg';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  if (size === 'lg') {
    return (
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary text-light-on-primary">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 3.5A1.5 1.5 0 0 1 7.5 2h9A1.5 1.5 0 0 1 18 3.5v17.25a.75.75 0 0 1-1.22.58L12 17.5l-4.78 3.83A.75.75 0 0 1 6 20.75V3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 7.5h5M9.5 11h3.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-light-primary text-light-on-primary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 3.5A1.5 1.5 0 0 1 7.5 2h9A1.5 1.5 0 0 1 18 3.5v17.25a.75.75 0 0 1-1.22.58L12 17.5l-4.78 3.83A.75.75 0 0 1 6 20.75V3.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
