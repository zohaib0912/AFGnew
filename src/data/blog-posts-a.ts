import { media } from "@/data/media";
import type { BlogPost } from "./blog";

export const postsA: Omit<BlogPost, "readingMinutes">[] = [
  {
    id: "1",
    title: "Mobilising a multi-site facilities contract",
    slug: "mobilising-a-multi-site-contract",
    excerpt:
      "How to mobilise a multi-site facilities management contract: confirm people first, get the asset and compliance picture straight, then cut over.",
    category: "Operations",
    publishedAt: "2026-07-12",
    image: media.facilities,
    imageAlt: "Facilities team reviewing mobilisation plans on site",
    seoTitle: "FM contract mobilisation guide",
    body: [
      {
        type: "p",
        text: "Mobilising a facilities management contract across several sites fails for the same reasons every time: people are not ready, asset data is incomplete, and access is unclear on day one. Buyers looking for multi-site FM mobilisation need a sequence that protects service continuity, not a launch date and hope.",
      },
      {
        type: "h2",
        text: "Confirm people before you confirm the go-live date",
      },
      {
        type: "p",
        text: "Screening and inductions should be finished before the first shift. If TUPE applies, consultation timelines sit on the critical path. Estates teams that skip this step usually invent temporary cover that never becomes temporary.",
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
        text: "A multi-site PPM plan is only as good as the asset register behind it. Schedule verification surveys early, map statutory tasks to agreed frequencies, and transfer open defects with dates. Setting up the asset-register software belongs in mobilisation, not week three.",
      },
      {
        type: "h2",
        text: "Cut over with a parallel-running window",
      },
      {
        type: "p",
        text: "Agree a short parallel-running period where the outgoing and incoming providers overlap on critical tasks. Confirm keys, fobs, permits and the report format before the outgoing team leaves. That is how you avoid the service gap that drives most mobilisation complaints.",
      },
      {
        type: "p",
        text: "If you are preparing a tender or change of provider, walk this sequence with your preferred FM partner before you lock a start date. Allied Force Group is a full facilities management company based in London, with six service lines.",
      },
    ],
  },
  {
    id: "2",
    title: "Statutory compliance: who owns what on a UK estate",
    slug: "statutory-compliance-who-owns-what",
    excerpt:
      "Who holds statutory compliance duties: landlord, tenant, managing agent or service provider. From Allied Force Group, a full facilities management company.",
    category: "Compliance",
    publishedAt: "2026-07-08",
    image: media.hardFm,
    imageAlt: "Engineer completing statutory maintenance checks",
    seoTitle: "Statutory compliance: who owns what",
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
        text: "Certificates filed weeks later are hard to defend. Capture completion against the asset or area when the work happens, then keep the records in one place. That is the difference between a compliance story and a compliance file that stands up to scrutiny.",
      },
      {
        type: "p",
        text: "Allied Force Group offers Hard FM as one of its six facilities management services.",
      },
    ],
  },
  {
    id: "3",
    title: "Water compliance records that stand up to audit",
    slug: "water-compliance-records-that-stand-up",
    excerpt:
      "The water compliance records a building should keep under ACOP L8 and HSG274: standing documents, routine entries, and where estates teams get caught out.",
    category: "Compliance",
    publishedAt: "2026-07-03",
    image: media.waterCompliance,
    imageAlt: "Plant room water systems and compliance monitoring",
    seoTitle: "Water compliance records: what to keep",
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
        text: "If you need water compliance support as part of a wider FM contract, Allied Force Group offers Water compliance as one of its six facilities management services.",
      },
    ],
  },
  {
    id: "4",
    title: "Writing a cleaning specification that survives an audit",
    slug: "writing-a-cleaning-specification-that-survives-audit",
    excerpt:
      "How to write a commercial cleaning specification: set out the site by use and traffic, describe each outcome and how it's checked, and fix the practical limits.",
    category: "Soft services",
    publishedAt: "2026-06-28",
    image: media.cleaning,
    imageAlt: "Commercial cleaning operative working in an office corridor",
    seoTitle: "How to write a cleaning specification",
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
        text: "Access hours, storage, waste streams and cover for holidays belong in the specification. Those details decide whether the quoted hours are real. A clear cleaning specification also makes monthly reviews shorter and less contentious.",
      },
      {
        type: "p",
        text: "Allied Force Group offers Soft services, including cleaning, as one of its six facilities management services.",
      },
    ],
  },
];
