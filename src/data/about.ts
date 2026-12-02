import { media } from "./media";
import { accreditation } from "./homepage";
import { homeTechnology } from "./home";

export const aboutContent = {
  hero: {
    eyebrow: "About the group",
    title: "A group of specialist companies behind a single contract",
    description:
      "Licensable security is contracted and delivered by GuardianFM Ltd and CSTM Services Ltd. Aviation staffing, workforce software and software development also sit inside the group — which is why the people, the rosters and the reporting on your contract are coordinated rather than assembled from unrelated subcontractors.",
    image: media.team,
  },
  whoWeAre: {
    eyebrow: "Who we are",
    title: "Built to be checked",
    text: "Allied Force Group is a UK facilities management company. Our work is built around trained teams, client-focused delivery and long-term relationships — keeping sites safe, clean and professionally presented.",
    points: [
      "Security, cleaning and front-of-house under one accountable team",
      "Site-specific procedures agreed before go-live",
      "Named account contact for reviews and escalation",
      "Focus on consistency, not one-off cover",
    ],
    image: media.facilities,
  },
  story: {
    eyebrow: "Our story",
    title: "Why the group is structured this way",
    text: "Allied Force Group was established to provide professional facilities management rather than a single isolated service. We support organisations that need security, cleaning and front-of-house cover from one team that understands how those services interact on a live site.",
    pillars: [
      {
        title: "One relationship",
        text: "Fewer hand-offs between suppliers, clearer ownership when something needs fixing.",
      },
      {
        title: "Practical standards",
        text: "Procedures, briefings and reporting that match the realities of each site — not a generic template.",
      },
      {
        title: "Long-term partnership",
        text: "We aim to stay with clients through mobilisation, steady-state delivery and continuous improvement.",
      },
    ],
  },
  missionVision: {
    mission: {
      title: "Our mission",
      text: "To hold facilities services to the standard security work is already held to: licensed people, written procedures, and a record of what happened.",
    },
    vision: {
      title: "Our vision",
      text: "To be the provider estates teams call when the last one could not evidence the work.",
    },
  },
  values: [
    {
      title: "Integrity",
      text: "We report what happened, including when it did not go to plan.",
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
      text: "Front-of-house, security and cleaning staff who represent your site well.",
    },
  ],
  howWeWork: {
    eyebrow: "How we work",
    title: "What clients can expect from day one",
    text: "Customers sit at the centre of how we plan and manage contracts. We prioritise quality, open communication and continuous improvement through structured recruitment, induction, training and quality assurance.",
    pillars: [
      "Client-first planning",
      "Structured training",
      "Quality assurance",
      "Open communication",
    ],
  },
  links: [
    { label: "Our Approach", href: "/why-us", description: "Consultation through ongoing management" },
    { label: "Accreditations", href: "/accreditations", description: "Standards we hold and maintain" },
    { label: "Technology", href: "/technology", description: "Reporting and operational visibility" },
    { label: "Case Studies", href: "/case-studies", description: "Verified project stories" },
  ],
};

