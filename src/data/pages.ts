export const aboutPage = {
  title: "About Us",
  whoWeAre: {
    title: "Who We Are",
    text: "Allied Force Group offers security, cleaning, risk management and consultancy services across various sectors. Cover hours are set in your service plan, with trained teams delivering to site-specific procedures.",
  },
  vision: {
    title: "Our Vision",
    text: "Our vision is to be the leading provider of comprehensive security services in the UK, recognized for our excellence, reliability, and proactive approach. We aim to set the benchmark in the security industry through continuous improvement, strategic partnerships, and a dedicated focus on quality and affordability. We strive to create a safer environment for our clients and the communities we serve.",
  },
  mission: {
    title: "Our Mission",
    text: "At Allied Force Group, our mission is to provide top-tier security solutions that ensure the safety and well-being of our clients, their staff, and the general public. We are committed to delivering exceptional service through our highly trained and professional security personnel, leveraging innovative technology, and maintaining the highest standards of integrity, professionalism, and customer satisfaction.",
  },
  story: {
    title: "Our Story",
    text: "Founded to offer comprehensive facilities management, Allied Force Group has built its reputation on trained teams, written scopes and accountable delivery. Whether security, cleaning or front-of-house, cover is planned against the hours and procedures agreed for each site.",
  },
  howWeWork: {
    title: "How We Work",
    text: "Our customers are at the heart of everything we do. We are committed to exceeding their expectations with every interaction. We prioritize quality and continuous improvement, maintaining open communication and adhering to industry best practices. Our commitment to excellence is demonstrated through regular training, stringent recruitment standards, and robust quality assurance processes. By focusing on innovation and client satisfaction, we ensure reliable and effective security solutions for our clients.",
  },
};

export const csrPage = {
  title: "Policies and governance",
  metaTitle: "Policies | Allied Force Group",
  description:
    "Quality, safety, safeguarding, data protection, modern slavery and more — published for clients, staff and auditors.",
  policiesSection: {
    eyebrow: "Governance",
    title: "Policies published",
    label: "Policies",
  },
  policies: [
    {
      title: "Mission statement",
      description:
        "What Allied Force Group exists to deliver: security-led facilities services under one accountable contract.",
      href: "/about",
    },
    {
      title: "Quality",
      description:
        "How we define, measure and review service quality against the written scope agreed before mobilisation.",
      href: "/why-us",
    },
    {
      title: "Health and safety",
      description:
        "Safe systems of work, inductions and incident reporting for staff and contractors on client sites.",
      href: "/health-safety",
    },
    {
      title: "Environmental",
      description:
        "Responsible delivery and environmental considerations across cleaning, maintenance and site operations.",
      href: "/services/consultancy",
    },
    {
      title: "Equality and diversity",
      description:
        "Equal opportunity in recruitment, employment and service delivery, free from unfair discrimination.",
      href: "/equality-diversity",
    },
    {
      title: "Modern slavery",
      description:
        "Our commitment to preventing modern slavery and human trafficking in our business and supply chain.",
      href: "/modern-slavery",
    },
    {
      title: "Safeguarding",
      description:
        "Expectations for personnel working in education, healthcare and other vulnerable-user environments.",
      href: "/contact",
    },
    {
      title: "Data protection",
      description:
        "How personal data is collected, used and protected when you use our website or services.",
      href: "/privacy-policy",
    },
    {
      title: "Anti-bribery",
      description:
        "Zero tolerance of bribery and corruption in bidding, procurement and client relationships.",
      href: "/contact",
    },
    {
      title: "Whistleblowing",
      description:
        "How staff and partners can raise concerns about wrongdoing without fear of retaliation.",
      href: "/contact",
    },
    {
      title: "Business continuity",
      description:
        "How we plan to maintain critical services during disruption, weather events and operational incidents.",
      href: "/contact",
    },
    {
      title: "Complaints",
      description:
        "How clients and the public can raise a complaint and how we investigate and respond.",
      href: "/contact",
    },
  ],
};

