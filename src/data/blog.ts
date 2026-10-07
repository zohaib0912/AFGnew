import { media } from "@/data/media";

export type BlogPostBodyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  image?: string;
  imageAlt?: string;
  seoTitle?: string;
  body: BlogPostBodyBlock[];
};

export type BlogPostCard = Omit<BlogPost, "body">;

function readingMinutesFromBody(body: BlogPostBodyBlock[]): number {
  const words = body.reduce((total, block) => {
    if (block.type === "ul") {
      return total + block.items.join(" ").split(/\s+/).length;
    }
    return total + block.text.split(/\s+/).length;
  }, 0);
  return Math.max(4, Math.round(words / 200));
}

const rawPosts: Omit<BlogPost, "readingMinutes">[] = [
  {
    id: "1",
    title: "Mobilising a multi-site facilities contract",
    slug: "mobilising-a-multi-site-contract",
    excerpt:
      "A disciplined mobilisation is mostly sequencing. This is the order of work that keeps coverage continuous across every site.",
    category: "Operations",
    publishedAt: "2026-07-12",
    image: media.facilities,
    imageAlt: "Facilities team reviewing mobilisation plans on site",
    seoTitle: "Multi-Site Facilities Contract Mobilisation Guide UK",
    body: [
      {
        type: "p",
        text: "Mobilising a facilities management contract across several UK sites fails for the same reasons every time: people are not ready, asset data is incomplete, and access is unclear on day one. Buyers looking for multi-site FM mobilisation need a sequence that protects service continuity, not a launch date and hope.",
      },
      {
        type: "h2",
        text: "Confirm people before you confirm the go-live date",
      },
      {
        type: "p",
        text: "Screening, inductions and a named single point of contact should be finished before the first shift. If TUPE applies, consultation timelines sit on the critical path. Estates teams that skip this step usually invent temporary cover that never becomes temporary.",
      },
      {
        type: "ul",
        items: [
          "Licence and screening files checked against the roles on each site",
          "Site inductions booked for every person due to attend",
          "Escalation routes and out-of-hours contacts written down",
          "One accountable mobilisation lead for the whole estate",
        ],
      },
      {
        type: "h2",
        text: "Get the asset and compliance picture straight",
      },
      {
        type: "p",
        text: "A multi-site PPM plan is only as good as the asset register behind it. Schedule verification surveys early, map statutory tasks to agreed frequencies, and transfer open defects with dates. CAFM configuration belongs in mobilisation, not week three.",
      },
      {
        type: "h2",
        text: "Cut over with a parallel-running window",
      },
      {
        type: "p",
        text: "Agree a short parallel-running period where the outgoing and incoming providers overlap on critical tasks. Confirm keys, fobs, permits and the reporting pack format before the outgoing team leaves. That is how you avoid the service gap that drives most mobilisation complaints.",
      },
      {
        type: "p",
        text: "If you are preparing a tender or change of provider, walk this sequence with your preferred FM partner before you lock a start date. Allied Force Group mobilises against a written plan so every site knows who is attending, what is in scope and how evidence is captured from day one.",
      },
    ],
  },
  {
    id: "2",
    title: "Statutory compliance: who owns what on a UK estate",
    slug: "statutory-compliance-who-owns-what",
    excerpt:
      "Most compliance gaps are not missed tasks. They are tasks nobody was clearly assigned.",
    category: "Compliance",
    publishedAt: "2026-07-08",
    image: media.hardFm,
    imageAlt: "Engineer completing statutory maintenance checks",
    seoTitle: "UK Building Statutory Compliance Responsibilities for Estates",
    body: [
      {
        type: "p",
        text: "Statutory compliance on commercial buildings collapses when ownership is vague. Fire, water, electrical and lifting equipment duties sit across landlord, tenant and contractor — and estates buyers often discover the gap only after an audit or incident.",
      },
      {
        type: "h2",
        text: "Separate legal duty from delivery duty",
      },
      {
        type: "p",
        text: "The organisation with the legal duty must still appoint competent people to deliver the work. Your FM contract should name who books the test, who holds the certificate, and who closes remedial actions. Without that split, “someone else is doing it” becomes the default answer.",
      },
      {
        type: "h2",
        text: "Build a living compliance calendar",
      },
      {
        type: "ul",
        items: [
          "Frequent tasks: fire alarm tests, emergency lighting checks, outlet flushing",
          "Periodic tasks: duration tests, LEV, pressure systems, sprinklers where fitted",
          "Annual and longer cycles: fixed wiring, gas plant, Legionella risk review",
          "Clear owners for each line, not a shared inbox",
        ],
      },
      {
        type: "h2",
        text: "Evidence at the point of work",
      },
      {
        type: "p",
        text: "Certificates filed weeks later are hard to defend. Capture completion against the asset or area when the work happens, then report through one pack. That is the difference between a compliance story and a compliance file that stands up to scrutiny.",
      },
      {
        type: "p",
        text: "Allied Force Group aligns PPM and statutory activity to a written scheme for each site so ownership, frequency and evidence are agreed before mobilisation — not reinvented after the first audit finding.",
      },
    ],
  },
  {
    id: "3",
    title: "Water compliance records that stand up to audit",
    slug: "water-compliance-records-that-stand-up",
    excerpt:
      "ACOP L8 and HSG274 judge the written record as much as the work. Here is what a defensible water safety file usually holds.",
    category: "Compliance",
    publishedAt: "2026-07-03",
    image: media.waterCompliance,
    imageAlt: "Plant room water systems and compliance monitoring",
    seoTitle: "Legionella Water Compliance Records UK ACOP L8 Guide",
    body: [
      {
        type: "p",
        text: "Water compliance under ACOP L8 and HSG274 is evidence-led. Temperature checks, flushing and sampling only protect your estate if they are recorded against a current risk assessment and written scheme of control.",
      },
      {
        type: "h2",
        text: "Standing documents every site needs",
      },
      {
        type: "ul",
        items: [
          "Current Legionella risk assessment with date and author",
          "Written scheme of control and up-to-date schematics",
          "Named responsible person and deputy",
          "Asset list covering tanks, calorifiers, TMVs, outlets and dead legs",
        ],
      },
      {
        type: "h2",
        text: "Routine entries that prove control",
      },
      {
        type: "p",
        text: "Monthly sentinel temperatures, little-used outlet flushing, tank inspections, TMV servicing and laboratory sampling results should sit in one file. Out-of-range readings need the action taken, by whom, and when the issue closed.",
      },
      {
        type: "h2",
        text: "Where estates teams get caught out",
      },
      {
        type: "p",
        text: "Schematics that no longer match the system, risk assessments past review date, and remedial works deferred without a reason are the usual audit findings. Fix ownership and cadence first; technology only helps once the process is clear.",
      },
      {
        type: "p",
        text: "If you need water compliance support as part of a wider FM contract, Allied Force Group agrees frequencies and specialist delivery in writing after a site review, then captures evidence where the work is done.",
      },
    ],
  },
  {
    id: "4",
    title: "Writing a cleaning specification that survives an audit",
    slug: "writing-a-cleaning-specification-that-survives-audit",
    excerpt:
      "Specifications written as room lists invite argument. Specs written as tasks, frequencies and outcomes do not.",
    category: "Soft services",
    publishedAt: "2026-06-28",
    image: media.cleaning,
    imageAlt: "Commercial cleaning operative working in an office corridor",
    seoTitle: "How to Write a Commercial Cleaning Specification UK",
    body: [
      {
        type: "p",
        text: "A commercial cleaning specification is one of the most disputed documents in facilities management. If it only lists rooms, neither side can prove whether the work was delivered. Estates buyers who want audit-ready cleaning contracts start with zones, tasks and outcomes.",
      },
      {
        type: "h2",
        text: "Structure the site by use and traffic",
      },
      {
        type: "p",
        text: "Zone reception, washrooms, kitchens, clinical-adjacent areas and low-traffic storage separately. Attach a task list and frequency to each zone. Separate daily, periodic and reactive work, and state who supplies consumables.",
      },
      {
        type: "h2",
        text: "Describe the outcome, then the inspection method",
      },
      {
        type: "ul",
        items: [
          "Define the standard you expect to see after each visit",
          "Agree how often inspections happen and who signs them off",
          "Set the remedy when an inspection fails",
          "Record exclusions so they cannot be assumed later",
        ],
      },
      {
        type: "h2",
        text: "Lock the practical constraints",
      },
      {
        type: "p",
        text: "Access hours, storage, waste streams and cover for holidays belong in the specification. Those details decide whether the quoted hours are real. A clear cleaning SLAs document also makes monthly reviews shorter and less contentious.",
      },
      {
        type: "p",
        text: "Allied Force Group writes cleaning into a measurable service plan so delivery and evidence can be checked against the same document — whether the site is commercial, healthcare or education.",
      },
    ],
  },
  {
    id: "5",
    title: "Vacant property security without theatre",
    slug: "vacant-property-security-without-theatre",
    excerpt:
      "Empty buildings need proportionate protection: inspections, alarms and response that insurers recognise — not expensive showpieces.",
    category: "Security",
    publishedAt: "2026-06-22",
    image: media.vacantProperty,
    imageAlt: "Vacant commercial building exterior requiring security cover",
    seoTitle: "Vacant Property Security Management UK Guide",
    body: [
      {
        type: "p",
        text: "Vacant property management is often oversold as round-the-clock guarding and undersold as basic insurance compliance. The right mix of inspections, alarm response, keyholding and utilities control protects the asset without paying for theatre.",
      },
      {
        type: "h2",
        text: "Start with insurer and risk requirements",
      },
      {
        type: "p",
        text: "Many policies set minimum inspection frequencies, alarm standards and heating or drainage expectations. Confirm those before you design the security package. A weekly walk that is evidenced properly beats an expensive static post that is never reviewed.",
      },
      {
        type: "h2",
        text: "Build a proportionate control stack",
      },
      {
        type: "ul",
        items: [
          "Scheduled internal and external inspections with dated photos",
          "Monitored alarms with a named keyholding response",
          "Access control for contractors and viewing agents",
          "Utilities, water and perimeter checks that prevent secondary damage",
        ],
      },
      {
        type: "h2",
        text: "Report so the estate team can act",
      },
      {
        type: "p",
        text: "Findings without owners do not protect value. Each inspection should raise defects, squat or damage risks, and close previous items. That reporting rhythm is what landlords and asset managers actually need from vacant property security.",
      },
      {
        type: "p",
        text: "Allied Force Group designs vacant property cover against insurer expectations and site risk, then evidences attendance so the file is ready when underwriters or stakeholders ask.",
      },
    ],
  },
  {
    id: "6",
    title: "Facilities technology that earns its place",
    slug: "facilities-technology-that-earns-its-place",
    excerpt:
      "A system is worth having when it captures evidence where the work happens, not afterwards in a spreadsheet.",
    category: "Technology",
    publishedAt: "2026-06-16",
    image: media.technology,
    imageAlt: "Facilities operative capturing site evidence on a tablet",
    seoTitle: "Facilities Management Technology and CAFM Evidence UK",
    body: [
      {
        type: "p",
        text: "Facilities technology projects fail when software is bought for dashboards instead of site behaviour. Useful FM tech reduces chasing, timestamps work against assets, and gives estates leaders one reporting line across cleaning, security and maintenance.",
      },
      {
        type: "h2",
        text: "Evidence at the point of work",
      },
      {
        type: "p",
        text: "If operatives still complete paper sheets that someone retypes later, you do not have a system — you have delay. Mobile capture, photo evidence and closed-loop reactive tickets are the features that change outcomes.",
      },
      {
        type: "h2",
        text: "One contract, one reporting pack",
      },
      {
        type: "ul",
        items: [
          "Planned tasks and reactive works in the same view",
          "Compliance certificates linked to the asset, not a shared drive",
          "Exception reporting that names owners and due dates",
          "Client access that matches how you already run monthly reviews",
        ],
      },
      {
        type: "h2",
        text: "People and process still come first",
      },
      {
        type: "p",
        text: "Technology amplifies a clear scope. Without written frequencies, escalation routes and trained users, CAFM becomes shelfware. Specify the operating model, then choose tools that fit how your sites actually run.",
      },
      {
        type: "p",
        text: "Allied Force Group runs security-led facilities services with evidence captured at the point of work and reported live — so technology supports accountability instead of decorating it.",
      },
    ],
  },
  {
    id: "7",
    title: "Personnel screening in practice, not just on paper",
    slug: "personnel-screening-in-practice",
    excerpt:
      "Licences and certificates are the start. Site-ready screening means identity, right to work and role-fit before the first shift.",
    category: "Governance",
    publishedAt: "2026-06-10",
    image: media.team,
    imageAlt: "Security and facilities team briefing before deployment",
    seoTitle: "Security and FM Personnel Screening Best Practice UK",
    body: [
      {
        type: "p",
        text: "Personnel screening is a procurement favourite that is poorly checked in practice. Estates teams ask for SIA licences or DBS checks, then discover gaps only when a site refuses access or an incident investigation begins.",
      },
      {
        type: "h2",
        text: "Match screening to the role and the site",
      },
      {
        type: "p",
        text: "A gatehouse officer, a cleaner in a clinical-adjacent area and a mobile engineer do not share the same risk profile. Define the baseline for each role: identity, right to work, licence where required, and any sector-specific clearances.",
      },
      {
        type: "h2",
        text: "Keep the file live after mobilisation",
      },
      {
        type: "ul",
        items: [
          "Track licence expiry dates before they become a site problem",
          "Re-screen when people move between contracts or higher-risk sites",
          "Induct every individual against local procedures, not generic slides",
          "Record who authorised deployment when evidence was incomplete",
        ],
      },
      {
        type: "h2",
        text: "Make screening part of the contract review",
      },
      {
        type: "p",
        text: "Ask for sample files, not assurances. A provider that can show current screening evidence for named posts is easier to trust than one that only describes a policy. That discipline sits at the core of security-led facilities management.",
      },
      {
        type: "p",
        text: "Allied Force Group treats screening and induction as mobilisation gates — people are not placed on site until the required file is complete and the local briefing is done.",
      },
    ],
  },
  {
    id: "8",
    title: "Energy and sustainability reporting for estates teams",
    slug: "energy-and-sustainability-reporting-for-estates",
    excerpt:
      "Useful sustainability reporting starts with meters, maintenance and behaviour — not a glossy annual PDF.",
    category: "Sustainability",
    publishedAt: "2026-06-04",
    image: media.sustainability,
    imageAlt: "Commercial building energy and sustainability systems",
    seoTitle: "Estate Energy and Sustainability Reporting UK FM Guide",
    body: [
      {
        type: "p",
        text: "Sustainability reporting for facilities managers fails when it sits apart from day-to-day operations. Energy, waste and water data only become useful when they link to plant condition, occupancy patterns and the people who can change them.",
      },
      {
        type: "h2",
        text: "Measure what you can influence",
      },
      {
        type: "p",
        text: "Start with half-hourly energy where available, waste streams you already control, and water use tied to known assets. Avoid vanity metrics that nobody owns. Estates boards respond better to a short list of controllable actions than to abstract intensity scores.",
      },
      {
        type: "h2",
        text: "Connect maintenance to performance",
      },
      {
        type: "ul",
        items: [
          "Link BMS alarms and PPM completion to energy outliers",
          "Track waste segregation quality at the point of presentation",
          "Review little-used water outlets as both compliance and waste issues",
          "Report exceptions monthly with a named owner and due date",
        ],
      },
      {
        type: "h2",
        text: "Keep the narrative honest",
      },
      {
        type: "p",
        text: "Weather, occupancy and change projects move the numbers. Call those out. Credibility matters more than a perfect downward line, especially when you are asking for investment in plant or controls.",
      },
      {
        type: "p",
        text: "Allied Force Group supports estates that want sustainability actions embedded in the same service plan as cleaning, security and hard FM — so reporting reflects work that actually happens on site.",
      },
    ],
  },
  {
    id: "9",
    title: "Reception that protects the building and welcomes people",
    slug: "reception-that-protects-and-welcomes",
    excerpt:
      "Front of house is security and hospitality at once. The visitor process should feel seamless and still leave an audit trail.",
    category: "Soft services",
    publishedAt: "2026-05-29",
    image: media.reception,
    imageAlt: "Corporate reception desk with visitor management",
    seoTitle: "Corporate Reception and Concierge Security Best Practice",
    body: [
      {
        type: "p",
        text: "Corporate reception and concierge services sit at the intersection of brand and risk. A desk that only “welcomes” without controlling access creates exposure; a desk that only “guards” damages the visitor experience. The best specifications demand both.",
      },
      {
        type: "h2",
        text: "Write the visitor journey down",
      },
      {
        type: "p",
        text: "Pre-registration, ID checks, escort rules, contractor passes and end-of-day reconciliation should be documented with the client. Officers and hosts then follow one process instead of inventing exceptions for VIPs.",
      },
      {
        type: "h2",
        text: "Integrate soft services behind the desk",
      },
      {
        type: "ul",
        items: [
          "Align cleaning and engineering around peak arrival windows",
          "Keep access control and CCTV ownership clear when something fails",
          "Train hosts on escalation without alarming visitors",
          "Review visitor data retention with your privacy team",
        ],
      },
      {
        type: "h2",
        text: "Measure the experience and the control",
      },
      {
        type: "p",
        text: "Track wait times, incomplete sign-outs and security exceptions in the same monthly pack. That dual view stops reception being treated as either pure hospitality or pure guarding.",
      },
      {
        type: "p",
        text: "Allied Force Group delivers front-of-house cover as part of security-led integrated FM, so access control, presentation and visitor management sit under one accountable contract.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = rawPosts.map((post) => ({
  ...post,
  readingMinutes: readingMinutesFromBody(post.body),
}));

export function formatPostDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function getBlogPosts(): BlogPostCard[] {
  return [...blogPosts]
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .map(({ body: _body, ...card }) => card);
}

export function getRecentBlogPosts(limit = 3): BlogPostCard[] {
  return getBlogPosts().slice(0, limit);
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getBlogPostSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getBlogCategories(): string[] {
  return [...new Set(blogPosts.map((post) => post.category))];
}