export const approachContent = {
  hero: {
    eyebrow: "Why us",
    title: "We would rather commit to less and evidence all of it",
    description:
      "Approach, quality, health and safety, technology, social value and mobilisation — written down before mobilisation and reviewed against the same figures afterwards.",
    image: media.approach,
  },
  intro: {
    eyebrow: "How we operate",
    title: "Six commitments, each one checkable",
    text: "These are the working principles we hold to on every contract. Each one can be checked against the written scope and the records that follow.",
  },
  steps: [
    {
      number: "01",
      title: "Our approach",
      description:
        "One accountable team, one contract and a scope that is written down before anyone attends.",
      bullets: [
        "A single point of contact across every service on the estate",
        "Scope, frequencies and access agreed in writing at the outset",
        "Security-grade discipline applied to cleaning, FM and maintenance",
        "Honest reporting, including where something has not gone to plan",
      ],
    },
    {
      number: "02",
      title: "Quality and assurance",
      description:
        "Work measured against the specification you signed, not a general impression.",
      bullets: [
        "Task records captured at the point of work",
        "Planned audit cycles against the written specification",
        "Remedial actions tracked to closure",
        "Contract reviews with the same figures in front of both parties",
      ],
    },
    {
      number: "03",
      title: "Health and safety",
      description: "Safe working planned per task, not assumed from experience.",
      bullets: [
        "Task-specific risk assessments and method statements",
        "Site induction and permit arrangements agreed before attendance",
        "Accident, near-miss and unsafe-condition reporting",
        "Corrective actions reviewed at contract meetings",
      ],
    },
    {
      number: "04",
      title: "Technology",
      description:
        "Evidence captured where the work happens, so reporting is a by-product rather than a chore.",
      bullets: [
        "Job logging and service coordination through a single helpdesk route",
        "Planned maintenance scheduled by asset with records kept current",
        "Photographic and timestamped evidence against completed tasks",
        "Consolidated reporting across every service on the contract",
      ],
    },
    {
      number: "05",
      title: "Social value",
      description:
        "Local employment and sensible environmental measures, described plainly.",
      bullets: [
        "Recruitment from the communities around the sites we serve",
        "Direct payment, right-to-work checks and fair treatment at work",
        "Waste segregation and reduction reviewed with the client",
        "Energy measures proposed from actual consumption, not templates",
      ],
    },
    {
      number: "06",
      title: "Mobilisation",
      description:
        "A planned transition, so day one looks like every day after it.",
      bullets: [
        "Mobilisation plan built back from an agreed start date",
        "Asset verification and scope documentation before handover",
        "Transition arrangements with any incumbent provider",
        "Access, permits and inductions in place before the first shift",
      ],
    },
  ],
  qualifyWork: {
    eyebrow: "How we qualify work",
    title: "We would rather decline a contract than mobilise one badly",
    intro:
      "A contract that starts badly rarely recovers. These are the conditions we work to before we agree to take an estate on.",
    items: [
      {
        number: "01",
        title: "We do not price a site we have not walked.",
        text: "A quote built from a floor plan is a guess. The survey comes first, and the scope is written from what we saw.",
      },
      {
        number: "02",
        title: "We do not quote against a scope that is not written down.",
        text: "If the specification cannot be read by both parties, it cannot be audited by either.",
      },
      {
        number: "03",
        title: "We do not mobilise without access, permits and inductions in place.",
        text: "Day one should look like every day after it.",
      },
      {
        number: "04",
        title: "We do not take work where the incumbent has not been told.",
        text: "Transition arrangements are agreed openly, or there is no transition.",
      },
    ],
  },
  principles: {
    eyebrow: "Principles",
    title: "Three things that do not vary by contract",
    items: [
      {
        title: "Security-led",
        text: "Security sits alongside integrated FM, hard FM and soft services as a primary discipline — not an afterthought.",
      },
      {
        title: "Technology-run",
        text: "Evidence is captured at the point of work and reported to you, so delivery is visible rather than assumed.",
      },
      {
        title: "One contract",
        text: "Cleaning, facilities management, maintenance and security under one accountable team and one reporting pack.",
      },
    ],
  },
  faqs: [
    {
      question: "How do you mobilise a new contract?",
      answer:
        "We agree scope in writing, plan inductions and access with your site team, then go live against a mobilisation plan with a named contact.",
    },
    {
      question: "Will we have a dedicated account contact?",
      answer:
        "Yes. One contact owns the conversation from mobilisation through to review.",
    },
    {
      question: "Can you cover multiple sites under one contract?",
      answer:
        "Yes. Tell us the sites and sectors in scope and we will propose a delivery model with one point of contact and one reporting pack.",
    },
  ],
};

export const accreditationsContent = {
  hero: {
    eyebrow: "Accreditations",
    title: "Recognised for professional standards",
    description: accreditation.text,
  },
  intro: {
    eyebrow: "Standards",
    title: "Credentials that support how we work",
    text: "Accreditations help clients assess capability during procurement. Each scheme below is labelled with the group company that holds it. Allied Force Group Ltd is not itself an SIA approved contractor.",
  },
  items: [
    {
      name: "SIA ACS — GuardianFM Ltd",
      status: "Approved contractor",
      explanation:
        "GuardianFM Limited currently holds SIA Approved Contractor Scheme (ACS) status for the provision of Security Guarding.",
      image: "/images/Family/guardianfm.webp",
      focus: "Security Guarding",
    },
    {
      name: "SIA ACS — CSTM Services Ltd",
      status: "Approved contractor",
      explanation:
        "CSTM Services Ltd currently holds SIA Approved Contractor Scheme (ACS) status for the provision of Security Guarding.",
      image: "/images/Family/cstm.webp",
      focus: "Security Guarding",
    },
    {
      name: "SafeContractor",
      status: "Approved",
      explanation: "Health and safety assessment scheme. Held by GuardianFM Ltd.",
      image: "/images/Accreditaions/5.webp",
      focus: "GuardianFM Ltd · Health & safety",
    },
    {
      name: "Constructionline Platinum",
      status: "Member",
      explanation: "Procurement and pre-qualification membership. Held by GuardianFM Ltd.",
      image: "/images/Accreditaions/3.webp",
      focus: "GuardianFM Ltd · Procurement",
    },
    {
      name: "NASDU",
      status: "Approved instructor/trainer",
      explanation: "Canine security training accreditation. Held by GuardianFM Ltd.",
      image: "/images/Accreditaions/2.webp",
      focus: "GuardianFM Ltd · Canine training",
    },
  ],
  note: {
    title: "Keeping standards current",
    text: "Allied Force Group Ltd is not itself an SIA approved contractor. Accreditations are held by the named group companies above. Evidence can be provided during tender or onboarding when requested.",
  },
};

