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
    label: "Security personnel",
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

export const serviceHubs = {
  cleaning: {
    title: cleaningHub.title,
    description: cleaningHub.heroDescription,
    features: (cleaningHub.children ?? []).map((child) => ({
      id: child.slug,
      title: child.title,
      description:
        cleaningHub.offerings?.find((o) => o.slug === child.slug)?.description ??
        child.heroDescription,
    })),
  },
  security: {
    title: securityHub.title,
    description: securityHub.heroDescription,
    features: (securityHub.children ?? []).map((child) => ({
      id: child.slug,
      title: child.title,
      description:
        securityHub.offerings?.find((o) => o.slug === child.slug)?.description ??
        child.heroDescription,
    })),
  },
  concierge: {
    title: conciergeHub.title,
    description: conciergeHub.heroDescription,
    features: (conciergeHub.children ?? []).map((child) => ({
      id: child.slug,
      title: child.title,
      description:
        conciergeHub.offerings?.find((o) => o.slug === child.slug)?.description ??
        child.heroDescription,
    })),
  },
  overview: {
    title: "Our Services",
    description:
      "Security personnel, soft services and front of house delivered under written scopes — standalone or inside one integrated contract.",
    intro: {
      title: "Security, soft services and front of house",
      text: "SIA-licensed officers, cleaning written as a specification, and reception that protects the building as well as welcoming people.",
    },
    services: [
      {
        title: "Security personnel",
        description:
          "Manned guarding, mobile patrols, remote monitoring and specialist deployments.",
        href: "/services/security",
      },
      {
        title: "Soft services",
        description:
          "Daily and periodic cleaning, hygiene, front of house presentation and segregated waste.",
        href: "/services/cleaning",
      },
      {
        title: "Front of house",
        description:
          "Visitor management, desk access control, corporate reception and entrance incident handling.",
        href: "/services/front-of-house",
      },
    ],
  },
};

export { securityHub, cleaningHub, conciergeHub };
export type { ServiceCategory, ServiceNode } from "./types";
