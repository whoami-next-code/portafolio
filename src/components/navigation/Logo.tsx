export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        className="fill-ink stroke-cream"
        strokeWidth="2"
      />
      <path
        d="M18 22.5L25.2 42h4.1L32 30.8 34.7 42h4.1L46 22.5h-4.2l-4.9 14.6L32.6 22.5h-1.2L27.1 37.1 22.2 22.5H18z"
        className="fill-paper"
      />
      <circle cx="46.5" cy="18.5" r="4" className="fill-deep-violet" />
    </svg>
  );
}
