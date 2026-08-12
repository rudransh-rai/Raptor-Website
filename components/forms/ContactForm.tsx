"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";

const INDUSTRIES = [
  "Tech Support",
  "Agriculture",
  "Retail",
  "Education",
  "Healthcare",
  "AI Automations",
  "Analytics",
  "Food & Beverages",
  "IoT & Drone Tech",
  "Other",
] as const;

const BUDGETS = [
  "Under ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "₹10,00,000 – ₹25,00,000",
  "₹25,00,000+",
  "Let's Discuss",
] as const;

type SubmitState = "idle" | "loading" | "success" | "error";

const inputBase =
  "w-full border bg-[#f9f9f9] px-4 py-3 font-sans text-[14px] text-black placeholder:text-[#b0b0b0] transition-colors duration-150 focus:bg-white focus:outline-none";
const inputNormal = `${inputBase} border-grey-divider focus:border-olive`;
const inputError  = `${inputBase} border-red-400 focus:border-red-500`;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 font-sans text-[11px] text-red-500">
      {message}
    </p>
  );
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block font-sans text-[11px] font-semibold tracking-[0.1em] text-black uppercase"
    >
      {children}
      {required && <span className="ml-0.5 text-olive" aria-hidden="true">*</span>}
    </label>
  );
}

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const industryValue = watch("industry");
  const budgetValue   = watch("budget");

  const onSubmit = async (data: ContactFormData) => {
    setSubmitState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  };

  if (submitState === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 border border-grey-divider bg-white p-8 shadow-[0_4px_40px_rgba(0,0,0,0.07)] rounded-xl text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-olive/10">
          <CheckCircle className="h-7 w-7 text-olive" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-sans text-[13px] font-semibold tracking-[0.14em] text-black uppercase">
            Message Received
          </h3>
          <p className="mt-2 font-sans text-[14px] leading-6 text-text-secondary">
            Thank you. Our team will contact you shortly.
          </p>
        </div>
        <button
          onClick={() => setSubmitState("idle")}
          className="mt-2 font-sans text-[11px] font-semibold tracking-[0.12em] text-olive uppercase underline underline-offset-4 hover:text-olive-dark transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  const busy = isSubmitting || submitState === "loading";

  return (
    <div className="border border-grey-divider bg-white p-8 shadow-[0_4px_40px_rgba(0,0,0,0.07)] rounded-xl">
      <h3 className="font-sans text-[13px] font-semibold tracking-[0.14em] text-black uppercase">
        Start a Conversation
      </h3>
      <p className="mt-2 font-sans text-[13px] leading-6 text-text-secondary">
        Tell us about your goals and we&apos;ll get back to you within 24 hours.
      </p>

      {submitState === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 border border-red-200 bg-red-50 px-4 py-3"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" strokeWidth={1.5} aria-hidden="true" />
          <p className="font-sans text-[13px] text-red-600">
            Something went wrong. Please try again.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-7 space-y-4"
        aria-label="Contact inquiry form"
      >
        {/* Name + Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="fullName" required>Full Name</Label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Jane Smith"
              className={errors.fullName ? inputError : inputNormal}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              {...register("fullName")}
            />
            <FieldError message={errors.fullName?.message} />
          </div>

          <div>
            <Label htmlFor="email" required>Work Email</Label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className={errors.email ? inputError : inputNormal}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            <FieldError message={errors.email?.message} />
          </div>
        </div>

        {/* Company + Phone */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="company" required>Company Name</Label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Acme Corp"
              className={errors.company ? inputError : inputNormal}
              aria-invalid={!!errors.company}
              {...register("company")}
            />
            <FieldError message={errors.company?.message} />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              className={errors.phone ? inputError : inputNormal}
              {...register("phone")}
            />
            <FieldError message={errors.phone?.message} />
          </div>
        </div>

        {/* Industry */}
        <div>
          <Label htmlFor="industry" required>Industry</Label>
          <div className="relative">
            <select
              id="industry"
              className={`${errors.industry ? inputError : inputNormal} appearance-none pr-10`}
              style={{ color: industryValue ? "#0a0a0a" : "#b0b0b0" }}
              aria-invalid={!!errors.industry}
              {...register("industry")}
            >
              <option value="" disabled>Select your industry</option>
              {INDUSTRIES.map((o) => (
                <option key={o} value={o} style={{ color: "#0a0a0a" }}>{o}</option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
          <FieldError message={errors.industry?.message} />
        </div>

        {/* Budget */}
        <div>
          <Label htmlFor="budget">Project Budget</Label>
          <div className="relative">
            <select
              id="budget"
              className={`${inputNormal} appearance-none pr-10`}
              style={{ color: budgetValue ? "#0a0a0a" : "#b0b0b0" }}
              {...register("budget")}
            >
              <option value="">Select a budget range (optional)</option>
              {BUDGETS.map((o) => (
                <option key={o} value={o} style={{ color: "#0a0a0a" }}>{o}</option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <Label htmlFor="message" required>Message</Label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your project or challenge..."
            className={`${errors.message ? inputError : inputNormal} resize-none`}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          <FieldError message={errors.message?.message} />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="mt-2 inline-flex h-[46px] w-full items-center justify-between border border-olive bg-olive px-6 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (
            <>
              <span>SENDING...</span>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              <span>GET IN TOUCH</span>
              <span className="text-base leading-none" aria-hidden="true">→</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
