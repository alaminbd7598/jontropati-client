"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "@/lib/types";
import { tabsFor } from "./menu";

/** The phone's main navigation, within reach of one thumb. */
export function TabBar({ role }: { role?: Role }) {
  const path = usePathname();
  const tabs = tabsFor(role);
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 bg-navy pb-[env(safe-area-inset-bottom)] text-white lg:hidden"
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}>
        {tabs.map(({ href, tab, icon: Icon, exact }) => {
          const on = exact ? path === href : path === href || path.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-1 border-t-[3px] text-[0.8rem] font-semibold active:bg-navy-soft ${
                  on ? "border-tag text-tag" : "border-transparent text-white/80"
                }`}
              >
                <Icon size={22} aria-hidden />
                {tab}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
