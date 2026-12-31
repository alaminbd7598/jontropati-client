import { Star } from "lucide-react";

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={18} className={n <= rating ? "fill-tag text-tag" : "fill-border text-border"} />
      ))}
    </span>
  );
}
