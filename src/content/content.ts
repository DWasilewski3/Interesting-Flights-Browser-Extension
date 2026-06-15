declare global {
  interface Window { __IF_CONTENT_LOADED?: boolean }
}

if (!window.__IF_CONTENT_LOADED) {
  window.__IF_CONTENT_LOADED = true;

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'FETCH_FLIGHTS') {
      fetchFlights(message.bounds)
        .then((flights) => sendResponse({ ok: true, flights }))
        .catch((err) => sendResponse({ ok: false, error: err.message }));
      return true;
    }

    if (message.type === 'PING') {
      sendResponse({ ok: true });
      return true;
    }
  });
}

export {};

interface FetchBounds {
  north: number;
  south: number;
  west: number;
  east: number;
}

async function fetchFlights(bounds: FetchBounds) {
  const params = new URLSearchParams({
    bounds: `${bounds.north},${bounds.south},${bounds.west},${bounds.east}`,
    faa: '1',
    satellite: '1',
    mlat: '1',
    flarm: '1',
    adsb: '1',
    gnd: '0',
    air: '1',
    vehicles: '0',
    estimated: '0',
    maxage: '14400',
    gliders: '0',
    stats: '0',
  });

  const url = `https://data-cloud.flightradar24.com/zones/fcgi/feed.js?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Feed returned ${response.status}`);
  }

  const data: Record<string, unknown> = await response.json();
  return parseFeed(data);
}

interface RawFlight {
  id: string;
  callsign: string;
  registration?: string;
  aircraftType?: string;
  operator?: string;
  latitude: number;
  longitude: number;
  heading?: number;
  altitude?: number;
  speed?: number;
  squawk?: string;
  origin?: string;
  destination?: string;
}

function parseFeed(data: Record<string, unknown>): RawFlight[] {
  const flights: RawFlight[] = [];

  for (const [id, value] of Object.entries(data)) {
    if (id === 'full_count' || id === 'version' || id === 'stats' || !Array.isArray(value)) {
      continue;
    }

    const arr = value as unknown[];
    if (arr.length < 14) continue;

    const lat = Number(arr[1]);
    const lng = Number(arr[2]);
    if (!lat || !lng) continue;

    const callsign = ((arr[16] as string) || (arr[13] as string) || '').trim();
    if (!callsign) continue;

    flights.push({
      id,
      callsign,
      registration: ((arr[9] as string) || '').trim() || undefined,
      aircraftType: ((arr[8] as string) || '').trim() || undefined,
      operator: ((arr[18] as string) || '').trim() || undefined,
      latitude: lat,
      longitude: lng,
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
