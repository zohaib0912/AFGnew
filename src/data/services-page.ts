import { media } from "./media";

/** Services-area assets from `public/images/Services`. */
function servicesAsset(filename: string) {
  return `/images/Services/${encodeURIComponent(filename)}`;
}

export const servicesPageMedia = {
  hero: servicesAsset("Trusted facilities management partner.webp"),
  peaceOfMind: servicesAsset("Expert Security, Peace of Mind image 2.webp"),
  trustedPartner: servicesAsset("Trusted facilities management partner.webp"),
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
  title: "One facilities team for your building",
  description:
    "Allied Force Group is a full facilities management company based in London. Six services, taken on their own or together.",
  image: servicesPageMedia.hero,
};

export const servicesPageCore = [
  {
    title: "Integrated FM",
    description:
      "The services a building needs, planned together as one facilities team for your building.",
    href: "/services/integrated-facilities-management",
    image: media.facilities,
    benefits: [] as string[],
  },
  {
    title: "Hard FM",
    description:
      "The building itself: its fabric and the systems that keep it running.",
    href: "/services/hard-fm",
    image: media.hardFm,
    benefits: [] as string[],
  },
  {
    title: "Soft services",
    description:
      "The day-to-day services that keep a building clean and pleasant to use.",
    href: "/services/cleaning",
    image: media.cleaning,
    benefits: [] as string[],
  },
  {
    title: "Water compliance",
    description:
      "Water hygiene for your building's water systems, and the records that go with it.",
    href: "/services/water-compliance",
    image: media.waterCompliance,
    benefits: [] as string[],
  },
  {
    title: "Vacant property management",
    description: "Looking after buildings while they stand empty.",
    href: "/services/vacant-property-management",
    image: media.vacantProperty,
    benefits: [] as string[],
  },
  {
    title: "Sustainability and energy",
    description:
      "Help with how your building uses energy and what you report about it.",
    href: "/services/consultancy",
    image: media.sustainability,
    benefits: [] as string[],
  },
];
