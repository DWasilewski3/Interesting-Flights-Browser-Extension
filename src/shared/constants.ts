export const EXTENSION_ID = 'interesting-flights';

export const STORAGE_KEYS = {
  SETTINGS: 'if_settings',
  SEEN_FLIGHTS: 'if_seen_flights',
} as const;

export const CATEGORY_COLORS: Record<string, string> = {
  Military: '#58a6ff',
  Emergency: '#f85149',
  Historic: '#bc8cff',
  Rare: '#d29922',
  Interesting: '#3fb950',
  Orbit: '#79c0ff',
  VIP: '#f0883e',
  WeirdRoute: '#d2a8ff',
};

export const MARKER_SIZES = {
  small: { minScore: 0, maxScore: 50, size: 8 },
  medium: { minScore: 50, maxScore: 100, size: 14 },
  large: { minScore: 100, maxScore: Infinity, size: 22 },
} as const;

export const SQUAWK_EMERGENCY = {
  '7500': { score: 500, meaning: 'Hijack' },
  '7600': { score: 300, meaning: 'Radio Failure' },
  '7700': { score: 300, meaning: 'General Emergency' },
} as const;
