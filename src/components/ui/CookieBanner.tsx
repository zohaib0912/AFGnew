"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./Button";

const STORAGE_KEY = "afg-cookie-consent";

type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function save(consent: Consent) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-[70] p-3 sm:p-4 lg:bottom-0">
      <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-2xl sm:p-5">
        <h2 className="font-serif text-lg font-semibold text-foreground">
          We value your privacy
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          We use necessary cookies to run this website. Analytics and marketing
          cookies are optional and are not loaded until you choose them. Read our{" "}
          <Link href="/cookie-policy" className="font-semibold text-accent underline">
            Cookie Policy
          </Link>
          .
        </p>
        {manage ? (
          <div className="mt-4 space-y-2 text-sm">
            <label className="flex items-center gap-2 text-foreground">
              <input type="checkbox" checked disabled />
              Necessary (always on)
            </label>
            <label className="flex items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              Analytics
            </label>
            <label className="flex items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
              Marketing
            </label>
          </div>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => save({ necessary: true, analytics: true, marketing: true })}
          >
            Accept All
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => save({ necessary: true, analytics: false, marketing: false })}
          >
            Reject non-essential
          </Button>
          {manage ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                save({ necessary: true, analytics, marketing })
              }
            >
              Save preferences
            </Button>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => setManage(true)}>
              Manage preferences
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
