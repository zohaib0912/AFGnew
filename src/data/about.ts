import { media } from "./media";
import { homeTechnology } from "./home";

export const aboutContent = {
  hero: {
    eyebrow: "About the group",
    title: "A full facilities management company based in London",
    description:
      "Allied Force Group is a full facilities management company based in London. One facilities team for your building. Security is available as an add-on through CSTM Services.",
    image: media.team,
  },
  whoWeAre: {
    eyebrow: "Who we are",
    title: "One facilities team for your building",
    text: "Allied Force Group is a full facilities management company based in London. We offer six services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
    points: [
      "Six services, taken on their own or together",
      "Based at 167-169 Great Portland Street, London W1W 5PF",
      "Call 0333 577 9988 or request a quote",
      "Entry offer: Building Compliance Health Check, £495 ex VAT per building",
    ],
    image: media.facilities,
  },
  story: {
    eyebrow: "Our story",
    title: "Why the group is structured this way",
    text: "Allied Force Group was established to provide facilities management as one facilities team, rather than a single isolated service.",
    pillars: [
      {
        title: "One relationship",
        text: "Fewer hand-offs between suppliers, clearer ownership when something needs fixing.",
      },
      {
        title: "Practical standards",
        text: "Procedures and briefings that match each building, not a generic template.",
      },
      {
        title: "Long-term partnership",
        text: "We aim to stay with clients over the long term.",
      },
    ],
  },
  missionVision: {
    mission: {
      title: "Our mission",
      text: "To offer one facilities team for your building.",
    },
    vision: {
      title: "Our vision",
      text: "To be a facilities management company that building owners and managers are glad to call.",
    },
  },
  values: [
    {
      title: "Integrity",
      text: "We say what happened, including when it did not go to plan.",
    },
    {
      title: "Quality",
      text: "Trained teams, defined procedures and regular management oversight.",
    },
    {
      title: "Reliability",
      text: "Long-term client relationships built on consistent day-to-day service.",
    },
    {
      title: "Professionalism",
      text: "Staff who represent your building well.",
    },
  ],
  howWeWork: {
    eyebrow: "How we work",
    title: "What clients can expect from day one",
    text: "Customers sit at the centre of how we plan and manage our work. We prioritise quality, open communication and continuous improvement.",
    pillars: [
      "Client-first planning",
      "Structured training",
      "Quality assurance",
      "Open communication",
    ],
  },
  links: [
    { label: "Our Approach", href: "/why-us", description: "How we work with you" },
    { label: "Our office", href: "/locations", description: "Where to find us" },
    { label: "Technology", href: "/technology", description: "How we keep records" },
    { label: "Services", href: "/services", description: "Our six services" },
  ],
};

