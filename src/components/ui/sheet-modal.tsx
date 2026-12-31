"use client";

import { Modal } from "@heroui/react";
import type { ReactNode } from "react";

interface Props {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
}

/** A dialog on a computer, and a sheet that rises from the bottom on a phone. */
export function SheetModal({ isOpen, onOpenChange, title, children, size = "md" }: Props) {
  return (
    <Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange} className="sheet-backdrop">
      <Modal.Container placement="auto" size={size} scroll="inside" className="sheet-container">
        <Modal.Dialog className="sheet">
          <span aria-hidden className="mx-auto mb-1 block h-1 w-10 rounded-full bg-border sm:hidden" />
          <Modal.CloseTrigger className="size-10!" />
          <Modal.Header>
            <Modal.Heading className="font-head text-2xl font-bold">{title}</Modal.Heading>
          </Modal.Header>
          <Modal.Body className="px-1 pt-3 pb-1 text-base text-foreground">{children}</Modal.Body>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
