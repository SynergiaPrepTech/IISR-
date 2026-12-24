/** An open journal: lines are written, then the page turns. */
export function Loader() {
  const lines = [22, 31, 40];
  return (
    <svg className="book" viewBox="0 0 120 72" fill="none" aria-hidden>
      <path
        className="book-cover"
        d="M60 14C46 5 26 4 8 8v52c18-4 38-3 52 6 14-9 34-10 52-6V8C94 4 74 5 60 14Z"
      />
      <path className="book-spine" d="M60 14v52" />
      {lines.map((y, i) => (
        <g key={y} style={{ animationDelay: `${i * 0.16}s` }}>
          <path
            className="book-line"
            pathLength={1}
            d={`M18 ${y - 3}c11-1.6 22-.8 32 3`}
          />
          <path className="book-line" pathLength={1} d={`M70 ${y}c10-3.8 21-4.6 32-3`} />
        </g>
      ))}
      <path className="book-page" d="M60 14c14-9 34-10 52-6v52c-18-4-38-3-52 6Z" />
    </svg>
  );
}
