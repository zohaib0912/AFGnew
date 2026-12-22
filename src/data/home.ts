import { media } from "./media";
import { faqs as existingFaqs, processSteps as existingProcess, accreditation } from "./homepage";

export const homeHero = {
  eyebrow: "Integrated facilities management",
  titleLead: "One facilities team. Six services.",
  titleAccent: "For your building.",
  description:
    "Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy, from our London office.",
  image: media.hero,
  video: "/images/Home/Home-banner.mp4",
};

export const homeServices = [
  {
    title: "Integrated FM",
    description:
      "Our service lines are brought together and run by the same team.",
    href: "/services/integrated-facilities-management",
    image: media.facilities,
    benefits: ["One facilities team", "Request a quote"],
  },
  {
    title: "Hard FM",
    description:
      "The building itself: its fabric and the systems that keep it running.",
    href: "/services/hard-fm",
    image: media.hardFm,
    benefits: ["One of six services", "Request a quote"],
  },
  {
    title: "Soft services",
    description:
      "The day-to-day services that keep a building clean and pleasant to use.",
    href: "/services/cleaning",
    image: media.cleaning,
    benefits: ["One of six services", "Request a quote"],
  },
  {
    title: "Water compliance",
    description:
      "Water hygiene for your building's water systems, and the records that go with it.",
    href: "/services/water-compliance",
    image: media.waterCompliance,
    benefits: ["One of six services", "Request a quote"],
  },
  {
    title: "Vacant property management",
    description:
      "Looking after buildings while they are empty.",
    href: "/services/vacant-property-management",
    image: media.vacantProperty,
    benefits: ["One of six services", "Request a quote"],
  },
  {
    title: "Sustainability and energy",
    description:
      "Help with how your building uses energy and what you report about it.",
    href: "/services/consultancy",
    image: media.sustainability,
    benefits: ["One of six services", "Request a quote"],
  },
];

export const whyAlliedForce = {
  eyebrow: "Why Allied Force Group",
  title: "A full facilities management company",
  description:
    "Allied Force Group is a full facilities management company based in London. We offer six services as one facilities team for your building, and you can start with one or two and add others later.",
  checks: [
    "Six service lines",
    "One facilities team for your building",
    "Based in London",
    "Start with one or two services",
  ],
  commitmentTitle: "Working with us",
  commitments: [
    {
      icon: "shield" as const,
      title: "Start where it helps",
      text: "You don't have to move everything at once. Start with one or two services and add others later.",
    },
    {
      icon: "users" as const,
      title: "Tell us about the building",
      text: "Tell us what you have in place now and where it isn't working, and we'll suggest a place to start.",
    },
    {
      icon: "clipboard" as const,
      title: "Ask for a quote",
      text: "Use the request a quote form or call 0333 577 9988.",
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
  eyebrow: "Records",
  title: "Keep your building's records in order",
  description:
    "Good facilities management leaves a record of what was checked, when, and by whom. Our resources pages show what a useful record holds.",
  imageCaption: "Records kept with the building",
  items: [
    {
      icon: "clipboard" as const,
      title: "Maintenance records",
      text: "Dates and results of checks, kept with the building.",
    },
    {
      icon: "search" as const,
      title: "Water records",
      text: "Risk assessment, written scheme and check logs for water systems.",
    },
    {
      icon: "chart" as const,
      title: "Energy records",
      text: "Meter readings and bills that show where energy goes.",
    },
  ],
};

export const groupFamily = {
  eyebrow: "Our group of companies",
  title: "The companies in our group",
  description:
    "Security is available as an add-on through our group company CSTM Services Ltd. Aviation staffing, workforce software and software development also sit inside the group.",
  companies: [
    {
      id: "cstm",
      name: "CSTM Services",
      badge: "Group security arm",
      tagline: "Security add-on",
      description:
        "Security is available as an add-on through CSTM Services.",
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