export const technologyContent = {
  hero: {
    eyebrow: "Technology",
    title: "Evidence captured where the work happens",
    description:
      "Incident logs, inspection records and attendance data are captured on site and arrive in one reporting pack — not reconstructed into a spreadsheet afterwards.",
    image: media.technology,
  },
  intro: {
    eyebrow: "Operational visibility",
    title: homeTechnology.title,
    text: homeTechnology.description,
  },
  items: homeTechnology.items,
  imageCaption: homeTechnology.imageCaption,
  benefits: [
    {
      title: "Clearer incident trails",
      text: "Issues are logged with enough detail to review what happened and what followed.",
    },
    {
      title: "Better site oversight",
      text: "Inspections and attendance records help managers see whether the plan is being followed.",
    },
    {
      title: "Stronger client updates",
      text: "Structured reporting supports review meetings instead of relying on memory alone.",
    },
  ],
  faqs: [
    {
      question: "Which systems do you use?",
      answer:
        "We describe processes we actually run — incident reporting, inspections, workforce management and client communication. Specific product names are only published when confirmed.",
    },
    {
      question: "Can reporting be tailored to our sites?",
      answer:
        "Yes. Reporting frequency and content are agreed as part of the service plan so they match how you manage the contract.",
    },
  ],
};

export const caseStudiesContent = {
  hero: {
    eyebrow: "Case studies",
    title: "Four contracts, described without the client's name",
    description:
      "Our clients' contracts are commercially confidential, so these are described by sector, scope and the reporting the client receives. References are available on request during tender.",
    image: "/images/case-studies/logistics.jpg",
  },
  disclaimer:
    "References are available on request during tender.",
  cta: {
    title: "Bring us your most demanding site first.",
    subtitle: "We will walk the site, write the scope down and price against it.",
  },
  studies: [
    {
      id: "riverside-logistics",
      number: "01",
      sector: "Logistics & industrial",
      client: "Regional distribution centre",
      location: "Midlands",
      title: "Gatehouse control and night cover on a 24-hour distribution centre",
      summary:
        "A regional distribution centre needed consistent gatehouse control, vehicle checks and night patrols without a separate supplier for cleaning and yard upkeep.",
      image: "/images/case-studies/logistics.jpg",
      imageAlt: "Night view of a logistics distribution centre gatehouse and loading bays",
      scope: [
        "Manned gatehouse and vehicle access control",
        "Night patrols and keyholding",
        "CCTV review and incident reporting",
        "Yard, washroom and office cleaning",
      ],
      outcomes: [
        "One rota and one reporting pack across security and site services",
        "Access logs and patrol records available to the site team each morning",
        "Escalation routed through a single named point of contact",
      ],
    },
    {
      id: "riverstone-capital",
      number: "02",
      sector: "Commercial",
      client: "City headquarters",
      location: "London",
      title: "Front of house and integrated FM at a City headquarters",
      summary:
        "A head office wanted a reception presence that read as hospitality rather than guarding, with cleaning and engineering coordinated behind it.",
      image: "/images/case-studies/commercial.jpg",
      imageAlt: "Corporate headquarters reception with front-of-house desk and access gates",
      scope: [
        "Reception and front-of-house security",
        "Access control and visitor management",
        "Daily cleaning and periodic works",
        "Planned and reactive maintenance coordination",
      ],
      outcomes: [
        "Documented visitor and access procedure agreed with the client",
        "Cleaning and engineering scheduled around occupancy",
        "Monthly review against a written scope",
      ],
    },
    {
      id: "riverside-hospital",
      number: "03",
      sector: "Healthcare",
      client: "Acute hospital estate",
      location: "South East",
      title: "Cleaning to clinical standards in public-facing areas",
      summary:
        "Main entrance, outpatient corridors and washrooms needed a cleaning regime that held up through peak footfall and could be evidenced.",
      image: "/images/case-studies/healthcare.jpg",
      imageAlt: "Bright hospital main entrance with a cleaning operative at work",
      scope: [
        "Daily and periodic cleaning of public areas",
        "Washroom and hygiene services",
        "Waste segregation support",
        "Audit records at the point of work",
      ],
      outcomes: [
        "Task frequencies written down and signed off before mobilisation",
        "Completed work evidenced by area, not by shift",
        "Issues logged and closed against a named owner",
      ],
    },
    {
      id: "riverside-high-school",
      number: "04",
      sector: "Education",
      client: "Secondary school campus",
      location: "North West",
      title: "Term-time cleaning, grounds and reactive maintenance",
      summary:
        "A secondary school needed site services delivered around teaching hours, with clear safeguarding-appropriate access arrangements.",
      image: "/images/case-studies/education.jpg",
      imageAlt: "Modern secondary school exterior with a maintenance van on site",
      scope: [
        "Daily cleaning and holiday deep cleans",
        "Grounds maintenance and litter control",
        "Building fabric and reactive repairs",
        "Agreed site access and induction procedure",
      ],
      outcomes: [
        "Works scheduled to term dates and out-of-hours windows",
        "Single point of contact for the site team",
        "Written scope reviewed each term",
      ],
    },
  ],
};
