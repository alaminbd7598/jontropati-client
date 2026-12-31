"use client";

import { toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export function Welcome({ next }: { next: string }) {
  const router = useRouter();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    toast.success("You are logged in");
    router.replace(next);
  }, [next, router]);
  return <p className="wrap py-24 text-center text-lg text-muted" role="status">Logging you in…</p>;
}
