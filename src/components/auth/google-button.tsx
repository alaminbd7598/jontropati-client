"use client";

import { Button, toast } from "@heroui/react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function GoogleButton({ next }: { next: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <Button
      variant="outline"
      fullWidth
      className="h-12"
      isDisabled={busy}
      onPress={async () => {
        setBusy(true);
        const { error } = await authClient.signIn.social({
          provider: "google",
          callbackURL: `/welcome?next=${encodeURIComponent(next)}`,
          errorCallbackURL: "/login",
        });
        if (error) {
          setBusy(false);
          toast.danger(error.message ?? "Google login is not available right now.");
        }
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <path fill="#4285F4" d="M22.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-7.9Z" />
        <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .6-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8Z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
      </svg>
      {busy ? "Opening Google…" : "Continue with Google"}
    </Button>
  );
}
