export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

/**
 * Top-level IA matches alliedforcegroup.com.
 * Guardian mega-menu mechanism is kept for Services / Coverage / Insights.
 */
export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Integrated FM",
        href: "/services/integrated-facilities-management",
        description: "Engineering, site services and security under one contract",
      },
      {
        label: "Hard FM",
        href: "/services/hard-fm",
        description: "Mechanical, electrical & fabric maintenance",
      },
      {
        label: "Soft services",
        href: "/services/cleaning",
        description: "Cleaning, waste, presentation & grounds",
      },
      {
        label: "Security personnel",
        href: "/services/security",
        description: "Guarding, patrols, keyholding & alarm response",
      },
      {
        label: "Security systems",
        href: "/services/security-systems",
        description: "CCTV, access control & alarms",
      },
      {
        label: "Water compliance",
        href: "/services/water-compliance",
        description: "Legionella risk management & monitoring",
      },
      {
        label: "Vacant property management",
        href: "/services/vacant-property-management",
        description: "Inspections, security & handback preparation",
      },
      {
        label: "Sustainability and energy",
        href: "/services/consultancy",
        description: "Energy efficiency & responsible delivery",
      },
      {
        label: "View the full service catalogue →",
        href: "/services",
        description: "All eight service families in one place",
      },
    ],
  },
  { label: "Sectors", href: "/sectors" },
  { label: "Why us", href: "/why-us" },
  { label: "Case studies", href: "/case-studies" },
  {
    label: "Coverage",
    href: "/areas",
    children: [
      {
        label: "UK coverage",
        href: "/areas",
        description: "Ten regions under one contract and one point of contact",
      },
      {
        label: "Global locations",
        href: "/locations",
        description: "London HQ with offices in Frankfurt and New York",
      },
    ],
  },
  {
    label: "Insights",
    href: "/insights",
    children: [
      {
        label: "Articles",
        href: "/insights",
        description: "News and practical guidance for estates buyers",
      },
      {
        label: "Resources",
        href: "/resources",
        description: "Policies, guides and reference material",
      },
      {
        label: "Service planner",
        href: "/service-planner",
        description: "Tell us the sites, sectors and services in scope",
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
    { label: "Security personnel", href: "/services/security" },
    { label: "Security systems", href: "/services/security-systems" },
    { label: "Water compliance", href: "/services/water-compliance" },
    { label: "Vacant property management", href: "/services/vacant-property-management" },
    { label: "Sustainability and energy", href: "/services/consultancy" },
    { label: "All services", href: "/services" },
  ],
  sectors: [
    { label: "Commercial", href: "/sectors/commercial" },
    { label: "Healthcare", href: "/sectors/healthcare" },
    { label: "Education", href: "/sectors/education" },
    { label: "Logistics & Industrial", href: "/sectors/logistics-industrial" },
    { label: "Public Sector", href: "/sectors/public-sector" },
    { label: "Vacant Property", href: "/sectors/vacant-property" },
    { label: "Data Centres", href: "/sectors/data-centres" },
    { label: "Rail", href: "/sectors/rail" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Why us", href: "/why-us" },
    { label: "UK coverage", href: "/areas" },
    { label: "Global locations", href: "/locations" },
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
