export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2.5" y="2.5" width="23" height="23" rx="7" fill="#1F1E24" stroke="#E7DCCB" strokeWidth="1" />
      <path
        d="M8.5 10.5L11.5 18L14 12.5L16.5 18L19.5 10.5"
        stroke="#FFF8F1"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="7" r="2" fill="#346EF6" />
    </svg>
  );
}
