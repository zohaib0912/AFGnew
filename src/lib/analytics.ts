/**
 * Google Analytics 4. The tag loads only after a visitor accepts analytics
 * cookies, and only on the live domain, so previews do not add visits.
 */
export const GA_ID = "G-EMXZNVMWV0";
export const CONSENT_KEY = "afg-cookie-consent";
export const COOKIE_SETTINGS_EVENT = "afg-cookie-settings";

const LIVE_HOSTS = ["alliedforcegroup.com", "www.alliedforcegroup.com"];
const SCRIPT_ID = "ga4-tag";

type GaWindow = {
  dataLayer?: unknown[];
  [key: `ga-disable-${string}`]: boolean | undefined;
};

const gaWindow = () => window as unknown as GaWindow;

const gtag: (...args: unknown[]) => void = function () {
  // Google's tag reads the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  gaWindow().dataLayer?.push(arguments);
};

function startAnalytics() {
  const w = gaWindow();
  w[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById(SCRIPT_ID)) return;

  w.dataLayer = w.dataLayer ?? [];
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  gaWindow()[`ga-disable-${GA_ID}`] = true;
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

/** Start or stop Google Analytics to match the visitor's cookie choice. */
export function applyAnalyticsConsent(allowed: boolean) {
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;
  if (allowed) startAnalytics();
  else stopAnalytics();
}