export const vacanciesPage = {
  title: "Open roles",
  metaTitle: "Current Vacancies - Allied Force Group",
  description:
    "Allied Force Group recruits across security, cleaning, operations, administration and software. Open roles are listed below; general applications are welcome at any time.",
  typeformApplyUrl: "https://form.typeform.com/to/kni0S4Rt",
  applyingForOptions: [
    "Cleaner",
    "Supervisor",
    "Operations",
    "Administration",
    "Other",
  ] as const,
  applicationSection: {
    eyebrow: "Apply",
    title: "General Application",
    description:
      "Interested in joining Allied Force Group? Complete the form below and our team will be in touch.",
  },
  jobs: [
    {
      slug: "software-developer-cyber-security-applications",
      headline: "Software Developer – Cyber Security Applications",
      meta: {
        jobTitle: "Software Developer – Cyber Security Applications",
        occupationCode: "2134 – Programmers and Software Development Professionals",
        location: "UK (with occasional international collaboration)",
        workingHours: "Full-time, 37.5 hours per week",
        salary: "£50,000 per annum",
      },
      jobPurpose:
        "Allied Force Group is seeking a skilled Software Developer with deep expertise in mobile and web application development to join its new digital division focused on secure systems and cyber-resilient software solutions. The successful candidate will lead the design and development of scalable, secure digital platforms that support our facilities management operations and cyber security offerings across the UK and international markets.",
      responsibilities: [
        {
          title: "Application Development",
          items: [
            "Develop modular, scalable codebases with built-in controls to handle user authentication, secure storage, encrypted communication, and session integrity",
            "Contribute to the technical design of secure systems tailored to client needs in regulated environments (e.g., facilities management, logistics, training services)",
            "Implement front-end and back-end logic ensuring platform responsiveness, data integrity, and security across devices",
          ],
        },
        {
          title: "Security-Focused Programming",
          items: [
            "Apply secure development lifecycle principles from design through deployment, including input validation, access control, and risk mitigation in logic layers",
            "Integrate security testing into the development workflow, including unit testing, code coverage tracking, and use of CI/CD pipelines",
            "Collaborate with client security teams to identify vulnerabilities and proactively implement remediation during development stages",
          ],
        },
        {
          title: "System Integration and Delivery",
          items: [
            "Support the deployment of systems that interact with third-party APIs, secure dashboards, and data collection platforms",
            "Optimise app performance and security across platforms, particularly Android-based environments",
            "Maintain documentation for code, system architecture, and security practices to ensure audit readiness and traceability",
          ],
        },
        {
          title: "Stakeholder Collaboration and Technical Support",
          items: [
            "Work closely with client teams for code reviews, technical briefings, and solution workshops to align software outputs with business goals",
            "Provide ongoing support for performance monitoring, patching, and secure feature enhancements",
          ],
        },
      ],
      qualifications: [
        "Bachelor's degree in computer science or a related subject",
        "Extensive professional experience in mobile and web software development with a focus on secure applications",
        "Proven experience implementing secure coding practices and application-level protections in data-sensitive environments",
        "Strong understanding of secure app lifecycle, including integration of CI/CD, automated testing, and mobile risk mitigation",
        "Familiarity with cyber security principles, especially for mobile environments and cloud-connected applications",
        "International exposure to product delivery, particularly across UK or similar compliance-led markets",
        "Excellent technical documentation and cross-functional communication skills",
      ],
    },
    {
      slug: "management-consultant-strategic-and-organisational-services",
      headline: "Management Consultant – Strategic and Organisational Services",
      meta: {
        jobTitle: "Management Consultant – Strategic and Organisational Services",
        occupationCode: "2431 – Management Consultants and Business Analysts",
        location: "UK",
        workingHours: "Full-time, 37.5 hours per week",
        salary: "£48,500",
      },
      jobPurpose:
        "Allied Force Group is seeking a skilled Management Consultant to provide expert advice and consultancy services across its expanding portfolio of operations, including facilities management, risk services, and secure digital systems. This role focuses on analysing organisational processes, improving service delivery frameworks, and advising on strategic expansion into international markets.",
      responsibilities: [
        {
          title: "Business Strategy and Management Advisory",
          items: [
            "Provide professional consultancy to senior management on corporate growth, sector development, and competitive positioning",
            "Evaluate business models and design structured service improvement plans aligned with strategic objectives and operational goals",
            "Advise on multi-service delivery strategies that enhance Allied Force Group's core business offerings, including digital system consultancy and cyber-resilient service delivery",
            "Conduct business impact assessments and support investment planning to strengthen the company's service base across target regions",
          ],
        },
        {
          title: "Organisational Review and Service Improvement",
          items: [
            "Act as an organisational consultant, analysing workflows, reporting structures, and internal coordination systems to improve operational effectiveness",
            "Develop and recommend management procedures to optimise cross-functional service delivery across both traditional and digital operations",
            "Provide expert guidance on aligning service operations with regulatory and industry standards, including those relevant to cyber services and international project execution",
            "Support change implementation by advising teams on organisational readiness, communication plans, and service continuity models",
          ],
        },
        {
          title: "International Market Development and Regulatory Planning",
          items: [
            "Advise on international market entry strategy, including legal, regulatory, and operational factors affecting expansion into UAE and Gulf markets",
            "Provide consultancy on compliance frameworks, business structuring, and service localisation to support global delivery objectives",
            "Collaborate with partners, advisers, and overseas authorities to establish a compliant, scalable, and sustainable operating model abroad",
            "Ensure that the management advice provided aligns with relevant governance standards, data protection laws, and regional service mandates",
          ],
        },
        {
          title: "Performance Monitoring and Executive Reporting",
          items: [
            "Recommend and implement performance evaluation tools to support decision-making by directors and senior executives",
            "Use benchmarking and comparative analysis to assess Allied Force Group's performance within local and international service sectors",
            "Advise on risk management strategies and the development of internal controls to safeguard service reliability and commercial integrity",
          ],
        },
      ],
      qualifications: [
        "Degree in Law, Business Management, Legal Studies, Organisational Strategy, or a closely related field",
        "Over 5 years of demonstrable experience in a management consultancy or strategic advisory role",
        "Proven track record advising businesses on organisational performance, service delivery models, and business transformation",
        "Strong background in advising on compliance, operational structuring, and cross-border business frameworks",
        "Excellent communication and report writing skills, with the ability to present complex advice to directors and stakeholders",
      ],
    },
  ],
};

