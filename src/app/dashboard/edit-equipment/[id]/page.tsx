import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { EquipmentForm } from "@/components/dashboard/equipment-form";
import { PageTitle } from "@/components/dashboard/page-title";
import { apiOr404 } from "@/lib/api";
import { requireUser } from "@/lib/session";
import type { EquipmentDetails } from "@/lib/types";

export const metadata: Metadata = { title: "Edit equipment" };

export default async function EditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/dashboard/edit-equipment/${id}`);
  if (user.role === "customer") redirect("/dashboard");
  const item = await apiOr404<EquipmentDetails>(`/equipment/${encodeURIComponent(id)}`);
  const isAdmin = user.role === "admin";
  if (!isAdmin && item.ownerId !== user.id) notFound();
  return (
    <>
      <PageTitle title="Edit equipment" text={item.name} />
      <EquipmentForm
        item={item}
        owner={item.owner ?? undefined}
        returnTo={isAdmin ? "/dashboard/all-equipment" : "/dashboard/my-equipment"}
        note={isAdmin ? undefined : "After you save, an admin checks the listing again before customers see it."}
      />
    </>
  );
}
