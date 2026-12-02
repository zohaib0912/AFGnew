import { media } from "./media";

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
  approachHeading: string;
  approach: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
};

export const serviceDetailPages: ServiceDetailPage[] = [
  {
    slug: "integrated-facilities-management",
    eyebrow: "Integrated FM",
    title: "One contract, one team, one version of the truth",
    description:
      "Engineering, site services and security managed together, with a single point of contact, one reporting pack and a shared escalation route.",
    metaTitle: "Integrated Facilities Management UK | Allied Force Group",
    metaDescription:
      "Integrated FM from Allied Force Group: hard FM, soft services and security under one contract, one mobilisation plan and one reporting pack.",
    image: media.facilities,
    href: "/services/integrated-facilities-management",
    overviewHeading: "Where multi-supplier estates actually fail",
    overview: [
      "Most estates do not fail on capability. They fail in the gaps — the incident the guarding provider logged, the repair the engineering contractor closed, and the cleaning record that sits in a third system nobody cross-references.",
      "Under an integrated contract there is one mobilisation plan, one escalation route, one reporting pack and one person accountable for all of it. When something goes wrong, there is no conversation about whose scope it was.",
      "Allied Force Group delivers integrated facilities management across commercial, healthcare, education, logistics, public sector, vacant property, data centre and rail environments. Scope, frequencies and access are confirmed following a site review.",
    ],
    whatMattersHeading: "What matters on an integrated estate",
    whatMatters: [
      "A single helpdesk route for job logging across every discipline on the contract",
      "Planned maintenance scheduled by asset, with records kept current",
      "Photographic, timestamped evidence against completed tasks",
      "Security treated as a primary discipline, not a bolt-on to cleaning",
      "Contract reviews with the same figures in front of both parties",
      "Named account management that survives shift changes and supplier noise",
    ],
    offeringsHeading: "Disciplines that sit inside one contract",
    offerings: [
      {
        title: "Hard FM",
        text: "Planned and reactive mechanical, electrical and fabric maintenance recorded against the asset register.",
      },
      {
        title: "Soft services",
        text: "Daily and periodic cleaning, hygiene, front of house, grounds and segregated waste to a written specification.",
      },
      {
        title: "Security personnel",
        text: "SIA-licensed guarding, patrols, keyholding and reception security briefed to your site before the first shift.",
      },
      {
        title: "Security systems",
        text: "CCTV, access control and alarms under the same reporting pack as the officers attending site.",
      },
      {
        title: "Water compliance",
        text: "Legionella and water hygiene programmes with dated records captured at the point of work.",
      },
      {
        title: "Account management",
        text: "One mobilisation plan, one escalation ladder and structured reviews against the written scope.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "One reporting pack covering every service on the estate",
      "A single helpdesk route for job logging across all disciplines",
      "Planned maintenance scheduled by asset, records kept current",
      "Photographic, timestamped evidence against completed tasks",
      "Contract reviews with the same figures in front of both parties",
    ],
    approachHeading: "How we run integrated FM",
    approach:
      "We survey the estate, write the scope down, mobilise with inductions and access in place, then operate to that document. Evidence is captured where the work happens. Reviews use the same pack both parties already hold — not a slide deck written afterwards.",
    faqs: [
      {
        question: "Can I take only some disciplines under integrated FM?",
        answer:
          "Yes. You can start with security and soft services, or hard FM and water compliance, and expand later. The contract structure is designed so additional disciplines join the same reporting pack.",
      },
      {
        question: "Do you replace all incumbent suppliers at once?",
        answer:
          "Transition arrangements are agreed openly. We do not take work where the incumbent has not been told. Mobilisation follows a written plan after the site review.",
      },
      {
        question: "How is scope confirmed?",
        answer:
          "Following a site review. Frequencies, access, permits and reporting format are written down before anyone attends.",
      },
    ],
    ctaTitle: "Build a coordinated service plan for your estate",
  },
  {
    slug: "hard-fm",
    eyebrow: "Hard FM",
    title: "Planned and reactive maintenance, recorded against the asset register",
    description:
      "Mechanical, electrical and fabric maintenance across HVAC, power, plumbing, fabric and fire and life-safety support.",
    metaTitle: "Hard FM & Building Maintenance UK | Allied Force Group",
    metaDescription:
      "Hard FM from Allied Force Group: planned and reactive M&E and fabric maintenance recorded against the asset register for UK estates.",
    image: media.hardFm,
    href: "/services/hard-fm",
    overviewHeading: "What sits inside a hard FM contract",
    overview: [
      "Hard facilities management keeps the asset running: plant, power, plumbing, fabric and life-safety support. Work is planned where it can be, and reactive where it must be — with every attendance recorded against the asset register.",
      "Estates teams need more than a call-out number. They need dated records, clear job ownership and a reporting pack that survives an audit or a tender review.",
      "Allied Force Group delivers hard FM standalone or inside an integrated facilities contract. Scope and delivery arrangements are confirmed following a site review.",
    ],
    whatMattersHeading: "What matters in hard FM delivery",
    whatMatters: [
      "Asset-register recording for planned and reactive work",
      "Attendance windows that respect occupancy and critical operations",
      "Clear escalation when plant or fabric issues affect security or soft services",
      "Evidence at the point of work — not reconstructed before a review",
      "Coordination with water compliance, security and cleaning where they share the estate",
    ],
    offeringsHeading: "Hard FM service elements",
    offerings: [
      {
        title: "Mechanical & electrical",
        text: "Planned and reactive maintenance across HVAC, power and plumbing systems.",
      },
      {
        title: "Fabric & building envelope",
        text: "Fabric works that keep the asset presentable and weather-tight.",
      },
      {
        title: "Fire & life-safety support",
        text: "Support recorded against the asset register and your site procedures.",
      },
      {
        title: "Reactive attendance",
        text: "Call-out attendance planned with your site team, with evidence at the point of work.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "Job records linked to assets where the register is provided",
      "Attendance notes and photographic evidence where specified",
      "Remedial actions tracked to closure",
      "Review packs aligned to the written hard FM scope",
    ],
    approachHeading: "How we run hard FM on your sites",
    approach:
      "We walk the site, agree the asset list and frequencies in writing, then mobilise with access and permits in place. Planned work follows the calendar you signed; reactive work follows the escalation route you approved.",
    faqs: [
      {
        question: "Is hard FM available without soft services or security?",
        answer:
          "Yes. Hard FM can run as a standalone line or inside integrated FM with one reporting pack.",
      },
      {
        question: "How are reactive call-outs handled?",
        answer:
          "Through the helpdesk or named contact agreed in the service plan, with attendance and outcomes recorded against the job.",
      },
      {
        question: "Do you work to the asset register?",
        answer:
          "Yes. Where an asset register is provided, planned and reactive work is recorded against it so both parties can review the same list.",
      },
    ],
    ctaTitle: "Discuss hard FM for your estate",
  },
  {
    slug: "security-systems",
    eyebrow: "Security systems",
    title: "Systems and officers under one reporting pack",
    description:
      "CCTV, access control and alarms delivered alongside security personnel — so incidents are not split across suppliers.",
    metaTitle: "Security Systems UK | CCTV, Access & Alarms | Allied Force Group",
    metaDescription:
      "CCTV, access control and alarms from Allied Force Group, delivered with security personnel under one reporting pack for UK estates.",
    image: media.securitySystems,
    href: "/services/security-systems",
    overviewHeading: "Why systems and personnel belong in the same contract",
    overview: [
      "When cameras are supplied by one company and officers by another, every incident becomes a reconciliation exercise between two sets of records.",
      "Here the footage, the access log and the officer's report sit in the same pack, against the same timestamp. That is the operational case for putting systems and personnel under one accountable relationship.",
      "Delivery arrangements for CCTV, access control and alarms are confirmed following a site review and can run with manned guarding, patrols and keyholding.",
    ],
    whatMattersHeading: "What matters in security systems",
    whatMatters: [
      "Coverage designed around yards, gates, entrances and high-value areas",
      "Access rules that match how the building actually operates",
      "Alarm pathways that connect to keyholding and patrol cover",
      "Incident logs that reconcile to officer reports",
      "One named contact for systems and people on the estate",
    ],
    offeringsHeading: "Systems that support the site",
    offerings: [
      {
        title: "CCTV",
        text: "Camera coverage for yards, gates, entrances and high-value areas, aligned to your monitoring arrangements.",
      },
      {
        title: "Access control",
        text: "Controlled entry for multi-tenant, technical and high-security estates.",
      },
      {
        title: "Alarms & monitoring",
        text: "Alarm response pathways that connect to keyholding and patrol cover where required.",
      },
      {
        title: "Integrated with personnel",
        text: "Systems and officers under one reporting pack so incidents are not split across suppliers.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "Incident logs with timestamps aligned to officer reports where both are in scope",
      "Access and attendance records in the format agreed in the service plan",
      "Review packs that treat systems and people as one security operation",
    ],
    approachHeading: "How we deliver security systems",
    approach:
      "We survey the estate, map critical areas and access points, then write the systems scope alongside any personnel cover. Monitoring and response pathways are agreed before go-live — not improvised after the first alarm.",
    faqs: [
      {
        question: "Can security systems run without manned guarding?",
        answer:
          "Yes. Systems can run standalone, or with personnel under one contract and one reporting pack.",
      },
      {
        question: "Do you monitor cameras yourself?",
        answer:
          "Monitoring arrangements are specified in the service plan. Where remote monitoring is included, incident logs are written to reconcile with on-site response.",
      },
      {
        question: "How is scope confirmed?",
        answer:
          "Following a site review. Camera coverage, access rules and alarm pathways are written down before installation or takeover.",
      },
    ],
    ctaTitle: "Talk through security systems for your sites",
  },
  {
    slug: "water-compliance",
    eyebrow: "Water compliance",
    title: "Water compliance records that stand up to inspection",
    description:
      "Legionella and water hygiene risk assessment, monitoring and record-keeping with evidence captured at the point of work.",
    metaTitle: "Water Compliance & Legionella UK | Allied Force Group",
    metaDescription:
      "Water compliance from Allied Force Group: Legionella risk assessment, monitoring and dated records for healthcare, commercial and multi-site estates.",
    image: media.waterCompliance,
    href: "/services/water-compliance",
    overviewHeading: "The records a water safety file is expected to hold",
    overview: [
      "Water compliance is judged on the file: risk assessment, monitoring, sampling, remedials and dated evidence that the work happened when it was due.",
      "Programmes are built against ACOP L8 and HSG274, with dated records captured at the point of work rather than reconstructed before an audit.",
      "Delivery covers estates that are inspected — healthcare, commercial, education and multi-site portfolios — with frequencies and access agreed in writing before mobilisation.",
    ],
    whatMattersHeading: "What matters in water compliance",
    whatMatters: [
      "A current risk assessment against the system inventory",
      "Scheduled temperature checks and sampling with dated records",
      "Remedial actions owned and tracked to closure",
      "Access windows that do not disrupt clinical or occupied areas without agreement",
      "A file that can be handed to an auditor without a scramble",
    ],
    offeringsHeading: "What the programme covers",
    offerings: [
      {
        title: "Risk assessment",
        text: "Legionella and related water hygiene risk assessment against your system inventory.",
      },
      {
        title: "Monitoring programmes",
        text: "Scheduled temperature checks, sampling and remedial actions with dated records.",
      },
      {
        title: "Record-keeping",
        text: "Evidence captured at the point of work so audit packs are ready when needed.",
      },
      {
        title: "Remedial coordination",
        text: "Follow-up works coordinated through your account contact under one reporting pack.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "Dated monitoring and sampling records",
      "Risk assessment documentation aligned to the written programme",
      "Remedial logs tracked to closure",
      "Audit-ready packs assembled from live site evidence",
    ],
    approachHeading: "How we run water compliance",
    approach:
      "We review the estate and system inventory, write the programme frequencies down, then mobilise with access agreed. Every check and sample is dated at the point of work so the water safety file stays current between audits.",
    faqs: [
      {
        question: "Which estates do you support?",
        answer:
          "Healthcare, commercial, education and multi-site portfolios where water hygiene records must stand up to inspection. Scope is confirmed following a site review.",
      },
      {
        question: "Can water compliance sit inside integrated FM?",
        answer:
          "Yes. It can run standalone or inside an integrated contract with hard FM and soft services under one reporting pack.",
      },
      {
        question: "How often is monitoring carried out?",
        answer:
          "Frequencies are set in the written programme after we have reviewed the systems and site access with you.",
      },
    ],
    ctaTitle: "Discuss water compliance for your estate",
  },
  {
    slug: "vacant-property-management",
    eyebrow: "Vacant property management",
    title: "Empty is not the same as unmanaged",
    description:
      "Empty buildings inspected, secured, maintained and prepared for handback with photographic evidence at every visit.",
    metaTitle: "Vacant Property Management UK | Allied Force Group",
    metaDescription:
      "Vacant property management from Allied Force Group: inspections, security, minimal maintenance and handback reporting for empty buildings.",
    image: media.vacantProperty,
    href: "/services/vacant-property-management",
    overviewHeading: "Cover your insurer will accept",
    overview: [
      "Empty buildings carry risk from unauthorised access, deterioration and insurance non-compliance. Vacant property management is the disciplined alternative to hoping nothing happens between viewings.",
      "Inspection frequency is agreed to satisfy your insurer before mobilisation. Every visit is documented with photographs, meter readings and condition notes so the file stays current.",
      "Security response, minimal maintenance and handback reporting scale to the risk profile of the site — standalone or alongside wider security and soft services.",
    ],
    whatMattersHeading: "What matters on vacant estates",
    whatMatters: [
      "Visit frequency that meets insurer requirements",
      "Photographic evidence at every attendance",
      "Security cover scaled to the risk profile",
      "Minimal works that prevent deterioration without overscoping",
      "A clear handback pack when the property is re-occupied, sold or returned",
    ],
    offeringsHeading: "What the service includes",
    offerings: [
      {
        title: "Scheduled inspections",
        text: "Insurance-compliant visit frequency with photographs, meter readings and condition notes.",
      },
      {
        title: "Security response",
        text: "Mobile patrols, lock-up/open-up and alarm response scaled to the risk profile of the site.",
      },
      {
        title: "Minimal maintenance",
        text: "Reactive works to prevent deterioration between inspections while the property sits empty.",
      },
      {
        title: "Handback reporting",
        text: "A condition report when the property is re-occupied, sold or returned to the landlord.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "Visit reports with photographs and meter readings",
      "Incident and alarm attendance records where security is in scope",
      "Maintenance notes for works carried out between inspections",
      "Handback condition reporting when the property changes status",
    ],
    approachHeading: "How we manage vacant property",
    approach:
      "We review the site and insurer requirements, write visit frequency and security cover into the plan, then mobilise with access arrangements agreed. Every visit produces evidence. Handback uses the same file you have been building throughout the vacancy.",
    faqs: [
      {
        question: "How often do you inspect?",
        answer:
          "Frequency is set to satisfy your insurer and the risk profile of the building. It is agreed in writing before mobilisation.",
      },
      {
        question: "Can you provide security as well as inspections?",
        answer:
          "Yes. Mobile patrols, keyholding and alarm response can sit in the same vacant property plan.",
      },
      {
        question: "What do we get at handback?",
        answer:
          "A condition report based on the inspection file built during the vacancy, suitable for re-occupation, sale or landlord return.",
      },
    ],
    ctaTitle: "Discuss vacant property cover",
  },
  {
    slug: "consultancy",
    eyebrow: "Sustainability and energy",
    title: "Energy measures proposed from your consumption, not a template",
    description:
      "Energy efficiency and responsible delivery reporting aligned to your estate and procurement requirements.",
    metaTitle: "Sustainability & Energy for Estates | Allied Force Group",
    metaDescription:
      "Sustainability and energy support from Allied Force Group: practical measures modelled from your consumption, with reporting that survives procurement review.",
    image: media.sustainability,
    href: "/services/consultancy",
    overviewHeading: "Reporting that survives a procurement review",
    overview: [
      "Sustainability claims that cannot be traced to metered consumption do not survive a serious procurement review. Allied Force Group proposes energy measures from how the estate actually runs.",
      "Savings projections are modelled from metered consumption and stated with their assumptions. Responsible delivery reporting aligns to your social value, environmental and procurement requirements.",
      "Scope is written against your asset register and operating hours, then evidenced at the point of work — standalone or alongside integrated FM.",
    ],
    whatMattersHeading: "What matters in sustainability delivery",
    whatMatters: [
      "Recommendations tied to metered consumption, not generic templates",
      "Assumptions stated plainly beside any savings projection",
      "Reporting formats that match how you report to procurement and boards",
      "Alignment to asset registers and operating hours",
      "No unverified claims presented as fact",
    ],
    offeringsHeading: "What we cover",
    offerings: [
      {
        title: "Energy efficiency",
        text: "Savings projections are modelled from metered consumption and stated with their assumptions.",
      },
      {
        title: "Responsible delivery",
        text: "Delivery reporting that aligns to your social value, environmental and procurement requirements.",
      },
      {
        title: "Estate alignment",
        text: "Scope written down against your asset register and operating hours, then evidenced at the point of work.",
      },
    ],
    evidenceHeading: "Evidence you receive",
    evidence: [
      "Recommendations linked to consumption data you provide",
      "Assumptions documented beside projections",
      "Delivery reporting in the format agreed in the service plan",
    ],
    approachHeading: "How we approach sustainability work",
    approach:
      "We review consumption and estate operating data, write recommendations with stated assumptions, then report against the measures you adopt. Nothing is presented as a guaranteed saving.",
    faqs: [
      {
        question: "Do you guarantee energy savings?",
        answer:
          "No. Projections are modelled from metered consumption and stated with their assumptions. We do not invent unverified savings claims.",
      },
      {
        question: "Can this sit inside an FM contract?",
        answer:
          "Yes. Sustainability and energy reporting can run alongside integrated FM or as a focused engagement.",
      },
    ],
    ctaTitle: "Discuss sustainability and energy",
  },
];

export function getServiceDetail(slug: string) {
  return serviceDetailPages.find((page) => page.slug === slug);
}

export const servicesHubSeo = {
  eyebrow: "Service catalogue",
  title: "Eight disciplines, specified in writing before anyone attends",
  description:
    "Security is a primary discipline here, not a bolt-on to a cleaning contract. Each service below can run standalone or inside one integrated agreement. Scope, frequencies and access are confirmed following a site review.",
  metaTitle: "Facilities Management Services UK | Allied Force Group",
  metaDescription:
    "Eight Allied Force Group service families: integrated FM, hard FM, soft services, security personnel, security systems, water compliance, vacant property management, and sustainability and energy.",
  introHeading: "Facilities management services for estates that are inspected",
  intro: [
    "Allied Force Group delivers security-led integrated facilities services across the United Kingdom from our Canary Wharf headquarters, with offices in Frankfurt and New York. The catalogue below is the full set of disciplines we write into a service plan.",
    "Buyers comparing suppliers need more than a list of offerings. They need to know how scope is written, how evidence is captured, and how eight service families can sit under one accountable contract without incidents falling between suppliers.",
    "Every engagement starts with a site review. We do not price a building we have not walked. Frequencies, access, permits and reporting format are confirmed in writing before mobilisation.",
  ],
  whyHeading: "Why estates teams choose a written catalogue",
  why: [
    {
      title: "Eight disciplines, one relationship",
      text: "Take a single family or combine them under integrated management. Either way, the scope is written and the reporting pack is agreed before go-live.",
    },
    {
      title: "Security as a primary discipline",
      text: "Licensable security guarding is contracted and delivered by GuardianFM Ltd and CSTM Services Ltd — SIA ACS approved for Security Guarding — alongside hard FM and soft services, not as an afterthought to a cleaning contract.",
    },
    {
      title: "Evidence at the point of work",
      text: "Attendance, inspections and completed tasks are recorded where the work happens, then reviewed against the same figures both parties hold.",
    },
    {
      title: "UK regions, group capability",
      text: "Ten UK regions under one contract structure, supported by specialist group companies in security delivery, staffing and software.",
    },
  ],
  seoArticleHeading: "What “facilities management services” means on this site",
  seoArticle: [
    "Facilities management services at Allied Force Group means hard FM, soft services, security personnel, security systems, water compliance, vacant property management and sustainability reporting — delivered standalone or as integrated FM.",
    "Soft services covers commercial cleaning written as a specification: daily and periodic tasks, hygiene, front of house presentation, grounds and segregated waste. It does not mean domestic house cleaning.",
    "Security personnel means SIA-licensed officers for guarding, patrols, keyholding and reception security, briefed to your access rules before the first shift. Security systems means CCTV, access control and alarms that report into the same pack as those officers where both are in scope.",
    "Water compliance programmes produce dated records for estates that are audited. Vacant property management keeps empty buildings inspected, secured and ready for handback. Sustainability and energy work proposes measures from metered consumption, with assumptions stated plainly.",
    "If you are preparing a tender or switching provider, start with the site you are least happy with. We will walk it, write the scope down, and price against what we have written.",
  ],
};
