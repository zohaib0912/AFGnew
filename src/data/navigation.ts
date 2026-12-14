export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

/**
 * Top-level IA: six services, why us, insights, contact.
 * Mega-menu mechanism is kept for Services and Insights.
 * Header.tsx finds the catalogue link by the word "catalogue" in its label.
 */
export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Integrated FM",
        href: "/services/integrated-facilities-management",
        description: "One facilities team for your building",
      },
      {
        label: "Hard FM",
        href: "/services/hard-fm",
        description: "Mechanical, electrical and fabric maintenance",
      },
      {
        label: "Soft services",
        href: "/services/cleaning",
        description: "Cleaning, waste, presentation and grounds",
      },
      {
        label: "Water compliance",
        href: "/services/water-compliance",
        description: "Water safety records and monitoring",
      },
      {
        label: "Vacant property management",
        href: "/services/vacant-property-management",
        description: "Inspections and handback preparation",
      },
      {
        label: "Sustainability and energy",
        href: "/services/consultancy",
        description: "Energy efficiency and responsible delivery",
      },
      {
        label: "View the full service catalogue →",
        href: "/services",
        description: "All our services in one place",
      },
    ],
  },
  { label: "Why us", href: "/why-us" },
  { label: "Case studies", href: "/case-studies" },
  {
    label: "Insights",
    href: "/insights",
    children: [
      {
        label: "Articles",
        href: "/insights",
        description: "Practical guidance for estates and facilities teams",
      },
      {
        label: "Resources",
        href: "/resources",
        description: "Policies, guides and reference material",
      },
      {
        label: "Service planner",
        href: "/service-planner",
        description: "Tell us the sites and services you need",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  services: [
    { label: "Integrated FM", href: "/services/integrated-facilities-management" },
    { label: "Hard FM", href: "/services/hard-fm" },
    { label: "Soft services", href: "/services/cleaning" },
    { label: "Water compliance", href: "/services/water-compliance" },
    { label: "Vacant property management", href: "/services/vacant-property-management" },
    { label: "Sustainability and energy", href: "/services/consultancy" },
    { label: "All services", href: "/services" },
  ],
  sectors: [] as { label: string; href: string }[],
  company: [
    { label: "About", href: "/about" },
    { label: "Why us", href: "/why-us" },
    { label: "Our office", href: "/locations" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "Resources", href: "/resources" },
    { label: "Service planner", href: "/service-planner" },
    { label: "Careers", href: "/vacancies" },
    { label: "Policies", href: "/privacy-policy" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms-and-conditions" },
    { label: "Cookie policy", href: "/cookie-policy" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Equality & diversity", href: "/equality-diversity" },
    { label: "Health & safety", href: "/health-safety" },
    { label: "Modern slavery", href: "/modern-slavery" },
  ],
};

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy-policy" },
];
