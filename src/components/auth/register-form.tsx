"use client";

import { Button, toast } from "@heroui/react";
import { ImagePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { saveProfile } from "@/actions";
import { uploadImage } from "@/components/ui/image-field";
import { authClient } from "@/lib/auth-client";
import { passwordProblem } from "@/lib/validation";
import { PasswordField } from "./password-field";

export function RegisterForm({ next, asOwner }: { next: string; asOwner: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [owner, setOwner] = useState(asOwner);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!photo) return setPreview("");
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const problem = passwordProblem(password);
    setError(problem);
    if (problem) {
      toast.danger(problem);
      return;
    }
    const name = String(data.get("name")).trim();
    setBusy(true);
    const { error: failed } = await authClient.signUp.email({
      name,
      email: String(data.get("email")).trim(),
      password,
      image: link || undefined,
      // Extra field read by the server when it picks the role.
      ...({ joinAsOwner: owner } as object),
    });
    if (failed) {
      setBusy(false);
      toast.danger(failed.message ?? "We could not create your account. Please try again.");
      return;
    }
    // Uploads need an account, so a chosen file is added right after registering.
    if (photo) {
      try {
        const image = await uploadImage(photo);
        const saved = await saveProfile({ name, image, phone: "", address: "" });
        if (!saved.ok) throw new Error(saved.message);
      } catch (err) {
        toast.warning(`Your account is ready, but the photo was not saved. ${(err as Error).message}`);
      }
    }
    toast.success("Your account is ready");
    router.push(owner && next === "/" ? "/dashboard" : next);
    router.refresh();
  };

  return (
    <form method="post" onSubmit={submit} className="space-y-4">
      <fieldset>
        <legend className="mb-1.5 font-semibold">I want to</legend>
        <div className="grid grid-cols-2 gap-3">
          {[["Rent equipment", false], ["List equipment", true]].map(([text, value]) => (
            <label
              key={String(text)}
              className={`flex min-h-12 cursor-pointer items-center justify-center rounded border-2 px-2 text-center font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
                owner === value ? "border-tag bg-tag text-accent-foreground" : "border-border"
              }`}
            >
              <input type="radio" name="kind" className="sr-only" checked={owner === value} onChange={() => setOwner(value as boolean)} />
              {text}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block font-semibold">
        Name
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} className="field mt-1.5 h-12 font-normal" />
      </label>
      <label className="block font-semibold">
        Email
        <input name="email" type="email" autoComplete="email" required className="field mt-1.5 h-12 font-normal" />
      </label>
      <div>
        <p className="mb-1.5 font-semibold">Photo <span className="font-normal text-muted">(optional)</span></p>
        <div className="flex items-center gap-3">
          <label className="grid size-14 shrink-0 cursor-pointer place-items-center overflow-hidden rounded border border-border bg-surface-tertiary text-muted">
            {preview || link ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview || link} alt="Your photo" className="size-full object-cover" />
            ) : (
              <ImagePlus size={22} aria-hidden />
            )}
            <input
              type="file"
              accept="image/*"
              aria-label="Upload a photo"
              className="sr-only"
              onChange={(e) => {
                setPhoto(e.target.files?.[0] ?? null);
                setLink("");
              }}
            />
          </label>
          <input
            type="url"
            aria-label="Photo link"
            placeholder="Tap the box to upload, or paste a link"
            value={link}
            onChange={(e) => {
              setLink(e.target.value.trim());
              setPhoto(null);
            }}
            className="field h-12"
          />
        </div>
      </div>
      <div>
        <PasswordField value={password} onChange={(v) => { setPassword(v); if (error) setError(passwordProblem(v)); }} autoComplete="new-password" error={error} />
        {!error && <p className="mt-1.5 text-muted">At least 6 characters, with an uppercase and a lowercase letter.</p>}
      </div>
      <Button type="submit" fullWidth className="h-12" isDisabled={busy}>{busy ? "Creating your account…" : "Create account"}</Button>
    </form>
  );
}
