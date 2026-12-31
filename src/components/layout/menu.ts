import {
  BarChart3, CirclePlus, ClipboardList, Heart, House, Info, LogIn, Search, Truck, UserRound, Users, type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/types";

export interface MenuItem {
  href: string;
  label: string;
  /** Shorter name for the phone tab bar */
  tab: string;
  icon: LucideIcon;
  exact?: boolean;
}

export const DASHBOARD: Record<Role, MenuItem[]> = {
  customer: [
    { href: "/dashboard/my-rentals", label: "My Rentals", tab: "Rentals", icon: ClipboardList },
    { href: "/dashboard/favorites", label: "Favorites", tab: "Saved", icon: Heart },
    { href: "/dashboard/profile", label: "Profile", tab: "Me", icon: UserRound },
  ],
  owner: [
    { href: "/dashboard", label: "Overview", tab: "Overview", icon: BarChart3, exact: true },
    { href: "/dashboard/my-equipment", label: "My Equipment", tab: "Items", icon: Truck },
    { href: "/dashboard/add-equipment", label: "Add Equipment", tab: "Add", icon: CirclePlus },
    { href: "/dashboard/equipment-rentals", label: "My Equipment Rental", tab: "Rentals", icon: ClipboardList },
    { href: "/dashboard/profile", label: "My Profile", tab: "Me", icon: UserRound },
  ],
  admin: [
    { href: "/dashboard", label: "Overview", tab: "Overview", icon: BarChart3, exact: true },
    { href: "/dashboard/all-users", label: "All Users", tab: "Users", icon: Users },
    { href: "/dashboard/all-equipment", label: "All Equipment", tab: "Items", icon: Truck },
    { href: "/dashboard/all-rentals", label: "All Rentals", tab: "Rentals", icon: ClipboardList },
    { href: "/dashboard/profile", label: "My Profile", tab: "Me", icon: UserRound },
  ],
};

const HOME: MenuItem = { href: "/", label: "Home", tab: "Home", icon: House, exact: true };
const BROWSE: MenuItem = { href: "/equipment", label: "All Equipment", tab: "Browse", icon: Search };

/** What the phone tab bar shows. Owners and admins work in the dashboard, so theirs opens there. */
export function tabsFor(role?: Role): MenuItem[] {
  if (role === "customer") return [HOME, BROWSE, ...DASHBOARD.customer];
  if (role) return DASHBOARD[role];
  return [
    HOME,
    BROWSE,
    { href: "/how-it-works", label: "How It Works", tab: "How it works", icon: Info },
    { href: "/login", label: "Login", tab: "Login", icon: LogIn },
  ];
}
