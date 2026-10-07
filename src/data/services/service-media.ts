import { media } from "@/data/media";

/** Local AFG photography for service-route pages. */
export const serviceMedia = {
  facilitiesPartner: media.facilities,

  cleaning: {
    hub: media.cleaning,
    offerings: {
      commercial: media.cleaning,
      industrial: media.logisticsIndustrial,
      residential: media.commercial,
      deepClean: media.cleaning,
    },
    about: {
      regular: media.cleaning,
      industrial: media.logisticsIndustrial,
      commercial: media.commercial,
      residential: media.commercial,
    },
    whyChoose: {
      partner: media.facilities,
      neatClean: media.cleaning,
      siaApproved: media.security,
    },
    sectors: {
      commercial: media.commercial,
      healthcare: media.healthcare,
      education: media.education,
      "logistics-industrial": media.logisticsIndustrial,
      "public-sector": media.publicSector,
    },
  },

  concierge: {
    hub: media.reception,
    offerings: {
      luxury: media.commercial,
      personal: media.reception,
      corporate: media.commercial,
      travel: media.facilities,
    },
    about: {
      apart: media.commercial,
      comprehensive: media.reception,
      reliable: media.commitment,
    },
    whyChoose: {
      partner: media.facilities,
      secondary: media.reception,
      siaApproved: media.security,
    },
    sectors: {
      commercial: media.commercial,
      healthcare: media.healthcare,
      education: media.education,
      "public-sector": media.publicSector,
    },
  },

  security: {
    hub: media.security,
    peaceOfMind: media.securitySystems,
    siaApproved: media.security,
    mannedGuarding: media.security,
    manGuardingAlt: media.security,
    mobilePatrols: media.security,
    mobilePatrolsAlt: media.securitySystems,
    remoteMonitoring: media.securitySystems,
    remoteMonitoringAlt: media.securitySystems,
    specializedQuickResponse: media.security,
    specializedSolutions: media.security,
  },

  sectors: {
    commercial: media.commercial,
    healthcare: media.healthcare,
    education: media.education,
    "logistics-industrial": media.logisticsIndustrial,
    "public-sector": media.publicSector,
    "vacant-property": media.vacantProperty,
    "data-centres": media.dataCentres,
    rail: media.rail,
    retail: media.commercial,
    residential: media.commercial,
    construction: media.hardFm,
    industrial: media.logisticsIndustrial,
    transport: media.rail,
    energy: media.sustainability,
  },
} as const;

export function getServiceSectorImage(
  slug: string,
  fallback: string | undefined,
  categoryId?: string
): string | undefined {
  if (categoryId === "cleaning") {
    const cleaningSector =
      serviceMedia.cleaning.sectors[
        slug as keyof typeof serviceMedia.cleaning.sectors
      ];
    if (cleaningSector) return cleaningSector;
  }

  if (categoryId === "concierge") {
    const conciergeSector =
      serviceMedia.concierge.sectors[
        slug as keyof typeof serviceMedia.concierge.sectors
      ];
    if (conciergeSector) return conciergeSector;
  }

  return (
    serviceMedia.sectors[slug as keyof typeof serviceMedia.sectors] ?? fallback
  );
}
