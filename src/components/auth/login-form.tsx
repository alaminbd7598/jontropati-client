"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { PasswordField } from "./password-field";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    setBusy(true);
    setError(null);
    const { error: problem } = await authClient.signIn.email({ email, password });
    if (problem) {
      setBusy(false);
      const message = problem.message ?? "We could not log you in. Please try again.";
      setError(message);
      toast.danger(message);
      return;
    }
    toast.success("You are logged in");
    router.push(next);
    router.refresh();
  };

  return (
    <form method="post" onSubmit={submit} className="space-y-4">
      <label className="block font-semibold">
        Email
        <input name="email" type="email" autoComplete="email" required className="field mt-1.5 h-12 font-normal" />
      </label>
      <PasswordField value={password} onChange={setPassword} autoComplete="current-password" error={error} />
      <Button type="submit" fullWidth className="h-12" isDisabled={busy}>{busy ? "Logging in…" : "Login"}</Button>
    </form>
  );
}
