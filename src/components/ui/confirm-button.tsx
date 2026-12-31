"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState, useTransition, type ComponentProps, type ReactNode } from "react";
import type { Result } from "@/actions";
import { SheetModal } from "./sheet-modal";

interface Props {
  action: () => Promise<Result>;
  title: string;
  text: string;
  confirmLabel: string;
  done: string;
  children: ReactNode;
  variant?: ComponentProps<typeof Button>["variant"];
  className?: string;
  label?: string;
}

/** Asks before something that can't be undone. */
export function ConfirmButton({ action, title, text, confirmLabel, done, children, variant = "outline", className, label }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, start] = useTransition();
  const router = useRouter();

  const confirm = () =>
    start(async () => {
      const result = await action();
      if (result.ok) {
        toast.success(done);
        setOpen(false);
        router.refresh();
      } else {
        toast.danger(result.message);
      }
    });

  return (
    <>
      <Button variant={variant} size="sm" className={className} aria-label={label} onPress={() => setOpen(true)}>
        {children}
      </Button>
      <SheetModal isOpen={open} onOpenChange={setOpen} title={title} size="sm">
        <p className="text-muted">{text}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" fullWidth className="h-12" onPress={() => setOpen(false)}>
            Go back
          </Button>
          <Button variant="danger" fullWidth className="h-12" isDisabled={busy} onPress={confirm}>
            {busy ? "Working…" : confirmLabel}
          </Button>
        </div>
      </SheetModal>
    </>
  );
}

/** A one-tap change with a toast, for steps that are easy to reverse. */
export function ActionButton({ action, done, children, variant = "outline", className, label }: Omit<Props, "title" | "text" | "confirmLabel">) {
  const [busy, start] = useTransition();
  const router = useRouter();
  return (
    <Button
      variant={variant}
      size="sm"
      className={className}
      aria-label={label}
      isDisabled={busy}
      onPress={() =>
        start(async () => {
          const result = await action();
          if (result.ok) {
            toast.success(done);
            router.refresh();
          } else {
            toast.danger(result.message);
          }
        })
      }
    >
      {children}
    </Button>
  );
}
