export function RecordArt() {
  return (
    <svg
      className="absolute -right-[13%] sm:-right-[8%] top-[38%] sm:top-1/2 -translate-y-1/2 w-[54%] -rotate-[20deg]"
      aria-hidden="true"
      viewBox="0 0 400 400"
    >
      <circle cx="200" cy="200" r="197" fill="var(--sky)" />
      <g fill="none" stroke="var(--deep)">
        {Array.from({ length: 15 }, (_, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={97 + i * 6.7}
            strokeWidth={i % 4 ? 2 : 5}
          />
        ))}
      </g>
      <circle cx="200" cy="200" r="92" fill="#ffffff" />
      <g
        stroke="var(--deep)"
        strokeWidth="7"
        strokeLinejoin="round"
        fill="none"
      >
        <circle cx="156" cy="214" r="28" />
        <circle cx="244" cy="214" r="28" />
        <path d="M156 214l26-41 18 41h-44m44 0 27-41h-45l-5-13m-12 0h23m56 54-23-61h18" />
      </g>
    </svg>
  );
}
