"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { saveProfile } from "@/actions";
import { ImageField } from "@/components/ui/image-field";

interface Props {
  user: { name: string; email: string; image: string; phone: string; address: string };
}

export function ProfileForm({ user }: Props) {
  const router = useRouter();
  const [image, setImage] = useState(user.image);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    const result = await saveProfile({
      name: String(data.get("name")),
      phone: String(data.get("phone")),
      address: String(data.get("address")),
      image,
    });
    setBusy(false);
    if (!result.ok) {
      toast.danger(result.message);
      return;
    }
    toast.success("Profile saved");
    router.refresh();
  };

  return (
    <form method="post" onSubmit={submit} className="panel max-w-2xl space-y-4 p-4 sm:p-6">
      <ImageField label="Photo" value={image} onChange={setImage} />
      <label className="block font-semibold">
        Name
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} defaultValue={user.name} className="field mt-1.5 h-12 font-normal" />
      </label>
      <label className="block font-semibold">
        Email
        <input type="email" disabled defaultValue={user.email} className="field mt-1.5 h-12 font-normal" />
        <span className="mt-1 block font-normal text-muted">You log in with this email, so it can’t be changed.</span>
      </label>
      <label className="block font-semibold">
        Phone
        <input name="phone" type="tel" autoComplete="tel" pattern="\+?[\d\s\-]{7,18}" title="A phone number such as 01712 345678" defaultValue={user.phone} className="field mt-1.5 h-12 font-normal" />
      </label>
      <label className="block font-semibold">
        Address
        <textarea name="address" autoComplete="street-address" maxLength={300} defaultValue={user.address} className="field mt-1.5 font-normal" />
      </label>
      <Button type="submit" className="h-12 max-sm:w-full" isDisabled={busy}>{busy ? "Saving…" : "Save changes"}</Button>
    </form>
  );
}
