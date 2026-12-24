"use client";

import { COOKIE_SETTINGS_EVENT } from "@/lib/analytics";

/** Reopens the cookie choices, so consent can be changed at any time. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}
      className="cursor-pointer transition-colors hover:text-accent"
    >
      Cookie settings
    </button>
  );
}
