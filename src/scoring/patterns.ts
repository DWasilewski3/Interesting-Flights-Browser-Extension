import type { Flight, ScoreResult, LatLng } from '@/shared/types';
import { Category } from '@/shared/types';

const ORBIT_SCORE = 40;
const MIN_POINTS_FOR_DETECTION = 8;
const HEADING_CHANGE_THRESHOLD = 270; // Degrees of cumulative heading change for orbit

export function scorePatterns(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (!flight.pathHistory || flight.pathHistory.length < MIN_POINTS_FOR_DETECTION) {
    return results;
  }

  if (detectOrbit(flight.pathHistory)) {
    results.push({
      points: ORBIT_SCORE,
      reason: 'Orbit pattern detected',
      category: Category.Orbit,
    });
  }

  return results;
}

function detectOrbit(path: LatLng[]): boolean {
  if (path.length < MIN_POINTS_FOR_DETECTION) return false;

  // Calculate cumulative heading change
  let totalHeadingChange = 0;

  for (let i = 1; i < path.length; i++) {
    const bearing1 = i > 1 ? getBearing(path[i - 2], path[i - 1]) : getBearing(path[i - 1], path[i]);
    const bearing2 = getBearing(path[i - 1], path[i]);
    const delta = normalizeAngle(bearing2 - bearing1);
    totalHeadingChange += Math.abs(delta);
  }

  if (totalHeadingChange >= HEADING_CHANGE_THRESHOLD) {
    return true;
  }

  // Check if aircraft returned close to a previous position
  const start = path[0];
  const end = path[path.length - 1];
  const distance = getDistance(start, end);
  const totalPath = getTotalPathLength(path);

  // If the aircraft is close to where it started but has traveled significantly
  if (totalPath > 0 && distance / totalPath < 0.3 && totalPath > 10) {
    return true;
  }

  return false;
}

function getBearing(from: LatLng, to: LatLng): number {
  const dLng = toRad(to.lng - from.lng);
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function normalizeAngle(angle: number): number {
  while (angle > 180) angle -= 360;
  while (angle < -180) angle += 360;
  return angle;
}

function getDistance(a: LatLng, b: LatLng): number {
  const R = 6371; // km
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function getTotalPathLength(path: LatLng[]): number {
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    total += getDistance(path[i - 1], path[i]);
  }
  return total;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}
