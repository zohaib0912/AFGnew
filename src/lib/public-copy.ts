/** Strip unverified marketing claims from copy shown on the public site. */
export function sanitizePublicCopy(text: string | undefined): string {
  if (!text) return "";

  return text
    .replace(/\b24\s*\/\s*7\b/gi, "")
    .replace(/\b1[45]\+\s*(years?( of (proven )?expertise)?)?/gi, "")
    .replace(/\bfastest-growing\b/gi, "")
    .replace(/\s*\|\s*$/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,;:])/g, "$1")
    .replace(/^[,|:;\s]+/, "")
    .trim();
}
