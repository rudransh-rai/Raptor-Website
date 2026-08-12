"use client";

import { useContactModal } from "@/context/contact-modal";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function StartProjectButton({ className, children }: Props) {
  const { open } = useContactModal();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
