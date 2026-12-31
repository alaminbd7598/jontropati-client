import type { Metadata } from "next";
import { setFavorite } from "@/actions";
import { ItemCell, PageTitle } from "@/components/dashboard/page-title";
import { ButtonLink } from "@/components/ui/button-link";
import { ActionButton } from "@/components/ui/confirm-button";
import { Empty } from "@/components/ui/empty";
import { api } from "@/lib/api";
import { money, plural, UNIT } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { EquipmentCardData } from "@/lib/types";

export const metadata: Metadata = { title: "Favorites" };

export default async function FavoritesPage() {
  await requireUser("/dashboard/favorites", "customer");
  const list = await api<{ _id: string; equipment: EquipmentCardData }[]>("/favorites");
  return (
    <>
      <PageTitle title="Favorites" text={plural(list.length, "saved item")} />
      {list.length === 0 ? (
        <Empty title="Nothing saved yet" text="Tap the heart on any equipment to keep it here for later.">
          <ButtonLink href="/equipment" className="h-12">Find equipment</ButtonLink>
        </Empty>
      ) : (
        <div className="panel overflow-hidden">
          <table className="records">
            <thead>
              <tr><th>Equipment</th><th>Category</th><th>Location</th><th>Price</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {list.map(({ _id, equipment: e }) => (
                <tr key={_id}>
                  <td className="lead-cell" data-label=""><ItemCell image={e.image} name={e.name} /></td>
                  <td data-label="Category">{e.category}</td>
                  <td data-label="Location">{e.location}</td>
                  <td data-label="Price" className="font-semibold">{money(e.price)} / {UNIT[e.rentalType]}</td>
                  <td data-label="">
                    <div className="flex w-full justify-end gap-2">
                      <ActionButton action={setFavorite.bind(null, e._id, false)} done="Removed from favorites" className="h-11" label={`Remove ${e.name}`}>Remove</ActionButton>
                      <ButtonLink href={`/equipment/${e._id}`} size="sm" className="h-11" aria-label={`View details of ${e.name}`}>View Details</ButtonLink>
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
