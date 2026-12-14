export const heroContent = {
  title: "Facilities management company in London",
  vision: {
    title: "About us",
    text: "Allied Force Group is a full facilities management company based in London. We offer six services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
  },
  mission: {
    title: "How we work",
    text: "You can take any service on its own, or bring several together as one facilities team for your building. Tell us what you have in place now and we'll suggest where to start.",
  },
};

export const ourStory = {
  title: "A full facilities management company",
  text: "Allied Force Group is a full facilities management company based in London. Our six service lines are Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy, offered as one facilities team for your building. Security is available as an add-on through CSTM Services.",
};

export const services = [] as {
  title: string;
  description: string;
  href: string;
  icon: "shield" | "sparkles" | "concierge";
}[];

export const brandStatement = {
  lines: ["We Are", "Allied", "Force", "Group"],
  text: "We're Allied Force Group, a full facilities management company based in London. We offer six services as one facilities team for your building.",
};

export const sectors = [] as { title: string; category: string; items: string[] }[];

export const expertise = {
  title: "Practical facilities management for your building",
  paragraphs: [
    "Allied Force Group offers six facilities management services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
    "You can start with one or two services and add others later. Call 0333 577 9988 or use our request a quote form.",
  ],
};

export const whyChooseUs = {
  title: "Why Allied Force Group",
  intro:
    "At Allied Force Group Ltd, we provide facilities management services for commercial buildings. We offer six facilities management services for your building.",
  stats: [] as { label: string; value: number }[],
  pillars: [
    {
      title: "Based in London",
      text: "Allied Force Group is a full facilities management company based in London.",
    },
    {
      title: "Six services",
      text: "Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
    },
    {
      title: "Start small",
      text: "You can start with one or two services and add others later.",
    },
  ],
};

export const companyStats = [
  {
    value: "6",
    label: "Services",
    icon: "sparkles" as const,
  },
  {
    value: "1",
    label: "London office",
    icon: "map-pin" as const,
  },
];

export const brandScrollReveal = {
  lines: [
    ["We", "are", "people", "protecting", "premises,"],
    ["enabled", "by", "trusted", "FM", "expertise"],
  ],
};

export const processSteps = [
  {
    title: "Tell us about the building",
    icon: "/images/consultants.png",
    description:
      "Send us the building's address, type and size, the services you have now and any dates that matter.",
    bullets: [
      "Request a quote or call 0333 577 9988",
      "Tell us what isn't working",
      "Share any dates that matter",
    ],
  },
  {
    title: "We come back to you",
    icon: "/images/business-proposal.png",
    description:
      "We reply to your request and suggest a sensible place to start.",
    bullets: [
      "Start with one or two services",
      "Add others later",
      "One facilities team for your building",
    ],
  },
  {
    title: "Agree the services",
    icon: "/images/implementation.png",
    description:
      "You choose which of our six services your building needs, on their own or together.",
    bullets: [
      "Integrated FM, Hard FM, Soft services",
      "Water compliance",
      "Vacant property management, Sustainability and energy",
    ],
  },
  {
    title: "Add services as things change",
    icon: "/images/management.png",
    description:
      "Other services can be added as your current contracts come to an end.",
    bullets: [
      "Add services as contracts end",
      "Each change is planned",
      "Call 0333 577 9988",
    ],
  },
];

export const portfolioItems = [] as { title: string; category: "Security" | "Cleaning" | "Receptionist" }[];

/** Held empty until client-approved quotes are available. */
export const testimonials: { name: string; text: string }[] = [];

export const faqs = [
  {
    question: "Who are Allied Force Group?",
    answer:
      "Allied Force Group Ltd is a full facilities management company based in London. We offer six service lines, from Integrated FM to Sustainability and energy, run together by one team.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We offer six services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy. You can take any of them on its own, or bring several together as one facilities team for your building.",
  },
  {
    question: "Where are you based?",
    answer: "Our registered office is at 167-169 Great Portland Street, London W1W 5PF.",
  },
  {
    question: "Can I take just one service?",
    answer:
      "Yes. You can take any service on its own, or bring several together under Integrated FM.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Use our request a quote form or call 0333 577 9988. Tell us about the building, the services you need now and any dates that matter, and we'll come back to you.",
  },
];

export const seoBlock = {
  title: "Facilities management in London",
  sections: [
    {
      title: "Our services",
      text: "Allied Force Group is a full facilities management company based in London. Our six services are Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
    },
    {
      title: "Security",
      text: "Security is available as an add-on through CSTM Services.",
    },
  ],
};

export const accreditation = {
  title: "Our Accreditation",
  eyebrow: "Accreditations",
  titleLead: "",
  titleAccent: "",
  text: "",
  logos: [] as { src: string; alt: string; name: string; caption: string }[],
};

export const team = [
  { name: "Brain Smith", role: "Client Relationship Manager" },
  { name: "Sheraz Ali", role: "Commercial Director" },
  { name: "Muhmmad Zeeshan", role: "OPS Manager London" },
];
