import type { Metadata } from "next";
import { deleteEquipment } from "@/actions";
import { ItemCell, PageTitle } from "@/components/dashboard/page-title";
import { ButtonLink } from "@/components/ui/button-link";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Empty } from "@/components/ui/empty";
import { StatusChip } from "@/components/ui/status-chip";
import { api } from "@/lib/api";
import { money, plural, UNIT } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Equipment } from "@/lib/types";

export const metadata: Metadata = { title: "My Equipment" };

export default async function MyEquipmentPage() {
  await requireUser("/dashboard/my-equipment", "owner");
  const list = await api<Equipment[]>("/equipment/mine");
  return (
    <>
      <PageTitle title="My Equipment" text={plural(list.length, "listing")}>
        <ButtonLink href="/dashboard/add-equipment" className="h-12 max-sm:hidden">Add equipment</ButtonLink>
      </PageTitle>
      {list.length === 0 ? (
        <Empty title="No equipment yet" text="Add your first item. Customers can book it once an admin approves it.">
          <ButtonLink href="/dashboard/add-equipment" className="h-12">Add equipment</ButtonLink>
        </Empty>
      ) : (
        <div className="panel overflow-hidden">
          <table className="records">
            <thead>
              <tr><th>Equipment</th><th>Category</th><th>Price</th><th>Quantity</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {list.map((e) => (
                <tr key={e._id}>
                  <td className="lead-cell" data-label=""><ItemCell image={e.image} name={e.name} /></td>
                  <td data-label="Category">{e.category}</td>
                  <td data-label="Rental price" className="font-semibold">{money(e.price)} / {UNIT[e.rentalType]}</td>
                  <td data-label="Quantity">{e.quantity}</td>
                  <td data-label="Status"><StatusChip status={e.status} /></td>
                  <td data-label="">
                    <div className="flex w-full flex-wrap justify-end gap-2 lg:flex-nowrap">
                      <ConfirmButton
                        action={deleteEquipment.bind(null, e._id)}
                        title={`Delete ${e.name}?`}
                        text="The listing is removed for good. Past rentals stay in your records."
                        confirmLabel="Delete"
                        done="Equipment deleted"
                        className="h-11 lg:h-9"
                        label={`Delete ${e.name}`}
                      >
                        Delete
                      </ConfirmButton>
                      <ButtonLink href={`/equipment/${e._id}`} variant="outline" size="sm" className="h-11 lg:h-9" aria-label={`View details of ${e.name}`}>View Details</ButtonLink>
                      <ButtonLink href={`/dashboard/edit-equipment/${e._id}`} size="sm" className="h-11 lg:h-9" aria-label={`Update ${e.name}`}>Update</ButtonLink>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
