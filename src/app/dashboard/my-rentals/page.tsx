import type { Metadata } from "next";
import { cancelBooking } from "@/actions";
import { BOOKING_FILTERS, FilterLinks } from "@/components/dashboard/filter-links";
import { ItemCell, PageTitle } from "@/components/dashboard/page-title";
import { ReviewButton } from "@/components/dashboard/review-button";
import { buttonVariants } from "@heroui/styles";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { StatusChip } from "@/components/ui/status-chip";
import { api } from "@/lib/api";
import { day, money, plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Booking, Page } from "@/lib/types";

export const metadata: Metadata = { title: "My Rentals" };
const PATH = "/dashboard/my-rentals";

export default async function MyRentalsPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  await requireUser(PATH, "customer");
  const { status, page } = await searchParams;
  const list = await api<Page<Booking>>(`/bookings/mine?${new URLSearchParams({ status: status ?? "", page: page ?? "1" })}`);

  return (
    <>
      <PageTitle title="My Rentals" text={plural(list.total, "booking")} />
      <FilterLinks path={PATH} name="status" value={status} options={BOOKING_FILTERS} />
      {list.items.length === 0 ? (
        <Empty title={status ? "No bookings here" : "No rentals yet"} text="When you book equipment, its dates, payment and status appear here.">
          <ButtonLink href="/equipment" className="h-12">Find equipment</ButtonLink>
        </Empty>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="records">
            <thead>
              <tr>
                <th>Equipment</th><th>Start</th><th>End</th><th>Booked on</th><th>Total</th><th>Payment</th><th>Status</th>
                <th><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {list.items.map((b) => (
                <tr key={b._id}>
                  <td className="lead-cell" data-label=""><ItemCell image={b.equipment.image} name={b.equipment.name} note={`Quantity ${b.quantity}`} /></td>
                  <td data-label="Start date" className="whitespace-nowrap">{day(b.startDate)}</td>
                  <td data-label="End date" className="whitespace-nowrap">{day(b.endDate)}</td>
                  <td data-label="Booking date" className="whitespace-nowrap">{day(b.createdAt)}</td>
                  <td data-label="Total price" className="font-semibold">{money(b.amount)}</td>
                  <td data-label="Payment status"><StatusChip status={b.paymentStatus} /></td>
                  <td data-label="Booking status"><StatusChip status={b.status} /></td>
                  <td data-label="">
                    <div className="flex w-full flex-wrap justify-end gap-2 empty:hidden">
                      {b.status === "pending" && (
                        <>
                          <ConfirmButton
                            action={cancelBooking.bind(null, b._id)}
                            title="Cancel this booking?"
                            text={`${b.equipment.name} will be free for other customers. You have not paid anything.`}
                            confirmLabel="Cancel booking"
                            done="Booking cancelled"
                            className="h-11"
                          >
                            Cancel
                          </ConfirmButton>
                          {b.checkoutUrl && <a href={b.checkoutUrl} className={`${buttonVariants({ size: "sm" })} h-11`}>Pay now</a>}
                        </>
                      )}
                      {b.status === "completed" && b.paymentStatus === "paid" && !b.reviewed && <ReviewButton bookingId={b._id} name={b.equipment.name} />}
                    </div>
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
