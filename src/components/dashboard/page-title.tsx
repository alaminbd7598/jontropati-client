import type { ReactNode } from "react";
import { day, plural } from "@/lib/format";

export function PageTitle({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[2rem] leading-tight lg:text-4xl">{title}</h1>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      {children}
    </div>
  );
}

/** The photo and name that open each row of a table. */
export function ItemCell({ image, name, note }: { image: string; name: string; note?: string }) {
  return (
    <span className="flex items-center gap-3 xl:min-w-36 2xl:min-w-48">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" className="size-14 shrink-0 xl:max-2xl:size-11 rounded bg-surface-tertiary object-cover" />
      <span className="min-w-0">
        <span className="block font-semibold">{name}</span>
        {note && <span className="block text-sm text-muted">{note}</span>}
      </span>
    </span>
  );
}

export function PeriodCell({ start, end, days }: { start: string; end: string; days: number }) {
  return (
    <span className="whitespace-nowrap">
      {day(start)} <span className="xl:block">to {day(end)}</span>
      <span className="block text-sm text-muted">{plural(days, "day")}</span>
    </span>
  );
}

export function PersonCell({ name, email }: { name?: string; email?: string }) {
  if (!name) return <span className="text-muted">Deleted account</span>;
  return (
    <span className="min-w-0">
      <span className="block font-semibold">{name}</span>
      <span className="block text-sm break-all text-muted xl:max-w-28 xl:truncate 2xl:max-w-40" title={email}>{email}</span>
    </span>
  );
}
