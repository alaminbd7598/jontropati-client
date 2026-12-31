import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { LogoutButton } from "@/components/layout/logout-button";
import { SideNav } from "@/components/dashboard/side-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserAvatar } from "@/components/ui/avatar";
import { getUser } from "@/lib/session";

const ROLE = { customer: "Customer", owner: "Equipment owner", admin: "Admin" };

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getUser();
  // Each page sends visitors to login itself, so they return to the exact page they opened.
  if (!user) return children;
  return (
    <div className="flex min-h-dvh flex-1">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-[4.5rem] items-center border-b border-border px-5"><Logo /></div>
        <SideNav role={user.role} />
        <div className="border-t border-border p-4">
          <Link href="/dashboard/profile" className="flex items-center gap-3 rounded">
            <UserAvatar name={user.name} image={user.image} size={44} />
            <span className="min-w-0">
              <span className="block truncate font-semibold">{user.name}</span>
              <span className="block text-sm text-muted">{ROLE[user.role]}</span>
            </span>
          </Link>
          <div className="mt-4 flex gap-2">
            <LogoutButton className="h-11 flex-1" />
            <ThemeToggle />
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:hidden">
          <Logo />
          <div className="flex items-center gap-2">
            <Link href="/equipment" className="flex h-11 items-center px-2 font-semibold text-link">View site</Link>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">{children}</main>
      </div>
    </div>
  );
}
