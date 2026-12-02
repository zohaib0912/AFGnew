import type { ServiceNode } from "./types";
import { defaultTestimonials } from "./shared";
import { serviceMedia } from "./service-media";

const mannedGuarding: ServiceNode = {
  slug: "manned-guarding",
  title: "Manned Guarding",
  metaTitle: "Manned Guarding | SIA-Licensed Officers | Allied Force Group",
  heroTitle: "Manned guarding to a written assignment instruction",
  heroDescription:
    "Static, gatehouse and reception security for occupied commercial and estate sites. SIA-licensed officers are screened, briefed on your access rules and escalation routes, and deployed against a written assignment instruction before the first shift.",
  heroImage: serviceMedia.security.mannedGuarding,
  planKey: "security",
  offeringsTitle: "How manned guarding is delivered",
  offerings: [
    {
      title: "Site Security Officers",
      description:
        "Officers stationed on site to control access, conduct patrols where specified, and record attendance and incidents on shift.",
      image: serviceMedia.security.manGuardingAlt,
    },
    {
      title: "Event Security",
      description:
        "Crowd and access control for ticketed and corporate events, with briefing packs agreed with your event manager in advance.",
      image: serviceMedia.security.specializedSolutions,
    },
    {
      title: "Construction Site Security",
      description:
        "Guarding for live construction and refurbishment sites — asset protection, access control and out-of-hours presence as written in the plan.",
      image: serviceMedia.sectors.construction,
    },
    {
      title: "Access Control Services",
      description:
        "Officer-led access control at gates and lobbies, checking credentials against your visitor and contractor rules.",
      image: serviceMedia.security.mannedGuarding,
    },
    {
      title: "Retail Security Guards",
      description:
        "Visible deterrence, theft reduction and customer-facing presence for retail parks and high-street units, with incident logs to your format.",
      image: serviceMedia.sectors.retail,
    },
    {
      title: "Canine Security",
      description:
        "Dog teams for search and deterrence where the risk assessment and site rules permit, deployed with licensed handlers.",
      image: serviceMedia.security.mobilePatrolsAlt,
    },
  ],
  whyChoose: {
    eyebrow: "How we deploy",
    title: "Screened before licensed, briefed before deployed",
    text: "Officers are SIA-licensed for the roles they perform, briefed on your site before attendance, and work to assignment instructions you can audit against.",
  },
  faqs: [
    {
      question: "What is manned guarding, and how does it work?",
      answer:
        "Licensed officers are physically present on your site to control access, patrol agreed routes, and respond to incidents. Activity is recorded in shift reports aligned to your escalation route.",
    },
    {
      question: "Why should I choose Allied Force Group for security services?",
      answer:
        "Scope, cover hours and reporting formats are agreed following a site review — not sold as a generic package. Licensable security is contracted and delivered by GuardianFM Ltd and CSTM Services Ltd (each currently holding SIA ACS status for Security Guarding). Officers are SIA-licensed for the roles they perform and briefed to your site before the first shift.",
    },
    {
      question: "How do I know if manned guarding is suitable for my business?",
      answer:
        "Manned guarding suits sites that need a visible, on-site presence — high-value assets, public-facing buildings, or locations where access must be controlled in person. We confirm fit during the site walkthrough.",
    },
    {
      question: "Can I customise my security service?",
      answer:
        "Yes. Cover hours, posts, patrol frequency and event support are written into the service plan after we have walked the site with you.",
    },
    {
      question: "What areas do you cover with manned guarding services?",
      answer:
        "We mobilise manned guarding across the UK. Travel, handover and supervision arrangements are confirmed in the proposal after the site review.",
    },
  ],
  seoBlock: {
    title: "Manned guarding on occupied estates",
    sections: [
      {
        title: "Assignment instructions, not generic guarding",
        text: "Each post is defined in writing — access rules, patrol points, restricted areas and who to call when something changes. Officers sign on against that document.",
      },
      {
        title: "SIA-licensed delivery",
        text: "Officers hold SIA licences for the duties they perform. Licensing is the entry requirement; briefing and supervision are how we maintain standard on your site.",
      },
      {
        title: "London and regional estates",
        text: "From civic buildings and corporate HQs to retail and industrial yards — deployment models differ by sector, but reporting and escalation stay consistent.",
      },
      {
        title: "Alongside patrols and monitoring",
        text: "Manned guarding can run with mobile patrols, keyholding and remote monitoring under one contract, with one reporting pack and one named contact.",
      },
    ],
  },
  testimonials: defaultTestimonials,
};

