"use client";

import { Button, toast } from "@heroui/react";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function LogoutButton({ className, variant = "outline" }: { className?: string; variant?: "outline" | "ghost" }) {
  const [busy, setBusy] = useState(false);
  return (
    <Button
      variant={variant}
      className={className}
      isDisabled={busy}
      onPress={async () => {
        setBusy(true);
        const { error } = await authClient.signOut();
        if (error) {
          setBusy(false);
          toast.danger("You could not be logged out. Please try again.");
          return;
        }
        // A full load clears every private page kept in the browser's memory.
        window.location.assign("/");
      }}
    >
      <LogOut size={18} /> Logout
    </Button>
  );
}
