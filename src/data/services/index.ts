import type { NavItem } from "@/data/navigation";
import type { ServiceCategory, ServiceNode } from "./types";
import { securityHub } from "./security";
import { cleaningHub } from "./cleaning";
import { conciergeHub } from "./concierge";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "cleaning",
    basePath: "/services/cleaning",
    label: "Soft services",
    hub: cleaningHub,
  },
  {
    id: "security",
    basePath: "/services/security",
    label: "Security",
    hub: securityHub,
  },
  {
    id: "concierge",
    basePath: "/services/front-of-house",
    label: "Front of house",
    hub: conciergeHub,
  },
];

export function getCategoryByBasePath(basePath: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.basePath === basePath);
}

function nodeToNavItems(node: import("./types").ServiceNode, basePath: string): NavItem[] {
  return (node.children ?? []).map((child) => ({
    label: child.title,
    href: `${basePath}/${child.slug}`,
    children: child.children?.length
      ? nodeToNavItems(child, `${basePath}/${child.slug}`)
      : undefined,
  }));
}

export function buildServicesNav(): NavItem[] {
  return serviceCategories.map((category) => ({
    label: category.label,
    href: category.basePath,
    children: nodeToNavItems(category.hub, category.basePath),
  }));
}

function hubFeatures(hub: ServiceNode) {
  return (hub.children ?? []).map((child) => ({
    id: child.slug,
    title: child.title,
    description:
      hub.offerings?.find((o) => o.slug === child.slug)?.description ??
      child.heroDescription,
  }));
}

export const serviceHubs = {
  cleaning: {
    title: cleaningHub.title,
    description: cleaningHub.heroDescription,
    features: hubFeatures(cleaningHub),
  },
  security: {
    title: securityHub.title,
    description: securityHub.heroDescription,
    features: hubFeatures(securityHub),
  },
  concierge: {
    title: conciergeHub.title,
    description: conciergeHub.heroDescription,
    features: hubFeatures(conciergeHub),
  },
  overview: {
    title: "Our Services",
    description:
      "Allied Force Group is a full facilities management company based in London. Six services, as one facilities team for your building.",
    intro: {
      title: "One facilities team for your building",
      text: "Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy.",
    },
    services: [
      {
        title: "Integrated FM",
        description: "One facilities team for your building.",
        href: "/services/integrated-facilities-management",
      },
      {
        title: "Soft services",
        description: "Cleaning, waste, presentation and grounds.",
        href: "/services/cleaning",
      },
      {
        title: "Hard FM",
        description: "The building's fabric and the systems that keep it running.",
        href: "/services/hard-fm",
      },
    ],
  },
};

export { securityHub, cleaningHub, conciergeHub };
export type { ServiceCategory, ServiceNode } from "./types";
