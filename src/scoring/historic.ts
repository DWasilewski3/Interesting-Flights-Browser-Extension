import type { Flight, ScoreResult } from '@/shared/types';
import { Category } from '@/shared/types';

const HISTORIC_TYPES = new Set([
  'DC3', 'DC4', 'DC6', 'DC7',
  'B17', 'B24', 'B25', 'B29',
  'P51', 'P38', 'P40', 'P47',
  'SPIT', 'HURR', 'LANC', 'ME109', 'FW190',
  'F4U', 'TBM', 'SBD',
  'C47', 'C54',
  'CONC', 'TU144',
  'B707', 'CMET', 'DH82', 'TIGR',
  'J3', 'PA18',
  'AN2', 'YAK',
  'T6', 'T28', 'SNJ',
  'L39',
  'ZERO', 'KATE',
  'JU52', 'HE111',
]);

const HISTORIC_OPERATORS = [
  'commemorative air force',
  'warbird',
  'heritage',
  'museum',
  'historic',
  'vintage',
  'classic',
  'memorial',
  'air show',
  'airshow',
  'display team',
  'red arrows',
  'blue angels',
  'thunderbirds',
  'patrouille de france',
  'frecce tricolori',
  'snowbirds',
];

const HISTORIC_SCORE = 100;

export function scoreHistoric(flight: Flight): ScoreResult[] {
  const results: ScoreResult[] = [];

  if (flight.aircraftType) {
    const type = flight.aircraftType.toUpperCase();
    if (HISTORIC_TYPES.has(type)) {
      results.push({
        points: HISTORIC_SCORE,
        reason: `Historic/warbird aircraft (${flight.aircraftType})`,
        category: Category.Historic,
      });
    }
  }

  if (flight.operator) {
    const opLower = flight.operator.toLowerCase();
    for (const keyword of HISTORIC_OPERATORS) {
      if (opLower.includes(keyword)) {
        results.push({
          points: Math.floor(HISTORIC_SCORE * 0.5),
          reason: `Historic operator (${flight.operator})`,
          category: Category.Historic,
        });
        break;
      }
    }
  }

  return results;
}
