import type { Metadata } from "next";
import { PageTitle } from "@/components/dashboard/page-title";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { LogoutButton } from "@/components/layout/logout-button";
import { api } from "@/lib/api";
import { requireUser } from "@/lib/session";
import type { UserRow } from "@/lib/types";

export const metadata: Metadata = { title: "My Profile" };

export default async function ProfilePage() {
  await requireUser("/dashboard/profile");
  const me = await api<UserRow>("/users/me");
  return (
    <>
      <PageTitle title="My Profile" text="Your phone and address fill in the booking form for you." />
      <ProfileForm
        user={{ name: me.name, email: me.email, image: me.image ?? "", phone: me.phone ?? "", address: me.address ?? "" }}
      />
      <LogoutButton className="mt-5 h-12 w-full lg:hidden" />
    </>
  );
}
