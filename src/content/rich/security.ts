import { media } from "@/data/media";
import { parseRichPage } from "./parse";

export const securityContent = parseRichPage(
  {
    slug: "security",
    name: "Security add-on",
    image: media.security,
    title: "Security through CSTM Services",
    description:
      "Security is available as an add-on through CSTM Services alongside Allied Force Group's facilities management. Read what to check before you add it.",
  },
  `# Security as an add-on through CSTM Services

Allied Force Group is a full facilities management company based in London. Security is available as an add-on through CSTM Services.

We offer six facilities management services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy. Security is not one of them.

## What should you check before adding security to a facilities contract?

Before you add security to a facilities contract, check who will supply the officers, who will be responsible for them and how security will be priced. Write down the hours, the posts and the duties you need. Then make sure every officer working under contract will hold the right licence from the Security Industry Authority.

A short checklist for buyers:

- Which company will employ and supply the officers?
- Is security priced as a separate line from the facilities services?
- Which hours, posts and duties do you need covered?
- Will each officer hold the right licence for the work?
- Who do you contact about the security side day to day?

## What does UK law say about contract security officers?

In the UK, people who carry out licensable security work under a contract need a licence from the Security Industry Authority. This covers roles such as door supervision, security guarding, keyholding and public space surveillance (CCTV). The licence belongs to the individual, so you can check it yourself before anyone starts.

You can [check that security staff hold a licence](https://www.gov.uk/check-a-private-security-licence) on GOV.UK. The Security Industry Authority also runs a voluntary [Approved Contractor Scheme](https://www.gov.uk/guidance/learn-about-our-approved-contractor-scheme) for companies, and you can look a company up on its register of approved contractors. Ask any security supplier which licences and approvals apply, then check them on the registers.

## How does security fit with your facilities services?

Security fits alongside your facilities services as a separate add-on, not as part of them. You buy our facilities management services from Allied Force Group. If you also want security, it is available as an add-on through CSTM Services, and you can talk it through with us when you get in touch.

If you are not sure where to start, our [services page](/services) sets out the six services, and our [Integrated FM page](/services/integrated-facilities-management) covers buying several of them together.

## Talk to us

Tell us about your building, the facilities services you need and whether you also want security. Use the button below or call 0333 577 9988.

[Discuss your requirements](/request-a-quote)
`,
);
