import { media } from "./media";
import { faqs as existingFaqs, processSteps as existingProcess, accreditation } from "./homepage";

export const homeHero = {
  eyebrow: "Integrated facilities management",
  titleLead: "One facilities team. Six services.",
  titleAccent: "For your building.",
  description:
    "Security, engineering and site services for estates. Delivered from our London office.",
  image: media.hero,
  video: "/images/Home/Home-banner.mp4",
};

export const homeServices = [
  {
    title: "Integrated FM",
    description:
      "Engineering, site services and security managed together.",
    href: "/services/integrated-facilities-management",
    image: media.facilities,
    benefits: ["One facilities team", "Shared escalation", "One mobilisation plan"],
  },
  {
    title: "Hard FM",
    description:
      "Planned and reactive maintenance across HVAC, power, plumbing, fabric and fire and life-safety support.",
    href: "/services/hard-fm",
    image: media.hardFm,
    benefits: ["Asset-register recording", "Planned & reactive", "Life-safety support"],
  },
  {
    title: "Soft services",
    description:
      "Daily and periodic cleaning, hygiene, front of house, grounds and segregated waste handling.",
    href: "/services/cleaning",
    image: media.cleaning,
    benefits: ["Written specification", "Daily & periodic", "Presentation standards"],
  },
  {
    title: "Security personnel",
    description:
      "Guarding, patrols, keyholding and reception security. Delivery arrangements confirmed following site review.",
    href: "/services/security",
    image: media.security,
    benefits: ["Security personnel", "Patrols & keyholding", "Incident reporting"],
  },
  {
    title: "Security systems",
    description:
      "CCTV, access control and alarms delivered alongside personnel.",
    href: "/services/security-systems",
    image: media.securitySystems,
    benefits: ["CCTV & access control", "Alarm response", "Shared escalation"],
  },
  {
    title: "Water compliance",
    description:
      "Legionella and water hygiene risk assessment, monitoring and record-keeping.",
    href: "/services/water-compliance",
    image: media.waterCompliance,
    benefits: ["Risk assessment", "Ongoing monitoring", "Audit-ready records"],
  },
  {
    title: "Vacant property management",
    description:
      "Empty buildings inspected, secured, maintained and prepared for handback.",
    href: "/services/vacant-property-management",
    image: media.vacantProperty,
    benefits: ["Inspection visits", "Secure & maintain", "Handback preparation"],
  },
  {
    title: "Sustainability and energy",
    description:
      "Energy efficiency and responsible delivery aligned to your estate and procurement requirements.",
    href: "/services/consultancy",
    image: media.sustainability,
    benefits: ["Energy efficiency", "Responsible delivery", "Estate reporting"],
  },
];

export const whyAlliedForce = {
  eyebrow: "Why Allied Force Group",
  title: "A full facilities management company",
  description:
    "We focus on trained people, clear procedures and accountable management. From mobilisation through regular reviews, you have a service that can be checked against the plan we agree with you.",
  checks: [
    "Dedicated account management",
    "Trained, briefed personnel",
    "Clear mobilisation process",
    "Regular inspections and reviews",
  ],
  commitmentTitle: "Our Commitment",
  commitments: [
    {
      icon: "shield" as const,
      title: "Clear procedures",
      text: "Procedures you can check the service against.",
    },
    {
      icon: "users" as const,
      title: "Trained teams",
      text: "Trained personnel deployed with site-specific briefings and professional standards.",
    },
    {
      icon: "clipboard" as const,
      title: "Clear reporting",
      text: "Reporting, inspections and regular reviews so you can see how the service is performing.",
    },
  ],
};

export const homeProcess = existingProcess.map((step, index) => ({
  number: String(index + 1).padStart(2, "0"),
  title: step.title,
  description: step.description,
}));

export const homeFaqs = existingFaqs;

export const homeTechnology = {
  eyebrow: "Technology",
  title: "Records kept as the work is done",
  description:
    "We use digital reporting, incident logging and site inspections to keep clients informed. Tools and processes are only described where they form part of how we actually operate.",
  imageCaption: "Reporting, inspections and monitoring",
  items: [
    {
      icon: "clipboard" as const,
      title: "Incident reporting",
      text: "Issues logged with a clear record of what happened and what was done next.",
    },
    {
      icon: "users" as const,
      title: "Workforce management",
      text: "Rosters, attendance and site allocation for deployed teams.",
    },
    {
      icon: "search" as const,
      title: "Site inspections",
      text: "Documented checks against the procedures agreed for each site.",
    },
    {
      icon: "chart" as const,
      title: "Performance monitoring",
      text: "Regular reviews so you can see how the service is running.",
    },
    {
      icon: "message" as const,
      title: "Client communication",
      text: "Structured updates from the team.",
    },
    {
      icon: "video" as const,
      title: "CCTV and remote monitoring",
      text: "Included where specified in the service plan.",
    },
  ],
};

export const groupFamily = {
  eyebrow: "Our group of companies",
  title: "The companies in our group",
  description:
    "Allied Force Group Ltd is not itself an SIA approved contractor. Licensable security services are contracted and delivered by our group company CSTM Services Ltd. Aviation staffing, workforce software and software development also sit inside the group.",
  companies: [
    {
      id: "cstm",
      name: "CSTM Services",
      badge: "Group security arm",
      tagline: "Security guarding",
      description:
        "CSTM Services Ltd delivers manned guarding, patrols and keyholding within the group.",
      href: "https://cstmservices.co.uk/",
      logo: "/images/Family/cstm.webp",
      logoAlt: "CSTM Services logo",
    },
    {
      id: "airport-staffing",
      name: "Airport Staffing",
      tagline: "Aviation & Airport Staffing",
      description:
        "Specialist aviation and airport staffing for ground operations and passenger-facing roles",
      href: "https://airport-staffing.com/",
      logo: "/images/Family/airport-staffing.webp",
      logoAlt: "Airport Staffing logo",
    },
    {
      id: "gardeo",
      name: "Gardeo",
      tagline: "Workforce Management Software",
      description:
        "Enterprise workforce management platform for the security and workforce industries",
      href: "https://gardeo.co.uk/",
      logo: "/images/Family/gardeo.webp",
      logoAlt: "Gardeo logo",
    },
    {
      id: "servionsoft",
      name: "Servionsoft",
      tagline: "Software Development",
      description:
        "Custom web, mobile and software development for operational and commercial systems",
      href: "https://servionsoft.com/",
      logo: "/images/Family/servionsoft.webp",
      logoAlt: "Servionsoft logo",
    },
  ],
};

export { accreditation };
