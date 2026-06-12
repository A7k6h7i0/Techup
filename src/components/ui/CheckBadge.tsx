export function CheckBadge({ color = "#FF009D" }: { color?: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden>
      <circle cx="40" cy="40" r="40" fill={color} opacity="0.15" />
      <circle cx="40" cy="40" r="28" fill={color} />
      <path
        d="M28 40L36 48L52 32"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
