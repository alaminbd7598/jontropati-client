import Link from "next/link";
import { UserAvatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button-link";
import type { SessionUser } from "@/lib/session";
import { Logo } from "./logo";
import { LogoutButton } from "./logout-button";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

const link = "flex h-[4.5rem] items-center border-b-[3px] border-transparent pt-[3px] font-semibold hover:border-border";

export function Header({ user }: { user: SessionUser | null }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          <NavLink href="/" exact className={link} active="border-tag!">Home</NavLink>
          <NavLink href="/equipment" className={link} active="border-tag!">All Equipment</NavLink>
          <NavLink href="/how-it-works" className={link} active="border-tag!">How It Works</NavLink>
          {user && <NavLink href="/dashboard" className={link} active="border-tag!">Dashboard</NavLink>}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <Link href="/dashboard/profile" aria-label="Your profile" className="rounded">
                <UserAvatar name={user.name} image={user.image} />
              </Link>
              <LogoutButton className="hidden h-11 lg:inline-flex" />
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="outline" className="hidden h-11 lg:inline-flex">Login</ButtonLink>
              <ButtonLink href="/register" className="h-11">Register</ButtonLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
