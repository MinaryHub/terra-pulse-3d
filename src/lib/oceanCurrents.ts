import * as THREE from "three";
import { latLngToVector3 } from "@/lib/geo";
import type { OceanNode } from "@/types/telemetry";

export interface OceanCurrentCorridor {
  id: string;
  name: string;
  nameKo: string;
  thermal: "warm" | "cold";
  /** Related live OceanNode IDs used to modulate animation speed & thermal color in real time */
  anchorIds: string[];
  /** Ordered [lat, lng] waypoints following the real oceanographic flow direction */
  waypoints: Array<[number, number]>;
}

/**
 * 19 major global ocean surface current arteries (Western/Eastern boundary currents,
 * Equatorial gyres, Korea East Warm/Cold currents, and the Antarctic Circumpolar Current).
 * Flow speed & thermal hue are modulated live from Open-Meteo Marine velocity & SST data.
 */
export const OCEAN_CURRENT_CORRIDORS: OceanCurrentCorridor[] = [
  {
    id: "kuroshio",
    name: "Kuroshio Current",
    nameKo: "쿠로시오 난류",
    thermal: "warm",
    anchorIds: ["kuroshio-south", "kuroshio", "kuroshio-ext"],
    waypoints: [
      [18.5, 123.5],
      [23.5, 123.2],
      [27.2, 127.0],
      [30.5, 131.5],
      [33.2, 137.5],
      [35.4, 143.0],
      [37.2, 152.0],
      [38.5, 163.0],
    ],
  },
  {
    id: "tsushima-east-korea",
    name: "Tsushima & East Korea Warm Current",
    nameKo: "대마 · 동한 난류",
    thermal: "warm",
    anchorIds: ["korea-strait", "east-korea-warm", "east-sea"],
    waypoints: [
      [28.5, 125.5],
      [31.8, 127.2],
      [34.4, 129.3],
      [36.8, 130.4],
      [38.6, 131.5],
      [40.2, 136.5],
    ],
  },
  {
    id: "north-korea-cold",
    name: "North Korea Cold Current",
    nameKo: "북한 한류",
    thermal: "cold",
    anchorIds: ["north-korea-cold", "east-sea"],
    waypoints: [
      [43.8, 136.0],
      [42.0, 132.5],
      [40.4, 129.8],
      [38.6, 129.0],
      [36.9, 129.6],
    ],
  },
  {
    id: "oyashio",
    name: "Oyashio Current",
    nameKo: "오야시오 한류",
    thermal: "cold",
    anchorIds: ["okhotsk", "oyashio", "nw-pacific"],
    waypoints: [
      [53.5, 162.0],
      [49.5, 156.5],
      [45.5, 151.0],
      [42.2, 146.5],
      [39.0, 144.5],
    ],
  },
  {
    id: "north-pacific-drift",
    name: "North Pacific Current",
    nameKo: "북태평양 해류",
    thermal: "warm",
    anchorIds: ["nw-pacific", "mid-pacific-n", "ne-pacific"],
    waypoints: [
      [39.0, 165.0],
      [41.5, 178.0],
      [42.5, -168.0],
      [43.0, -152.0],
      [42.0, -137.0],
    ],
  },
  {
    id: "california",
    name: "California Current",
    nameKo: "캘리포니아 한류",
    thermal: "cold",
    anchorIds: ["ne-pacific", "california-current"],
    waypoints: [
      [43.5, -129.0],
      [38.5, -126.0],
      [33.0, -122.0],
      [27.0, -117.5],
      [21.0, -114.5],
    ],
  },
  {
    id: "pacific-north-eq",
    name: "Pacific North Equatorial Current",
    nameKo: "태평양 북적도 해류",
    thermal: "warm",
    anchorIds: ["north-eq-pacific", "hawaii-swell", "eq-pacific-w"],
    waypoints: [
      [15.0, -115.0],
      [14.0, -135.0],
      [13.5, -158.0],
      [13.0, -178.0],
      [12.5, 162.0],
      [13.5, 140.0],
    ],
  },
  {
    id: "east-australian",
    name: "East Australian Current",
    nameKo: "동오스트레일리아 난류",
    thermal: "warm",
    anchorIds: ["coral-sea", "east-australian", "tasman-sea"],
    waypoints: [
      [-15.0, 154.0],
      [-21.5, 154.5],
      [-28.5, 155.2],
      [-35.0, 153.2],
      [-40.5, 156.5],
    ],
  },
  {
    id: "humboldt",
    name: "Humboldt Current",
    nameKo: "훔볼트 한류",
    thermal: "cold",
    anchorIds: ["humboldt-south", "humboldt", "eq-pacific-e"],
    waypoints: [
      [-42.0, -78.0],
      [-33.0, -75.5],
      [-23.0, -74.5],
      [-14.0, -79.5],
      [-5.5, -86.0],
      [-1.5, -97.0],
    ],
  },
  {
    id: "gulf-stream",
    name: "Gulf Stream",
    nameKo: "멕시코 만류",
    thermal: "warm",
    anchorIds: ["gulf-stream-south", "gulf-stream", "gulf-stream-north"],
    waypoints: [
      [24.5, -81.5],
      [28.5, -79.0],
      [33.5, -75.5],
      [37.2, -68.5],
      [40.2, -58.0],
      [43.2, -46.5],
    ],
  },
  {
    id: "north-atlantic-drift",
    name: "North Atlantic Drift",
    nameKo: "북대서양 난류",
    thermal: "warm",
    anchorIds: ["gulf-stream-north", "north-atlantic-n", "norwegian-sea"],
    waypoints: [
      [44.0, -44.0],
      [50.0, -32.0],
      [56.5, -20.0],
      [62.0, -6.0],
      [67.5, 6.0],
      [71.5, 18.0],
    ],
  },
  {
    id: "labrador",
    name: "Labrador Current",
    nameKo: "래브라도 한류",
    thermal: "cold",
    anchorIds: ["labrador-current"],
    waypoints: [
      [62.5, -60.0],
      [56.5, -54.5],
      [50.5, -49.5],
      [44.5, -51.5],
    ],
  },
  {
    id: "canary",
    name: "Canary Current",
    nameKo: "카나리아 한류",
    thermal: "cold",
    anchorIds: ["bay-biscay", "canary-current"],
    waypoints: [
      [43.0, -12.0],
      [36.5, -13.0],
      [29.5, -16.0],
      [22.0, -20.5],
      [15.0, -24.5],
    ],
  },
  {
    id: "atlantic-north-eq",
    name: "Atlantic North Equatorial Current",
    nameKo: "대서양 북적도 해류",
    thermal: "warm",
    anchorIds: ["tropical-atlantic", "caribbean"],
    waypoints: [
      [13.5, -26.0],
      [12.5, -39.0],
      [13.5, -52.0],
      [16.0, -65.0],
      [18.5, -78.0],
    ],
  },
  {
    id: "brazil",
    name: "Brazil Current",
    nameKo: "브라질 난류",
    thermal: "warm",
    anchorIds: ["south-eq-atlantic", "south-atlantic-w"],
    waypoints: [
      [-9.0, -32.0],
      [-17.5, -35.5],
      [-25.5, -41.0],
      [-33.5, -48.0],
    ],
  },
  {
    id: "benguela",
    name: "Benguela Current",
    nameKo: "벵겔라 한류",
    thermal: "cold",
    anchorIds: ["south-atlantic-e"],
    waypoints: [
      [-34.0, 14.5],
      [-26.5, 11.0],
      [-18.5, 8.5],
      [-10.5, 4.0],
    ],
  },
  {
    id: "agulhas",
    name: "Agulhas Current",
    nameKo: "아굴라스 난류",
    thermal: "warm",
    anchorIds: ["mozambique-current", "agulhas"],
    waypoints: [
      [-14.5, 43.0],
      [-22.5, 38.5],
      [-30.5, 32.5],
      [-36.5, 22.5],
      [-38.5, 16.5],
    ],
  },
  {
    id: "acc-indian-pacific",
    name: "Antarctic Circumpolar Current (East)",
    nameKo: "남극순환류 (인도양·태평양)",
    thermal: "cold",
    anchorIds: ["southern-indian", "acc-tasman", "southern-pacific"],
    waypoints: [
      [-49.5, 28.0],
      [-50.5, 62.0],
      [-52.0, 102.0],
      [-53.5, 142.0],
      [-54.0, 176.0],
      [-54.5, -148.0],
      [-55.5, -108.0],
      [-57.5, -72.0],
    ],
  },
  {
    id: "acc-atlantic",
    name: "Antarctic Circumpolar Current (Atlantic)",
    nameKo: "남극순환류 (드레이크·대서양)",
    thermal: "cold",
    anchorIds: ["drake-passage", "roaring-40s-atl"],
    waypoints: [
      [-58.0, -68.0],
      [-55.0, -45.0],
      [-51.0, -20.0],
      [-49.5, 8.0],
      [-49.5, 28.0],
    ],
  },
];

