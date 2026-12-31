import Link from "next/link";

/** A hire tag with a gear cut-out. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${onDark ? "text-white" : ""}`} aria-label="Jontropati home">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden>
        <path d="M9 2h29v36H9L2 31V9z" fill="var(--accent)" />
        <circle cx="8.6" cy="20" r="2.2" fill={onDark ? "var(--navy)" : "var(--surface)"} />
        <g fill="#0f2138" transform="translate(23.5 20)">
          {[0, 45, 90, 135].map((a) => (
            <rect key={a} x="-2.2" y="-11" width="4.4" height="22" rx="1" transform={`rotate(${a})`} />
          ))}
          <circle r="7.8" />
          <circle r="3.3" fill="var(--accent)" />
        </g>
      </svg>
      <span className="font-head text-[1.7rem] leading-none font-bold tracking-tight">Jontropati</span>
    </Link>
  );
}
