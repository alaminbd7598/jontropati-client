import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ChartCard } from "@/components/dashboard/charts";
import { Figures } from "@/components/dashboard/figures";
import { PageTitle } from "@/components/dashboard/page-title";
import { ButtonLink } from "@/components/ui/button-link";
import { api } from "@/lib/api";
import { money } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

interface AdminStats {
  totalUsers: number;
  totalEquipment: number;
  pendingApprovals: number;
  totalBookings: number;
  completedRentals: number;
  totalRevenue: number;
  byCategory: { category: string; count: number }[];
  monthly: { month: string; bookings: number; revenue: number }[];
}
interface OwnerStats {
  totalEquipment: number;
  pendingApprovals: number;
  activeRentals: number;
  completedRentals: number;
  totalEarnings: number;
  topEquipment: { name: string; earned: number }[];
  monthly: { month: string; earnings: number; rentals: number }[];
}

const count = (n: number) => n.toLocaleString("en-US");

export default async function DashboardPage() {
  const user = await requireUser("/dashboard");
  if (user.role === "customer") redirect("/dashboard/my-rentals");
  return user.role === "admin" ? <AdminOverview /> : <OwnerOverview name={user.name} />;
}

async function AdminOverview() {
  const s = await api<AdminStats>("/analytics/admin");
  return (
    <>
      <PageTitle title="Platform overview" text="Users, listings, bookings and payments across the site." />
      <Figures
        main={{ label: "Total revenue", value: money(s.totalRevenue), note: "All paid rentals. Refunds are left out." }}
        items={[
          { label: "Total users", value: count(s.totalUsers), href: "/dashboard/all-users" },
          { label: "Total equipment", value: count(s.totalEquipment), href: "/dashboard/all-equipment" },
          { label: "Pending approvals", value: count(s.pendingApprovals), href: "/dashboard/all-equipment?status=pending" },
          { label: "Total bookings", value: count(s.totalBookings), href: "/dashboard/all-rentals" },
          { label: "Completed rentals", value: count(s.completedRentals), href: "/dashboard/all-rentals?status=completed" },
        ]}
      />
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <ChartCard title="Monthly bookings" name="Bookings" unit="count" data={s.monthly.map((m) => ({ label: m.month, value: m.bookings }))} />
        <ChartCard title="Monthly revenue" name="Revenue" unit="money" data={s.monthly.map((m) => ({ label: m.month, value: m.revenue }))} />
        <div className="xl:col-span-2">
          <ChartCard title="Equipment by category" name="Items" unit="count" layout="rows" data={s.byCategory.map((c) => ({ label: c.category, value: c.count }))} />
        </div>
      </div>
    </>
  );
}

async function OwnerOverview({ name }: { name: string }) {
  const s = await api<OwnerStats>("/analytics/owner");
  return (
    <>
      <PageTitle title={`Hello, ${name}`} text="How your equipment is doing.">
        <ButtonLink href="/dashboard/add-equipment" className="h-12 max-sm:hidden">Add equipment</ButtonLink>
      </PageTitle>
      <Figures
        main={{ label: "Total earnings", value: money(s.totalEarnings), note: "From all paid rentals." }}
        items={[
          { label: "Equipment listed", value: count(s.totalEquipment), href: "/dashboard/my-equipment" },
          { label: "Active rentals", value: count(s.activeRentals), href: "/dashboard/equipment-rentals" },
          { label: "Completed rentals", value: count(s.completedRentals), href: "/dashboard/equipment-rentals?status=completed" },
        ]}
      />
      {s.pendingApprovals > 0 && (
        <p className="mt-4 text-muted">
          {s.pendingApprovals === 1 ? "1 listing is" : `${s.pendingApprovals} listings are`} waiting for admin approval.
        </p>
      )}
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <ChartCard title="Monthly earnings" name="Earnings" unit="money" data={s.monthly.map((m) => ({ label: m.month, value: m.earnings }))} />
        <ChartCard title="Best earning equipment" name="Earned" unit="money" layout="rows" data={s.topEquipment.map((t) => ({ label: t.name, value: t.earned }))} />
      </div>
    </>
  );
}
