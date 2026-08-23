"use client";

import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";

export function Sheet({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm data-[state=open]:animate-rise" />
        <Dialog.Content
          className="fixed bottom-0 left-1/2 z-[100] max-h-[86vh] w-full max-w-shell -translate-x-1/2 overflow-y-auto rounded-t-[26px] border border-b-0 border-border-strong bg-bg-elevated px-5 pb-[max(env(safe-area-inset-bottom),26px)] pt-[22px] focus:outline-none"
          aria-describedby={undefined}
        >
          <div className="mx-auto mb-[18px] h-1 w-9 rounded-full bg-surface-2" />
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
