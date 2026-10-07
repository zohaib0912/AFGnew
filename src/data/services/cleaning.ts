import type { ServiceNode } from "./types";
import { defaultTestimonials, leafFaqs } from "./shared";
import { serviceMedia } from "./service-media";

function nestedLeaf(
  slug: string,
  title: string,
  description: string,
  planKey: "cleaning" = "cleaning"
): ServiceNode {
  return {
    slug,
    title,
    heroTitle: title,
    heroDescription: description,
    planKey,
    whyChoose: {
      title: `${title} written into the soft services specification`,
      text: description,
    },
    faqs: leafFaqs(title.toLowerCase()),
    seoBlock: {
      title: `How ${title.toLowerCase()} runs on an occupied estate`,
      sections: [
        { title: title, text: description },
        {
          title: "Delivered to a written specification",
          text: "Tasks, frequencies and outcomes are agreed before mobilisation and audited on a planned cycle. Scope is confirmed following a site review.",
        },
      ],
    },
    testimonials: defaultTestimonials,
  };
}

const commercialChildren: ServiceNode[] = [
  nestedLeaf(
    "office-cleaning-services",
    "Office cleaning",
    "Daily and periodic office cleaning scheduled around occupancy, with sign-off by area against a written task specification."
  ),
  nestedLeaf(
    "carpet-cleaning-services",
    "Carpet cleaning",
    "Periodic carpet cleaning planned into the soft services calendar for commercial floors, corridors and client-facing areas."
  ),
  nestedLeaf(
    "window-cleaning-service-uk",
    "Window cleaning",
    "Internal and external glazing for commercial and estates buildings, scheduled to minimise disruption to occupancy."
  ),
  nestedLeaf(
    "janitorial-cleaning-services-uk",
    "Janitorial cleaning",
    "Ongoing janitorial cover for offices, education and commercial buildings — daily tasks and periodic deep cleans as written in the plan."
  ),
  nestedLeaf(
    "school-cleaning",
    "School cleaning",
    "Education-site cleaning delivered around the timetable, with safeguarding-aware access and standards for teaching and communal areas."
  ),
];

const industrialChildren: ServiceNode[] = [
  nestedLeaf(
    "factory-cleaning-service-uk",
    "Factory cleaning",
    "Production-area cleaning scheduled around shift patterns and shutdown windows, including waste handling where specified."
  ),
  nestedLeaf(
    "warehouse-cleaning-service-uk",
    "Warehouse cleaning",
    "Warehouse floors and high-use zones cleaned with equipment suited to dust control and live logistics operations."
  ),
  nestedLeaf(
    "machinery-cleaning-uk",
    "Machinery cleaning",
    "Plant and machinery cleaning scoped with your site team so attendance does not interrupt production without agreement."
  ),
  nestedLeaf(
    "industrial-floor-cleaning-services-uk",
    "Industrial floor cleaning",
    "Industrial floor programmes that keep walking and vehicle routes safe and presentable under shift-based use."
  ),
  nestedLeaf(
    "hazardous-waste-cleaning-services-uk",
    "Specialist waste cleaning",
    "Specialist cleaning and waste handling for industrial estates where materials require controlled procedures — scoped following a site review."
  ),
  nestedLeaf(
    "air-duct-cleaning-services",
    "Duct cleaning",
    "Duct cleaning for commercial and industrial estates where air systems form part of the written soft services or hard FM plan."
  ),
];

