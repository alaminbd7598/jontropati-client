"use client";

import { Button, toast } from "@heroui/react";
import { ImagePlus } from "lucide-react";
import { useId, useRef, useState } from "react";

export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.set("image", file);
  const res = await fetch("/api/upload", { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.url) throw new Error(data?.message ?? "The image could not be uploaded.");
  return data.url;
}

interface Props {
  label: string;
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
}

/** Takes a photo from the device (stored on imgbb) or a direct link. */
export function ImageField({ label, value, onChange, required }: Props) {
  const id = useId();
  const picker = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const choose = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadImage(file));
      toast.success("Image uploaded");
    } catch (err) {
      toast.danger((err as Error).message);
    } finally {
      setBusy(false);
      if (picker.current) picker.current.value = "";
    }
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="flex gap-3">
        <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded border border-border bg-surface-tertiary text-muted">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="size-full object-cover" />
          ) : (
            <ImagePlus size={26} aria-hidden />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input ref={picker} type="file" accept="image/*" hidden onChange={(e) => choose(e.target.files?.[0])} />
          <Button variant="outline" className="h-11" isDisabled={busy} onPress={() => picker.current?.click()}>
            {busy ? "Uploading…" : "Upload a photo"}
          </Button>
          <input
            id={id}
            className="field"
            type="url"
            inputMode="url"
            required={required}
            value={value}
            placeholder="or paste an image link"
            onChange={(e) => onChange(e.target.value.trim())}
          />
        </div>
      </div>
    </div>
  );
}
