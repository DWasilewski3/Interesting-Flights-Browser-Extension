import { describe, it, expect } from 'vitest';
import { scoreFlights } from '@/scoring/scoreEngine';
import { scoreRarity } from '@/scoring/rarity';
import { scoreMilitary } from '@/scoring/military';
import { scoreEmergencies } from '@/scoring/emergencies';
import { scoreVIP } from '@/scoring/vip';
import { scoreHistoric } from '@/scoring/historic';
import { scoreRoutes } from '@/scoring/routes';
import { scorePatterns } from '@/scoring/patterns';
import { scoreAltitude } from '@/scoring/altitude';
import { scoreSpeed } from '@/scoring/speed';
import type { Flight } from '@/shared/types';
import { DEFAULT_SETTINGS, Category } from '@/shared/types';

const baseFlight: Flight = {
  id: 'test-1',
  callsign: 'TEST123',
  latitude: 40.0,
  longitude: -74.0,
};

describe('Score Engine', () => {
  it('should return scored flights sorted by score descending', () => {
    const flights: Flight[] = [
      { ...baseFlight, id: '1', squawk: '7700' },
      { ...baseFlight, id: '2', aircraftType: 'A320' },
      { ...baseFlight, id: '3', callsign: 'RCH123' },
    ];

    const settings = { ...DEFAULT_SETTINGS, minimumScore: 0 };
    const scored = scoreFlights(flights, settings);

    expect(scored.length).toBeGreaterThan(0);
    expect(scored[0].score).toBeGreaterThanOrEqual(scored[scored.length - 1].score);
  });

  it('should respect minimum score filter', () => {
    const flights: Flight[] = [
      { ...baseFlight, id: '1', aircraftType: 'A320' },
    ];

    const settings = { ...DEFAULT_SETTINGS, minimumScore: 50 };
    const scored = scoreFlights(flights, settings);

    expect(scored.length).toBe(0);
  });

  it('should respect disabled categories', () => {
    const flights: Flight[] = [
      { ...baseFlight, id: '1', callsign: 'RCH123' },
    ];

    const settings = { ...DEFAULT_SETTINGS, minimumScore: 0, enableMilitary: false };
    const scored = scoreFlights(flights, settings);

    const hasMilitary = scored.some((f) => f.categories.includes(Category.Military));
    expect(hasMilitary).toBe(false);
  });
});

describe('Rarity Scoring', () => {
  it('should score rare aircraft types', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'A388' };
    const results = scoreRarity(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(15);
    expect(results[0].category).toBe(Category.Rare);
  });

  it('should give zero for common aircraft', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'A320' };
    const results = scoreRarity(flight);

    expect(results.length).toBe(0);
  });

  it('should give unknown bonus for unrecognized types', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'XYZABC' };
    const results = scoreRarity(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(10);
  });

  it('should handle missing aircraft type', () => {
    const flight: Flight = { ...baseFlight };
    const results = scoreRarity(flight);

    expect(results.length).toBe(0);
  });
});

describe('Military Scoring', () => {
  it('should detect military callsign prefixes', () => {
    const flight: Flight = { ...baseFlight, callsign: 'RCH456' };
    const results = scoreMilitary(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.Military);
    expect(results[0].points).toBe(50);
  });

  it('should detect military operators', () => {
    const flight: Flight = { ...baseFlight, operator: 'United States Air Force' };
    const results = scoreMilitary(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.Military);
  });

  it('should detect military aircraft types', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'F22' };
    const results = scoreMilitary(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.Military);
  });

  it('should not flag civilian aircraft', () => {
    const flight: Flight = { ...baseFlight, callsign: 'UAL123', operator: 'United Airlines', aircraftType: 'B738' };
    const results = scoreMilitary(flight);

    expect(results.length).toBe(0);
  });
});

