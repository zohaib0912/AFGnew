import { media } from "@/data/media";
import type { BlogPost } from "./blog";

export const postsB: Omit<BlogPost, "readingMinutes">[] = [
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
        text: "Allied Force Group offers Vacant property management as one of its six facilities management services.",
      },
    ],
  },
  {
    id: "6",
    title: "Facilities technology that earns its place",
    slug: "facilities-technology-that-earns-its-place",
    excerpt:
      "What to look for in facilities management technology: records captured where the work happens, planned and reactive jobs in one view, clear owners.",
    category: "Technology",
    publishedAt: "2026-06-16",
    image: media.technology,
    imageAlt: "Facilities operative capturing site evidence on a tablet",
    seoTitle: "FM technology: what's worth having",
    body: [
      {
        type: "p",
        text: "Facilities technology projects fail when software is bought for dashboards instead of site behaviour. Useful FM tech reduces chasing, timestamps work against assets, and gives estates leaders one place to see site records.",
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
        text: "Planned and reactive work in one record",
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
        text: "Technology amplifies a clear scope. Without written frequencies, escalation routes and trained users, facilities software becomes shelfware. Specify the operating model, then choose tools that fit how your sites actually run.",
      },
      {
        type: "p",
        text: "Allied Force Group offers six facilities management services as one facilities team for your building.",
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
        text: "Ask for sample files, not assurances. A provider that can show current screening evidence for named posts is easier to trust than one that only describes a policy. That discipline applies to every service on a site.",
      },
      {
        type: "p",
        text: "Allied Force Group is a full facilities management company based in London.",
      },
    ],
  },
  {
    id: "8",
    title: "Energy and sustainability reporting for estates teams",
    slug: "energy-and-sustainability-reporting-for-estates",
    excerpt:
      "A practical guide to energy and sustainability reporting for estates teams: measure what you can influence, link maintenance to performance, keep it honest.",
    category: "Sustainability",
    publishedAt: "2026-06-04",
    image: media.sustainability,
    imageAlt: "Commercial building energy and sustainability systems",
    seoTitle: "Energy reporting for estates teams",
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
        text: "Allied Force Group offers Sustainability and energy alongside Hard FM and Soft services, so energy reporting can draw on the same building records.",
      },
    ],
  },
  {
    id: "9",
    title: "Reception that protects the building and welcomes people",
    slug: "reception-that-protects-and-welcomes",
    excerpt:
      "Front of house is security and hospitality at once. Visitors should get through quickly, and every visit should still leave an audit trail.",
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
        text: "Security is available as an add-on through CSTM Services.",
      },
    ],
  },
];
