"use client";

import { Button } from "@heroui/react";
import { useEffect } from "react";
import { ButtonLink } from "./button-link";

export function Problem({ error, retry }: { error: Error; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="wrap grid min-h-[60dvh] place-items-center py-16 text-center">
      <div>
        <h1 className="section-title">This page did not load</h1>
        <p className="section-text mx-auto">The server may be busy or your connection dropped. Your data is safe. Please try again.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button className="h-12" onPress={retry}>Try again</Button>
          <ButtonLink href="/" variant="outline" className="h-12">Go home</ButtonLink>
        </div>
      </div>
    </div>
  );
}
