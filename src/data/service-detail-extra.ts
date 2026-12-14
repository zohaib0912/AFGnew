import { media } from "./media";
import type { ServiceDetailPage } from "./service-detail";

export const extraServiceDetailPages: ServiceDetailPage[] = [
  {
    slug: "vacant-property-management",
    eyebrow: "Vacant property management",
    title: "Vacant property management services",
    description:
      "Vacant property management is the work of looking after a building while nobody is using it. Allied Force Group is a full facilities management company based in London.",
    metaTitle: "Vacant Property Management Services | Allied Force Group",
    metaDescription:
      "Vacant property management services from Allied Force Group, a full facilities management company based in London. To talk it through, call 0333 577 9988.",
    image: media.vacantProperty,
    href: "/services/vacant-property-management",
    overviewHeading: "What is vacant property management?",
    overview: [
      "Vacant property management is a planned routine of visits, checks, records and small jobs for a building that is empty. It covers the gap between one use of a building and the next. That gap might be a few weeks between tenants, or many months during a sale, a refit or a planning decision.",
      "An empty building still carries its owner's duties and its insurance conditions. The plant inside can still fail. With nobody on site, a leak, a broken window or a tripped alarm can go unnoticed for days. A planned routine puts someone in the building on a set schedule and writes down what they find.",
    ],
    whatMattersHeading: "What changes when a building becomes empty",
    whatMatters: [
      "Insurance: commercial property policies can include unoccupancy conditions that start once a building has been empty for a set time. Read your policy, or ask your broker, before the building empties",
      "Business rates: in England, empty property relief means no business rates on an empty property for 3 months from when it becomes empty, with a further 3 months for industrial premises. Your local council decides, so tell them when the building empties",
      "Risks on site: a dripping pipe, a blocked gutter or a broken window can turn into water damage, damp or a way in for intruders",
      "Duty of care: the person in control of a building owes a duty of care to people who come onto it, under the Occupiers' Liability Act 1984 in England and Wales",
    ],
    offeringsHeading: "Water, heating and plant in an empty building",
    offerings: [
      {
        title: "Water",
        text: "Water left standing in pipes and tanks can grow harmful bacteria. HSE guidance says to set up a regular flushing programme for outlets that are used infrequently. A competent person should set the water plan.",
      },
      {
        title: "Heating and plant",
        text: "Some owners drain and shut a building down completely. Others keep low heat on to protect pipes from frost and the fabric from damp.",
      },
      {
        title: "Fire alarms, emergency lighting and lifts",
        text: "These may need to stay in service if people still visit.",
      },
    ],
    evidenceHeading: "What a vacant property management service should do",
    evidence: [
      "Check doors, windows, roofs and boundaries for damage or signs of entry",
      "Read meters and look for leaks, damp and pests",
      "Run water outlets, or check a drained system, as the water plan sets out",
      "Clear post and rubbish, which can show from the street that a building is empty",
      "Log each visit with the date, photos and notes",
      "Arrange small repairs, or report them to the owner first",
    ],
    approachHeading: "What to have ready when you ask for a quote",
    approach:
      "To get a quote, send us the building's details and when it became empty, or will. Add your insurer's unoccupancy conditions if you have them. You don't need a full plan to start, because the visit routine is set from these details. Useful details are the building's address, type and rough size, how long you expect it to stay empty, how the water, heating and power are set now, and who looks after the building today. A visit log is the evidence you can show an insurer, a buyer or a new tenant about how the building was looked after. Call 0333 577 9988 or use our request a quote form.",
    faqs: [
      {
        question: "What does vacant property management include?",
        answer:
          "It covers regular visits to an empty building and checks inside and out. It also covers a dated record of each visit and small repairs to stop damage spreading. Water, heating and fire systems need their own plan while the building is empty.",
      },
      {
        question: "What do insurers expect when a commercial building is empty?",
        answer:
          "Each insurer sets its own conditions, so the answer is in your policy. Unoccupancy conditions can set the visit schedule, whether water is drained down and how the heating is set. Ask your broker if anything is unclear.",
      },
      {
        question: "Who looks after water hygiene in an empty building?",
        answer:
          "The person in control of the building stays responsible for water hygiene while it is empty. HSE guidance says to flush outlets that are used infrequently on a regular weekly programme. A competent person should set the water plan.",
      },
      {
        question: "Do I still pay business rates on an empty building?",
        answer:
          "In England, empty property relief means no business rates for the first 3 months a property is empty. After that, full rates apply in most cases, and industrial premises get a further 3 months. Your local council decides.",
      },
    ],
    ctaTitle: "Talk to us about your empty building",
  },
  {
    slug: "consultancy",
    eyebrow: "Sustainability and energy",
    title: "Sustainability and energy for your building",
    description:
      "Sustainability and energy means running a building so it uses less energy and water and sends less to waste. Allied Force Group is a full facilities management company based in London.",
    metaTitle: "Sustainability and Energy | Allied Force Group",
    metaDescription:
      "Sustainability and energy from Allied Force Group, offered alongside Hard FM and Integrated FM as one facilities team for your building. Call 0333 577 9988.",
    image: media.sustainability,
    href: "/services/consultancy",
    overviewHeading: "What does sustainability mean in facilities management?",
    overview: [
      "Sustainability in facilities management is the day-to-day work of cutting a building's energy use, water use and waste. Much of it sits in how the building is run. That covers how plant is set, when heating and lights come on, how waste is sorted and what gets repaired.",
      "The evidence comes from the building itself. Meter readings, energy bills, the asset register and maintenance records show where the energy goes. A sustainability plan with no meter data behind it has nothing to measure progress against.",
    ],
    whatMattersHeading: "How maintenance affects a building's energy use",
    whatMatters: [
      "Heating and cooling schedules that no longer match the hours the building is used",
      "Dirty filters and coils that make fans and chillers work harder",
      "Failed sensors or controls that someone has bypassed",
      "Dripping taps, leaking pipes and running cisterns",
      "Lights left on in empty floors and plant rooms",
    ],
    offeringsHeading: "Which energy rules apply to commercial buildings?",
    offerings: [
      {
        title: "Energy Performance Certificate (EPC)",
        text: "For owners who sell or rent out premises, or finish a new building. A rating from A to G, valid for 10 years.",
      },
      {
        title: "Minimum energy efficiency standard (MEES)",
        text: "For landlords of privately rented non-domestic property in England and Wales. At least an EPC E rating for every let since 1 April 2023, unless a valid exemption is registered.",
      },
      {
        title: "Energy Savings Opportunity Scheme (ESOS)",
        text: "For large undertakings: 250 or more employees, or turnover over £44 million and a balance sheet over £38 million. An energy assessment every 4 years.",
      },
      {
        title: "Streamlined Energy and Carbon Reporting (SECR)",
        text: "For quoted companies, and large unquoted companies and LLPs. Energy use and greenhouse gas emissions go in the annual report.",
      },
      {
        title: "Air conditioning inspections",
        text: "For air conditioning systems over 12 kW. An inspection on a 5-year cycle.",
      },
    ],
    evidenceHeading: "What to have ready when you ask for a quote",
    evidence: [
      "The building's address, type and rough size",
      "12 months of energy bills or meter readings, if you have them",
      "The current EPC rating and its date",
      "A list of the main plant, such as boilers, chillers and air handling units",
      "Any energy or carbon reporting your company already does",
    ],
    evidenceIntro:
      "To get a quote for energy work on your building, send us its details and any energy data you already hold. Bills or meter readings are enough. You don't need an energy strategy to start, because the data shows where to look first.",
    approachHeading: "How energy work fits with our other services",
    approach:
      "Allied Force Group has six service lines, and energy work is one of them. The others are Integrated FM, Hard FM, Soft services, Water compliance and Vacant property management. Energy work touches several of them: plant settings sit with Hard FM, waste sorting with Soft services and water use with Water compliance. Each energy rule sits with the owner, landlord or company it names, and which ones apply depends on the building and the organisation. Call 0333 577 9988 or use our request a quote form.",
    faqs: [
      {
        question: "What does sustainability and energy cover in facilities management?",
        answer:
          "It covers the work of cutting a building's energy use, water use and waste. It also covers keeping the records that energy rules draw on, such as meter readings, plant lists and the EPC.",
      },
      {
        question: "Does a commercial building need an EPC?",
        answer:
          "A commercial building needs an EPC when it is sold or rented out, or when a new building is finished. Some changes to how a building is split up need one too. Each EPC is valid for 10 years.",
      },
      {
        question: "What EPC rating does a let commercial property need?",
        answer:
          "In England and Wales, a privately rented non-domestic property needs at least an EPC E rating, unless the landlord has registered a valid exemption. The rule has covered every such let since 1 April 2023.",
      },
      {
        question: "Who has to carry out an ESOS assessment?",
        answer:
          "ESOS applies to large undertakings: UK companies with 250 or more employees, or with turnover over £44 million and a balance sheet over £38 million. A qualifying organisation carries out an energy assessment every 4 years.",
      },
    ],
    ctaTitle: "Talk to us about your building's energy",
  },
];
