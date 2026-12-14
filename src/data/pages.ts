export { privacyPage } from "./pages-privacy";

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
