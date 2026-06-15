import type { Flight, ScoredFlight, ScoreResult, Settings } from '@/shared/types';
import { Category } from '@/shared/types';
import { scoreRarity } from './rarity';
import { scoreMilitary } from './military';
import { scoreEmergencies } from './emergencies';
import { scoreRoutes } from './routes';
import { scorePatterns } from './patterns';
import { scoreVIP } from './vip';
import { scoreAltitude } from './altitude';
import { scoreSpeed } from './speed';
import { scoreHistoric } from './historic';

export type ScoringModule = (flight: Flight) => ScoreResult[];

const allModules: { module: ScoringModule; settingKey?: keyof Settings }[] = [
  { module: scoreEmergencies },
  { module: scoreMilitary, settingKey: 'enableMilitary' },
  { module: scoreVIP },
  { module: scoreHistoric, settingKey: 'enableHistoric' },
  { module: scoreRarity, settingKey: 'enableRare' },
  { module: scorePatterns },
  { module: scoreRoutes },
  { module: scoreAltitude },
  { module: scoreSpeed },
];

export function scoreFlights(flights: Flight[], settings: Settings): ScoredFlight[] {
  const scored: ScoredFlight[] = [];

  for (const flight of flights) {
    const results: ScoreResult[] = [];

    for (const { module, settingKey } of allModules) {
      if (settingKey && !settings[settingKey]) continue;
      const moduleResults = module(flight);
      results.push(...moduleResults);
    }

    const totalScore = results.reduce((sum, r) => sum + r.points, 0);

    if (totalScore >= settings.minimumScore) {
      const categories = [...new Set(results.map((r) => r.category))];
      scored.push({
        ...flight,
        score: totalScore,
        reasons: results.map((r) => r.reason),
        categories,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

export function getTopCategory(categories: Category[]): Category {
  const priority: Category[] = [
    Category.Emergency,
    Category.VIP,
    Category.Military,
    Category.Historic,
    Category.Rare,
    Category.Orbit,
    Category.WeirdRoute,
    Category.Interesting,
  ];

  for (const cat of priority) {
    if (categories.includes(cat)) return cat;
  }

  return Category.Interesting;
}
