export function BrandLogo({
  variant = 'dark',
  className = 'h-10 w-10',
}: {
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const bg = variant === 'dark' ? '#0F1B2D' : '#C8A96A';
  const fg = variant === 'dark' ? '#C8A96A' : '#0F1B2D';
  const accent = variant === 'dark' ? '#FAF8F5' : '#0F1B2D';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill={bg} />
      {/* Architectural arch & spire */}
      <path
        d="M20 7L29 14.5V31H25.5V16.5L20 12L14.5 16.5V31H11V14.5L20 7Z"
        fill={fg}
      />
      <path
        d="M17.5 31V21.5C17.5 20.1193 18.6193 19 20 19C21.3807 19 22.5 20.1193 22.5 21.5V31H17.5Z"
        fill={accent}
      />
    </svg>
  );
}
