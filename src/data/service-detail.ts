import { media } from "./media";
import { extraServiceDetailPages } from "./service-detail-extra";

export { servicesHubSeo } from "./services-hub-seo";

export type ServiceDetailPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  href: string;
  overviewHeading: string;
  overview: string[];
  whatMattersHeading: string;
  whatMatters: string[];
  offeringsHeading: string;
  offerings: { title: string; text: string }[];
  evidenceHeading: string;
  evidence: string[];
  evidenceIntro?: string;
  approachHeading: string;
  approach: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
};

/**
 * Copy for the six service lines, written under Offer and claims rev 8a.
 * Soft services lives in services/cleaning.ts. Security is not one of the six lines.
 */
const corePages: ServiceDetailPage[] = [
  {
    slug: "integrated-facilities-management",
    eyebrow: "Integrated FM",
    title: "Integrated facilities management services",
    description:
      "Allied Force Group is a full facilities management company offering integrated facilities management services, as one facilities team for your building.",
    metaTitle: "Integrated Facilities Management | Allied Force Group",
    metaDescription:
      "Integrated facilities management services from Allied Force Group: Hard FM, Soft services, Water compliance and more as one facilities team for your building.",
    image: media.facilities,
    href: "/services/integrated-facilities-management",
    overviewHeading: "What integrated facilities management means",
    overview: [
      "Integrated facilities management is the practice of bringing the services a building needs together with one provider, instead of splitting them between separate contractors. The building's fabric and systems, the day-to-day services, the water systems and the energy side can be planned together rather than bought one by one.",
      "For the people who run the building, the difference is practical. There can be fewer suppliers to coordinate and fewer companies to chase when something needs to change. It can also mean one plan for the building, instead of several plans that were never written to fit together.",
    ],
    whatMattersHeading: "When integrated FM is worth a look",
    whatMatters: [
      "You have several contractors whose jobs overlap, and it isn't always clear whose job something is",
      "Jobs or records get lost in the handover between one supplier and the next",
      "Your records for different services sit in different places and formats",
      "Several contracts end around the same time, so you're re-tendering anyway",
      "You're taking on a new building, or a new lease, and want to set things up once",
    ],
    offeringsHeading: "What our Integrated FM covers",
    offerings: [
      {
        title: "Hard FM",
        text: "The building itself: its fabric and the systems that keep it running.",
      },
      {
        title: "Soft services",
        text: "The day-to-day services that keep a building clean and pleasant to use.",
      },
      {
        title: "Water compliance",
        text: "Water hygiene for your building's water systems, and the records that go with it.",
      },
      {
        title: "Vacant property management",
        text: "Looking after buildings while they stand empty.",
      },
      {
        title: "Sustainability and energy",
        text: "Help with how your building uses energy and what you report about it.",
      },
    ],
    evidenceHeading: "What to have ready when you ask for a quote",
    evidence: [
      "The building's address, type and rough size",
      "The services you have in place now, and who provides them",
      "When your current contracts end",
      "What isn't working at the moment",
      "Any dates that matter, such as a lease start, an inspection or a handover",
    ],
    evidenceIntro:
      "To get a quote for Integrated FM, send us the building's details, the services in place now and when those contracts end. That is enough for a first conversation, and you don't need a full specification to start.",
    approachHeading: "You don't have to move everything at once",
    approach:
      "Moving every service to a new provider on the same day can be more disruption than a building needs. You can start with one or two services, for example Hard FM and Water compliance. Others can be added as your current contracts come to an end. That way each change is planned. Send what you have through our request a quote form, or call 0333 577 9988, and we'll come back to you.",
    faqs: [
      {
        question: "Can one company do cleaning, maintenance and water hygiene for our building?",
        answer:
          "Yes. Allied Force Group offers Soft services, Hard FM and Water compliance as one facilities team for your building.",
      },
      {
        question: "What is the difference between integrated FM and buying each service separately?",
        answer:
          "With integrated FM, the services a building needs are planned together with one provider. Buying separately means a contract for each service, each with its own contact and records. Integrated FM suits buildings where several contractors' jobs overlap.",
      },
      {
        question: "How do I contact Allied Force Group?",
        answer: "Call 0333 577 9988 or use our request a quote form.",
      },
    ],
    ctaTitle: "Talk to us about your building",
  },
  {
    slug: "hard-fm",
    eyebrow: "Hard FM",
    title: "Hard FM services",
    description:
      "Hard FM is the part of facilities management that looks after the building itself: its fabric and the systems that keep it running. Allied Force Group is a full facilities management company based in London.",
    metaTitle: "Hard FM Services | Allied Force Group",
    metaDescription:
      "Hard FM services from Allied Force Group, a full facilities management company based in London. One facilities team for your building. Call 0333 577 9988.",
    image: media.hardFm,
    href: "/services/hard-fm",
    overviewHeading: "What is hard FM?",
    overview: [
      "Hard FM is the half of facilities management that looks after the physical building and the fixed systems inside it. Soft FM is the other half, covering the services that people in the building use day to day, such as cleaning. The split matters because the two halves are bought, planned and checked in different ways.",
      "Hard FM work is tied to the building. A boiler, a lift or a roof doesn't move when a tenant changes, and the records about it need to stay with the building too.",
    ],
    whatMattersHeading: "What hard FM covers",
    whatMatters: [
      "Mechanical and electrical (M&E) systems: heating, hot and cold water plant, electrical distribution, lighting and the controls that run them",
      "Heating, ventilation and air conditioning (HVAC): the plant that keeps the air in the building at the right temperature and quality",
      "Building fabric: roofs, walls, windows, doors, floors and the finishes inside",
      "Planned maintenance: work booked in advance on a schedule, so equipment is checked and serviced before it fails",
      "Reactive maintenance: repairs when something breaks or stops working",
    ],
    offeringsHeading: "How Hard FM fits with our other services",
    offerings: [
      {
        title: "Soft services",
        text: "The jobs overlap: a leaking pipe can be a maintenance job, a cleaning job and a water hygiene question at the same time.",
      },
      {
        title: "Water compliance",
        text: "Hot water plant and pipework are part of Hard FM, and water hygiene records sit alongside them.",
      },
      {
        title: "Integrated FM",
        text: "If you want several services planned together, our Integrated FM page explains how that works.",
      },
    ],
    evidenceHeading: "Duties that sit with the building owner",
    evidence: [
      "Keeping electrical systems safe, under the Electricity at Work Regulations 1989",
      "Inspecting lifts and other lifting equipment, under the Lifting Operations and Lifting Equipment Regulations 1998 (LOLER)",
      "Examining pressure systems such as some boilers and compressors, under the Pressure Systems Safety Regulations 2000",
      "Inspecting larger air conditioning systems, under the Energy Performance of Buildings Regulations",
      "Maintaining fire safety systems, under the Regulatory Reform (Fire Safety) Order 2005",
    ],
    approachHeading: "What to have ready when you ask for a quote",
    approach:
      "To get a quote for Hard FM, send us the building's details and what you know about its plant and maintenance today. You don't need a full maintenance schedule to start, because the first step is to see what is there. Useful details are the building's address, type and rough size, the main plant and systems if you know them, who maintains the building now and when that contract ends, and any recent inspection reports or known problems. The duty stays with the person responsible for the building, even when a contractor does the work, so keep records of what was checked, when, and by whom. Call 0333 577 9988 or use our request a quote form.",
    faqs: [
      {
        question: "What is hard FM?",
        answer:
          "Hard FM is the part of facilities management that covers a building's physical fabric and fixed systems. Examples are mechanical and electrical plant, heating, ventilation and air conditioning, and the structure itself. It includes planned maintenance booked in advance and reactive repairs when something breaks.",
      },
      {
        question: "What is the difference between hard FM and soft FM?",
        answer:
          "Hard FM looks after the building and its fixed systems, such as plant, lifts and the building fabric. Soft FM covers the services people use day to day, such as cleaning. Allied Force Group offers both, as Hard FM and Soft services.",
      },
      {
        question: "Who is responsible for maintenance duties in a commercial building?",
        answer:
          "The duties sit with whoever is responsible for the building, such as the employer, landlord or person in control of the premises. A contractor can carry out the work, but the duty stays with that person, so they should keep records of what was checked and when.",
      },
      {
        question: "How do I contact Allied Force Group about Hard FM?",
        answer: "Call 0333 577 9988 or use our request a quote form.",
      },
    ],
    ctaTitle: "Talk to us about your building",
  },
  {
    slug: "water-compliance",
    eyebrow: "Water compliance",
    title: "Water compliance services",
    description:
      "Water compliance is about keeping a building's water systems safe to use, and keeping the records that show what has been done. Allied Force Group is a full facilities management company based in London.",
    metaTitle: "Water Compliance Services | Allied Force Group",
    metaDescription:
      "Water compliance services from Allied Force Group, part of one facilities team for your building. We're based in London. Call 0333 577 9988 to talk it through.",
    image: media.waterCompliance,
    href: "/services/water-compliance",
    overviewHeading: "What is water compliance?",
    overview: [
      "Water compliance, also called water hygiene, is the work of controlling bacteria risks in a building's water systems. It means finding each risk, keeping it in check and writing down what was done. Water stored or moving through pipes, tanks, showers and cooling plant can grow bacteria, including the bacteria that cause Legionnaires' disease. The risk rises where water sits still or stays at temperatures between about 20°C and 45°C.",
      "The risk changes with the building. An office with a few kitchens and washrooms is different from a hotel with hundreds of showers. A building that has stood empty for months is different again.",
    ],
    whatMattersHeading: "What the law asks of the duty holder",
    whatMatters: [
      "A risk assessment of the water systems, carried out by a competent person and reviewed when things change",
      "A named person responsible for managing the risk day to day",
      "A written scheme to control the risks the assessment finds",
      "The checks the scheme sets, such as temperature checks and flushing of outlets that are little used",
      "Records of the assessment, the scheme and the checks",
    ],
    offeringsHeading: "Water compliance as part of one facilities team",
    offerings: [
      {
        title: "Hard FM",
        text: "Hot water plant and pipework are part of Hard FM.",
      },
      {
        title: "Soft services",
        text: "Outlets in rooms that are rarely used need flushing.",
      },
      {
        title: "Integrated FM",
        text: "Water compliance can be planned with our other services as part of Integrated FM.",
      },
    ],
    evidenceHeading: "Keeping records",
    evidence: [
      "The current risk assessment",
      "The written scheme and who is responsible",
      "A log of the checks, with dates and results",
    ],
    approachHeading: "Who is responsible",
    approach:
      "In the UK, the employer or the person in control of the premises is the duty holder for water hygiene. The Health and Safety Executive's Approved Code of Practice L8 and its guidance HSG274 set out how to control Legionella bacteria in water systems. The duty stays with the duty holder even when a contractor does the work. Which checks apply, and how frequently, depends on the building's systems and its risk assessment. Our water compliance record sheet is a simple template for the routine checks.",
    faqs: [
      {
        question: "Who is responsible for Legionella and water hygiene in our building?",
        answer:
          "The employer or person in control of the premises is the duty holder. They can ask a contractor to carry out the work, but the duty stays with them. They should have a risk assessment, a named responsible person, a written control scheme and records of the checks.",
      },
      {
        question: "What water hygiene records should we keep?",
        answer:
          "Keep the current risk assessment, the written scheme of control and the name of the responsible person. Also keep a log of each check, with its date and result.",
      },
      {
        question: "Can our facilities management provider handle water hygiene too?",
        answer:
          "Yes, if they offer it. Allied Force Group offers Water compliance as one of six service lines. It can sit alongside Hard FM and Soft services as one facilities team for your building.",
      },
      {
        question: "How do I contact Allied Force Group about water compliance?",
        answer: "Call 0333 577 9988 or use our request a quote form.",
      },
    ],
    ctaTitle: "Talk to us about your building",
  },
];

export const serviceDetailPages: ServiceDetailPage[] = [
  ...corePages,
  ...extraServiceDetailPages,
];

export function getServiceDetail(slug: string) {
  return serviceDetailPages.find((page) => page.slug === slug);
}
