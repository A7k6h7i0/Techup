export function DotsPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="200"
      height="320"
      viewBox="0 0 200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 40}
            cy={20 + row * 40}
            r="4"
            fill="#45DC9B"
            opacity={0.4 + (col % 2) * 0.2}
          />
        )),
      )}
    </svg>
  );
}
