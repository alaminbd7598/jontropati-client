import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { Logo } from "./logo";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const shareUrl = encodeURIComponent(site ? `https://${site}` : "http://localhost:3000");
const SHARE = [
  {
    name: "X",
    href: `https://x.com/intent/post?text=${encodeURIComponent("Rent equipment by the day, week or month on Jontropati")}&url=${shareUrl}`,
    path: "M18.9 2h3.4l-7.4 8.5L23.6 22h-6.8l-5.3-7-6.1 7H2l7.9-9.1L1.6 2h7l4.8 6.4L18.9 2Zm-1.2 18h1.9L7.6 3.9h-2L17.7 20Z",
  },
  {
    name: "Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    path: "M14 22v-8.2h2.8l.5-3.4H14V8.3c0-1 .4-1.8 1.9-1.8h1.6v-3c-.3 0-1.3-.2-2.5-.2-2.6 0-4.3 1.6-4.3 4.4v2.7H7.8v3.4h2.9V22H14Z",
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:py-12">
        <div className="max-md:col-span-2">
          <Logo onDark />
          <p className="mt-4 max-w-[38ch] text-white/80">
            Rent working equipment from local owners across Bangladesh. Pay for the days you need, and nothing after.
          </p>
          <div className="mt-5 flex gap-2">
            {SHARE.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Share on ${s.name}`}
                className="grid size-11 place-items-center rounded bg-navy-soft hover:bg-tag hover:text-accent-foreground"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Categories">
          <h2 className="text-xl">Categories</h2>
          <ul className="mt-2">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/equipment?category=${encodeURIComponent(c)}`} className="inline-block py-1.5 text-white/80 hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site">
          <h2 className="text-xl">Jontropati</h2>
          <ul className="mt-2">
            {[
              ["/equipment", "All Equipment"],
              ["/how-it-works", "How It Works"],
              ["/register?as=owner", "List your equipment"],
              ["/dashboard", "Dashboard"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href!} className="inline-block py-1.5 text-white/80 hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-5 text-sm text-white/75">
          © 2026 Jontropati. Payments run in Stripe test mode, so no real money moves. Photos from Unsplash.
        </p>
      </div>
    </footer>
  );
}
