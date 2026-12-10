export function Logo({ size = 32 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/brand/whoami-mark.svg"
      alt=""
      width={size}
      height={size}
      className="shrink-0"
      decoding="async"
    />
  );
}
