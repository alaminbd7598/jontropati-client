import { CalendarClock, CreditCard, ShieldCheck, Wallet } from "lucide-react";
import Link from "next/link";
import { EquipmentCard } from "@/components/equipment/equipment-card";
import { Banner } from "@/components/home/banner";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/motion";
import { Stars } from "@/components/ui/stars";
import { apiOr } from "@/lib/api";
import { plural } from "@/lib/format";
import { CATEGORY_PHOTOS } from "@/lib/photos";
import { CATEGORIES, type EquipmentCardData, type Page, type Review } from "@/lib/types";

const BENEFITS = [
  {
    icon: Wallet,
    title: "Pay for the days you use",
    text: "A machine you need for a week should not cost what it costs to own. Compare daily, weekly and monthly rates side by side.",
  },
  {
    icon: ShieldCheck,
    title: "Every listing is checked",
    text: "An admin reads each new listing before you can see it. When an owner changes something, we check it again.",
  },
  {
    icon: CalendarClock,
    title: "Dates that fit your job",
    text: "Book one day or a whole year. The calendar shows what is free, so nobody else can take your dates after you pay.",
  },
  {
    icon: CreditCard,
    title: "Safe card payments",
    text: "Stripe handles your card on its own page. We never see or store the card number.",
  },
];

const STEPS = [
  { title: "Find it", text: "Search by name, place or category, and filter by price or availability." },
  { title: "Pick your dates", text: "The form shows the total before you pay. No fee is added later." },
  { title: "Pay online", text: "Your booking is confirmed as soon as the payment goes through." },
  { title: "Use it and return it", text: "The owner brings the equipment to your address and collects it at the end." },
];

export default async function HomePage() {
  const [featured, categories, recent, reviews, all] = await Promise.all([
    apiOr<EquipmentCardData[]>("/equipment/featured", []),
    apiOr<{ name: string; count: number }[]>("/equipment/categories", CATEGORIES.map((name) => ({ name, count: 0 }))),
    apiOr<Page<EquipmentCardData> | null>("/equipment?limit=3", null),
    apiOr<Review[]>("/reviews", []),
    apiOr<Page<EquipmentCardData> | null>("/equipment?limit=50", null),
  ]);
  const locations = [...new Set(all?.items.map((i) => i.location))].sort();
  const shown = reviews.slice(0, reviews.length >= 8 ? 8 : 4);
  const hasDemo = shown.some((r) => r.isDemo);

  return (
    <>
      <Banner locations={locations} />

      <section className="section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Featured equipment</h2>
              <p className="section-text">The items people rent most often.</p>
            </div>
            <ButtonLink href="/equipment" variant="outline" className="h-12 max-sm:hidden">See all equipment</ButtonLink>
          </div>
          {featured.length ? (
            <ul className="swipe mt-8 sm:mx-0! sm:grid! sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0! lg:grid-cols-3">
              {featured.map((item, i) => (
                <Reveal as="li" key={item._id} delay={(i % 3) * 0.08} className="w-[80vw] max-w-[20rem] sm:w-auto sm:max-w-none">
                  <EquipmentCard item={item} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="panel mt-8 p-8 text-center text-muted">Equipment could not be loaded. Please refresh the page.</p>
          )}
          <ButtonLink href="/equipment" variant="outline" fullWidth className="mt-5 h-12 sm:hidden">See all equipment</ButtonLink>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="wrap">
          <h2 className="section-title">Browse by category</h2>
          <p className="section-text">From a building site to a wedding stage.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.name} from={i % 2 ? "right" : "left"}>
                <Link
                  href={`/equipment?category=${encodeURIComponent(c.name)}`}
                  className="group relative block aspect-square overflow-hidden rounded-md bg-navy sm:aspect-[16/10]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CATEGORY_PHOTOS[c.name]}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
                    <span className="block font-head text-[1.35rem] leading-tight font-bold sm:text-2xl">{c.name}</span>
                    <span className="text-white/90">{plural(c.count, "item")}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="section-title">Why choose us</h2>
            <p className="section-text">Buying ties up money. Renting gets the job done and leaves the storage and repairs to someone else.</p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 py-6">
                <span className="grid size-12 shrink-0 place-items-center rounded bg-tag text-accent-foreground"><Icon size={24} aria-hidden /></span>
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-1 max-w-[56ch] text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="wrap">
          <h2 className="section-title">How it works</h2>
          <p className="section-text text-white/85!">Four steps from search to return.</p>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="border-t-[3px] border-tag pt-4">
                <span className="font-head text-4xl font-bold text-tag">{i + 1}</span>
                <h3 className="mt-1 text-2xl">{s.title}</h3>
                <p className="mt-1 text-white/85">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {!!recent?.items.length && (
        <section className="section">
          <div className="wrap">
            <h2 className="section-title">Recently added</h2>
            <p className="section-text">New listings that passed our check.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {recent.items.map((item, i) => (
                <Reveal as="li" key={item._id} delay={i * 0.08} className={i === 2 ? "sm:max-lg:hidden" : ""}>
                  <EquipmentCard item={item} row />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {!!reviews.length && (
        <section className="section bg-surface">
          <div className="wrap">
            <h2 className="section-title">Customer reviews</h2>
            <p className="section-text">
              Only customers with a finished rental can write one.
              {hasDemo && " Reviews marked “Demo” come from sample accounts that show how this section works."}
            </p>
            <ul className="swipe mt-8 lg:mx-0! lg:grid! lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0!">
              {shown.map((r) => (
                <Reveal as="li" key={r._id} className="flex w-[80vw] max-w-[20rem] flex-col rounded-md border border-border bg-background p-5 lg:w-auto lg:max-w-none">
                  <Stars rating={r.rating} />
                  <blockquote className="mt-3 flex-1">{r.comment}</blockquote>
                  <p className="mt-4 font-semibold">
                    {r.customer.name ?? "Former customer"}
                    {r.isDemo && <span className="ml-2 rounded bg-surface-tertiary px-1.5 py-0.5 text-sm font-medium text-muted">Demo</span>}
                  </p>
                  <p className="text-muted">Rented: {r.equipment}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="grid items-center gap-6 rounded-md bg-tag px-6 py-10 text-accent-foreground md:grid-cols-[1fr_auto] md:px-12">
            <div>
              <h2 className="section-title">Equipment standing idle?</h2>
              <p className="mt-2 max-w-[52ch] text-lg">List it for free. You set the price, and your dashboard shows every booking and what you earned.</p>
            </div>
            <ButtonLink href="/register?as=owner" className="h-12 bg-navy! text-white!">List your equipment</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