export const consultancyPage = {
  title: "Energy measures proposed from your consumption, not a template",
  description:
    "Energy efficiency and responsible delivery reporting aligned to your estate and procurement requirements.",
  services: [
    {
      title: "Energy efficiency",
      description:
        "Savings projections are modelled from metered consumption and stated with their assumptions.",
    },
    {
      title: "Responsible delivery",
      description:
        "Delivery reporting that aligns to your social value, environmental and procurement requirements.",
    },
    {
      title: "Estate alignment",
      description:
        "Scope written down against your asset register and operating hours, then evidenced at the point of work.",
    },
  ],
};

export const privacyPage = {
  title: "Privacy Policy",
  lastUpdated: "7 October 2026",
  intro:
    "Allied Force Group Ltd (\"we\", \"our\", \"us\") is committed to protecting your privacy. This policy explains how we collect, use and safeguard personal information when you use our website, submit an enquiry, or engage us to deliver facilities services.",
  sections: [
    {
      title: "Who we are",
      paragraphs: [
        "The data controller for this website and for client and candidate enquiries submitted through it is Allied Force Group Ltd, company number 09645770.",
        "Registered and head office: Level 18, 40 Bank Street (HQ3), Canary Wharf, London E14 5NR, United Kingdom.",
        "For privacy queries, email sales@alliedforcegroup.com or call 020 7183 9055.",
      ],
    },
    {
      title: "Scope of this policy",
      paragraphs: [
        "This policy covers personal data processed through alliedforcegroup.com and related forms (contact, quote, service planner and vacancy applications), and personal data we process when discussing or delivering security, cleaning, front of house and integrated facilities services.",
        "It does not replace contract-specific data processing terms we may agree with clients for live estates. Where a written client agreement sets additional rules, those rules apply to that contract.",
      ],
    },
    {
      title: "Information we collect",
      paragraphs: [
        "We only collect what we need to respond to you, assess a requirement, deliver a service, or meet a legal duty. Depending on how you deal with us, that may include:",
      ],
      bullets: [
        "Identity and contact details — name, job title, company, email address, telephone number and postal address",
        "Enquiry and contract details — sites, sectors, services of interest, preferred start dates, messages you send us, and notes from site surveys or mobilisation discussions",
        "Application details — information you provide when applying for a role, including work history where you choose to share it",
        "Technical data — IP address, browser type, device information and pages visited, collected through standard server logs and any analytics tools we operate",
        "Cookies and similar technologies — as described in the cookies section below",
      ],
    },
    {
      title: "How we collect information",
      paragraphs: [
        "Most information comes directly from you — forms on this website, email, telephone, meetings, or documents you send during tender and mobilisation.",
        "We may also receive limited business contact details from your organisation when you are named as a site or procurement contact, or from publicly available business sources when we need to verify a company enquiry.",
      ],
    },
    {
      title: "How we use your information",
      paragraphs: [
        "We use personal data to:",
      ],
      bullets: [
        "Respond to enquiries and prepare proposals against a written scope",
        "Arrange site visits, mobilisation and ongoing contract delivery",
        "Manage vacancies and recruitment applications",
        "Operate, secure and improve this website",
        "Meet legal, regulatory and insurance obligations, including health and safety and employment screening where required for roles we deliver",
        "Defend or exercise legal claims where necessary",
      ],
      paragraphsAfter: [
        "We do not sell personal data. We do not use website enquiry data for automated decision-making that produces legal or similarly significant effects about you.",
      ],
    },
    {
      title: "Lawful bases",
      paragraphs: [
        "Under UK GDPR we rely on one or more of the following bases, depending on the activity:",
      ],
      bullets: [
        "Legitimate interests — responding to business enquiries, operating the website, improving services, and keeping records of commercial discussions, where your interests do not override ours",
        "Contract — taking steps at your request before entering a contract, and performing a contract with you or your organisation",
        "Legal obligation — retaining records required by law, responding to lawful requests, and meeting employment or safeguarding duties where they apply",
        "Consent — where we ask for it expressly (for example certain optional cookies or marketing preferences). You can withdraw consent at any time",
      ],
    },
    {
      title: "Sharing your information",
      paragraphs: [
        "We share personal data only where necessary for the purposes above. Recipients may include:",
      ],
      bullets: [
        "Companies within the Allied Force Group family that support delivery, staffing or systems on a need-to-know basis",
        "Trusted service providers who host email, forms, hosting or IT systems under written agreements",
        "Professional advisers, insurers and auditors where required",
        "Regulators, law enforcement or courts where we are legally required to disclose information",
      ],
      paragraphsAfter: [
        "We require processors to protect personal data and to use it only on our instructions.",
      ],
    },
    {
      title: "International transfers",
      paragraphs: [
        "Our primary operations and hosting for UK work are based in the United Kingdom. If personal data is transferred outside the UK, we will ensure an appropriate safeguard is in place as required by UK data protection law (for example an adequacy decision or standard contractual clauses).",
      ],
    },
    {
      title: "How long we keep information",
      paragraphs: [
        "We keep personal data only for as long as needed for the purpose it was collected, including legal, accounting and reporting requirements.",
        "Enquiry records that do not become a live contract are normally reviewed within 24 months. Contract, employment and health-and-safety records are retained for the periods required by the relevant regulation or our insurance obligations, then securely deleted or anonymised.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "We apply technical and organisational measures appropriate to the risk — including access controls, secure transmission where we control the channel, and staff briefing on handling personal and site-sensitive information.",
        "No method of transmission over the internet is completely secure. If you believe your interaction with us has been compromised, contact us immediately using the details below.",
      ],
    },
    {
      title: "Cookies",
      paragraphs: [
        "This website may use essential cookies required for the site to function, and limited analytics cookies to understand how pages are used. Where non-essential cookies are used, we will seek consent where the law requires it.",
        "You can control cookies through your browser settings. Blocking some cookies may affect site features.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "Under UK data protection law you may have the right to:",
      ],
      bullets: [
        "Access the personal data we hold about you",
        "Request correction of inaccurate or incomplete data",
        "Request erasure in certain circumstances",
        "Request restriction of processing in certain circumstances",
        "Object to processing based on legitimate interests",
        "Data portability where processing is based on consent or contract and is carried out by automated means",
        "Withdraw consent where we rely on consent",
        "Lodge a complaint with the Information Commissioner’s Office (ICO) at ico.org.uk",
      ],
      paragraphsAfter: [
        "To exercise these rights, contact sales@alliedforcegroup.com. We may need to verify your identity before responding. We aim to respond within one month.",
      ],
    },
    {
      title: "Children",
      paragraphs: [
        "Our website and services are directed at businesses and adult professionals. We do not knowingly collect personal data from children through this website.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The “last updated” date at the top of this page will change when we do. Continued use of the website after an update constitutes awareness of the revised policy for website visitors.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "Allied Force Group Ltd",
        "Level 18, 40 Bank Street (HQ3), Canary Wharf, London E14 5NR",
        "Email: sales@alliedforcegroup.com",
        "Telephone: 020 7183 9055",
        "Company number: 09645770",
      ],
    },
  ],
};