export function getCurrentThermalColor(
  sstC: number | null | undefined,
  fallbackThermal: "warm" | "cold" = "warm"
): { hex: string; labelKo: string; labelEn: string } {
  if (typeof sstC === "number" && Number.isFinite(sstC)) {
    if (sstC >= 23) return { hex: "#fb7185", labelKo: "고온 난류", labelEn: "Warm Current" };
    if (sstC >= 18) return { hex: "#fb923c", labelKo: "난류", labelEn: "Warm Current" };
    if (sstC >= 12) return { hex: "#2dd4bf", labelKo: "온대 해류", labelEn: "Temperate" };
    return { hex: "#38bdf8", labelKo: "한류", labelEn: "Cold Current" };
  }
  return fallbackThermal === "warm"
    ? { hex: "#fb923c", labelKo: "난류", labelEn: "Warm Current" }
    : { hex: "#38bdf8", labelKo: "한류", labelEn: "Cold Current" };
}

/**
 * Sample smooth spherical curve points along [lat, lng][] waypoints at `radius`,
 * gracefully handling ±180° antimeridian transitions using unit-sphere slerp/lerp!
 */
export function sampleSphericalPolyline(
  waypoints: Array<[number, number]>,
  radius: number,
  stepsPerLeg = 10
): THREE.Vector3[] {
  if (waypoints.length < 2) return [];
  const rawPts = waypoints.map(([lat, lng]) => {
    const [x, y, z] = latLngToVector3(lat, lng, radius);
    return new THREE.Vector3(x, y, z);
  });

  const curve = new THREE.CatmullRomCurve3(rawPts, false, "centripetal", 0.5);
  const totalSteps = Math.max(12, (waypoints.length - 1) * stepsPerLeg);
  const sampled: THREE.Vector3[] = [];
  for (let i = 0; i <= totalSteps; i++) {
    const pt = curve.getPoint(i / totalSteps).normalize().multiplyScalar(radius);
    sampled.push(pt);
  }
  return sampled;
}

/**
 * Compute live speed & SST for a corridor from matching live Open-Meteo OceanNodes.
 */
export function resolveCorridorTelemetry(
  corridor: OceanCurrentCorridor,
  oceanMap: Map<string, OceanNode>
): { velKmh: number; sstC: number | null; colorHex: string } {
  let velSum = 0;
  let velCnt = 0;
  let sstSum = 0;
  let sstCnt = 0;

  for (const id of corridor.anchorIds) {
    const node = oceanMap.get(id);
    if (!node) continue;
    if (node.currentVelKmh > 0) {
      velSum += node.currentVelKmh;
      velCnt += 1;
    }
    if (typeof node.seaSurfaceTempC === "number") {
      sstSum += node.seaSurfaceTempC;
      sstCnt += 1;
    }
  }

  const velKmh = velCnt > 0 ? velSum / velCnt : 1.1;
  const sstC = sstCnt > 0 ? sstSum / sstCnt : null;
  const { hex } = getCurrentThermalColor(sstC, corridor.thermal);
  return { velKmh, sstC, colorHex: hex };
}