const mobilePatrols: ServiceNode = {
  slug: "mobile-patrols",
  title: "Mobile Patrols and Alarm Response",
  metaTitle: "Mobile Patrols & Alarm Response | SIA-Licensed Officers | Allied Force Group",
  heroTitle: "Patrols and alarm attendance with timestamped records",
  heroDescription:
    "Scheduled and random mobile patrols, keyholding and alarm response for commercial and estate portfolios. Visit times, checkpoint scans and attendance reports are captured so you can reconcile activity against the service plan.",
  heroImage: serviceMedia.security.mobilePatrols,
  planKey: "security",
  offeringsTitle: "What mobile patrol covers",
  offerings: [
    {
      title: "Scheduled Mobile Patrols",
      description:
        "Agreed routes and visit windows across one site or a portfolio, with checkpoint scans and patrol logs time-stamped on completion.",
      image: serviceMedia.security.mobilePatrols,
    },
    {
      title: "Alarm Response",
      description:
        "Officers attend when alarms activate, secure the premises where safe to do so, and follow your keyholder and escalation procedure.",
      image: serviceMedia.security.mobilePatrolsAlt,
    },
    {
      title: "Key Holding",
      description:
        "Keys held under agreed custody rules so patrol and response teams can access site without chasing internal staff.",
      image: serviceMedia.security.mannedGuarding,
    },
    {
      title: "Vacant Property Checks",
      description:
        "Documented inspections of unoccupied commercial and estate buildings to reduce trespass, vandalism and theft during void periods.",
      image: serviceMedia.sectors.residential,
    },
    {
      title: "Lock-Up & Open-Up",
      description:
        "Lock-up and open-up checks aligned to your operating hours, confirming doors, alarms and access points against a written checklist.",
      image: serviceMedia.sectors.commercial,
    },
    {
      title: "Incident Reporting",
      description:
        "Patrol and response activity logged in your agreed format — visit time, findings, photographs where permitted, and actions taken.",
      image: serviceMedia.security.peaceOfMind,
    },
  ],
  whyChoose: {
    title: "Visible cover without a full-time post",
    text: "Mobile patrols suit multi-site estates where permanent guarding at every location is not required. Frequency, routes and response targets are set in the service plan after a site review, then audited against patrol records.",
  },
  faqs: [
    {
      question: "How often will patrols visit my site?",
      answer:
        "Visit frequency follows your risk assessment and service plan — from several checks per night to weekly visits on lower-risk assets.",
    },
    {
      question: "How fast is alarm response?",
      answer:
        "Response times are agreed in the contract for each site or zone. Officers are mobilised when your alarm receiving centre passes an activation through.",
    },
    {
      question: "Can mobile patrols cover multiple sites?",
      answer:
        "Yes. One patrol model can cover a portfolio with consistent reporting standards and a single account contact.",
    },
    {
      question: "Do you provide patrol reports?",
      answer:
        "Every visit produces a time-stamped record — checkpoint scans, observations and any incidents — in the format agreed at mobilisation.",
    },
  ],
  seoBlock: {
    title: "Mobile patrols across estate portfolios",
    sections: [
      {
        title: "Patrol windows written in the plan",
        text: "Routes, randomisation rules and checkpoint locations are defined before go-live so both parties know what “a completed patrol” looks like.",
      },
      {
        title: "Alarm attendance and keyholding",
        text: "Key custody, alarm response and liaison with your ARC or keyholders are documented in the same service pack as patrols.",
      },
      {
        title: "One standard, many sites",
        text: "Retail parks, industrial yards and mixed portfolios benefit from uniform reporting even when visit frequency differs by asset.",
      },
    ],
  },
  testimonials: defaultTestimonials,
};

