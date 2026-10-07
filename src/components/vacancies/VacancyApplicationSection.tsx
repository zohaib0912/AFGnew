"use client";

import { VacancyApplicationForm } from "@/components/forms/VacancyApplicationForm";
import { vacanciesPage } from "@/data/pages";

export function VacancyApplicationSection() {
  const { applicationSection } = vacanciesPage;

  return (
    <section id="vacancy-application" className="bg-surface py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {applicationSection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              {applicationSection.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              {applicationSection.description}
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Cleaning, security, operations and administration
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Roles are listed above when they are confirmed as open
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                A general application is welcome at any time
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:p-10">
            <VacancyApplicationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
