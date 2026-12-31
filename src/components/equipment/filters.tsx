"use client";

import { Button } from "@heroui/react";
import { Search, SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { SheetModal } from "@/components/ui/sheet-modal";
import { CATEGORIES, RENTAL_TYPES } from "@/lib/types";

export type FilterValues = Partial<
  Record<"search" | "category" | "rentalType" | "minPrice" | "maxPrice" | "availability" | "sort", string>
>;
const FILTERS = ["category", "rentalType", "minPrice", "maxPrice", "availability"] as const;

/** Every choice goes into the address, and the server does the searching. */
export function Filters({ values }: { values: FilterValues }) {
  const router = useRouter();
  const path = usePathname();
  const [busy, start] = useTransition();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(values.search ?? "");
  const sent = useRef(values.search ?? "");
  const active = FILTERS.filter((k) => values[k]).length;

  const apply = (change: FilterValues) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...values, search: text.trim(), ...change })) if (v) q.set(k, v);
    start(() => router.push(q.size ? `${path}?${q}` : path, { scroll: false }));
  };

  // Searches shortly after the last key press.
  useEffect(() => {
    if (text.trim() === sent.current) return;
    const timer = setTimeout(() => {
      sent.current = text.trim();
      apply({ search: text.trim() });
    }, 450);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    apply(Object.fromEntries(FILTERS.map((k) => [k, String(data.get(k) ?? "")])));
    setOpen(false);
  };
  const clear = () => {
    apply(Object.fromEntries(FILTERS.map((k) => [k, ""])));
    setOpen(false);
  };

  const form = (
    <form method="post" onSubmit={submit} key={JSON.stringify(values)} className="space-y-4">
      <Pick label="Category" name="category" value={values.category} any="All categories" options={[...CATEGORIES]} />
      <Pick label="Rental type" name="rentalType" value={values.rentalType} any="Any type" options={RENTAL_TYPES} />
      <fieldset>
        <legend className="mb-1.5 font-semibold">Price range (৳)</legend>
        <div className="grid grid-cols-2 gap-3">
          <input name="minPrice" type="number" min={0} inputMode="numeric" placeholder="From" aria-label="Lowest price" defaultValue={values.minPrice} className="field h-12" />
          <input name="maxPrice" type="number" min={0} inputMode="numeric" placeholder="To" aria-label="Highest price" defaultValue={values.maxPrice} className="field h-12" />
        </div>
      </fieldset>
      <label className="block font-semibold">
        Availability
        <select name="availability" defaultValue={values.availability ?? ""} className="field mt-1.5 h-12 font-normal">
          <option value="">Show all</option>
          <option value="available">Available today</option>
          <option value="unavailable">Rented out today</option>
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button variant="outline" fullWidth className="h-12" onPress={clear}>Clear</Button>
        <Button type="submit" fullWidth className="h-12">Show results</Button>
      </div>
    </form>
  );

  return (
    <div className="sticky top-16 z-20 -mx-4 border-b border-border bg-background px-4 py-3 sm:-mx-6 sm:px-6 lg:top-[4.5rem]" aria-busy={busy}>
      <div className="flex gap-2 sm:gap-3">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search by name, location or category</span>
          <Search size={20} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            enterKeyHint="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Name, location or category"
            className="field h-12 pl-11!"
          />
        </label>
        <select
          aria-label="Sort by"
          value={values.sort ?? "recent"}
          onChange={(e) => apply({ sort: e.target.value === "recent" ? "" : e.target.value })}
          className="field hidden h-12 w-auto! sm:block"
        >
          <option value="recent">Recently added</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
        <Button variant="secondary" className="h-12 shrink-0 bg-navy text-white" onPress={() => setOpen(true)} aria-label={`Filters, ${active} active`}>
          <SlidersHorizontal size={18} /> <span className="max-sm:sr-only">Filters</span>
          {active > 0 && <span className="grid size-6 place-items-center rounded bg-tag text-sm text-accent-foreground">{active}</span>}
        </Button>
      </div>
      <div className="mt-2.5 flex gap-2 overflow-x-auto [scrollbar-width:none] sm:hidden" role="group" aria-label="Sort by">
        {[["", "Recent"], ["price-asc", "Low price"], ["price-desc", "High price"]].map(([v, label]) => {
          const on = (values.sort ?? "") === v;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => apply({ sort: v })}
              className={`h-11 shrink-0 rounded border px-4 font-semibold ${on ? "border-navy bg-navy text-white dark:border-tag" : "border-border bg-surface"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <SheetModal isOpen={open} onOpenChange={setOpen} title="Filter equipment">{form}</SheetModal>
    </div>
  );
}

function Pick({ label, name, value, any, options }: { label: string; name: string; value?: string; any: string; options: string[] }) {
  return (
    <label className="block font-semibold">
      {label}
      <select name={name} defaultValue={value ?? ""} className="field mt-1.5 h-12 font-normal">
        <option value="">{any}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
