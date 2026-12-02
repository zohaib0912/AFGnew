import { media } from "./media";
import { faqs as existingFaqs, processSteps as existingProcess, accreditation } from "./homepage";

export const homeHero = {
  eyebrow: "Integrated facilities management",
  titleLead: "One contract. Eight disciplines.",
  titleAccent: "Evidenced at the point of work.",
  description:
    "Security, engineering and site services for estates that are inspected, audited and held to a written standard. Delivered across ten UK regions from our Canary Wharf headquarters.",
  image: media.hero,
  video: "/images/Home/Home-banner.mp4",
};

export const homeServices = [
  {
    title: "Integrated FM",
    description:
      "Engineering, site services and security managed together under one contract and one reporting pack.",
    href: "/services/integrated-facilities-management",
    image: media.facilities,
    benefits: ["Single point of contact", "One reporting pack", "Shared escalation"],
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
    benefits: ["SIA-licensed officers", "Patrols & keyholding", "Incident reporting"],
  },
  {
    title: "Security systems",
    description:
      "CCTV, access control and alarms delivered alongside personnel under one reporting pack.",
    href: "/services/security-systems",
    image: media.securitySystems,
    benefits: ["CCTV & access control", "Alarm response", "One reporting pack"],
  },
  {
    title: "Water compliance",
    description:
      "Legionella and water hygiene risk assessment, monitoring and record-keeping with evidence at the point of work.",
    href: "/services/water-compliance",
    image: media.waterCompliance,
    benefits: ["Risk assessment", "Ongoing monitoring", "Audit-ready records"],
  },
  {
    title: "Vacant property management",
    description:
      "Empty buildings inspected, secured, maintained and prepared for handback with photographic evidence.",
    href: "/services/vacant-property-management",
    image: media.vacantProperty,
    benefits: ["Inspection visits", "Secure & maintain", "Handback evidence"],
  },
  {
    title: "Sustainability and energy",
    description:
      "Energy efficiency and responsible delivery reporting aligned to your estate and procurement requirements.",
    href: "/services/consultancy",
    image: media.sustainability,
    benefits: ["Energy efficiency", "Responsible delivery", "Estate reporting"],
  },
];

export const whyGuardian = {
  eyebrow: "Why Allied Force Group",
  title: "Governance you can audit, not just read about",
  description:
    "We focus on trained people, clear procedures and accountable management. From mobilisation through regular reviews, you have a named contact and a service that can be checked against the plan we agree with you.",
  checks: [
    "Dedicated account management",
    "Trained, briefed personnel",
    "Clear mobilisation process",
    "Regular inspections and reviews",
    "Industry accreditations held",
  ],
  commitmentTitle: "Our Commitment",
  commitments: [
    {
      icon: "shield" as const,
      title: "Compliance first",
      text: "SIA ACS for Security Guarding is held by GuardianFM Ltd and CSTM Services Ltd, with procedures you can audit against.",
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
  description: step.description.includes("24/7")
    ? "We monitor performance, maintain quality standards, and adapt services as your organisation's needs change."
    : step.description,
}));

export const homeFaqs = existingFaqs.map((item) => {
  if (item.question.includes("24/7")) {
    return {
      question: "What cover can you provide?",
      answer:
        "Coverage is agreed as part of your service plan. Tell us about your site hours and we will propose a staffing and support model that matches those requirements.",
    };
  }
  return item;
});

export const homeTechnology = {
  eyebrow: "Technology",
  title: "Evidence is a by-product of the work, not a report written afterwards",
  description:
    "We use digital reporting, incident logging and site inspections to keep clients informed. Tools and processes are only described where they form part of how we actually operate.",
  imageCaption: "Reporting, inspections and monitoring used on live contracts",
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
      text: "A named contact and structured updates, not an unnamed inbox.",
    },
    {
      icon: "video" as const,
      title: "CCTV and remote monitoring",
      text: "Included where specified in the service plan — not as a generic claim.",
    },
  ],
};

export const groupFamily = {
  eyebrow: "Our group of companies",
  title: "Five companies behind one contract",
  description:
    "Allied Force Group Ltd is not itself an SIA approved contractor. Licensable security services are contracted and delivered by our group companies GuardianFM Ltd and CSTM Services Ltd. Aviation staffing, workforce software and software development also sit inside the group — so rosters, evidence capture and reporting arrive as one system.",
  companies: [
    {
      id: "guardianfm",
      name: "GuardianFM",
      badge: "Group security arm",
      tagline: "SIA ACS — Security Guarding",
      description:
        "GuardianFM Limited currently holds SIA Approved Contractor Scheme (ACS) status for the provision of Security Guarding. Delivers manned guarding, patrols and keyholding within the group.",
      href: "https://www.guardianfm.co.uk/",
      logo: "/images/Family/guardianfm.webp",
      logoAlt: "GuardianFM logo",
    },
    {
      id: "cstm",
      name: "CSTM Services",
      badge: "Group security arm",
      tagline: "SIA ACS — Security Guarding",
      description:
        "CSTM Services Ltd currently holds SIA Approved Contractor Scheme (ACS) status for the provision of Security Guarding. Delivers manned guarding, patrols and keyholding within the group.",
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
