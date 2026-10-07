/**
 * Flags for claims that must be confirmed with Allied Force Group before they
 * appear as verified facts on the public site. Keep these false until verified.
 */
export const confirmation = {
  vacanciesLive: true,
  testimonialsLive: false,
  caseStudiesLive: true,
  teamLive: false,
  yearsClaimLive: false,
  namedSoftwareLive: false,
  coverageBeyondLondonLive: false,
  termsDocumentLive: false,
  modernSlaveryDocumentLive: false,
  /** No verified AFG social handles were found during research — see site.ts social block. */
  socialHandlesLive: false,
} as const;
