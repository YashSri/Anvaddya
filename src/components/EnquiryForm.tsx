"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { classGroups, limits, normalise, roles, validate, type EnquiryErrors } from "@/lib/enquiry";
import { Icon } from "./Icon";

type Status = "idle" | "submitting" | "success" | "error";

const inputBase =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-[#2B1810] placeholder:text-[#6A625C] transition-colors focus:border-[#F45A0A] focus:outline-none focus:ring-2 focus:ring-[#F45A0A]/20";

function Field({
  id,
  label,
  error,
  optional,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#2B1810]">
        {label}
        {optional ? <span className="font-normal text-[#6A625C]"> (optional)</span> : <span className="text-[#F45A0A]"> *</span>}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#6A625C]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1.5">
          <AlertCircle className="h-3.5 w-3.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [message, setMessage] = useState("");
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const describedBy = (id: keyof EnquiryErrors, hint = false) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const cls = (id: keyof EnquiryErrors) => `${inputBase} ${errors[id] ? "border-red-500" : "border-[#2B1810/12]"}`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      school: fd.get("school"),
      role: fd.get("role"),
      city: fd.get("city"),
      state: fd.get("state"),
      classes: fd.getAll("classes"),
      message: fd.get("message"),
      consent: fd.get("consent") === "on",
      website: fd.get("website"),
      startedAt: startedAt.current,
    };

    const clientErrors = validate(normalise(payload));
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      const first = Object.keys(clientErrors)[0];
      const el = form.querySelector<HTMLElement>(first === "classes" ? `[name="classes"]` : `[name="${first}"]`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: EnquiryErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
        startedAt.current = Date.now();
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus("error");
        setMessage(json.error || "We couldn't send your enquiry just now.");
      }
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Please check your connection and try again.");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-[#2B1810/12] bg-white p-8 text-center sm:p-12 shadow-sm"
      >
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#F45A0A]/10 text-[#F45A0A]">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-[#2B1810]">
          Thank you — we&apos;ve received your enquiry.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-[#6A625C] leading-relaxed">
          The Anvaddya team will follow up by email to discuss programme fit, scheduling, and next steps.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrors({});
          }}
          className="mt-8 inline-flex items-center gap-1.5 font-semibold text-[#F45A0A] underline underline-offset-4 hover:text-[#D94B06]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-describedby="form-required-note"
      className="relative rounded-2xl border border-[#2B1810/12] bg-white p-6 shadow-sm sm:p-10"
    >
      <div className="flex items-center justify-between pb-6 border-b border-[#E9D8C0/45]">
        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#6A625C]">
          PARTNERSHIP ENQUIRY FORM
        </span>
        <p id="form-required-note" className="text-xs text-[#6A625C]">
          Fields with <span className="text-[#F45A0A]">*</span> are required.
        </p>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={limits.name}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            className={cls("name")}
            placeholder="Your full name"
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={limits.email}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={cls("email")}
            placeholder="name@school.edu"
          />
        </Field>
        <Field id="phone" label="Phone number" optional error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={limits.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            className={cls("phone")}
            placeholder="+91"
          />
        </Field>
        <Field id="role" label="Role" error={errors.role}>
          <div className="relative">
            <select
              id="role"
              name="role"
              defaultValue=""
              aria-invalid={!!errors.role}
              aria-describedby={describedBy("role")}
              className={`${cls("role")} appearance-none pr-11`}
            >
              <option value="" disabled>
                Select your role
              </option>
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <Icon
              name="chevron"
              className="pointer-events-none absolute right-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-[#6A625C]"
            />
          </div>
        </Field>
        <div className="sm:col-span-2">
          <Field id="school" label="School / institution name" error={errors.school}>
            <input
              id="school"
              name="school"
              type="text"
              autoComplete="organization"
              maxLength={limits.school}
              aria-invalid={!!errors.school}
              aria-describedby={describedBy("school")}
              className={cls("school")}
              placeholder="Name of your institution"
            />
          </Field>
        </div>
        <Field id="city" label="City" error={errors.city}>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            maxLength={limits.city}
            aria-invalid={!!errors.city}
            aria-describedby={describedBy("city")}
            className={cls("city")}
            placeholder="City"
          />
        </Field>
        <Field id="state" label="State" error={errors.state}>
          <input
            id="state"
            name="state"
            type="text"
            autoComplete="address-level1"
            maxLength={limits.state}
            aria-invalid={!!errors.state}
            aria-describedby={describedBy("state")}
            className={cls("state")}
            placeholder="State"
          />
        </Field>
      </div>

      <fieldset className="mt-6" aria-describedby={errors.classes ? "classes-error" : undefined}>
        <legend className="text-sm font-semibold text-[#2B1810]">
          Student age groups or classes of interest <span className="text-[#F45A0A]">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {classGroups.map((g) => (
            <label key={g} className="cursor-pointer">
              <input type="checkbox" name="classes" value={g} className="peer sr-only" />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2B1810/12] bg-[#FCFBF8] px-4 py-2.5 text-sm font-semibold text-[#2B1810] transition-all hover:border-[#F45A0A] peer-checked:border-[#F45A0A] peer-checked:bg-[#F45A0A] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#F45A0A] peer-focus-visible:ring-offset-2">
                {g}
              </span>
            </label>
          ))}
        </div>
        {errors.classes ? (
          <p id="classes-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{errors.classes}</span>
          </p>
        ) : null}
      </fieldset>

      <div className="mt-6">
        <Field
          id="message"
          label="Message / areas of interest"
          optional
          error={errors.message}
          hint="For example: the classes you have in mind, existing lab spaces, or timing."
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={limits.message}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy("message", true)}
            className={cls("message")}
            placeholder="Tell us about your campus goals or specific curriculum requirements..."
          />
        </Field>
      </div>

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            id="consent"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[#2B1810/25] accent-[#F45A0A]"
          />
          <span className="text-xs sm:text-sm leading-relaxed text-[#6A625C]">
            I agree that {site.company} may contact me about this enquiry, and I have read the{" "}
            <Link href="/privacy" className="font-semibold text-[#F45A0A] underline underline-offset-2 hover:text-[#D94B06]">
              privacy notice
            </Link>
            .
            <span className="text-[#F45A0A]"> *</span>
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{errors.consent}</span>
          </p>
        ) : null}
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" && message ? (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p className="font-semibold">{message}</p>
            {Object.keys(errors).length === 0 ? (
              <p className="mt-1 text-xs">
                You can also email us directly at{" "}
                <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
                .
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
      >
        {status === "submitting" ? (
          <>
            <span aria-hidden className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            <span>Sending enquiry…</span>
          </>
        ) : (
          <>
            <span>Send enquiry</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
