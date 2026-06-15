import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';
import routeData from '@/data/routes.json';

const rareOrigins = new Set(routeData.rareOrigins);
const rareDestinations = new Set(routeData.rareDestinations);
const rareRoutes = routeData.rareRoutes;

export function scoreRoutes(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  // Check specific rare route pairs
  if (flight.origin && flight.destination) {
    for (const route of rareRoutes) {
      if (
        flight.origin.toUpperCase() === route.origin &&
        flight.destination.toUpperCase() === route.destination
      ) {
        results.push({
          points: route.score,
          reason: route.reason,
          category: Category.WeirdRoute,
        });
        return results;
      }
    }
  }

  // Check rare origin
  if (flight.origin && rareOrigins.has(flight.origin.toUpperCase())) {
    results.push({
      points: routeData.rareOriginScore,
      reason: `Rare origin airport (${flight.origin})`,
      category: Category.WeirdRoute,
    });
  }

  // Check rare destination
  if (flight.destination && rareDestinations.has(flight.destination.toUpperCase())) {
    results.push({
      points: routeData.rareDestinationScore,
      reason: `Rare destination airport (${flight.destination})`,
      category: Category.WeirdRoute,
    });
  }

  return results;
}
