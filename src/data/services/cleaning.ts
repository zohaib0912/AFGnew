import type { ServiceNode } from "./types";
import { defaultTestimonials } from "./shared";
import { serviceMedia } from "./service-media";

/**
 * Soft services (URL kept as /services/cleaning). Copy from the approved Soft services
 * draft under Offer and claims rev 8a. The old cleaning sub-pages are withdrawn and
 * 301 to this page (see next.config.ts).
 */
export const cleaningHub: ServiceNode = {
  slug: "",
  title: "Soft services",
  metaTitle: "Soft FM Services and Cleaning | Allied Force Group",
  metaDescription:
    "Soft FM services from Allied Force Group, including cleaning, as part of one facilities team for your building. We're based in London. Call 0333 577 9988.",
  heroTitle: "Soft FM services",
  heroDescription:
    "Soft FM is the part of facilities management that looks after the people who use a building. It keeps the building clean, tidy, welcoming and pleasant to work in. Allied Force Group is a full facilities management company based in London, and Soft services, including cleaning, is one of our six service lines.",
  heroImage: serviceMedia.cleaning.hub,
  planKey: "cleaning",
  offeringsTitle: "What does soft FM cover?",
  offerings: [
    {
      title: "Cleaning",
      description:
        "Daily cleaning of offices, shared areas and kitchens, plus periodic work such as carpets, glazing and deep cleans.",
    },
    {
      title: "Washroom services",
      description:
        "Keeping toilets clean, stocked and hygienic, including consumables and sanitary bins.",
    },
    {
      title: "Waste",
      description:
        "Collecting, separating and storing waste so it can be taken away by a registered carrier.",
    },
    {
      title: "Front of house",
      description:
        "The reception desk and entrance, where visitors arrive and are greeted and signed in.",
    },
    {
      title: "Grounds",
      description:
        "The outside of the building, such as paths, planting, car parks and entrances.",
    },
  ],
  whyChoose: {
    eyebrow: "Soft FM and hard FM",
    title: "How Soft services fits with Hard FM and Integrated FM",
    text: "Soft services works alongside our Hard FM and Water compliance service lines, because one problem can touch more than one of them: a blocked washroom may need a cleaner and an engineer on the same day. To see how cleaning, maintenance and water checks can be arranged as one service, read about Integrated FM.",
  },
  faqs: [
    {
      question: "What are soft FM services?",
      answer:
        "Soft FM services are the parts of facilities management that look after the people using a building, rather than the building's fabric. They are generally taken to include cleaning, washroom services, waste, front of house and grounds. Allied Force Group offers them as Soft services.",
    },
    {
      question: "What is the difference between soft FM and hard FM?",
      answer:
        "Soft FM covers the services people use day to day, such as cleaning, washrooms and reception. Hard FM looks after the building and its fixed systems, such as plant, lifts and the building fabric. Allied Force Group offers both, as Soft services and Hard FM.",
    },
    {
      question: "What should a cleaning specification include?",
      answer:
        "A cleaning specification should list each area of the building and the tasks for each one, with how frequently they are done. It should also set the cleaning hours, the periodic tasks and when they are booked, and how the work will be checked.",
    },
    {
      question: "How do I contact Allied Force Group about Soft services?",
      answer: "Call 0333 577 9988 or use our request a quote form.",
    },
  ],
  seoBlock: {
    title: "Cleaning, duties and what to have ready",
    sections: [
      {
        title: "Daily and periodic cleaning",
        text: "Cleaning has two layers. Daily cleaning covers the routine tasks: emptying bins, wiping desks and kitchen surfaces, vacuuming, and cleaning and restocking washrooms, planned around when people are in the building. Periodic cleaning covers tasks that don't need doing every day, such as carpet cleaning, windows, high-level dusting, kitchen deep cleans and a clean after building works.",
      },
      {
        title: "Duties that sit with the building owner or employer",
        text: "Depending on the building, duties on the employer or the person in control of the premises can include keeping the workplace and its toilets clean under the Workplace (Health, Safety and Welfare) Regulations 1992, controlling the risks from cleaning chemicals under COSHH 2002, and handling business waste safely under the waste duty of care in the Environmental Protection Act 1990. A cleaning contractor can carry out the work, but these duties stay with the employer or the person in control of the building.",
      },
      {
        title: "Agreeing what the cleaning covers",
        text: "A cleaning specification is the document that says what clean means for your building. A useful one sets out each area of the building, the tasks for each area and how often, the hours when cleaning can happen, the periodic tasks and the months they are booked for, and how the work will be checked.",
      },
      {
        title: "What to have ready when you ask for a quote",
        text: "To get a quote for Soft services, send us the building's details, how it is used day to day and who cleans it now. You don't need a finished specification to start, because a specification can be written from these details. Useful details are the building's address, type and rough size, how many people use it and when it is busy, who cleans it now and when that contract ends, and your current cleaning specification if you have one. Call 0333 577 9988 or use our request a quote form.",
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: [],
};
