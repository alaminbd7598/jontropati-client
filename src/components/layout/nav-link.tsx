"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function NavLink({ href, children, className, active, exact }: { href: string; children: ReactNode; className: string; active: string; exact?: boolean }) {
  const path = usePathname();
  const on = exact ? path === href : path === href || path.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={on ? "page" : undefined} className={`${className} ${on ? active : ""}`}>
      {children}
    </Link>
  );
}
