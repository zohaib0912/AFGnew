"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { vacanciesPage } from "@/data/pages";

type FormState = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export function VacancyApplicationForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const data = {
      fullName: (form.elements.namedItem("fullName") as HTMLInputElement).value,
      contactNumber: (form.elements.namedItem("contactNumber") as HTMLInputElement)
        .value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      postcode: (form.elements.namedItem("postcode") as HTMLInputElement).value,
      applyingFor: (form.elements.namedItem("applyingFor") as HTMLSelectElement)
        .value,
      message: message.trim() || undefined,
    };

    try {
      const res = await fetch("/api/vacancy", {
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
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-lg font-semibold text-green-800">
          Thank you! Your application has been submitted.
        </p>
        <button
          type="button"
          className="mt-4 text-sm text-green-700 underline"
          onClick={() => setState("idle")}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-primary">
          Full Name *
        </label>
        <input
          id="fullName"
          name="fullName"
          required
          placeholder="Full Name"
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="contactNumber"
          className="mb-1 block text-sm font-medium text-primary"
        >
          Contact Number *
        </label>
        <input
          id="contactNumber"
          name="contactNumber"
          type="tel"
          required
          placeholder="Contact Number"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-primary">
          Email Address *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="Email Address"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="postcode" className="mb-1 block text-sm font-medium text-primary">
          Postcode *
        </label>
        <input
          id="postcode"
          name="postcode"
          required
          placeholder="Postcode"
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="applyingFor"
          className="mb-1 block text-sm font-medium text-primary"
        >
          I&apos;m applying for... *
        </label>
        <select
          id="applyingFor"
          name="applyingFor"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            I&apos;m applying for...
          </option>
          {vacanciesPage.applyingForOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-primary">
          Your Message (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Your Message (optional)"
          className={inputClass}
        />
      </div>

      {state === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMsg}
        </p>
      )}

      <Button type="submit" variant="primary" className="w-full" disabled={state === "loading"}>
        {state === "loading" ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
}
