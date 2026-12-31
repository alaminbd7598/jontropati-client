"use client";

import { Button, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Result } from "@/actions";
import { SheetModal } from "@/components/ui/sheet-modal";

interface Props {
  label: string;
  value: string;
  options: { value: string; label: string; warning?: string }[];
  action: (value: string) => Promise<Result>;
  done: string;
}

/** A dropdown that saves at once. Choices that are hard to undo ask first. */
export function ChangeSelect({ label, value, options, action, done }: Props) {
  const router = useRouter();
  const [asking, setAsking] = useState<Props["options"][number] | null>(null);
  const [busy, start] = useTransition();

  const save = (next: string) =>
    start(async () => {
      const result = await action(next);
      setAsking(null);
      if (result.ok) {
        toast.success(done);
        router.refresh();
      } else {
        toast.danger(result.message);
      }
    });

  return (
    <>
      <select
        aria-label={label}
        value={value}
        disabled={busy}
        onChange={(e) => {
          const option = options.find((o) => o.value === e.target.value);
          if (option?.warning) setAsking(option);
          else save(e.target.value);
        }}
        className="field h-11 w-auto! min-w-32 xl:max-2xl:min-w-28 xl:max-2xl:text-sm"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <SheetModal isOpen={asking !== null} onOpenChange={(open) => !open && setAsking(null)} title="Are you sure?" size="sm">
        <p className="text-muted">{asking?.warning}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" fullWidth className="h-12" onPress={() => setAsking(null)}>Go back</Button>
          <Button variant="danger" fullWidth className="h-12" isDisabled={busy} onPress={() => asking && save(asking.value)}>
            {busy ? "Working…" : "Yes, change it"}
          </Button>
        </div>
      </SheetModal>
    </>
  );
}
