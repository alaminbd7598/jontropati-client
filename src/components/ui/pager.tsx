import { ChevronLeft, ChevronRight } from "lucide-react";
import { ButtonLink } from "./button-link";

interface Props {
  page: number;
  pages: number;
  path: string;
  params?: Record<string, string | undefined>;
}

export function Pager({ page, pages, path, params = {} }: Props) {
  if (pages <= 1) return null;
  const href = (n: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
    if (n > 1) q.set("page", String(n));
    return q.size ? `${path}?${q}` : path;
  };
  const near = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1,
  );
  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-2">
      {page > 1 && (
        <ButtonLink href={href(page - 1)} variant="outline" aria-label="Previous page" className="h-11 px-3">
          <ChevronLeft size={18} />
        </ButtonLink>
      )}
      {near.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - near[i - 1]! > 1 && <span className="text-muted">…</span>}
          <ButtonLink
            href={href(n)}
            variant={n === page ? "primary" : "outline"}
            aria-current={n === page ? "page" : undefined}
            aria-label={`Page ${n}`}
            className="h-11 min-w-11 px-3"
          >
            {n}
          </ButtonLink>
        </span>
      ))}
      {page < pages && (
        <ButtonLink href={href(page + 1)} variant="outline" aria-label="Next page" className="h-11 px-3">
          <ChevronRight size={18} />
        </ButtonLink>
      )}
    </nav>
  );
}
