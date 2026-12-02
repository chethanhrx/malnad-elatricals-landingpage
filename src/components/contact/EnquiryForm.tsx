"use client";

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ChevronDown, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";

interface FormErrors {
  name?: string;
  phone?: string;
  details?: string;
}

const SERVICE_OPTIONS = [
  { value: "electrical", label: "Electrical Wiring & Panels" },
  { value: "solar", label: "Rooftop Solar Installation & Service" },
  { value: "motor-borewell", label: "Borewell Motor & Winding" },
  { value: "plumbing", label: "Plumbing & Water Lines" },
  { value: "multi-trade", label: "Complete Multi Trade Home Scope" },
];

const AREA_OPTIONS = [
  "Garthikere",
  "Thirthahalli",
  "Agumbe & Megarvalli",
  "Konandur & Ripponpet",
  "Other Malnad area",
];

function resolveInitialService(raw: string | null): string {
  if (raw && SERVICE_OPTIONS.some((o) => o.value === raw)) {
    return raw;
  }
  return "electrical";
}

function resolveInitialArea(raw: string | null): string {
  if (!raw) return "Garthikere";
  const matched = AREA_OPTIONS.find((a) =>
    a.toLowerCase().includes(raw.toLowerCase())
  );
  return matched ?? "Other Malnad area";
}