describe('Emergency Scoring', () => {
  it('should detect squawk 7700', () => {
    const flight: Flight = { ...baseFlight, squawk: '7700' };
    const results = scoreEmergencies(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(300);
    expect(results[0].category).toBe(Category.Emergency);
  });

  it('should detect squawk 7500 (hijack)', () => {
    const flight: Flight = { ...baseFlight, squawk: '7500' };
    const results = scoreEmergencies(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(500);
  });

  it('should detect squawk 7600 (radio failure)', () => {
    const flight: Flight = { ...baseFlight, squawk: '7600' };
    const results = scoreEmergencies(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(300);
  });

  it('should not flag normal squawk codes', () => {
    const flight: Flight = { ...baseFlight, squawk: '1200' };
    const results = scoreEmergencies(flight);

    expect(results.length).toBe(0);
  });
});

describe('VIP Scoring', () => {
  it('should detect NASA callsigns', () => {
    const flight: Flight = { ...baseFlight, callsign: 'NASA817' };
    const results = scoreVIP(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.VIP);
  });

  it('should detect VIP aircraft types', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'VC25' };
    const results = scoreVIP(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].points).toBe(200);
  });
});

describe('Historic Scoring', () => {
  it('should detect warbird types', () => {
    const flight: Flight = { ...baseFlight, aircraftType: 'P51' };
    const results = scoreHistoric(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.Historic);
    expect(results[0].points).toBe(100);
  });

  it('should detect historic operators', () => {
    const flight: Flight = { ...baseFlight, operator: 'Commemorative Air Force' };
    const results = scoreHistoric(flight);

    expect(results.length).toBeGreaterThan(0);
  });
});

describe('Route Scoring', () => {
  it('should detect rare origins', () => {
    const flight: Flight = { ...baseFlight, origin: 'NZSP' };
    const results = scoreRoutes(flight);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].category).toBe(Category.WeirdRoute);
  });

  it('should detect specific rare routes', () => {
    const flight: Flight = { ...baseFlight, origin: 'NZSP', destination: 'NZCH' };
    const results = scoreRoutes(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(50);
  });

  it('should not flag common routes', () => {
    const flight: Flight = { ...baseFlight, origin: 'KJFK', destination: 'EGLL' };
    const results = scoreRoutes(flight);

    expect(results.length).toBe(0);
  });
});

describe('Pattern Scoring', () => {
  it('should detect orbit patterns', () => {
    const path = [];
    for (let i = 0; i < 36; i++) {
      const angle = (i * 10 * Math.PI) / 180;
      path.push({
        lat: 40 + 0.1 * Math.cos(angle),
        lng: -74 + 0.1 * Math.sin(angle),
      });
    }

    const flight: Flight = { ...baseFlight, pathHistory: path };
    const results = scorePatterns(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(40);
    expect(results[0].category).toBe(Category.Orbit);
  });

  it('should not flag straight paths', () => {
    const path = Array.from({ length: 10 }, (_, i) => ({
      lat: 40 + i * 0.01,
      lng: -74,
    }));

    const flight: Flight = { ...baseFlight, pathHistory: path };
    const results = scorePatterns(flight);

    expect(results.length).toBe(0);
  });

  it('should not flag with insufficient data', () => {
    const flight: Flight = { ...baseFlight, pathHistory: [{ lat: 40, lng: -74 }] };
    const results = scorePatterns(flight);

    expect(results.length).toBe(0);
  });
});

describe('Altitude Scoring', () => {
  it('should detect unusually high altitude', () => {
    const flight: Flight = { ...baseFlight, altitude: 55000 };
    const results = scoreAltitude(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBeGreaterThan(0);
    expect(results[0].points).toBeLessThanOrEqual(20);
  });

  it('should not flag normal cruise altitude', () => {
    const flight: Flight = { ...baseFlight, altitude: 35000 };
    const results = scoreAltitude(flight);

    expect(results.length).toBe(0);
  });
});

describe('Speed Scoring', () => {
  it('should detect supersonic speeds', () => {
    const flight: Flight = { ...baseFlight, speed: 950 };
    const results = scoreSpeed(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(20);
  });

  it('should detect very fast aircraft', () => {
    const flight: Flight = { ...baseFlight, speed: 750 };
    const results = scoreSpeed(flight);

    expect(results.length).toBe(1);
    expect(results[0].points).toBe(15);
  });

  it('should not flag normal speeds', () => {
    const flight: Flight = { ...baseFlight, speed: 450 };
    const results = scoreSpeed(flight);

    expect(results.length).toBe(0);
  });
});