export const approachContent = {
  hero: {
    eyebrow: "Why us",
    title: "One facilities team for your building",
    description:
      "Allied Force Group is a full facilities management company based in London. Here is how we work with you.",
    image: media.approach,
  },
  intro: {
    eyebrow: "How we operate",
    title: "Six commitments",
    text: "These are the working principles we hold to.",
  },
  steps: [
    {
      number: "01",
      title: "Our approach",
      description: "One facilities team for your building.",
      bullets: [
        "Six services, taken on their own or together",
        "Based in London, at 167-169 Great Portland Street",
        "Call 0333 577 9988 or ask for a quote",
        "A conversation about your building comes first",
      ],
    },
    {
      number: "02",
      title: "Quality and assurance",
      description: "Work checked against what was agreed.",
      bullets: [
        "Records kept of the work carried out",
        "Problems put right and followed up",
      ],
    },
    {
      number: "03",
      title: "Health and safety",
      description: "Safe working planned per task, not assumed from experience.",
      bullets: [
        "Task-specific risk assessments and method statements",
        "Accident, near-miss and unsafe-condition reporting",
      ],
    },
    {
      number: "04",
      title: "Technology",
      description: "Records kept where the work happens.",
      bullets: [
        "Records of the work carried out are kept for your building",
      ],
    },
    {
      number: "05",
      title: "Social value",
      description:
        "Local employment and sensible environmental measures, described plainly.",
      bullets: [
        "Fair treatment at work",
        "Waste segregation and reduction reviewed with the client",
      ],
    },
    {
      number: "06",
      title: "Starting work",
      description: "A planned start, so day one looks like every day after it.",
      bullets: [
        "A plan built back from an agreed start date",
        "Access and arrangements in place before work starts",
      ],
    },
  ],
  qualifyWork: {
    eyebrow: "How we qualify work",
    title: "We would rather decline work than start it badly",
    intro:
      "Work that starts badly rarely recovers. These are the conditions we work to.",
    items: [
      {
        number: "01",
        title: "We do not price a building we have not discussed with you.",
        text: "A quote built from guesswork is no use to anyone. The conversation comes first.",
      },
      {
        number: "02",
        title: "We do not take work where the incumbent has not been told.",
        text: "Changes of provider are agreed openly, or there is no change.",
      },
    ],
  },
  principles: {
    eyebrow: "Principles",
    title: "Three things that do not vary",
    items: [
      {
        title: "Six services",
        text: "Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
      },
      {
        title: "Records kept",
        text: "Records of the work carried out are kept for your building.",
      },
      {
        title: "One facilities team",
        text: "Six services, taken on their own or together, as one facilities team for your building.",
      },
    ],
  },
  faqs: [
    {
      question: "How do you start a new piece of work?",
      answer:
        "We agree what you need in writing and plan access with your site team before work starts.",
    },
    {
      question: "How do I contact Allied Force Group?",
      answer: "Call 0333 577 9988 or use our request a quote form.",
    },
    {
      question: "Can you look after more than one building?",
      answer:
        "Tell us about the buildings you have and the services you need. Call 0333 577 9988 or use our request a quote form.",
    },
  ],
};

/** Accreditation content withdrawn (Offer and claims rev 8a). /accreditations returns a 301 to /about. */
export const accreditationsContent = {
  hero: {
    eyebrow: "About",
    title: "Allied Force Group",
    description: "A full facilities management company based in London.",
  },
  intro: {
    eyebrow: "About",
    title: "One facilities team for your building",
    text: "Allied Force Group Ltd, 167-169 Great Portland Street, London W1W 5PF.",
  },
  items: [] as {
    name: string;
    status: string;
    explanation: string;
    image: string;
    focus: string;
  }[],
  note: {
    title: "Contact us",
    text: "Call 0333 577 9988 or use our request a quote form.",
  },
};

export const technologyContent = {
  hero: {
    eyebrow: "Technology",
    title: "Records kept where the work happens",
    description: "Records of the work carried out are kept for your building.",
    image: media.technology,
  },
  intro: {
    eyebrow: "Records",
    title: homeTechnology.title,
    text: homeTechnology.description,
  },
  items: homeTechnology.items,
  imageCaption: homeTechnology.imageCaption,
  benefits: [
    {
      title: "Clearer trails",
      text: "Issues are logged with enough detail to review what happened and what followed.",
    },
  ],
  faqs: [
    {
      question: "How do I contact Allied Force Group?",
      answer: "Call 0333 577 9988 or use our request a quote form.",
    },
  ],
};

/** Case-study content withdrawn: sector, region and outcome claims are not allowed (rev 8a). /case-studies returns a 301 to /about. */
export const caseStudiesContent = {
  hero: {
    eyebrow: "About",
    title: "Allied Force Group",
    description: "A full facilities management company based in London.",
    image: "/images/case-studies/commercial.jpg",
  },
  disclaimer: "",
  cta: {
    title: "Talk to us about your building",
    subtitle: "Call 0333 577 9988 or request a quote.",
  },
  studies: [] as {
    id: string;
    number: string;
    sector: string;
    client: string;
    location: string;
    title: string;
    summary: string;
    image: string;
    imageAlt: string;
    scope: string[];
    outcomes: string[];
  }[],
};