const remoteMonitoring: ServiceNode = {
  slug: "remote-monitoring",
  title: "Remote Monitoring",
  metaTitle: "CCTV & Alarm Remote Monitoring | Allied Force Group",
  heroTitle: "CCTV and alarm monitoring where specified in the plan",
  heroDescription:
    "Remote monitoring of CCTV and intruder alarms for commercial and estate sites — scoped to camera zones, escalation routes and incident logs that reconcile with officer reports when patrols or guarding are also in contract.",
  heroImage: serviceMedia.security.remoteMonitoring,
  planKey: "security",
  offeringsTitle: "What remote monitoring covers",
  offerings: [
    {
      title: "Perimeter and intruder alarms",
      description:
        "Alarm signals handled to your agreed escalation matrix, with attendance or verification steps documented when activations require action.",
      image: serviceMedia.sectors.residential,
    },
    {
      title: "CCTV Monitoring",
      description:
        "Live or event-driven review of agreed camera views, with incidents logged and passed to your site contact or mobile response as written in the plan.",
      image: serviceMedia.security.remoteMonitoringAlt,
    },
    {
      title: "Healthcare and civic sites",
      description:
        "Monitoring arrangements aligned to access-sensitive public buildings — camera use, privacy zones and handover to on-site staff defined in advance.",
      image: serviceMedia.sectors.healthcare,
    },
    {
      title: "Environmental Monitoring",
      description:
        "Temperature, flood or plant alerts from estate sensors routed to nominated contacts when thresholds in the service plan are breached.",
      image: serviceMedia.sectors.industrial,
    },
    {
      title: "Multi-site visibility",
      description:
        "One monitoring contract covering several assets, with consistent incident reference numbers and reporting format across the portfolio.",
      image: serviceMedia.security.remoteMonitoring,
    },
    {
      title: "Fire Alarm Monitoring",
      description:
        "Fire alarm signals monitored to your fire strategy — verification, attendance and liaison with the fire service as specified for each building.",
      image: serviceMedia.security.siaApproved,
    },
  ],
  whyChoose: {
    title: "Monitoring tied to escalation, not generic dashboards",
    text: "Remote monitoring is only useful when activations follow a written procedure. We agree camera zones, privacy restrictions, who is called and when officers attend — then audit incident logs against that document.",
  },
  faqs: [
    {
      question: "What is a remote monitoring service?",
      answer:
        "Licensed monitoring staff or approved partners observe CCTV or alarm signals off-site, act on activations according to your written procedure, and record outcomes in an incident log.",
    },
    {
      question: "How does remote monitoring work?",
      answer:
        "Your cameras or alarms feed to a monitoring platform. When a defined event occurs, operators follow the escalation route — contact keyholders, dispatch mobile officers, or notify emergency services as agreed.",
    },
    {
      question: "What are the advantages of remotely monitored security?",
      answer:
        "Estate teams gain cover across void hours and multiple buildings without placing an officer at every location. Value depends on camera placement, alarm maintenance and a clear escalation matrix.",
    },
    {
      question: "How can remote monitoring improve business operations?",
      answer:
        "Consistent logging helps estates investigate repeat activations, refine alarm settings and demonstrate due diligence to insurers and auditors — when monitoring scope matches operational need.",
    },
  ],
  seoBlock: {
    title: "Remote monitoring on commercial estates",
    sections: [
      {
        title: "Scope before screens",
        text: "We define which cameras and alarms are in scope, which are out of bounds for privacy, and what constitutes an actionable event before monitoring goes live.",
      },
      {
        title: "Incident logs that reconcile",
        text: "Monitoring records use the same reference format as patrol and guarding reports so contract reviews compare one timeline, not three spreadsheets.",
      },
      {
        title: "Works with guarding and patrols",
        text: "Where monitoring and physical response sit together, attendance targets and handover points are written in one service plan.",
      },
    ],
  },
  testimonials: defaultTestimonials,
};

