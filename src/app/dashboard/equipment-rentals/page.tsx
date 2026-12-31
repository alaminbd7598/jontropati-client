import type { Metadata } from "next";
import { BOOKING_FILTERS, FilterLinks } from "@/components/dashboard/filter-links";
import { ItemCell, PageTitle, PeriodCell, PersonCell } from "@/components/dashboard/page-title";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { StatusChip } from "@/components/ui/status-chip";
import { api } from "@/lib/api";
import { money, plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Booking, Page } from "@/lib/types";

export const metadata: Metadata = { title: "My Equipment Rental" };
const PATH = "/dashboard/equipment-rentals";

export default async function EquipmentRentalsPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  await requireUser(PATH, "owner");
  const { status, page } = await searchParams;
  const list = await api<Page<Booking>>(`/bookings/owner?${new URLSearchParams({ status: status ?? "", page: page ?? "1" })}`);
  return (
    <>
      <PageTitle title="My Equipment Rental" text={`${plural(list.total, "booking")} for your equipment`} />
      <FilterLinks path={PATH} name="status" value={status} options={BOOKING_FILTERS} />
      {list.items.length === 0 ? (
        <Empty title="No bookings here" text="When a customer books your equipment, it appears in this list." />
      ) : (
        <div className="panel overflow-hidden">
          <table className="records">
            <thead>
              <tr><th>Equipment</th><th>Customer</th><th>Rental duration</th><th>Quantity</th><th>Amount</th><th>Payment</th><th>Status</th></tr>
            </thead>
            <tbody>
              {list.items.map((b) => (
                <tr key={b._id}>
                  <td className="lead-cell" data-label=""><ItemCell image={b.equipment.image} name={b.equipment.name} note={b.equipment.category} /></td>
                  <td data-label="Customer">
                    <span className="min-w-0">
                      <PersonCell {...b.customer} />
                      <span className="mt-1 block text-sm text-muted">{b.phone}<br />{b.address}</span>
                      {b.notes && <span className="mt-1 block text-sm">Note: {b.notes}</span>}
                    </span>
                  </td>
                  <td data-label="Rental duration">
                    <PeriodCell start={b.startDate} end={b.endDate} days={b.days} />
                  </td>
                  <td data-label="Quantity">{b.quantity}</td>
                  <td data-label="Total amount" className="font-semibold">{money(b.amount)}</td>
                  <td data-label="Payment status"><StatusChip status={b.paymentStatus} /></td>
                  <td data-label="Booking status"><StatusChip status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={list.page} pages={list.pages} path={PATH} params={{ status }} />
    </>
  );
}
