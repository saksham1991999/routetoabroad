/** Artwork coordinates for the shared route-planner map. Not a navigational projection. */
export type MapPoint = readonly [number, number];
export const MAP_CHINA: MapPoint = [639, 137.6];
export const MAP_DEFAULT_ORIGIN = 'IN';
export const MAP_DEFAULT_LAT_LON: MapPoint = [22, 78];
export const MAP_STUDY_CITIES: readonly MapPoint[] = [[39.9, 116.4], [31.2, 121.5], [30.3, 120.2]];

export function projectRoutePoint(lat: number, lon: number): MapPoint {
  return [
    Math.max(110, Math.min(870, 2.399 * lon + 383.5)),
    Math.max(40, Math.min(400, -3.245 * lat + 233.7)),
  ];
}

export function routeArcPath(origin: MapPoint, destination: MapPoint = MAP_CHINA): string {
  const [x0, y0] = origin;
  const [x1, y1] = destination;
  const dx = x1 - x0;
  const arc = Math.max(30, Math.min(120, Math.hypot(dx, y1 - y0) * 0.55));
  return `M${x0.toFixed(1)},${y0.toFixed(1)} C${(x0 + dx * 0.25).toFixed(1)},${(y0 - arc).toFixed(1)} ${(x1 - dx * 0.25).toFixed(1)},${(y1 - arc).toFixed(1)} ${x1},${y1}`;
}
