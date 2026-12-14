"use client";

import { useState } from "react";
import { Building2, Landmark, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const servicePlanDefaults = {
  security: "Security add-on (through CSTM Services)",
  cleaning: "Soft services",
  concierge: "Integrated FM",
} as const;

export type ServicePlanDefaultKey = keyof typeof servicePlanDefaults;

const serviceOptions = [
  "Integrated FM",
  "Hard FM",
  "Soft services",
  "Water compliance",
  "Vacant property management",
  "Sustainability and energy",
  "Building Compliance Health Check (£495 per building, ex VAT)",
  "Security add-on (through CSTM Services)",
  "Not sure yet",
] as const;

type FormState = "idle" | "loading" | "success" | "error";

type ServicePlanFormProps = {
  variant?: "light" | "dark";
  defaultService?: string;
};

const inputLight =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
const inputDark =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-muted-light focus:border-security/50 focus:outline-none focus:ring-2 focus:ring-security/20";
const labelLight = "mb-1 block text-sm font-medium text-primary";
const labelDark = "mb-1 block text-sm font-medium text-muted-light";

export function ServicePlanForm({
  variant = "light",
  defaultService = serviceOptions[0],
}: ServicePlanFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/service-plan", {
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

  const isDark = variant === "dark";
  const inputClass = isDark ? inputDark : inputLight;
  const labelClass = isDark ? labelDark : labelLight;

  if (state === "success") {
    return (
      <div
        className={cn(
          "rounded-2xl border p-8 text-center",
          isDark
            ? "border-cleaning/30 bg-cleaning/10"
            : "border-green-200 bg-green-50"
        )}
      >
        <p
          className={cn(
            "text-lg font-semibold",
            isDark ? "text-cleaning" : "text-green-800"
          )}
        >
          Thank you! We&apos;ll be in touch shortly.
        </p>
        <button
          type="button"
          className={cn(
            "mt-4 text-sm underline",
            isDark ? "text-cleaning/80" : "text-green-700"
          )}
          onClick={() => setState("idle")}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sp-name" className={labelClass}>
            Name *
          </label>
          <input
            id="sp-name"
            name="name"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="sp-phone" className={labelClass}>
            Phone *
          </label>
          <input
            id="sp-phone"
            name="phone"
            type="tel"
            required
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="sp-service" className={labelClass}>
          Service *
        </label>
        <select
          id="sp-service"
          name="service"
          required
          defaultValue={defaultService}
          className={inputClass}
        >
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt} className={isDark ? "bg-dark-card" : ""}>
              {opt}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="sp-email" className={labelClass}>
          Email *
        </label>
        <input
          id="sp-email"
          name="email"
          type="email"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="sp-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="sp-message"
          name="message"
          rows={4}
          required
          className={inputClass}
        />
      </div>
      {state === "error" && (
        <p className="text-sm text-red-400">{errorMsg}</p>
      )}
      <Button type="submit" disabled={state === "loading"} className="w-full">
        {state === "loading" ? "Sending..." : "Send to the team"}
      </Button>
    </form>
  );
}

export function ContactDetails({
  variant = "light",
  layout = "vertical",
}: {
  variant?: "light" | "dark";
  layout?: "vertical" | "horizontal";
}) {
  const isDark = variant === "dark";
  const headingClass = isDark
    ? "font-semibold text-white"
    : "font-semibold text-primary";
  const textClass = isDark ? "text-muted-light" : "text-muted";
  const linkClass = isDark ? "hover:text-security" : "hover:text-primary";
  const iconClass = isDark ? "text-accent-light" : "text-accent";

  const items = [
    {
      icon: Building2,
      title: "Head Office",
      content: <p className={textClass}>{siteConfig.headOffice}</p>,
    },
    {
      icon: Landmark,
      title: "Registered Office Address",
      content: <p className={textClass}>{siteConfig.registeredOffice}</p>,
    },
    {
      icon: Phone,
      title: "Phones",
      content: (
        <p className={textClass}>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className={linkClass}>
            {siteConfig.phone}
          </a>
          <br />
          <a href={`tel:${siteConfig.phoneAlt.replace(/\s/g, "")}`} className={linkClass}>
            {siteConfig.phoneAlt} ({siteConfig.phoneAltLabel})
          </a>
        </p>
      ),
    },
    {
      icon: Mail,
      title: "Write Us",
      content: (
        <p className={textClass}>
          <a href={`mailto:${siteConfig.email}`} className={linkClass}>
            {siteConfig.email}
          </a>
          <br />
          <a href={`mailto:${siteConfig.supportEmail}`} className={linkClass}>
            {siteConfig.supportEmail}
          </a>
        </p>
      ),
    },
  ];

  return (
    <div
      className={
        layout === "horizontal"
          ? "grid gap-8 sm:grid-cols-2 xl:grid-cols-4"
          : "space-y-6"
      }
    >
      {items.map((item) => (
        <div key={item.title} className={layout === "horizontal" ? "flex flex-col gap-3" : undefined}>
          <div className="flex items-center gap-2.5">
            <item.icon className={`h-5 w-5 shrink-0 ${iconClass}`} aria-hidden />
            <h4 className={headingClass}>{item.title}</h4>
          </div>
          {item.content}
        </div>
      ))}
    </div>
  );
}
