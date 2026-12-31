import Link from "next/link";

export interface Figure {
  label: string;
  value: string;
  href?: string;
}

/** The headline number, with the smaller counts beside it. */
export function Figures({ main, items }: { main: Figure & { note: string }; items: Figure[] }) {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_2fr]">
      <div className="rounded-md bg-navy p-6 text-white">
        <p className="font-semibold text-white/85">{main.label}</p>
        <p className="mt-1 text-5xl font-semibold tracking-tight">{main.value}</p>
        <p className="mt-2 text-white/85">{main.note}</p>
      </div>
      <dl className="panel grid grid-cols-2 gap-px overflow-hidden bg-border! sm:grid-cols-3">
        {items.map(({ label, value, href }) => (
          <div key={label} className={`relative bg-surface p-4 last:odd:max-sm:col-span-2 sm:p-5 ${items.length % 3 === 2 ? "sm:last:col-span-2" : ""}`}>
            <dt className="text-muted">{label}</dt>
            <dd className="mt-1 text-3xl font-semibold">{value}</dd>
            {href && <Link href={href} className="mt-1 inline-block font-semibold text-link after:absolute after:inset-0">Open list</Link>}
          </div>
        ))}
      </dl>
    </div>
  );
}
