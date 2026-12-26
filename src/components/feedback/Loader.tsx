/** An open journal: lines are written, then the page turns. */
export function Loader() {
  const lines = [22, 31, 40];
  const writing = "animate-write-line stroke-text-primary [animation-delay:inherit]";
  return (
    <svg
      className="w-[168px] overflow-visible stroke-current stroke-[1.6]"
      viewBox="0 0 120 72"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path
        className="fill-surface stroke-accent-dark"
        d="M60 14C46 5 26 4 8 8v52c18-4 38-3 52 6 14-9 34-10 52-6V8C94 4 74 5 60 14Z"
      />
      <path className="stroke-accent-dark" d="M60 14v52" />
      {lines.map((y, i) => (
        <g key={y} style={{ animationDelay: `${i * 0.16}s` }}>
          <path
            className={writing}
            strokeDasharray={1}
            pathLength={1}
            d={`M18 ${y - 3}c11-1.6 22-.8 32 3`}
          />
          <path
            className={writing}
            strokeDasharray={1}
            pathLength={1}
            d={`M70 ${y}c10-3.8 21-4.6 32-3`}
          />
        </g>
      ))}
      <path
        className="animate-turn-page fill-soft-cream stroke-accent-dark origin-[60px_36px]"
        d="M60 14c14-9 34-10 52-6v52c-18-4-38-3-52 6Z"
      />
    </svg>
  );
}
