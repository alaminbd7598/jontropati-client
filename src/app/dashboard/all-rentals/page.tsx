import type { Metadata } from "next";
import { BookingStatusSelect } from "@/components/dashboard/admin-selects";
import { BOOKING_FILTERS, FilterLinks } from "@/components/dashboard/filter-links";
import { ItemCell, PageTitle, PeriodCell, PersonCell } from "@/components/dashboard/page-title";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { StatusChip } from "@/components/ui/status-chip";
import { api } from "@/lib/api";
import { money, plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Booking, Page } from "@/lib/types";

export const metadata: Metadata = { title: "All Rentals" };
const PATH = "/dashboard/all-rentals";

export default async function AllRentalsPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  await requireUser(PATH, "admin");
  const { status, page } = await searchParams;
  const list = await api<Page<Booking>>(`/bookings/all?${new URLSearchParams({ status: status ?? "", page: page ?? "1" })}`);
  return (
    <>
      <PageTitle title="All Rentals" text={plural(list.total, "booking")} />
      <FilterLinks path={PATH} name="status" value={status} options={BOOKING_FILTERS} />
      {list.items.length === 0 ? (
        <Empty title="No bookings here" text="Bookings with this status will appear in this list." />
      ) : (
        <div className="panel overflow-x-auto">
          <table className="records">
            <thead>
              <tr><th>Equipment</th><th>Customer</th><th>Owner</th><th>Duration</th><th>Amount</th><th>Payment</th><th>Status</th><th>Change</th></tr>
            </thead>
            <tbody>
              {list.items.map((b) => (
                <tr key={b._id}>
                  <td className="lead-cell" data-label=""><ItemCell image={b.equipment.image} name={b.equipment.name} note={`Quantity ${b.quantity}`} /></td>
                  <td data-label="Customer"><PersonCell {...b.customer} /></td>
                  <td data-label="Owner"><PersonCell {...b.owner} /></td>
                  <td data-label="Duration">
                    <PeriodCell start={b.startDate} end={b.endDate} days={b.days} />
                  </td>
                  <td data-label="Amount" className="font-semibold">{money(b.amount)}</td>
                  <td data-label="Payment status"><StatusChip status={b.paymentStatus} /></td>
                  <td data-label="Booking status"><StatusChip status={b.status} /></td>
                  <td data-label="Change" className={["completed", "cancelled"].includes(b.status) ? "max-xl:hidden!" : ""}>
                    <BookingStatusSelect bookingId={b._id} status={b.status} paid={b.paymentStatus === "paid"} />
                  </td>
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
