"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useContactModal } from "@/context/contact-modal";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactValueProps, ContactInfoStrip } from "@/components/ContactExtras";

export function ContactModal() {
  const { isOpen, close } = useContactModal();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [isOpen, close]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />

      {/* Card */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Contact Raptor Technologies"
        className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto outline-none transition-all duration-200 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <button
          onClick={close}
          className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-grey-divider bg-white shadow-sm text-black hover:text-olive transition-colors"
          aria-label="Close dialog"
        >
          <X size={16} strokeWidth={1.5} />
        </button>

        <ContactForm />

        <div className="mt-6 border border-grey-divider bg-white p-6 shadow-[0_4px_40px_rgba(0,0,0,0.07)]">
          <ContactValueProps />
        </div>

        <div className="mt-6">
          <ContactInfoStrip />
        </div>
      </div>
    </div>
  );
}
