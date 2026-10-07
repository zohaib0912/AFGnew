import { media } from "./media";

/** Services-area assets from `public/images/Services`. */
function servicesAsset(filename: string) {
  return `/images/Services/${encodeURIComponent(filename)}`;
}

export const servicesPageMedia = {
  hero: servicesAsset("Professional Security Service in UK.webp"),
  peaceOfMind: servicesAsset("Expert Security, Peace of Mind image 2.webp"),
  trustedPartner: servicesAsset("Trusted facilities management partner.webp"),
  sia: servicesAsset("SIA approved contractor.webp"),
  mannedGuarding: servicesAsset("Manned Guarding.webp"),
  mannedGuardingAlt: servicesAsset("man guarding.webp"),
  mobilePatrols: servicesAsset("Mobile Patrols and Alarm Response.webp"),
  mobilePatrolsAlt: servicesAsset(
    "Mobile Patrols and Alarm Response manguarding.webp"
  ),
  remoteMonitoring: servicesAsset("Professional Remote Monitoring.webp"),
  remoteMonitoringAlt: servicesAsset("Remote Monitoring.webp"),
  specialized: servicesAsset("Specialized Security Solutions.webp"),
  specializedQuick: servicesAsset(
    "Specialized Security Service Quick Response.webp"
  ),
  sectors: {
    commercial: servicesAsset("commercial offices.webp"),
    retail: servicesAsset("retail and shopping.webp"),
    healthcare: servicesAsset("health care.webp"),
    education: servicesAsset("education.webp"),
    residential: servicesAsset("resaidentail.webp"),
    construction: servicesAsset("construction.webp"),
    industrial: servicesAsset("Industrial & Logistics.webp"),
    publicSector: servicesAsset("public sector.webp"),
    transport: servicesAsset("Transport & Infrastructure.webp"),
    energy: servicesAsset("Energy & Utilities.webp"),
  },
} as const;

/** Map sector slugs → Services-folder imagery (service pages only). */
export const servicesSectorImages: Record<string, string> = {
  commercial: servicesPageMedia.sectors.commercial,
  retail: servicesPageMedia.sectors.retail,
  healthcare: servicesPageMedia.sectors.healthcare,
  education: servicesPageMedia.sectors.education,
  residential: servicesPageMedia.sectors.residential,
  construction: servicesPageMedia.sectors.construction,
  industrial: servicesPageMedia.sectors.industrial,
  "public-sector": servicesPageMedia.sectors.publicSector,
  transport: servicesPageMedia.sectors.transport,
  energy: servicesPageMedia.sectors.energy,
};

export const servicesPageHero = {
  eyebrow: "Services",
  title: "Professional facilities management built around your organisation",
  description:
    "Security, cleaning and front-of-house services — delivered as a single line or a coordinated package with clear accountability.",
  image: servicesPageMedia.hero,
};

export const servicesPageCore = [
  {
    title: "Security",
    description:
      "Manned guarding, mobile patrols, remote monitoring and specialised security solutions.",
    href: "/services/security",
    image: servicesPageMedia.mannedGuarding,
    benefits: [
      "SIA-licensed officers where required",
      "Site-specific procedures",
      "Incident reporting and oversight",
    ],
  },
  {
    title: "Cleaning",
    description:
      "Commercial, industrial and specialist cleaning delivered to a consistent standard.",
    href: "/services/cleaning",
    image: media.cleaning,
    benefits: [
      "Daily and periodic programmes",
      "Specialist and deep cleaning",
      "Quality-controlled delivery",
    ],
  },
  {
    title: "Front of house",
    description:
      "Visitor management, desk access control and corporate reception — security and hospitality at the same desk.",
    href: "/services/front-of-house",
    image: media.reception,
    benefits: [
      "Visitor management",
      "Access control at the desk",
      "Audit trail at the entrance",
    ],
  },
];
