export type ResourceSection = {
  title: string;
  items: string[];
};

export type ResourceGuide = {
  slug: string;
  number: string;
  type: "Checklist" | "Guide" | "Template";
  title: string;
  summary: string;
  intro: string;
  sections: ResourceSection[];
  footnote: string;
};

export const resourcesIndex = {
  hero: {
    eyebrow: "Resources",
    title: "Facilities guides and checklists",
    description:
      "Practical guides and checklists for people who run buildings, published so you can use them. No sign-up, no gated download — read them here or print the page.",
  },
} as const;

export const resourceGuides: ResourceGuide[] = [
  {
    slug: "mobilisation-checklist",
    number: "01",
    type: "Checklist",
    title: "Contract mobilisation checklist",
    summary:
      "A contract mobilisation checklist for facilities management: the people, data, assets, access and systems to sort before one provider hands over to the next.",
    intro:
      "Mobilisation goes wrong in the same places every time: people, data and access. This checklist sets out what should be complete before the first day of service, in the order each item is needed.",
    sections: [
      {
        title: "People",
        items: [
          "Staff transfer consultation opened and timetable agreed",
          "Screening files reviewed and gaps listed with owners",
          "Site inductions booked for every person due to attend",
          "Who to contact for each service confirmed in writing",
          "Escalation route and out-of-hours arrangements agreed",
        ],
      },
      {
        title: "Data and assets",
        items: [
          "Asset verification survey scheduled",
          "Plant tagged, photographed and loaded into the asset register with a frequency",
          "PPM and statutory tasks mapped to SFG20-aligned schedules where they apply",
          "Existing open works and defects transferred with dates",
          "Historic records requested from the outgoing provider",
        ],
      },
      {
        title: "Access and systems",
        items: [
          "Permit-to-work, RAMS, escort and induction requirements documented",
          "Keys, fobs and access credentials issued and logged",
          "Helpdesk system configured with site, priority and contact data",
          "Report format agreed with the client",
          "Parallel running period and cut-over date confirmed",
        ],
      },
    ],
    footnote:
      "This checklist is published as practical guidance. It is not a contractual document, and the arrangements for your own site are confirmed following a site review.",
  },
  {
    slug: "site-audit-checklist",
    number: "02",
    type: "Checklist",
    title: "Site audit checklist",
    summary:
      "A site audit checklist for facilities management: what to check on building fabric and plant, cleaning and site services, and access before a scope is written.",
    intro:
      "A scope written from a floor plan tends to miss the things that cost money. This is a walk to do before pricing any estate.",
    sections: [
      {
        title: "Building fabric and plant",
        items: [
          "Roof, gutters and external fabric condition",
          "Plant rooms: access, labelling and isolation points",
          "HVAC, boilers and pumps with age, service history and existing PPM schedule",
          "Electrical distribution and last fixed wire test date, with O&M manuals located",
          "Lifts, shutters and any specialist equipment on site",
        ],
      },
      {
        title: "Cleaning and site services",
        items: [
          "Floor areas and surface types by zone",
          "Washroom count, consumable types and replenishment pattern",
          "Waste streams, bin store location and collection frequency",
          "Grounds, car parks and external cleaning requirements",
          "Periodic tasks currently in scope and their frequency",
        ],
      },
      {
        title: "Security and access",
        items: [
          "Entry points, reception cover and visitor process",
          "CCTV, access control and alarm coverage with age",
          "Lone-working areas and staff-safety arrangements",
          "Keyholding and alarm response arrangements in place",
          "Hours of occupation and quiet windows for works",
        ],
      },
    ],
    footnote:
      "This checklist is published as practical guidance. It is not a contractual document, and the arrangements for your own site are confirmed following a site review.",
  },
  {
    slug: "water-compliance-record-sheet",
    number: "03",
    type: "Guide",
    title: "Water compliance record sheet",
    summary:
      "A water compliance record sheet: the standing documents, routine entries and exceptions a water safety file is expected to hold, and when each entry is made.",
    intro:
      "Water compliance is judged on the written record as much as the work, and ACOP L8 and HSG274 set the expectation for what that record holds. These are the entries a file is normally expected to carry.",
    sections: [
      {
        title: "Standing documents",
        items: [
          "Current Legionella risk assessment with date and author, written to ACOP L8 and HSG274 guidance",
          "Written scheme of control and schematic drawings",
          "Named responsible person and deputy",
          "Asset list: tanks, calorifiers, TMVs, outlets and dead legs",
        ],
      },
      {
        title: "Routine entries",
        items: [
          "Monthly hot and cold temperature checks at sentinel outlets",
          "Flushing records for little-used outlets",
          "Tank inspections and cleaning or chlorination records",
          "TMV servicing and failsafe checks",
          "Sampling results with laboratory reports attached",
        ],
      },
      {
        title: "Exceptions",
        items: [
          "Out-of-range readings with the action taken and by whom",
          "Remedial works raised, completed or deferred with reasons",
          "Changes to the system recorded on the schematic",
          "Date the risk assessment is next due for review",
        ],
      },
    ],
    footnote:
      "Scope, frequencies and who carries out specialist water work are confirmed following a site review.",
  },
  {
    slug: "security-handover-sheet",
    number: "04",
    type: "Template",
    title: "Security shift handover sheet",
    summary:
      "What one shift should pass to the next so nothing is carried only in someone's head.",
    intro:
      "What one shift knows about an occupied site needs to be written down for the next. This is the minimum handover record.",
    sections: [
      {
        title: "Site state",
        items: [
          "Doors, gates and barriers not in their normal state",
          "Systems out of service: CCTV, access control, alarms",
          "Contractors on site, their areas and expected finish time",
          "Areas restricted or under works during the shift",
        ],
      },
      {
        title: "Events",
        items: [
          "Incidents with time, location, action taken and reference",
          "Alarm activations and the outcome of each",
          "Visitors or vehicles refused entry and why",
          "Patrols completed, missed or shortened with reasons",
        ],
      },
      {
        title: "Carry forward",
        items: [
          "Open items for the next shift with an owner",
          "Keys and equipment signed across by name",
          "Client instructions received during the shift",
          "Anything reported to the client and awaiting a response",
        ],
      },
    ],
    footnote:
      "This checklist is published as practical guidance. It is not a contractual document, and the arrangements for your own site are confirmed following a site review.",
  },
  {
    slug: "cleaning-specification-guide",
    number: "05",
    type: "Guide",
    title: "Cleaning specification checklist",
    summary:
      "A cleaning specification checklist: the structure, standards and practical points to set out so you and your cleaning provider can tell the work was done.",
    intro:
      "A specification written as a list of rooms invites argument. A specification written as tasks, frequencies and outcomes does not.",
    sections: [
      {
        title: "Structure",
        items: [
          "Zone the site by use and traffic, not by floor",
          "Set a task list per zone with a stated frequency",
          "Separate daily, periodic and reactive work clearly, with RAMS for higher-risk periodic tasks",
          "State who supplies consumables and to what standard",
        ],
      },
      {
        title: "Standards",
        items: [
          "Describe the outcome expected, not just the activity",
          "Agree how the standard is inspected and how often",
          "Set what happens when an inspection fails",
          "Record any areas excluded and why",
        ],
      },
      {
        title: "Practicalities",
        items: [
          "Hours of access and any restricted periods",
          "Storage, water and power available on site",
          "Waste streams, duty of care documentation and where waste is presented",
          "Cover arrangements for holidays and absence",
        ],
      },
    ],
    footnote:
      "This checklist is published as practical guidance. It is not a contractual document, and the arrangements for your own site are confirmed following a site review.",
  },
  {
    slug: "statutory-compliance-calendar",
    number: "06",
    type: "Guide",
    title: "Statutory compliance calendar",
    summary:
      "A statutory compliance calendar for an occupied building: the frequent, periodic and annual compliance activities to plan for across the year.",
    intro:
      "This is an outline calendar for planning purposes; PPM task content is normally built from SFG20-aligned schedules and recorded in an asset register alongside the statutory logbooks. The obligations that apply to a specific building depend on its use, plant and occupancy, and are confirmed following a site review.",
    sections: [
      {
        title: "Frequent",
        items: [
          "Fire alarm call point testing and emergency lighting checks",
          "Sentinel temperature monitoring and outlet flushing under the written scheme of control",
          "Fire door and escape route inspections",
          "Plant room and housekeeping walks",
        ],
      },
      {
        title: "Periodic",
        items: [
          "Emergency lighting duration tests",
          "Sprinkler, suppression and dry riser checks where fitted",
          "Lifting equipment and pressure system examinations",
          "Local exhaust ventilation testing where applicable",
        ],
      },
      {
        title: "Annual and longer",
        items: [
          "Fixed wiring inspection on its stated cycle",
          "Gas and heating plant servicing",
          "Legionella risk assessment review",
          "Fire risk assessment review and action tracking",
        ],
      },
    ],
    footnote:
      "Applicable obligations, frequencies and delivery arrangements are confirmed following a site review.",
  },
];

export function getResourceBySlug(slug: string) {
  return resourceGuides.find((guide) => guide.slug === slug);
}

export function getResourceSlugs() {
  return resourceGuides.map((guide) => guide.slug);
}

export function getRelatedResources(slug: string) {
  return resourceGuides.filter((guide) => guide.slug !== slug);
}
