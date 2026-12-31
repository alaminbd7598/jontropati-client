"use client";

import { Button, toast } from "@heroui/react";
import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { setFavorite } from "@/actions";

export function FavoriteButton({ equipmentId, saved, compact = false }: { equipmentId: string; saved: boolean; compact?: boolean }) {
  const [on, setOn] = useOptimistic(saved);
  const [, start] = useTransition();

  const toggle = () =>
    start(async () => {
      const next = !on;
      setOn(next);
      const result = await setFavorite(equipmentId, next);
      if (result.ok) toast.success(next ? "Added to favorites" : "Removed from favorites");
      else toast.danger(result.message);
    });

  const label = on ? "Remove from favorites" : "Add to favorites";
  return (
    <Button
      variant="outline"
      onPress={toggle}
      aria-pressed={on}
      aria-label={label}
      fullWidth={!compact}
      className={compact ? "size-12 shrink-0 p-0" : "h-12"}
    >
      <Heart size={20} className={on ? "fill-[var(--bad)] text-[var(--bad)]" : ""} />
      {!compact && label}
    </Button>
  );
}
