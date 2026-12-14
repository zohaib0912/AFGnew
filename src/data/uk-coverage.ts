export type UkRegion = {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  cities: string[];
  path: string;
};

export type UkMapPin = {
  id: string;
  label: string;
  regionId: string;
  x: number;
  y: number;
  isHq?: boolean;
};

/** Geographic ITL1-based Great Britain map. viewBox: 0 0 360 620 */
export const UK_MAP_VIEWBOX = "0 0 360 620";

/**
 * Regional coverage content is withdrawn: regions and UK-wide claims are not allowed
 * under Offer and claims rev 8a. /areas and /areas/* return a 301 to /locations.
 */
export const ukRegions: UkRegion[] = [];

export const ukMapPins: UkMapPin[] = [];

export function getUkRegion(id: string) {
  return ukRegions.find((region) => region.id === id);
}