const specializedSecurity: ServiceNode = {
  slug: "specialized-security-solutions",
  title: "Specialist Security Solutions",
  metaTitle: "Specialist Security Deployments | SIA-Licensed Officers | Allied Force Group",
  heroTitle: "Sector-specific security with agreed response targets",
  heroDescription:
    "Permit-controlled, vetted and sector-trained officers for technical estates, transport hubs, civic buildings and critical infrastructure. Deployment models and response steps are written after a joint site review — not sold as a generic add-on.",
  heroImage: serviceMedia.security.specializedQuickResponse,
  planKey: "security",
  offeringsTitle: "Where specialist deployments apply",
  offerings: [
    {
      title: "Corporate Security Service",
      description:
        "Reception, executive floors and client-facing areas secured to your visitor policy, with incident reporting aligned to facilities management.",
      image: serviceMedia.sectors.commercial,
    },
    {
      title: "Transport and Logistics Security",
      description:
        "Yard, depot and in-transit support for logistics estates — access control, patrols and escalation routes agreed with your operations team.",
      image: serviceMedia.sectors.transport,
    },
    {
      title: "Government Building Security",
      description:
        "Controlled access and officer conduct suited to public-sector buildings, including restricted zones and contractor sign-in procedures.",
      image: serviceMedia.sectors["public-sector"],
    },
    {
      title: "Public Sector Security",
      description:
        "Schools, libraries and civic sites — safeguarding-aware briefing, DBS where required, and liaison with your designated safeguarding lead.",
      image: serviceMedia.sectors["public-sector"],
    },
    {
      title: "Energy and Utility Site Security",
      description:
        "Perimeter and plant-area guarding for utility and generation sites, with permit-to-work awareness and safety inductions recorded before deployment.",
      image: serviceMedia.sectors.energy,
    },
    {
      title: "Data centre security",
      description:
        "Strict access control and escort rules for technical buildings, with visitor logs and bag-check procedures defined in the assignment instruction.",
      image: serviceMedia.sectors.industrial,
    },
  ],
  whyChoose: {
    title: "Briefing depth matched to sector risk",
    text: "Specialist posts need more than a generic guard brief. We agree vetting level, training modules, restricted areas and who authorises exceptions — then audit shift records against that pack.",
  },
  faqs: [
    {
      question: "What sets your specialist security service apart?",
      answer:
        "Sector rules — permits, escorts, safeguarding, rail or aviation protocols where applicable — are captured in writing before officers attend.",
    },
    {
      question: "How fast is your response in an emergency?",
      answer:
        "Response targets for incidents and call-outs are agreed per site in the service plan, alongside your internal emergency procedures and any mobile patrol cover.",
    },
    {
      question: "What types of properties do you protect?",
      answer:
        "Commercial offices, public-sector estates, transport infrastructure, energy and utility sites, and technical buildings — not domestic dwellings.",
    },
    {
      question: "Do you provide real-time monitoring?",
      answer:
        "CCTV and alarm monitoring can be included where specified in the same contract, with incident logs shared across guarding and monitoring teams.",
    },
  ],
  seoBlock: {
    title: "Specialist security for regulated environments",
    sections: [
      {
        title: "Written sector briefings",
        text: "Assignment instructions capture access tiers, escort rules, PPE and prohibited actions so officers and your site team share the same reference.",
      },
      {
        title: "Vetting and training as required",
        text: "DBS, sector inductions and permit awareness are scoped to the role — confirmed in the proposal, not assumed.",
      },
      {
        title: "Integrated with wider FM",
        text: "Specialist guarding can sit beside cleaning, reception and hard FM with one reporting pack and one contract review cycle.",
      },
    ],
  },
  testimonials: defaultTestimonials,
};

