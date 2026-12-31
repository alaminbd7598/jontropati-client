import Link from "next/link";

interface Props {
  path: string;
  name: string;
  value?: string;
  options: [value: string, label: string][];
  keep?: Record<string, string | undefined>;
}

export function FilterLinks({ path, name, value = "", options, keep = {} }: Props) {
  return (
    <nav aria-label={`Filter by ${name}`} className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
      {options.map(([v, label]) => {
        const q = new URLSearchParams();
        for (const [k, x] of Object.entries(keep)) if (x) q.set(k, x);
        if (v) q.set(name, v);
        const on = v === value;
        return (
          <Link
            key={v}
            href={q.size ? `${path}?${q}` : path}
            aria-current={on ? "true" : undefined}
            className={`flex h-11 shrink-0 items-center rounded border px-4 font-semibold ${
              on ? "border-navy bg-navy text-white dark:border-tag" : "border-border bg-surface hover:bg-surface-secondary"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export const BOOKING_FILTERS: [string, string][] = [
  ["", "All"], ["pending", "Pending"], ["confirmed", "Confirmed"], ["ongoing", "Ongoing"], ["completed", "Completed"], ["cancelled", "Cancelled"],
];
export const EQUIPMENT_FILTERS: [string, string][] = [
  ["", "All"], ["pending", "Pending"], ["approved", "Approved"], ["rejected", "Rejected"],
];
