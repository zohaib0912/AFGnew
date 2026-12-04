export const siteConfig = {
  name: "Allied Force Group",
  legalName: "Allied Force Group Ltd",
  tagline: "Security-led. Technology-run.",
  description:
    "Allied Force Group brings security-grade discipline to cleaning, facilities management and maintenance. One accountable team, one contract, with evidence captured at the point of work and reported to you live.",
  phone: "020 7183 9055",
  /** 24/7 emergency / out-of-hours line */
  phoneAlt: "0333 577 9988",
  phoneAltLabel: "24/7 available",
  email: "sales@alliedforcegroup.com",
  supportEmail: "sales@alliedforcegroup.com",
  headOffice: "Level 18, 40 Bank Street (HQ3), London E14 5NR",
  headOfficeCoordinates: {
    lat: 51.5049,
    lng: -0.0198,
  },
  registeredOffice: "Level 18, 40 Bank Street (HQ3), London E14 5NR",
  companyReg: "09645770",
  vatNo: "",
  offices: [
    {
      city: "London",
      country: "United Kingdom",
      role: "Group headquarters",
      address: "Level 18, 40 Bank Street (HQ3), London E14 5NR",
      addressLines: [
        "Level 18, 40 Bank Street (HQ3)",
        "Canary Wharf, London",
        "E14 5NR",
        "United Kingdom",
      ],
      phone: "020 7183 9055",
      email: "sales@alliedforcegroup.com",
      description:
        "Contracting entity for UK work and the base for operations, compliance and mobilisation. Sites are supported UK-wide across ten regions.",
      cta: { label: "UK regional coverage", href: "/areas" },
    },
    {
      city: "Frankfurt am Main",
      country: "Germany",
      role: "Central Europe office",
      address: "Taunusanlage 8, 60329 Frankfurt am Main, Germany",
      addressLines: [
        "Taunusanlage 8",
        "Frankfurt am Main",
        "60329",
        "Germany",
      ],
      phone: "+49 69 2222 0000",
      email: "sales@alliedforcegroup.com",
      description:
        "Point of contact for enquiries in Germany and neighbouring markets. Scope, attendance and local delivery arrangements are confirmed following a site review.",
      cta: { label: "Enquire about this region", href: "/contact" },
    },
    {
      city: "New York",
      country: "United States",
      role: "North America office",
      address: "1330 Avenue of the Americas, New York, NY 10019, United States",
      addressLines: [
        "1330 Avenue of the Americas",
        "Suite 23A, New York",
        "NY 10019",
        "United States",
      ],
      phone: "+1 212 555 0100",
      email: "sales@alliedforcegroup.com",
      description:
        "Point of contact for enquiries in the United States. Scope, attendance and local delivery arrangements are confirmed following a site review.",
      cta: { label: "Enquire about this region", href: "/contact" },
    },
  ],
  /** Guardian's terrorism threat-level banner has been retired for AFG. */
  threatLevelUrl: "",
  threatLevelNotice: "",
  threatLevel: "",
  social: {
    facebook: "https://www.facebook.com/alliedforcegroup",
    linkedin: "",
    instagram: "https://www.instagram.com/alliedforcegroup/",
  },
} as const;

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}