export const securityHub: ServiceNode = {
  slug: "",
  title: "Security personnel",
  metaTitle: "Security Personnel | SIA-Licensed Officers | Allied Force Group",
  metaDescription:
    "SIA-licensed officers for guarding, patrols, keyholding and reception security. Delivery arrangements confirmed following a site review.",
  heroTitle: "SIA-licensed officers, briefed to your site before the first shift",
  heroDescription:
    "Guarding, patrols, keyholding and reception security contracted and delivered by our group companies GuardianFM Ltd and CSTM Services Ltd. Officers are screened, SIA-licensed and briefed on your access rules, escalation routes and reporting format before they attend. Delivery arrangements are confirmed following a site review.",
  heroImage: serviceMedia.security.hub,
  planKey: "security",
  offeringsTitle: "How security is delivered across your sites",
  offerings: [
    {
      title: "Manned guarding",
      description:
        "Static and gatehouse officers working to a written assignment instruction, with attendance and incident records captured on shift.",
      slug: "manned-guarding",
      image: serviceMedia.security.mannedGuarding,
    },
    {
      title: "Mobile patrols and alarm response",
      description:
        "Scheduled and random patrols with timestamped checkpoint records, plus keyholding and alarm attendance.",
      slug: "mobile-patrols",
      image: serviceMedia.security.mobilePatrols,
    },
    {
      title: "Remote monitoring",
      description:
        "CCTV and alarm monitoring where specified in the service plan, with incident logs that reconcile to officer reports.",
      slug: "remote-monitoring",
      image: serviceMedia.security.remoteMonitoringAlt,
    },
    {
      title: "Specialist deployments",
      description:
        "Permit-controlled, vetted and sector-specific cover for technical estates, public-facing civic buildings and rail environments.",
      slug: "specialized-security-solutions",
      image: serviceMedia.security.specializedSolutions,
    },
  ],
  whyChoose: {
    eyebrow: "How we deploy",
    title: "Screened before licensed, briefed before deployed",
    text: "An SIA licence is the entry requirement, not the standard. Before an officer attends your site we confirm identity and right to work, brief them on your access rules and restricted areas, and agree the escalation route with your site team.",
  },
  faqs: [
    {
      question: "What security personnel services do you provide?",
      answer:
        "Manned guarding, mobile patrols, keyholding, alarm response and remote monitoring where specified in the service plan. Scope is confirmed following a site review.",
    },
    {
      question: "Are your officers SIA licensed?",
      answer:
        "Yes. Officers are SIA-licensed for the roles they perform, and are screened and briefed to your site before attendance. Allied Force Group Ltd is not itself an SIA approved contractor — licensable security is contracted and delivered by GuardianFM Ltd and CSTM Services Ltd, each of which currently holds SIA Approved Contractor Scheme (ACS) status for the provision of Security Guarding.",
    },
    {
      question: "How is cover hours agreed?",
      answer:
        "Cover hours are set in your service plan after we have walked the site and written the scope down with you.",
    },
    {
      question: "Can security run alongside cleaning and hard FM?",
      answer:
        "Yes. Security can run standalone or inside an integrated facilities contract with one reporting pack and one named contact.",
    },
  ],
  seoBlock: {
    title: "How security is delivered across your sites",
    sections: [
      {
        title: "Manned guarding",
        text: "Static and gatehouse officers working to a written assignment instruction, with attendance and incident records captured on shift.",
      },
      {
        title: "Mobile patrols and alarm response",
        text: "Scheduled and random patrols with timestamped checkpoint records, plus keyholding and alarm attendance.",
      },
      {
        title: "Remote monitoring",
        text: "CCTV and alarm monitoring where specified in the service plan, with incident logs that reconcile to officer reports.",
      },
      {
        title: "Specialist deployments",
        text: "Permit-controlled, vetted and sector-specific cover for technical estates, public-facing civic buildings and rail environments.",
      },
    ],
  },
  testimonials: defaultTestimonials,
  children: [mannedGuarding, mobilePatrols, remoteMonitoring, specializedSecurity],
};
