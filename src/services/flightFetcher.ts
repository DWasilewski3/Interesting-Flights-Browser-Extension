import type { Flight } from '@/shared/types';

export interface FetchBounds {
  north: number;
  south: number;
  west: number;
  east: number;
}

const WORLD_BOUNDS: FetchBounds = { north: 80, south: -80, west: -180, east: 180 };

const REGION_BOUNDS: Record<string, FetchBounds> = {
  world: WORLD_BOUNDS,
  northAmerica: { north: 72, south: 15, west: -170, east: -50 },
  europe: { north: 72, south: 34, west: -15, east: 45 },
  asia: { north: 60, south: -10, west: 60, east: 150 },
  middleEast: { north: 42, south: 12, west: 25, east: 65 },
  oceania: { north: 0, south: -50, west: 100, east: 180 },
  southAmerica: { north: 15, south: -60, west: -85, east: -30 },
  africa: { north: 38, south: -36, west: -20, east: 55 },
};

export function getRegionBounds(region: string): FetchBounds {
  return REGION_BOUNDS[region] || WORLD_BOUNDS;
}

export function getAvailableRegions(): { id: string; label: string }[] {
  return [
    { id: 'world', label: 'Worldwide' },
    { id: 'northAmerica', label: 'North America' },
    { id: 'europe', label: 'Europe' },
    { id: 'asia', label: 'Asia' },
    { id: 'middleEast', label: 'Middle East' },
    { id: 'oceania', label: 'Oceania' },
    { id: 'southAmerica', label: 'South America' },
    { id: 'africa', label: 'Africa' },
  ];
}

async function findFR24Tab(): Promise<number | null> {
  const tabs = await chrome.tabs.query({ url: 'https://www.flightradar24.com/*' });
  if (tabs.length === 0) return null;
  return tabs[0].id ?? null;
}

async function ensureContentScript(tabId: number): Promise<boolean> {
  // Try pinging first — if the content script is already loaded it responds
  try {
    const response = await chrome.tabs.sendMessage(tabId, { type: 'PING' });
    if (response?.ok) return true;
  } catch {
    // Not loaded yet — inject it
  }

  // Programmatically inject the content script
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: injectContentScript,
      world: 'ISOLATED',
    });
  } catch {
    return false;
  }

  // Wait a moment for the script to initialize, then verify
  await new Promise((r) => setTimeout(r, 150));
  try {
    const response = await chrome.tabs.sendMessage(tabId, { type: 'PING' });
    return response?.ok === true;
  } catch {
    return false;
  }
}

function injectContentScript() {
  if ((window as unknown as Record<string, boolean>).__IF_CONTENT_LOADED) return;
  (window as unknown as Record<string, boolean>).__IF_CONTENT_LOADED = true;

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'FETCH_FLIGHTS') {
      fetchFlightsFromPage(message.bounds)
        .then((flights) => sendResponse({ ok: true, flights }))
        .catch((err: Error) => sendResponse({ ok: false, error: err.message }));
      return true;
    }
    if (message.type === 'PING') {
      sendResponse({ ok: true });
      return true;
    }
  });

  interface Bounds { north: number; south: number; west: number; east: number }

  async function fetchFlightsFromPage(bounds: Bounds) {
    const params = new URLSearchParams({
      bounds: `${bounds.north},${bounds.south},${bounds.west},${bounds.east}`,
      faa: '1', satellite: '1', mlat: '1', flarm: '1', adsb: '1',
      gnd: '0', air: '1', vehicles: '0', estimated: '0',
      maxage: '14400', gliders: '0', stats: '0',
    });
    const url = `https://data-cloud.flightradar24.com/zones/fcgi/feed.js?${params}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`Feed returned ${resp.status}`);
    const data: Record<string, unknown> = await resp.json();
    const flights: unknown[] = [];
    for (const [id, value] of Object.entries(data)) {
      if (id === 'full_count' || id === 'version' || id === 'stats' || !Array.isArray(value)) continue;
      const arr = value as unknown[];
      if (arr.length < 14) continue;
      const lat = Number(arr[1]), lng = Number(arr[2]);
      if (!lat || !lng) continue;
      const callsign = ((arr[16] as string) || (arr[13] as string) || '').trim();
      if (!callsign) continue;
      flights.push({
        id, callsign, latitude: lat, longitude: lng,
        registration: ((arr[9] as string) || '').trim() || undefined,
        aircraftType: ((arr[8] as string) || '').trim() || undefined,
        operator: ((arr[18] as string) || '').trim() || undefined,
        heading: Number(arr[3]) || undefined,
        altitude: Number(arr[4]) || undefined,
        speed: Number(arr[5]) || undefined,
        squawk: ((arr[6] as string) || '').trim() || undefined,
        origin: ((arr[11] as string) || '').trim() || undefined,
        destination: ((arr[12] as string) || '').trim() || undefined,
      });
    }
    return flights;
  }
}

export async function checkFR24Tab(): Promise<boolean> {
  const tabId = await findFR24Tab();
  if (!tabId) return false;
  return ensureContentScript(tabId);
}

export async function fetchFlights(bounds: FetchBounds = WORLD_BOUNDS): Promise<Flight[]> {
  const tabId = await findFR24Tab();
  if (!tabId) {
    throw new Error('FR24_TAB_NOT_FOUND');
  }

  const ready = await ensureContentScript(tabId);
  if (!ready) {
    throw new Error('FR24_SCRIPT_FAILED');
  }

  try {
    const response = await chrome.tabs.sendMessage(tabId, {
      type: 'FETCH_FLIGHTS',
      bounds,
    });

    if (!response) {
      throw new Error('FR24_NO_RESPONSE');
    }

    if (!response.ok) {
      throw new Error(response.error || 'Content script returned error');
    }

    return response.flights as Flight[];
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('FR24_')) {
      throw err;
    }
    throw new Error('FR24_COMM_ERROR');
  }
}
