"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { vacanciesPage } from "@/data/pages";
import {
  ChevronDown,
  Clock,
  MapPin,
  PoundSterling,
  Briefcase,
  ExternalLink,
} from "lucide-react";

type Job = (typeof vacanciesPage.jobs)[number];

type VacancyJobAccordionProps = {
  jobs: Job[];
  applyUrl: string;
};

function JobPanel({
  job,
  isOpen,
  onToggle,
  applyUrl,
}: {
  job: Job;
  isOpen: boolean;
  onToggle: () => void;
  applyUrl: string;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 p-6 text-left transition-colors hover:bg-surface/50 sm:p-7"
        aria-expanded={isOpen}
      >
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {job.headline}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground">
              <PoundSterling className="h-3.5 w-3.5 text-accent" />
              {job.meta.salary}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {job.meta.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
              <Clock className="h-3.5 w-3.5 text-accent" />
              {job.meta.workingHours}
            </span>
          </div>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="mt-1 shrink-0 text-accent"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-6 pb-7 pt-2 sm:px-7">
              <div className="mb-6 grid gap-3 rounded-xl border border-border bg-surface/60 p-4 text-sm sm:grid-cols-2">
                <p>
                  <span className="font-semibold text-foreground">Job Title: </span>
                  <span className="text-muted">{job.meta.jobTitle}</span>
                </p>
                <p>
                  <span className="font-semibold text-foreground">Occupation Code: </span>
                  <span className="text-muted">{job.meta.occupationCode}</span>
                </p>
                <p>
                  <span className="font-semibold text-foreground">Location: </span>
                  <span className="text-muted">{job.meta.location}</span>
                </p>
                <p>
                  <span className="font-semibold text-foreground">Working Hours: </span>
                  <span className="text-muted">{job.meta.workingHours}</span>
                </p>
                <p className="sm:col-span-2">
                  <span className="font-semibold text-foreground">Salary: </span>
                  <span className="text-muted">{job.meta.salary}</span>
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-base font-semibold text-foreground">
                    <Briefcase className="h-4 w-4 text-accent" />
                    Job Purpose
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">{job.jobPurpose}</p>
                </div>

                <div>
                  <h4 className="mb-4 text-base font-semibold text-foreground">
                    Key Responsibilities
                  </h4>
                  <div className="space-y-5">
                    {job.responsibilities.map((section) => (
                      <div key={section.title}>
                        <h5 className="mb-2 text-sm font-semibold text-foreground">
                          {section.title}
                        </h5>
                        <ul className="space-y-2">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2 text-sm leading-relaxed text-muted"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 text-base font-semibold text-foreground">
                    Qualifications and Experience
                  </h4>
                  <ul className="space-y-2">
                    {job.qualifications.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Apply Now
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

export function VacancyJobAccordion({ jobs, applyUrl }: VacancyJobAccordionProps) {
  const [openSlug, setOpenSlug] = useState<string | null>(jobs[0]?.slug ?? null);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {jobs.map((job) => (
        <JobPanel
          key={job.slug}
          job={job}
          isOpen={openSlug === job.slug}
          onToggle={() =>
            setOpenSlug((current) => (current === job.slug ? null : job.slug))
          }
          applyUrl={applyUrl}
        />
      ))}
    </div>
  );
}