function EnquiryFormInner({
  initialService,
  initialArea,
}: {
  initialService: string;
  initialArea: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(initialArea);
  const [service, setService] = useState(initialService);
  const [urgency, setUrgency] = useState<"standard" | "urgent">("standard");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Write your full name so our crew knows who to ask for.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      next.phone = "Write a valid 10 digit phone or WhatsApp number.";
    }
    if (details.trim().length < 8) {
      next.details = "Describe the home location, fault, or installation scope.";
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const count = Object.keys(validationErrors).length;
      setStatusMessage(`${count} field${count > 1 ? "s need" : " needs"} attention before continuing.`);
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.phone) phoneRef.current?.focus();
      else if (validationErrors.details) detailsRef.current?.focus();
      return;
    }

    const serviceLabel =
      SERVICE_OPTIONS.find((s) => s.value === service)?.label ?? service;

    const briefText = [
      "Malnad Electricals — Contact Brief",
      `Name: ${name.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Area: ${area}`,
      `Discipline: ${serviceLabel}`,
      `Priority: ${urgency === "urgent" ? "Urgent breakdown / no water" : "Standard service enquiry"}`,
      `Details: ${details.trim()}`,
    ].join("\n");

    if (siteConfig.contact.formEndpoint) {
      setSubmitting(true);
      setStatusMessage("Sending request...");
      try {
        const res = await fetch(siteConfig.contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            area,
            service: serviceLabel,
            urgency,
            details: details.trim(),
          }),
        });
        if (!res.ok) throw new Error("Request failed");
        setSubmittedBrief(briefText);
        setStatusMessage("Enquiry received. Manjunath H R or Adarsha H R will follow up.");
      } catch {
        setStatusMessage("Could not submit online right now. Copy your brief or call Manjunath H R / Adarsha H R directly.");
        setSubmittedBrief(briefText);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmittedBrief(briefText);
    setStatusMessage(
      "Enquiry brief ready below. Copy it or call Manjunath H R / Adarsha H R directly."
    );
  }

  async function handleCopyBrief() {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-[14px] border border-black/12 bg-white p-5 sm:p-8">
      <div className="border-b border-black/10 pb-4 sm:pb-5">
        <p className="caption-mono text-[#C25912]">SEND AN ENQUIRY</p>
        <h2 className="heading-4 mt-1 text-[#111315]">Write to our crew</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5 sm:mt-6">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#111315]">
            Full name
          </label>
          <input
            ref={nameRef}
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder="Your full name"
            className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-black/20 bg-[#F6F5F0] px-3.5 text-base text-[#111315] placeholder:text-[#6B7280]"
          />
          {errors.name && (
            <p id="enquiry-name-error" className="mt-1.5 text-sm font-medium text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#111315]">
              Phone or WhatsApp
            </label>
            <input
              ref={phoneRef}
              id="enquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
              placeholder="10 digit mobile number"
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-black/20 bg-[#F6F5F0] px-3.5 text-base text-[#111315] placeholder:text-[#6B7280]"
            />
            {errors.phone && (
              <p id="enquiry-phone-error" className="mt-1.5 text-sm font-medium text-[#B91C1C]">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-area" className="block text-sm font-medium text-[#111315]">
              Village or town
            </label>
            <div className="relative mt-1.5">
              <select
                id="enquiry-area"
                name="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="min-h-[48px] w-full appearance-none rounded-[6px] border border-black/20 bg-[#F6F5F0] pr-10 pl-3.5 text-base text-[#111315]"
              >
                {AREA_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#5D636D]"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-service" className="block text-sm font-medium text-[#111315]">
            Discipline required
          </label>
          <div className="relative mt-1.5">
            <select
              id="enquiry-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="min-h-[48px] w-full appearance-none rounded-[6px] border border-black/20 bg-[#F6F5F0] pr-10 pl-3.5 text-base text-[#111315]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#5D636D]"
            />
          </div>
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-[#111315]">Priority</legend>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] border border-black/15 bg-[#F6F5F0] px-3.5 text-sm font-medium text-[#111315] transition-transform duration-150 active:scale-[0.98]">
              <input
                type="radio"
                name="urgency"
                value="standard"
                checked={urgency === "standard"}
                onChange={() => setUrgency("standard")}
                className="h-4 w-4 accent-[#C25912]"
              />
              <span>Standard service enquiry</span>
            </label>
            <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] border border-black/15 bg-[#F6F5F0] px-3.5 text-sm font-medium text-[#111315] transition-transform duration-150 active:scale-[0.98]">
              <input
                type="radio"
                name="urgency"
                value="urgent"
                checked={urgency === "urgent"}
                onChange={() => setUrgency("urgent")}
                className="h-4 w-4 accent-[#C25912]"
              />
              <span>Urgent fault / no water</span>
            </label>
          </div>
        </fieldset>

        <div>
          <label htmlFor="enquiry-details" className="block text-sm font-medium text-[#111315]">
            Work scope or issue details
          </label>
          <textarea
            ref={detailsRef}
            id="enquiry-details"
            name="details"
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? "enquiry-details-error" : undefined}
            placeholder="Share new construction stage, solar kW target, borewell depth, or fault symptoms."
            className="mt-1.5 w-full rounded-[6px] border border-black/20 bg-[#F6F5F0] p-3.5 text-base text-[#111315] placeholder:text-[#6B7280]"
          />
          {errors.details && (
            <p id="enquiry-details-error" className="mt-1.5 text-sm font-medium text-[#B91C1C]">
              {errors.details}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full disabled:opacity-60"
        >
          {submitting ? "Sending request..." : "Prepare enquiry brief"}
        </button>

        {statusMessage && (
          <p role="status" className="text-sm font-medium text-[#434850]">
            {statusMessage}
          </p>
        )}
      </form>

      {submittedBrief && (
        <div className="mt-6 rounded-[10px] border border-black/12 bg-[#ECEAE3] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="caption-mono text-[#111315]">FORMATTED JOB BRIEF</span>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-black/15 bg-white px-3.5 text-xs font-semibold text-[#111315] transition-transform duration-150 hover:border-black/35 active:scale-[0.98]"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? "Copied" : "Copy brief"}</span>
            </button>
          </div>
          <pre className="mt-3 overflow-x-auto break-words whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#434850]">
            {submittedBrief}
          </pre>
        </div>
      )}
    </div>
  );
}

export default function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialService = resolveInitialService(searchParams.get("service"));
  const initialArea = resolveInitialArea(searchParams.get("area"));

  return (
    <EnquiryFormInner
      key={`${initialService}:${initialArea}`}
      initialService={initialService}
      initialArea={initialArea}
    />
  );
}
