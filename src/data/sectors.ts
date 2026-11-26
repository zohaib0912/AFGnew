import { media } from "./media";

export type Sector = {
  slug: string;
  title: string;
  shortTitle: string;
  /** Claim-led H1 for the sector detail page (not a bare label). */
  heroTitle: string;
  description: string;
  overviewHeading: string;
  overview: string;
  whatMatters: string[];
  howItFitsTogether: { title: string; text: string }[];
  approach: string;
  highlights: string[];
  evidenceYouReceive: string[];
  services: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
  /** Sectors without a matching stock photo render a branded gradient panel instead. */
  image?: string;
  overviewImage?: string;
};

export const sectors: Sector[] = [
  {
    slug: "commercial",
    title: "Commercial",
    shortTitle: "Commercial",
    heroTitle: "Multi-tenant buildings held to one standard",
    description:
      "Offices, business parks and multi-tenant buildings kept presentable, maintained and secure.",
    overviewHeading: "What a multi-tenant building actually demands",
    overview:
      "Commercial estates need a calm, professional environment that supports tenants, visitors and staff throughout the day. Allied Force Group provides coordinated security, cleaning and engineering support shaped around your building's operating hours, access rules and presentation standards.",
    whatMatters: [
      "Front-of-house presentation and visitor experience",
      "Access control across multi-tenant floors",
      "Daytime cleaning around occupied space",
      "Consistent standards across landlord and tenant areas",
    ],
    howItFitsTogether: [
      {
        title: "Security personnel",
        text: "Reception security, access control and out-of-hours patrols keep the building secure without disrupting tenants.",
      },
      {
        title: "Soft services",
        text: "Daily and periodic cleaning, waste handling and grounds upkeep run around occupancy patterns.",
      },
      {
        title: "Hard FM",
        text: "Planned and reactive maintenance keeps HVAC, power and fabric performing to the asset register.",
      },
      {
        title: "Integrated FM",
        text: "All of the above under one contract, one reporting pack and a single escalation route.",
      },
    ],
    approach:
      "We agree site procedures, reporting and account contacts up front, then deploy trained teams who understand multi-tenant and single-occupier workplaces. Security, cleaning and hard services can run as separate lines or one accountable package.",
    highlights: [
      "Professional reception and visitor handling",
      "SIA-licensed officers where required",
      "Scheduled and reactive cleaning programmes",
      "Named account management",
    ],
    evidenceYouReceive: [
      "Digital attendance and patrol logs",
      "Cleaning and maintenance sign-off at the point of work",
      "Monthly reporting pack with a single point of contact",
      "Incident records with timestamps and follow-up actions",
    ],
    services: [
      { label: "Integrated FM", href: "/services/integrated-facilities-management" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Soft Services", href: "/services/cleaning" },
    ],
    faqs: [
      {
        question: "Can you cover a multi-tenant building with different landlord and tenant requirements?",
        answer:
          "Yes. We agree separate or combined scopes for landlord common areas and individual tenant floors, with one reporting pack covering the whole building.",
      },
      {
        question: "Do you provide out-of-hours security for commercial estates?",
        answer:
          "Yes. Mobile patrols, alarm response and keyholding are available alongside daytime reception security.",
      },
    ],
    image: media.commercial,
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    shortTitle: "Healthcare",
    heroTitle: "Cleaning and access that hold up to inspection",
    description:
      "Clinical and non-clinical areas supported to written cleaning, hygiene and access standards.",
    overviewHeading: "Where clinical and public areas meet",
    overview:
      "Healthcare environments need careful access control, hygiene-conscious cleaning and a calm presence for patients, visitors and staff. Allied Force Group delivers security and soft services that respect clinical and public areas, working to the written procedures your estates team defines.",
    whatMatters: [
      "Hygiene-sensitive clinical and non-clinical spaces",
      "Controlled access to restricted areas",
      "Public, patient and staff movement",
      "Quiet, respectful site presence",
    ],
    howItFitsTogether: [
      {
        title: "Soft services",
        text: "Cleaning and hygiene programmes for non-clinical, communal and public areas to a written specification.",
      },
      {
        title: "Security personnel",
        text: "Access-aware officers and reception security briefed on restricted zones and visitor flow.",
      },
      {
        title: "Water compliance",
        text: "Legionella risk assessment and monitoring for water systems across clinical estates.",
      },
      {
        title: "Hard FM",
        text: "Fabric and fire and life-safety support recorded against the asset register.",
      },
    ],
    approach:
      "We work to site-specific procedures agreed with your estates or facilities team. Officers and cleaning teams are briefed on restricted zones, visitor flow and presentation standards for waiting areas and communal spaces before mobilisation.",
    highlights: [
      "Access-aware security deployment",
      "Cleaning for communal and public areas",
      "Reception support where required",
      "Documented site procedures",
    ],
    evidenceYouReceive: [
      "Water hygiene monitoring records",
      "Cleaning schedules with sign-off at the point of work",
      "Access and visitor logs for restricted areas",
      "Incident reporting aligned to your governance requirements",
    ],
    services: [
      { label: "Soft Services", href: "/services/cleaning" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Water Compliance", href: "/services/water-compliance" },
    ],
    faqs: [
      {
        question: "Do your teams understand clinical and non-clinical zoning?",
        answer:
          "Yes. Teams are briefed on which areas are restricted, the hygiene standards that apply and how to move through the site without disrupting clinical work.",
      },
      {
        question: "Can you manage water hygiene compliance across a healthcare estate?",
        answer:
          "Yes. Our water compliance service covers risk assessment, monitoring and record-keeping for Legionella and related requirements.",
      },
    ],
    image: media.healthcare,
  },
  {
    slug: "education",
    title: "Education",
    shortTitle: "Education",
    heroTitle: "Safeguarding-aware teams, delivered around the timetable",
    description:
      "Schools, colleges and campuses served around term time, lessons and site access rules.",
    overviewHeading: "Term time, exam periods and the holidays in between",
    overview:
      "Education sites need safeguarding-aware presence, reliable cleaning and support that fits term-time and out-of-hours patterns. Allied Force Group works with schools, colleges and campuses to keep premises safe, clean and welcoming around lesson times and site access rules.",
    whatMatters: [
      "Safeguarding-aware site presence",
      "Term-time, exam-period and holiday cover",
      "Communal and classroom area standards",
      "Student, staff and visitor flow",
    ],
    howItFitsTogether: [
      {
        title: "Soft services",
        text: "Cleaning for teaching spaces, communal areas and washrooms scheduled around the school day.",
      },
      {
        title: "Security personnel",
        text: "Safeguarding-briefed officers for site access, gate cover and out-of-hours checks.",
      },
      {
        title: "Hard FM",
        text: "Planned maintenance scheduled for holiday periods to minimise disruption to lessons.",
      },
      {
        title: "Integrated FM",
        text: "One contract covering term-time delivery and holiday works under a shared calendar.",
      },
    ],
    approach:
      "Deployment plans reflect term calendars, exam periods and site access rules. Staff are briefed on safeguarding expectations before mobilisation, and holiday periods are used for maintenance work that would otherwise disrupt lessons.",
    highlights: [
      "Safeguarding-aware briefing",
      "Flexible term and holiday cover",
      "Cleaning for teaching and communal spaces",
      "Access control at gates and entrances",
    ],
    evidenceYouReceive: [
      "Attendance and access logs for site staff",
      "Cleaning sign-off aligned to the school calendar",
      "Holiday maintenance completion reports",
      "Incident records shared with your safeguarding lead",
    ],
    services: [
      { label: "Soft Services", href: "/services/cleaning" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Integrated FM", href: "/services/integrated-facilities-management" },
    ],
    faqs: [
      {
        question: "Can you schedule work around term dates and exam periods?",
        answer:
          "Yes. We plan cleaning, maintenance and security cover around your term calendar so exam periods and lesson time are not disrupted.",
      },
      {
        question: "Are your staff briefed on safeguarding requirements?",
        answer:
          "Yes. Personnel deployed to education sites are briefed on safeguarding expectations and site-specific rules before they start.",
      },
    ],
    image: media.education,
  },
  {
    slug: "logistics-industrial",
    title: "Logistics & Industrial",
    shortTitle: "Logistics & Industrial",
    heroTitle: "Gatehouse to production floor, without stopping the line",
    description:
      "Warehouses, depots and production sites supported around shift patterns and live operations.",
    overviewHeading: "Sites that cannot pause for a cleaning round",
    overview:
      "Warehouses, depots and production sites operate around shifts, vehicle movement and operational hygiene. Allied Force Group supports these environments with security and soft services designed for practical, high-use sites that cannot afford downtime.",
    whatMatters: [
      "Shift-based operations and vehicle movement",
      "Perimeter and gatehouse security",
      "Warehouse and production-floor hygiene",
      "Minimal disruption to live operations",
    ],
    howItFitsTogether: [
      {
        title: "Security personnel",
        text: "Gatehouse cover, perimeter patrols and vehicle/pedestrian segregation aligned to shift patterns.",
      },
      {
        title: "Soft services",
        text: "Industrial cleaning scheduled around loading bay activity and production windows.",
      },
      {
        title: "Hard FM",
        text: "Planned and reactive maintenance for plant and fabric that keeps operations running.",
      },
      {
        title: "Security systems",
        text: "CCTV and access control covering yards, gates and high-value storage areas.",
      },
    ],
    approach:
      "Service plans reflect shift patterns, loading bay activity and cleaning zones that must not disrupt operations. Security and cleaning can be scheduled to fit production and despatch windows, with reporting built around your operational calendar.",
    highlights: [
      "Industrial cleaning programmes",
      "Perimeter and gatehouse security options",
      "Shift-aligned scheduling",
      "Practical, auditable site reporting",
    ],
    evidenceYouReceive: [
      "Gatehouse and perimeter patrol logs",
      "Cleaning sign-off by zone and shift",
      "CCTV and access control incident records",
      "Maintenance completion reports against the asset register",
    ],
    services: [
      { label: "Security Personnel", href: "/services/security" },
      { label: "Hard FM", href: "/services/hard-fm" },
      { label: "Soft Services", href: "/services/cleaning" },
    ],
    faqs: [
      {
        question: "Can security and cleaning work around 24/7 shift patterns?",
        answer:
          "Yes. Coverage is scheduled around your shift patterns and despatch windows so neither service interrupts live operations.",
      },
      {
        question: "Do you provide gatehouse and vehicle access control?",
        answer:
          "Yes. Gatehouse cover, vehicle logging and pedestrian segregation are available alongside perimeter patrols and CCTV.",
      },
    ],
    image: media.logisticsIndustrial,
  },
  {
    slug: "public-sector",
    title: "Public Sector",
    shortTitle: "Public Sector",
    heroTitle: "Audit-ready delivery for public money",
    description:
      "Civic buildings and public-facing estates delivered to documented scope and reporting.",
    overviewHeading: "Delivery that has to survive scrutiny",
    overview:
      "Public buildings need accountable delivery, consistent presentation and respectful handling of public access. Allied Force Group supports civic and public-sector sites with security, cleaning and hard services delivered to a documented scope and reporting format suitable for public-sector contracts.",
    whatMatters: [
      "Public access buildings and consistent presentation",
      "Accountable, auditable service delivery",
      "Multi-stakeholder communication",
      "Contract-ready reporting and governance",
    ],
    howItFitsTogether: [
      {
        title: "Integrated FM",
        text: "Security, cleaning and hard services under one contract with a single reporting pack for stakeholders.",
      },
      {
        title: "Security personnel",
        text: "SIA-licensed guarding and reception security for public-facing entrances.",
      },
      {
        title: "Soft services",
        text: "Cleaning and presentation standards suitable for public-facing civic buildings.",
      },
      {
        title: "Sustainability and energy",
        text: "Energy efficiency and responsible delivery reporting aligned to public-sector procurement requirements.",
      },
    ],
    approach:
      "We work to agreed KPIs, reporting formats and mobilisation plans suitable for public-sector contracts. Teams are briefed on public-facing behaviour and building-specific procedures, with governance documentation available for tender and audit.",
    highlights: [
      "Transparent, auditable reporting",
      "SIA-licensed officers for security guarding",
      "Cleaning and reception options",
      "Contract-ready account management",
    ],
    evidenceYouReceive: [
      "KPI reporting in your agreed format",
      "Governance and compliance documentation for audit",
      "Incident and complaint logs with resolution tracking",
      "Named account contact for stakeholder reviews",
    ],
    services: [
      { label: "Integrated FM", href: "/services/integrated-facilities-management" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Soft Services", href: "/services/cleaning" },
    ],
    faqs: [
      {
        question: "Can you meet public-sector reporting and governance requirements?",
        answer:
          "Yes. We agree KPI formats and governance documentation with your team before mobilisation, suitable for tender and audit requirements.",
      },
      {
        question: "Do you support multi-stakeholder civic buildings?",
        answer:
          "Yes. We work with multiple stakeholders and departments under one contract, with a single point of contact coordinating communication.",
      },
    ],
    image: media.publicSector,
  },
  {
    slug: "vacant-property",
    title: "Vacant Property",
    shortTitle: "Vacant Property",
    heroTitle: "Empty is not the same as unmanaged",
    overviewHeading: "The risks that start the day a building empties",
    description:
      "Empty buildings inspected, secured, maintained and prepared for handback.",
    overview:
      "Empty buildings carry risk from unauthorised access, deterioration and insurance non-compliance. Allied Force Group inspects, secures and maintains vacant properties, and prepares them for handback or re-occupation with a documented record of every visit.",
    whatMatters: [
      "Unauthorised access, squatting and vandalism risk",
      "Insurance-compliant inspection frequency",
      "Deterioration of fabric and building systems while empty",
      "Preparation for handback or re-occupation",
    ],
    howItFitsTogether: [
      {
        title: "Vacant property management",
        text: "Scheduled inspections, security checks and condition reporting for the duration of the vacancy.",
      },
      {
        title: "Security personnel",
        text: "Mobile patrols, lock-up/open-up and alarm response to deter unauthorised access.",
      },
      {
        title: "Security systems",
        text: "CCTV and alarm monitoring where a permanent presence is not required.",
      },
      {
        title: "Hard FM",
        text: "Minimal reactive maintenance to prevent deterioration between inspections.",
      },
    ],
    approach:
      "We agree an inspection frequency that satisfies your insurer, then document every visit with photographs, meter readings and condition notes. Security response is scaled to the risk profile of the site and reviewed as circumstances change.",
    highlights: [
      "Insurance-compliant inspection schedules",
      "Photographic evidence at every visit",
      "Mobile patrol and alarm response options",
      "Handback-ready condition reporting",
    ],
    evidenceYouReceive: [
      "Dated photographs and condition notes from every inspection",
      "Meter readings and utility status records",
      "Patrol and alarm response logs",
      "A handback report when the property is re-occupied",
    ],
    services: [
      { label: "Vacant Property Management", href: "/services/vacant-property-management" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Security Systems", href: "/services/security-systems" },
    ],
    faqs: [
      {
        question: "How often will an empty property be inspected?",
        answer:
          "Inspection frequency is agreed to satisfy your insurer's requirements — typically weekly or fortnightly, with photographic evidence recorded at every visit.",
      },
      {
        question: "Can you prepare a vacant property for handback?",
        answer:
          "Yes. We provide a condition report and can coordinate minor reactive works so the property is ready for re-occupation or sale.",
      },
    ],
    image: media.vacantProperty,
  },
  {
    slug: "data-centres",
    title: "Data Centres",
    shortTitle: "Data Centres",
    heroTitle: "Permit-controlled attendance on critical estates",
    overviewHeading: "Estates where every visit is a permit",
    description:
      "Technical estates supported under permit, with controlled access and documented attendance.",
    overview:
      "Data centres and other technical estates require controlled access, permit-based attendance and documentation for every visit. Allied Force Group supports these environments with security and facilities services delivered under your access control and permit-to-work procedures.",
    whatMatters: [
      "Permit-to-work and controlled access procedures",
      "Zero tolerance for unplanned downtime",
      "Documented attendance for every contractor visit",
      "Security-cleared, vetted personnel",
    ],
    howItFitsTogether: [
      {
        title: "Security systems",
        text: "Access control, CCTV and alarm monitoring integrated with your existing site systems.",
      },
      {
        title: "Security personnel",
        text: "Vetted officers working to your permit-to-work and escort procedures.",
      },
      {
        title: "Hard FM",
        text: "Planned maintenance scheduled around change windows to avoid disruption to live systems.",
      },
      {
        title: "Water compliance",
        text: "Monitoring for cooling and water systems where applicable to the site.",
      },
    ],
    approach:
      "We mobilise against your site rules, permit requirements and access protocols before any attendance. Officers and technicians are briefed on escalation paths, escort procedures and documentation standards before going live.",
    highlights: [
      "Permit-to-work compliant attendance",
      "Vetted, security-cleared personnel",
      "Documented access for every visit",
      "Change-window-aligned maintenance",
    ],
    evidenceYouReceive: [
      "Attendance and permit records for every visit",
      "Access control and CCTV incident logs",
      "Escalation records with response times",
      "Maintenance records aligned to change windows",
    ],
    services: [
      { label: "Security Systems", href: "/services/security-systems" },
      { label: "Security Personnel", href: "/services/security" },
      { label: "Hard FM", href: "/services/hard-fm" },
    ],
    faqs: [
      {
        question: "Can your teams work within our permit-to-work system?",
        answer:
          "Yes. Officers and technicians are briefed on your permit-to-work and escort procedures before attending site, and every visit is documented.",
      },
      {
        question: "Are your personnel vetted for technical/critical sites?",
        answer:
          "Yes. Personnel deployed to data centres and other critical estates are vetted to the level your site requires.",
      },
    ],
    image: media.dataCentres,
  },
  {
    slug: "rail",
    title: "Rail",
    shortTitle: "Rail",
    heroTitle: "Station, depot and lineside — inside the possession window",
    overviewHeading: "Working to the timetable, not around it",
    description:
      "Stations, depots and lineside buildings supported around operating hours and access rules.",
    overview:
      "Stations, depots and lineside buildings operate around strict timetables, safety-critical access rules and public interfaces. Allied Force Group supports rail environments with security and soft services planned around operating hours and track-side access protocols.",
    whatMatters: [
      "Safety-critical access rules and track-side protocols",
      "High footfall public areas at stations",
      "Timetable-aligned cleaning and maintenance windows",
      "Coordinated reporting with site operators",
    ],
    howItFitsTogether: [
      {
        title: "Security personnel",
        text: "Station and depot security, patrols and access control aligned to operating hours.",
      },
      {
        title: "Soft services",
        text: "Cleaning for public concourses and operational areas scheduled around timetables.",
      },
      {
        title: "Hard FM",
        text: "Planned maintenance for lineside buildings carried out within possession and access windows.",
      },
      {
        title: "Integrated FM",
        text: "One contract coordinating security, cleaning and maintenance with your site operators.",
      },
    ],
    approach:
      "Deployment is planned with site operators around movement patterns, restricted zones and reporting requirements. We keep procedures practical and auditable, working within possession windows and safety-critical access rules.",
    highlights: [
      "Track-side and safety-critical briefing",
      "Cleaning for public and operational areas",
      "Structured incident logging",
      "Coordination with site operators",
    ],
    evidenceYouReceive: [
      "Patrol and access logs aligned to operating hours",
      "Cleaning sign-off by concourse and operational zone",
      "Incident reports shared with site operators",
      "Maintenance records within possession windows",
    ],
    services: [
      { label: "Security Personnel", href: "/services/security" },
      { label: "Hard FM", href: "/services/hard-fm" },
      { label: "Soft Services", href: "/services/cleaning" },
    ],
    faqs: [
      {
        question: "Can you work within rail possession and access windows?",
        answer:
          "Yes. Maintenance and cleaning are scheduled within agreed possession and access windows, coordinated with your site operators.",
      },
      {
        question: "Are your staff briefed on track-side safety rules?",
        answer:
          "Yes. Personnel working in or near operational rail environments are briefed on safety-critical access rules before deployment.",
      },
    ],
    image: media.rail,
  },
];

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}
