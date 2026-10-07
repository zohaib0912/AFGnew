import type { ServiceNode } from "./types";
import { defaultTestimonials } from "./shared";
import { serviceMedia } from "./service-media";

/** Hub only — legacy luxury/personal/travel/corporate concierge URLs 301 to this page. */
export const conciergeHub: ServiceNode = {
  slug: "",
  title: "Front of house",
  metaTitle: "Front of House & Reception | Allied Force Group",
  metaDescription:
    "Reception that protects the building and welcomes people — visitor management, desk access control and corporate front of house.",
  heroTitle: "Reception that protects the building and welcomes people",
  heroDescription:
    "Front of house is security and hospitality at the same desk. Visitors are greeted, verified, logged and directed — so the experience feels seamless to them and still leaves an audit trail for you.",
  heroImage: serviceMedia.concierge.hub,
  planKey: "concierge",
  offeringsTitle: "How front of house runs on your estate",
  offerings: [
    {
      title: "Visitor management",
      description:
        "Arrivals verified and logged against a documented procedure agreed with your team.",
      image: serviceMedia.concierge.offerings.luxury,
    },
    {
      title: "Access control at the desk",
      description:
        "Passes, escorting and contractor sign-in handled where the building is actually entered.",
      image: serviceMedia.concierge.offerings.personal,
    },
    {
      title: "Corporate reception",
      description:
        "Trained front-of-house staff briefed on tone, dress and escalation for your organisation.",
      image: serviceMedia.concierge.offerings.corporate,
    },
    {
      title: "Incident handling",
      description:
        "A calm first response at the entrance, with records that reconcile to the security reporting pack.",
      image: serviceMedia.concierge.offerings.travel,
    },
  ],
  whyChoose: {
    eyebrow: "Why front of house matters",
    title: "Security and hospitality at the same desk",
    text: "A reception that only welcomes is a gap in the perimeter. A desk that only challenges is a poor first impression. We brief people to do both, against a written procedure.",
  },
  faqs: [
    {
      question: "Do you offer personal or luxury concierge?",
      answer:
        "No. We deliver corporate front of house and reception security for estates — not travel booking, errands or lifestyle management.",
    },
    {
      question: "Can front of house sit inside an integrated contract?",
      answer:
        "Yes. It can run standalone or with security personnel and soft services under one reporting pack.",
    },
    {
      question: "How are staff briefed?",
      answer:
        "On your access rules, tone, dress standard and escalation route before the first shift.",
    },
  ],
  seoBlock: {
    title: "How front of house runs on your estate",
    sections: [
      {
        title: "Visitor management",
        text: "Arrivals verified and logged against a documented procedure agreed with your team.",
        image: serviceMedia.concierge.about.apart,
      },
      {
        title: "Access control at the desk",
        text: "Passes, escorting and contractor sign-in handled where the building is actually entered.",
        image: serviceMedia.concierge.about.comprehensive,
      },
      {
        title: "Corporate reception",
        text: "Trained front-of-house staff briefed on tone, dress and escalation for your organisation.",
        image: serviceMedia.concierge.about.reliable,
      },
      {
        title: "Incident handling",
        text: "A calm first response at the entrance, with records that reconcile to the security reporting pack.",
        image: serviceMedia.concierge.about.apart,
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: [],
};
