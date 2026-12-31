"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { DASHBOARD } from "@/components/layout/menu";
import { NavLink } from "@/components/layout/nav-link";
import type { Role } from "@/lib/types";

const row = "flex h-12 items-center gap-3 border-l-[3px] border-transparent px-5 font-semibold text-muted hover:bg-surface-secondary hover:text-foreground";

export function SideNav({ role }: { role: Role }) {
  return (
    <nav aria-label="Dashboard" className="flex flex-1 flex-col overflow-y-auto py-4">
      {DASHBOARD[role].map(({ href, label, icon: Icon, exact }) => (
        <NavLink key={href} href={href} exact={exact} className={row} active="border-tag! bg-surface-tertiary text-foreground!">
          <Icon size={20} aria-hidden /> {label}
        </NavLink>
      ))}
      <Link href="/" className={`${row} mt-auto`}><ExternalLink size={20} aria-hidden /> Back to site</Link>
    </nav>
  );
}
