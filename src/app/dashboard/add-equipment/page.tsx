import type { Metadata } from "next";
import { EquipmentForm } from "@/components/dashboard/equipment-form";
import { PageTitle } from "@/components/dashboard/page-title";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Add Equipment" };

export default async function AddEquipmentPage() {
  const user = await requireUser("/dashboard/add-equipment", "owner");
  return (
    <>
      <PageTitle title="Add Equipment" text="Clear photos and honest terms bring more bookings." />
      <EquipmentForm
        owner={{ name: user.name, email: user.email }}
        returnTo="/dashboard/my-equipment"
        note="New equipment starts as Pending. Customers see it after an admin approves it."
      />
    </>
  );
}
