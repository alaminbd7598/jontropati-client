import type { Metadata } from "next";
import { deleteEquipment, setEquipmentStatus } from "@/actions";
import { EQUIPMENT_FILTERS, FilterLinks } from "@/components/dashboard/filter-links";
import { ItemCell, PageTitle, PersonCell } from "@/components/dashboard/page-title";
import { ButtonLink } from "@/components/ui/button-link";
import { ActionButton, ConfirmButton } from "@/components/ui/confirm-button";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { StatusChip } from "@/components/ui/status-chip";
import { api } from "@/lib/api";
import { money, plural, UNIT } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Equipment, Page } from "@/lib/types";

export const metadata: Metadata = { title: "All Equipment" };
const PATH = "/dashboard/all-equipment";

export default async function AdminEquipmentPage({ searchParams }: { searchParams: Promise<{ status?: string; page?: string }> }) {
  await requireUser(PATH, "admin");
  const { status, page } = await searchParams;
  const list = await api<Page<Equipment>>(`/equipment/all?${new URLSearchParams({ status: status ?? "", page: page ?? "1" })}`);
  return (
    <>
      <PageTitle title="All Equipment" text={plural(list.total, "listing")} />
      <FilterLinks path={PATH} name="status" value={status} options={EQUIPMENT_FILTERS} />
      {list.items.length === 0 ? (
        <Empty title="Nothing here" text={status === "pending" ? "Every listing has been checked." : "No listings have this status."} />
      ) : (
        <div className="panel overflow-x-auto">
          <table className="records">
            <thead>
              <tr><th>Equipment</th><th>Owner</th><th>Price</th><th>Quantity</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {list.items.map((e) => (
                <tr key={e._id}>
                  <td className="lead-cell" data-label=""><ItemCell image={e.image} name={e.name} note={e.category} /></td>
                  <td data-label="Owner"><PersonCell name={e.owner?.name} email={e.owner?.email} /></td>
                  <td data-label="Rental price" className="font-semibold">{money(e.price)} / {UNIT[e.rentalType]}</td>
                  <td data-label="Quantity">{e.quantity}</td>
                  <td data-label="Status"><StatusChip status={e.status} /></td>
                  <td data-label="">
                    <div className="flex w-full flex-wrap justify-end gap-2 max-sm:gap-1.5 max-sm:*:px-2.5">
                      <ConfirmButton
                        action={deleteEquipment.bind(null, e._id)}
                        title={`Delete ${e.name}?`}
                        text="The listing is removed for good. Past rentals stay in the records."
                        confirmLabel="Delete"
                        done="Equipment deleted"
                        className="h-11 lg:h-9"
                        label={`Delete ${e.name}`}
                      >
                        Delete
                      </ConfirmButton>
                      <ButtonLink href={`/dashboard/edit-equipment/${e._id}`} variant="outline" size="sm" className="h-11 lg:h-9" aria-label={`Update ${e.name}`}>Update</ButtonLink>
                      {e.status !== "rejected" && (
                        <ActionButton action={setEquipmentStatus.bind(null, e._id, "rejected")} done="Listing rejected" className="h-11 lg:h-9" label={`Reject ${e.name}`}>Reject</ActionButton>
                      )}
                      {e.status !== "approved" && (
                        <ActionButton action={setEquipmentStatus.bind(null, e._id, "approved")} done="Listing approved" variant="primary" className="h-11 lg:h-9" label={`Approve ${e.name}`}>Approve</ActionButton>
                      )}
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
