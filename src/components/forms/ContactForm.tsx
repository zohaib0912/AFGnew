"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";

type FormState = "idle" | "loading" | "success" | "error";

const services = [
  "Integrated FM",
  "Hard FM",
  "Soft services",
  "Security personnel",
  "Security systems",
  "Water compliance",
  "Vacant property management",
  "Sustainability and energy",
  "Front of house",
  "Other",
];

export function ContactForm() {
  const pathname = usePathname();
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      location: (form.elements.namedItem("location") as HTMLInputElement).value,
      sites: (form.elements.namedItem("sites") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      website: (form.elements.namedItem("website") as HTMLInputElement).value,
      source: pathname,
    };

    if (data.website) {
      setState("success");
      form.reset();
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
          Thank you. We have received your message and will respond shortly.
        </p>
        <button
          type="button"
          className="mt-4 text-sm underline"
          onClick={() => setState("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="c-name" name="name" label="Full name" required />
        <Field id="c-company" name="company" label="Company" />
        <Field id="c-email" name="email" label="Email" type="email" required />
        <Field id="c-phone" name="phone" label="Phone" type="tel" required />
        <div>
          <label htmlFor="c-service" className="mb-1 block text-sm font-medium">
            Service required *
          </label>
          <select id="c-service" name="service" required className="input-field">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </div>
        <Field id="c-location" name="location" label="Location" />
      </div>
      <Field id="c-sites" name="sites" label="Number of sites" />
      <div>
        <label htmlFor="c-message" className="mb-1 block text-sm font-medium">
          Message *
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          required
          className="input-field"
        />
      </div>
      {state === "error" ? <p className="text-sm text-error">{errorMsg}</p> : null}
      <Button type="submit" disabled={state === "loading"} className="w-full">
        {state === "loading" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  required,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
        {required ? " *" : ""}
      </label>
      <input id={id} name={name} type={type} required={required} className="input-field" />
    </div>
  );
}
