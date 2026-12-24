"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";

type FormState = "idle" | "loading" | "success" | "error";

const services = [
  "Integrated FM",
  "Hard FM",
  "Soft services",
  "Water compliance",
  "Vacant property management",
  "Sustainability and energy",
  "Building Compliance Health Check (£495 per building, ex VAT)",
  "Security add-on (through CSTM Services)",
  "Not sure yet",
];

export function QuoteForm() {
  const pathname = usePathname();
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("source", pathname);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message ?? "Submission failed");
      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center dark:border-green-900 dark:bg-green-950">
        <p className="text-lg font-semibold text-success">
          Thank you. Your quote request has been sent. A member of the team will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Full name" required />
        <Field name="company" label="Company" required />
        <Field name="email" label="Email" type="email" required />
        <Field name="phone" label="Phone" type="tel" required />
        <Select name="service" label="Service" required options={services} />
        <Field
          name="sector"
          label="Building type (optional)"
          placeholder="e.g. office, empty retail unit"
        />
        <Field name="location" label="Location" required />
        <Field name="sites" label="Number of sites (optional)" />
        <Field name="startDate" label="Start date (optional)" type="date" />
        <Field name="frequency" label="Service frequency (optional)" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Additional requirements *
        </label>
        <textarea id="message" name="message" rows={5} required className="input-field" />
      </div>
      <div>
        <label htmlFor="attachment" className="mb-1 block text-sm font-medium">
          Supporting document (optional)
        </label>
        <input
          id="attachment"
          name="attachment"
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          className="input-field"
        />
        <p className="mt-1 text-xs text-muted">PDF, Word or image. Maximum 5MB.</p>
      </div>
      <label className="flex items-start gap-2 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1" />
        I agree to Allied Force Group using this information to respond to my enquiry. See our{" "}
        <a href="/privacy-policy" className="font-semibold text-accent underline">
          Privacy Policy
        </a>
        .
      </label>
      {state === "error" ? <p className="text-sm text-error">{errorMsg}</p> : null}
      <Button type="submit" disabled={state === "loading"} className="w-full">
        {state === "loading" ? "Sending..." : "Send enquiry"}
      </Button>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
        {required ? " *" : ""}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className="input-field" />
    </div>
  );
}

function Select({
  name,
  label,
  options,
  required,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
        {required ? " *" : ""}
      </label>
      <select id={name} name={name} required={required} className="input-field">
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
