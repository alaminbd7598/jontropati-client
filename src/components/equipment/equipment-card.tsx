import { MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { money, UNIT } from "@/lib/format";
import type { EquipmentCardData } from "@/lib/types";

/** `row` puts the photo beside the text on phones, so more items fit on one screen. */
export function EquipmentCard({ item, row = false }: { item: EquipmentCardData; row?: boolean }) {
  const free = item.freeNow > 0;
  return (
    <article className={`panel relative flex h-full overflow-hidden ${row ? "flex-row sm:flex-col" : "flex-col"}`}>
      <div
        className={`relative shrink-0 bg-surface-tertiary ${row ? "w-[38%] sm:aspect-[4/3] sm:w-full" : "aspect-[4/3] w-full"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.name} loading="lazy" className="absolute inset-0 size-full object-cover" />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col ${row ? "p-3 sm:p-5" : "p-5"}`}>
        <p className={`hire-tag self-start ${row ? "text-xl! sm:-mt-10 sm:text-[1.45rem]!" : "-mt-10"} relative`}>
          {money(item.price)} <small>/ {UNIT[item.rentalType]}</small>
        </p>
        <h3 className={`mt-3 line-clamp-2 leading-tight ${row ? "text-xl sm:text-2xl" : "text-2xl"}`}>
          {item.name}
        </h3>
        <p className="mt-1 truncate text-muted">{item.category}</p>
        <p className="mt-1 flex items-center gap-1.5 text-muted">
          <MapPin size={16} aria-hidden /> {item.location}
        </p>
        <p className={`mt-2 font-semibold ${free ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
          {free ? `${item.freeNow} available today` : "Rented out today"}
          <span className="font-normal text-muted"> · {item.rentalType}</span>
        </p>
        <div className="mt-auto pt-3">
          <ButtonLink
            href={`/equipment/${item._id}`}
            variant="outline"
            fullWidth
            className={row ? "h-11 sm:h-12" : "h-12"}
            aria-label={`View details of ${item.name}`}
          >
            View Details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function CardSkeleton() {
  return (
    <div className="panel overflow-hidden" aria-hidden>
      <div className="aspect-[4/3] animate-pulse bg-surface-tertiary" />
      <div className="space-y-3 p-5">
        <div className="h-7 w-2/5 animate-pulse rounded bg-surface-tertiary" />
        <div className="h-6 w-4/5 animate-pulse rounded bg-surface-tertiary" />
        <div className="h-4 w-3/5 animate-pulse rounded bg-surface-tertiary" />
        <div className="h-12 animate-pulse rounded bg-surface-tertiary" />
      </div>
    </div>
  );
}
