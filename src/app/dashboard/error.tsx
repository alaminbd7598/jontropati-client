"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { Problem } from "@/components/ui/problem";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });
  return <Problem error={error} retry={retry} />;
}
