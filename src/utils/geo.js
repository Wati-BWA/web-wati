/** Santa Cruz de la Sierra, Bolivia */
export const SANTA_CRUZ_CENTER = [-17.7833, -63.1821];
export const DEFAULT_ZOOM = 12;

export function geopointToLatLng(location) {
  if (!location) return null;
  if (typeof location.latitude === 'number') {
    return [location.latitude, location.longitude];
  }
  if (Array.isArray(location) && location.length >= 2) {
    return [location[0], location[1]];
  }
  if (location.lat != null && location.lng != null) {
    return [location.lat, location.lng];
  }
  return null;
}

export function latLngToGeopoint(lat, lng) {
  return { latitude: lat, longitude: lng };
}

export function pointInPolygon(point, polygon) {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function getDistrictName(geojson, lat, lng) {
  if (!geojson?.features) return null;
  const point = [lng, lat];
  for (const feature of geojson.features) {
    const geom = feature.geometry;
    if (geom.type === 'Polygon') {
      const ring = geom.coordinates[0];
      if (pointInPolygon(point, ring)) return feature.properties?.name ?? null;
    }
    if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        if (pointInPolygon(point, poly[0])) return feature.properties?.name ?? null;
      }
    }
  }
  return null;
}
