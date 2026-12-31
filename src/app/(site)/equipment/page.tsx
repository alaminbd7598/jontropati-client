import type { Metadata } from "next";
import { EquipmentCard } from "@/components/equipment/equipment-card";
import { Filters, type FilterValues } from "@/components/equipment/filters";
import { ButtonLink } from "@/components/ui/button-link";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { api } from "@/lib/api";
import { plural } from "@/lib/format";
import type { EquipmentCardData, Page } from "@/lib/types";

export const metadata: Metadata = {
  title: "All Equipment",
  description: "Search and filter equipment for rent by name, location, category, price and availability.",
};

const KEYS = ["search", "category", "rentalType", "minPrice", "maxPrice", "availability", "sort"] as const;

export default async function EquipmentPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const values: FilterValues = {};
  for (const k of KEYS) if (typeof params[k] === "string" && params[k]) values[k] = params[k];

  const query = new URLSearchParams({ ...values, page: String(params.page ?? 1), limit: "9" });
  const result = await api<Page<EquipmentCardData>>(`/equipment?${query}`, { auth: false });

  return (
    <div className="wrap pb-16">
      <div className="pt-8 pb-4 lg:pt-12">
        <h1 className="section-title">{values.category ?? "All equipment"}</h1>
        <p className="mt-2 text-lg text-muted" aria-live="polite">
          {plural(result.total, "item")} {values.search ? `for “${values.search}”` : "ready to compare"}
        </p>
      </div>
      <Filters values={values} />
      {result.items.length ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {result.items.map((item) => (
            <li key={item._id}><EquipmentCard item={item} row /></li>
          ))}
        </ul>
      ) : (
        <div className="mt-6">
          <Empty title="Nothing matches yet" text="Try a shorter search, a wider price range or another category.">
            <ButtonLink href="/equipment" className="h-12">Show all equipment</ButtonLink>
          </Empty>
        </div>
      )}
      <Pager page={result.page} pages={result.pages} path="/equipment" params={values} />
    </div>
  );
}
