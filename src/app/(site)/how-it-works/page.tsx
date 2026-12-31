import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "How It Works", description: "How renting and listing equipment works on Jontropati." };

const RENT = [
  ["Create a customer account", "Use your email or Google. It takes less than a minute."],
  ["Choose equipment and dates", "Search by name, place or category. The booking form checks your dates and shows the total."],
  ["Pay with a card", "You pay on Stripe’s secure page. We hold the equipment for you for about half an hour while you pay."],
  ["Follow your rental", "My Rentals shows the dates, payment and status. After the rental ends you can write a review."],
];
const LIST = [
  ["Create an owner account", "Choose “I want to list equipment” when you register."],
  ["Add your equipment", "Write a clear description, set your price and add a photo."],
  ["Wait for approval", "An admin checks each listing. It appears on the site once it is approved."],
  ["Get bookings", "Your dashboard shows who booked, for how long, and what you earned each month."],
];
const QUESTIONS = [
  ["How is the price worked out?", "The price is for one day, week or month, as shown on the listing. Weekly and monthly rentals are rounded up, so 8 days at a weekly rate counts as 2 weeks."],
  ["What if I don’t finish paying?", "The hold ends by itself and the equipment becomes free again. Nothing is charged."],
  ["Can I cancel?", "You can cancel an unpaid booking yourself from My Rentals. For a paid booking, contact the admin. A cancelled paid booking is refunded to the same card."],
  ["When does a rental start and end?", "Both the start date and the end date are included. The status changes to Ongoing and then to Completed by itself."],
];

export default function HowItWorksPage() {
  return (
    <div className="wrap py-10 lg:py-16">
      <h1 className="section-title">How it works</h1>
      <p className="section-text">Renting takes four steps. So does listing your own equipment.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Steps title="If you want to rent" steps={RENT} href="/equipment" action="Find equipment" />
        <Steps title="If you own equipment" steps={LIST} href="/register?as=owner" action="List your equipment" />
      </div>
      <h2 className="section-title mt-16">Common questions</h2>
      <div className="mt-6 border-t border-border">
        {QUESTIONS.map(([q, a]) => (
          <details key={q} className="group border-b border-border">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
              {q}
              <span aria-hidden className="text-2xl text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[70ch] pb-5 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function Steps({ title, steps, href, action }: { title: string; steps: string[][]; href: string; action: string }) {
  return (
    <section className="flex flex-col">
      <h2 className="text-3xl">{title}</h2>
      <ol className="mt-4 mb-6 space-y-5">
        {steps.map(([name, text], i) => (
          <li key={name} className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded bg-tag font-head text-xl font-bold text-accent-foreground">{i + 1}</span>
            <div>
              <h3 className="text-xl">{name}</h3>
              <p className="text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <ButtonLink href={href} className="mt-auto h-12 sm:self-start">{action}</ButtonLink>
    </section>
  );
}
