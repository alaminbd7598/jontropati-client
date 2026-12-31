import { ChevronLeft, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/booking/book-button";
import { FavoriteButton } from "@/components/equipment/favorite-button";
import { UserAvatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button-link";
import { Stars } from "@/components/ui/stars";
import { StatusChip } from "@/components/ui/status-chip";
import { apiOr404 } from "@/lib/api";
import { day, money, plural, UNIT } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { EquipmentDetails } from "@/lib/types";

export const metadata: Metadata = { title: "Equipment details" };

export default async function DetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/equipment/${id}`);
  const item = await apiOr404<EquipmentDetails>(`/equipment/${encodeURIComponent(id)}`);
  const isCustomer = user.role === "customer";
  const facts = [
    ["Category", item.category],
    ["Price", `${money(item.price)} per ${UNIT[item.rentalType]}`],
    ["Rental type", item.rentalType],
    ["Location", item.location],
    ["Available today", `${item.freeNow} of ${item.quantity}`],
    ["Condition", item.condition],
    ["Brand", item.brand],
    ["Model", item.model],
  ];
  const booking = {
    item: { _id: item._id, name: item.name, price: item.price, rentalType: item.rentalType, quantity: item.quantity },
    contact: { phone: user.phone ?? "", address: user.address ?? "" },
  };

  return (
    <div className="wrap pt-4 pb-28 lg:pt-8 lg:pb-20">
      <Link href="/equipment" className="inline-flex h-11 items-center gap-1 font-semibold text-muted hover:text-foreground">
        <ChevronLeft size={20} aria-hidden /> All equipment
      </Link>
      <div className="mt-2 grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
        <div>
          <div className="relative -mx-4 aspect-[4/3] overflow-hidden bg-surface-tertiary sm:mx-0 sm:rounded-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.name} fetchPriority="high" className="size-full object-cover" />
          </div>
          <div className="mt-6 lg:hidden"><Heading item={item} /></div>

          <h2 className="mt-8 text-2xl">About this equipment</h2>
          <p className="mt-2 max-w-[68ch] text-lg whitespace-pre-line">{item.description}</p>

          <h2 className="mt-8 text-2xl">Details</h2>
          <dl className="mt-3 grid gap-x-10 border-t border-border sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border py-3">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 text-2xl">Terms and conditions</h2>
          <p className="mt-2 max-w-[68ch] whitespace-pre-line">{item.terms}</p>

          <h2 className="mt-8 text-2xl">Reviews</h2>
          {item.reviews.length ? (
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {item.reviews.map((r) => (
                <li key={r._id} className="py-4">
                  <Stars rating={r.rating} />
                  <p className="mt-2 max-w-[68ch]">{r.comment}</p>
                  <p className="mt-1 text-muted">
                    {r.customer ?? "Former customer"}, {day(r.createdAt)}
                    {r.isDemo && " (demo review)"}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted">No reviews yet. Customers can write one after their rental ends.</p>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="panel hidden p-6 lg:block">
            <Heading item={item} />
            {isCustomer ? (
              <div className="mt-6 space-y-3">
                <BookButton {...booking} className="h-12" />
                <FavoriteButton equipmentId={item._id} saved={item.isFavorite} />
              </div>
            ) : (
              <OtherRole role={user.role} />
            )}
          </div>
          {!isCustomer && <div className="panel p-5 lg:hidden"><OtherRole role={user.role} /></div>}
          {item.owner && (
            <div className="panel p-5 lg:p-6">
              <h2 className="text-2xl">Owner</h2>
              <div className="mt-3 flex items-center gap-3">
                <UserAvatar name={item.owner.name} image={item.owner.image} size={52} />
                <div className="min-w-0">
                  <p className="font-semibold">{item.owner.name}</p>
                  <p className="text-muted">{plural(item.owner.listed, "listing")}, member since {day(item.owner.createdAt)}</p>
                </div>
              </div>
              <p className="mt-3 break-words text-muted">
                {item.owner.email}
                {item.owner.phone && <><br /><a href={`tel:${item.owner.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-link">{item.owner.phone}</a></>}
              </p>
            </div>
          )}
        </aside>
      </div>

      {isCustomer && (
        <div className="fixed inset-x-0 bottom-[calc(4.2rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-border bg-surface px-4 py-2.5 lg:hidden">
          <FavoriteButton equipmentId={item._id} saved={item.isFavorite} compact />
          <p className="shrink-0 leading-tight">
            <span className="block font-head text-2xl leading-none font-bold">{money(item.price)}</span>
            <span className="text-sm text-muted">per {UNIT[item.rentalType]}</span>
          </p>
          <BookButton {...booking} className="h-12" />
        </div>
      )}
    </div>
  );
}

function Heading({ item }: { item: EquipmentDetails }) {
  return (
    <>
      <h1 className="text-[2rem] leading-[1.08] lg:text-4xl">{item.name}</h1>
      <p className="mt-2 flex items-center gap-1.5 text-muted"><MapPin size={17} aria-hidden /> {item.location}</p>
      <p className="hire-tag mt-4 text-3xl!">{money(item.price)} <small>/ {UNIT[item.rentalType]}</small></p>
      <p className={`mt-3 font-semibold ${item.freeNow ? "text-[var(--good)]" : "text-[var(--bad)]"}`}>
        {item.freeNow ? `${item.freeNow} available today` : "Rented out today. Later dates may be free."}
      </p>
      {item.status !== "approved" && <div className="mt-3"><StatusChip status={item.status} /></div>}
    </>
  );
}

function OtherRole({ role }: { role: string }) {
  return (
    <div className="lg:mt-6">
      <p className="text-muted">Only customer accounts can book and save favorites. You are logged in as {role === "admin" ? "an admin" : "an owner"}.</p>
      <ButtonLink href="/dashboard" variant="outline" fullWidth className="mt-3 h-12">Go to dashboard</ButtonLink>
    </div>
  );
}
