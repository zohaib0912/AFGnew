export const siteConfig = {
 name: "Allied Force Group",
 legalName: "Allied Force Group Ltd",
 tagline: "One facilities team for your building.",
 description:
 "Allied Force Group is a full facilities management company based in London. One facilities team for your building.",
 phone: "0333 577 9988",
 phoneAlt: "0333 577 9988",
 phoneAltLabel: "Call us",
 email: "sales@alliedforcegroup.com",
 supportEmail: "sales@alliedforcegroup.com",
 headOffice: "167-169 Great Portland Street, London W1W 5PF",
 headOfficeCoordinates: {
 lat: 51.5206,
 lng: -0.1428,
 },
 registeredOffice: "167-169 Great Portland Street, London W1W 5PF",
 companyReg: "09645770",
 vatNo: "",
 offices: [
 {
 city: "London",
 country: "United Kingdom",
 role: "Head office",
 address: "167-169 Great Portland Street, London W1W 5PF",
 addressLines: [
 "167-169 Great Portland Street",
 "London",
 "W1W 5PF",
 "United Kingdom",
 ],
 phone: "0333 577 9988",
 email: "sales@alliedforcegroup.com",
 description:
 "Allied Force Group Ltd is based in London.",
 cta: { label: "Contact us", href: "/contact" },
 },
 ],
 /** Terrorism threat-level banner has been retired. */
 threatLevelUrl: "",
 threatLevelNotice: "",
 threatLevel: "",
 social: {
 facebook: "https://www.facebook.com/alliedforcegroup",
 linkedin: "",
 instagram: "https://www.instagram.com/alliedforcegroupltd/",
 },
} as const;

export function telHref(phone: string) {
 return `tel:${phone.replace(/\s/g, "")}`;
}
