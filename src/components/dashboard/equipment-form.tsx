"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { saveEquipment } from "@/actions";
import { ImageField } from "@/components/ui/image-field";
import { CATEGORIES, CONDITIONS, RENTAL_TYPES, type Equipment } from "@/lib/types";

interface Props {
  item?: Equipment;
  owner?: { name: string; email: string };
  returnTo: string;
  /** Said under the button, so nobody is surprised by the approval step. */
  note?: string;
}

const NAMES = ["name", "description", "category", "location", "price", "rentalType", "quantity", "condition", "brand", "model", "terms"];

export function EquipmentForm({ item, owner, returnTo, note }: Props) {
  const router = useRouter();
  const [image, setImage] = useState(item?.image ?? "");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    const result = await saveEquipment(item?._id ?? null, {
      ...Object.fromEntries(NAMES.map((n) => [n, data.get(n)])),
      image,
    });
    if (!result.ok) {
      setBusy(false);
      toast.danger(result.message);
      return;
    }
    toast.success(item ? "Changes saved" : "Equipment added. It is waiting for approval.");
    router.push(returnTo);
    router.refresh();
  };

  return (
    <form method="post" onSubmit={submit} className="panel max-w-3xl p-4 sm:p-6">
      <Group title="The equipment">
        <div className="sm:col-span-2"><ImageField label="Photo" value={image} onChange={setImage} required /></div>
        <Input label="Name" name="name" defaultValue={item?.name} minLength={3} maxLength={100} wide />
        <label className="block font-semibold sm:col-span-2">
          Description
          <textarea name="description" required minLength={20} maxLength={3000} defaultValue={item?.description} className="field mt-1.5 font-normal" />
        </label>
        <Select label="Category" name="category" options={CATEGORIES} defaultValue={item?.category} />
        <Select label="Condition" name="condition" options={CONDITIONS} defaultValue={item?.condition} />
        <Input label="Brand" name="brand" defaultValue={item?.brand} maxLength={60} />
        <Input label="Model" name="model" defaultValue={item?.model} maxLength={60} />
      </Group>
      <Group title="Price and stock">
        <Input label="Rental price (৳)" name="price" type="number" min={1} max={500000} inputMode="numeric" defaultValue={item?.price} />
        <Select label="Rental type" name="rentalType" options={RENTAL_TYPES} defaultValue={item?.rentalType} />
        <Input label="Available quantity" name="quantity" type="number" min={1} max={1000} inputMode="numeric" defaultValue={item?.quantity ?? 1} />
        <Input label="Location" name="location" defaultValue={item?.location} minLength={2} maxLength={100} placeholder="City or district" />
      </Group>
      <Group title="Terms">
        <label className="block font-semibold sm:col-span-2">
          Terms and conditions
          <textarea
            name="terms"
            required
            minLength={10}
            maxLength={3000}
            defaultValue={item?.terms}
            placeholder="Deposit, delivery, fuel, damage and late return"
            className="field mt-1.5 font-normal"
          />
        </label>
      </Group>
      {owner && (
        <Group title="Owner">
          <p className="sm:col-span-2">
            <span className="font-semibold">{owner.name}</span>
            <span className="block text-muted">{owner.email}</span>
          </p>
        </Group>
      )}
      {note && <p className="mb-4 text-muted">{note}</p>}
      <div className="grid gap-3 sm:flex">
        <Button type="submit" className="h-12 max-sm:w-full" isDisabled={busy}>
          {busy ? "Saving…" : item ? "Save changes" : "Add equipment"}
        </Button>
        {item && <Button variant="outline" className="h-12 max-sm:w-full" onPress={() => router.push(returnTo)}>Cancel</Button>}
      </div>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="mb-7 grid gap-4 sm:grid-cols-2">
      <legend className="mb-3 font-head text-2xl font-bold">{title}</legend>
      {children}
    </fieldset>
  );
}

function Input({ label, wide, ...props }: { label: string; wide?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block font-semibold ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      <input required {...props} className="field mt-1.5 h-12 font-normal" />
    </label>
  );
}

function Select({ label, name, options, defaultValue }: { label: string; name: string; options: readonly string[]; defaultValue?: string }) {
  return (
    <label className="block font-semibold">
      {label}
      <select name={name} required defaultValue={defaultValue ?? ""} className="field mt-1.5 h-12 font-normal">
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