const commercialCleaning: ServiceNode = {
  slug: "commercial-cleaning",
  title: "Commercial Cleaning",
  metaTitle: "Commercial Cleaning | Written Specification | Allied Force Group",
  heroTitle: "Daily cleaning scheduled around occupancy",
  heroDescription:
    "Office, education, hospitality and retail environments cleaned to a written task list — frequencies, products and sign-off by area agreed before mobilisation, with audits on the same cycle as the rest of soft services.",
  planKey: "cleaning",
  offeringsTitle: "Commercial soft services on occupied sites",
  offerings: [
    {
      title: "Office Cleaning",
      description:
        "Daily and periodic tasks for workplaces — desks, floors, kitchens and meeting rooms — timed to avoid disrupting the floor.",
      slug: "office-cleaning-services",
    },
    {
      title: "Carpet Cleaning",
      description:
        "Planned carpet and soft flooring care using agreed products, scheduled into the annual calendar rather than ad hoc call-outs.",
      slug: "carpet-cleaning-services",
    },
    {
      title: "Window Cleaning",
      description:
        "Internal and external glazing for commercial buildings, with access method and frequency written into the specification.",
      slug: "window-cleaning-service-uk",
    },
    {
      title: "Janitorial Cleaning",
      description:
        "Core janitorial tasks for multi-tenant and single-occupier buildings — consumables, waste and hygiene rounds as defined in the plan.",
      slug: "janitorial-cleaning-services-uk",
    },
    {
      title: "School Cleaning",
      description:
        "Term-time and out-of-hours cleaning for education sites, including high-touch disinfection where the specification requires it.",
      slug: "school-cleaning",
    },
  ],
  whyChoose: {
    eyebrow: "How we measure delivery",
    title: "Tasks and frequencies you can audit",
    text: "Commercial cleaning disputes are usually specification disputes. We document tasks, products and sign-off by area, then review audit scores and remedials with you on a planned cycle.",
  },
  faqs: [
    {
      question: "What is commercial cleaning?",
      answer:
        "Professional cleaning for business and estate premises — offices, schools, retail and hospitality — delivered to a written scope, not domestic housekeeping.",
    },
    {
      question: "What is sustainable in commercial cleaning?",
      answer:
        "Product choice, dosing, waste segregation and equipment use are agreed in the specification so environmental targets can be tracked alongside quality scores.",
    },
    {
      question: "Do you offer daily office cleaning London?",
      answer:
        "Daily office programmes are scoped after a site walkthrough — task list, cover windows and reporting format confirmed in the service plan.",
    },
    {
      question: "How is quality checked on commercial contracts?",
      answer:
        "Against the written specification on a planned audit cycle, with remedial actions tracked to closure and discussed at contract review.",
    },
  ],
  seoBlock: {
    title: "Commercial cleaning on occupied estates",
    sections: [
      {
        title: "Specification before mobilisation",
        text: "Tasks, frequencies, products and restricted areas are agreed in writing so both parties know what “done” looks like for each zone.",
      },
      {
        title: "Sign-off by area",
        text: "Work is signed off by floor or zone rather than by anonymous shift handover, giving estates teams evidence for tenant and audit conversations.",
      },
      {
        title: "Periodic work in the calendar",
        text: "Carpets, kitchens and glazing are planned into the year — reducing reactive call-outs and keeping spend predictable.",
      },
      {
        title: "London and UK-wide estates",
        text: "Mobilisation covers access, keys, inductions and supervision models; scope is confirmed following site review.",
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: commercialChildren,
};

const industrialCleaning: ServiceNode = {
  slug: "industrial-cleaning",
  title: "Industrial Cleaning",
  metaTitle: "Industrial Cleaning | Production Sites | Allied Force Group",
  heroTitle: "Industrial cleaning around shift patterns",
  heroDescription:
    "Factories, warehouses and production floors cleaned around operating hours, despatch windows and permit-to-work rules. Task lists, PPE and isolation points are agreed before crews attend site.",
  planKey: "cleaning",
  offeringsTitle: "Industrial soft services in live environments",
  offerings: [
    {
      title: "Factory Cleaning",
      description:
        "Day, shutdown and deep cleans for production areas — waste removal and sanitisation scoped to your H&S and QA requirements.",
      slug: "factory-cleaning-service-uk",
    },
    {
      title: "Warehouse Cleaning",
      description:
        "Aisles, docks and storage zones maintained with sweepers and scrubber-driers, scheduled to avoid conflicting with pick and despatch.",
      slug: "warehouse-cleaning-service-uk",
    },
    {
      title: "Machinery Cleaning",
      description:
        "Planned cleans of plant and line equipment within lock-out and isolation procedures your site team authorises.",
      slug: "machinery-cleaning-uk",
    },
    {
      title: "Industrial Floor Cleaning",
      description:
        "Anti-slip and contamination control through regular floor care — products and pass frequency defined in the specification.",
      slug: "industrial-floor-cleaning-services-uk",
    },
    {
      title: "Hazardous Waste Cleaning",
      description:
        "Spill response and contaminated-area cleans by trained crews, with disposal routes agreed with your environmental contact.",
      slug: "hazardous-waste-cleaning-services-uk",
    },
    {
      title: "Duct Cleaning",
      description:
        "Duct and extraction cleaning planned to support air quality targets, with access and downtime windows written into the calendar.",
      slug: "air-duct-cleaning-services",
    },
  ],
  whyChoose: {
    title: "Safety and production windows respected",
    text: "Industrial cleaning only works when crews understand your permit system and quiet hours. We walk the site with operations, document exclusions and sign-off points, then audit delivery against that pack.",
  },
  faqs: [
    {
      question: "What facilities do you provide industrial cleaning services for?",
      answer:
        "Manufacturing plants, warehouses, logistics hubs and utility-adjacent industrial sites — scoped per building after a joint walkthrough.",
    },
    {
      question: "How often should industrial cleaning be scheduled?",
      answer:
        "Frequencies follow traffic, contamination risk and audit requirements — from daily floor care to planned shutdown deep cleans.",
    },
    {
      question: "Are your industrial cleaning contractors qualified?",
      answer:
        "Crews receive site induction, PPE rules and task-specific training recorded before work starts; hazardous tasks require agreed competencies.",
    },
    {
      question: "How is mobilisation planned?",
      answer:
        "We confirm access, isolation rules, supervision and reporting format in the service plan before the first shift on site.",
    },
  ],
  seoBlock: {
    title: "Industrial cleaning in operating sites",
    sections: [
      {
        title: "Written around shift patterns",
        text: "Tasks are scheduled for gaps in production and despatch, not overlaid on peak activity without agreement.",
      },
      {
        title: "Plant and floor care",
        text: "Machinery, high-bay floors and docks are cleaned with equipment and chemicals named in the specification.",
      },
      {
        title: "Compliance evidence",
        text: "Sign-off records support H&S and customer audits — remedials tracked when scores fall below agreed thresholds.",
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: industrialChildren,
};

const deepCleaning: ServiceNode = {
  slug: "one-deep-cleaning",
  title: "Periodic and deep cleaning",
  metaTitle: "Periodic & Deep Cleaning | Soft Services | Allied Force Group",
  heroTitle: "Periodic and deep cleaning on a planned calendar",
  heroDescription:
    "Carpets, glazing, washrooms and high-level work planned into the annual calendar rather than called out reactively — for commercial and estates sites across the UK.",
  planKey: "cleaning",
  offeringsTitle: "Periodic tasks in the annual programme",
  offerings: [
    {
      title: "Carpet and soft flooring deep clean",
      description:
        "Extraction and restorative care for carpets and soft flooring, booked in quiet periods with drying times agreed with facilities.",
    },
    {
      title: "Commercial kitchen deep clean",
      description:
        "Degrease and detail cleans for catering and staff kitchens, scheduled outside service hours to meet hygiene audit expectations.",
    },
    {
      title: "Graffiti and external presentation",
      description:
        "Removal of graffiti and soiling from external surfaces on commercial and estate assets, with method and access agreed in advance.",
    },
    {
      title: "Washroom and hygiene deep clean",
      description:
        "Intensive washroom programmes including fixtures, tiling and high-touch points — frequencies set in the periodic schedule.",
    },
    {
      title: "Post-works and handover clean",
      description:
        "Snagging and handover cleans after refurbishment or fit-out, aligned to practical completion and tenant move-in dates.",
    },
    {
      title: "Pressure washing",
      description:
        "External hard surfaces, loading bays and car parks cleaned with pressure washing where included in the specification.",
    },
  ],
  whyChoose: {
    title: "Calendar-led, not reactive",
    text: "Periodic work is scoped with durations, access and sign-off criteria before it is booked. That keeps estates spend predictable and avoids last-minute disruption to occupied floors.",
  },
  faqs: [
    {
      question: "What is included in a deep cleaning service?",
      answer:
        "Tasks beyond the daily specification — for example carpet extraction, high-level dusting, kitchen degrease or post-works cleans — listed explicitly in the periodic schedule.",
    },
    {
      question: "How often should I schedule a deep cleaning for my office?",
      answer:
        "Frequency depends on footfall, sector rules and audit history. We propose a calendar after the site walkthrough and adjust at contract review.",
    },
    {
      question: "Are your deep cleaning services safe for the environment?",
      answer:
        "Products and dosing are named in the specification so environmental targets can be tracked alongside quality audits.",
    },
    {
      question: "How long does a deep cleaning service take?",
      answer:
        "Duration is estimated per task and site zone in the plan — from partial-floor work to full-building programmes over agreed windows.",
    },
  ],
  seoBlock: {
    title: "Periodic cleaning on commercial estates",
    sections: [
      {
        title: "Planned, not ad hoc",
        text: "Deep and periodic tasks sit in the annual programme with dates, access and responsible contacts agreed upfront.",
      },
      {
        title: "Washrooms, kitchens and high level",
        text: "Intensive work targets areas daily cleaning does not fully cover — scoped line by line in the periodic document.",
      },
      {
        title: "Minimal disruption to occupation",
        text: "Work is booked in quiet hours or phased by zone so trading, teaching or production can continue where required.",
      },
    ],
  },
  testimonials: defaultTestimonials,
};

export const cleaningHub: ServiceNode = {
  slug: "",
  title: "Soft services",
  metaTitle: "Soft Services & Commercial Cleaning | Allied Force Group",
  metaDescription:
    "Daily and periodic cleaning, hygiene, front of house, grounds and segregated waste — delivered to a written specification.",
  heroTitle: "Cleaning written as a specification, not a promise",
  heroDescription:
    "Daily and periodic cleaning, washroom and hygiene services, front of house, grounds and segregated waste — delivered to a written specification with tasks, frequencies and outcomes agreed before mobilisation, and signed off at the point of work.",
  heroImage: serviceMedia.cleaning.hub,
  planKey: "cleaning",
  offeringsTitle: "How soft services run on an occupied site",
  offerings: [
    {
      title: "Daily cleaning",
      description:
        "Scheduled around occupancy so work happens without disrupting the floor, with sign-off by area rather than by shift.",
      slug: "commercial-cleaning",
      image: serviceMedia.cleaning.offerings.commercial,
    },
    {
      title: "Industrial cleaning",
      description:
        "Production floors, plant and high-use areas cleaned around shift patterns and despatch windows.",
      slug: "industrial-cleaning",
      image: serviceMedia.cleaning.offerings.industrial,
    },
    {
      title: "Periodic and deep cleaning",
      description:
        "Carpets, glazing, washrooms and high-level work planned into the annual calendar rather than called out reactively.",
      slug: "one-deep-cleaning",
      image: serviceMedia.cleaning.offerings.deepClean,
    },
    {
      title: "Front of house and grounds",
      description:
        "Reception areas, entrances, external spaces and segregated waste handled as part of the presentation standard.",
      image: serviceMedia.cleaning.offerings.residential,
    },
  ],
  whyChoose: {
    eyebrow: "How we measure delivery",
    title: "Measured against the specification you signed",
    text: "Cleaning disputes are almost always specification disputes. We write the scope as tasks, frequencies and measurable outcomes, audit against that document on a planned cycle, and track remedial actions to closure. At contract review, both parties are looking at the same figures.",
  },
  faqs: [
    {
      question: "What soft services do you provide?",
      answer:
        "Daily and periodic cleaning, washroom and hygiene services, front of house, grounds and segregated waste handling — scoped in writing before mobilisation.",
    },
    {
      question: "Do you clean domestic homes?",
      answer:
        "No. Soft services are delivered for commercial, industrial, healthcare, education and other estates environments — not residential homes.",
    },
    {
      question: "Can cleaning run with security under one contract?",
      answer:
        "Yes. Soft services can run standalone or inside an integrated facilities agreement with one reporting pack.",
    },
    {
      question: "How is quality checked?",
      answer:
        "Against the written task specification on a planned audit cycle, with remedials tracked to closure.",
    },
  ],
  seoBlock: {
    title: "How soft services run on an occupied site",
    sections: [
      {
        title: "Daily cleaning",
        text: "Scheduled around occupancy so work happens without disrupting the floor, with sign-off by area rather than by shift.",
        image: serviceMedia.cleaning.about.regular,
      },
      {
        title: "Industrial cleaning",
        text: "Production floors, plant and high-use areas cleaned around shift patterns and despatch windows.",
        image: serviceMedia.cleaning.about.industrial,
      },
      {
        title: "Periodic and deep cleaning",
        text: "Carpets, glazing, washrooms and high-level work planned into the annual calendar rather than called out reactively.",
        image: serviceMedia.cleaning.about.commercial,
      },
      {
        title: "Front of house and grounds",
        text: "Reception areas, entrances, external spaces and segregated waste handled as part of the presentation standard.",
        image: serviceMedia.cleaning.about.residential,
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: [commercialCleaning, industrialCleaning, deepCleaning],
};
