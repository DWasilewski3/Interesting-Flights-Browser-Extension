# Interesting Flights

A Chrome/Edge Manifest V3 browser extension that discovers the most interesting aircraft currently flying worldwide.

Click the extension icon to open a feed of unusual, rare, military, emergency, historical, or otherwise noteworthy aircraft — no Flightradar24 tab required.

## What It Does

Instead of searching for flights, you browse a continuously updating feed of scored aircraft. Think "Reddit for live aviation."

The extension fetches live flight data directly from Flightradar24's public data feed, scores every aircraft across 9 categories, and presents the most interesting ones in a ranked list with explanations.

### Scoring Categories

| Category | What It Detects | Score Range |
|----------|----------------|-------------|
| Emergency | Squawk 7500/7600/7700 | 300–500 |
| VIP | Air Force One, NASA, Government | 40–200 |
| Military | Military callsigns, operators, types | 30–50 |
| Historic | Warbirds, museum aircraft, display teams | 50–100 |
| Rare | Unusual aircraft types (An-124, A380, B-2) | 10–100 |
| Orbit | Circular/racetrack patterns | 40 |
| Route | Rare origins/destinations | 25–50 |
| Altitude | Unusual altitude for aircraft class | 5–20 |
| Speed | Exceptionally fast or supersonic | 8–20 |

## Installation

### Development

```bash
npm install
npm run dev      # Watch mode
npm run build    # Production build → dist/
npm test         # Run all tests
```

### Load in Chrome/Edge

1. Run `npm run build`
2. Open `chrome://extensions` (or `edge://extensions`)
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the `dist/` folder
6. Click the extension icon on any page to open

## Usage

1. Click the extension icon in your toolbar
2. Browse the ranked list of interesting flights
3. Select a region (Worldwide, North America, Europe, etc.)
4. Use category tabs to filter (Military, Emergency, Rare, etc.)
5. Click any flight to see full details and reasons
6. Click "View on Flightradar24" to open in FR24
7. Adjust scoring and display via Settings

## Architecture

```
src/
├── background/       Service worker
├── popup/            Main application UI
│   ├── App.tsx       Root component
│   ├── store.ts      Zustand state management
│   └── components/   Header, FlightList, FlightCard, FlightDetail, Settings
├── scoring/          Modular scoring engine (9 categories)
├── services/         FR24 API data fetcher
├── data/             Local JSON databases (aircraft, military, VIP, routes)
└── shared/           Types, constants
```

### Key Design Decisions

- **Popup-based UI** — self-contained, works on any page, no content script injection
- **Direct API fetch** — fetches from FR24's public data feed, no tab required
- **Modular scoring** — each category is independent, returns `{ points, reason }`
- **Local-only** — no backend, no API keys, no accounts
- **Region selection** — scan specific areas or the entire world
- **Zustand** for reactive state

## Configuration

All settings persist via `chrome.storage.local`:

| Setting | Default | Description |
|---------|---------|-------------|
| Minimum Score | 20 | Hide flights below this threshold |
| Refresh Rate | 5s | How often to re-fetch |
| Enable Military | ✓ | Score military aircraft |
| Enable Emergencies | ✓ | Score emergency squawks |
| Enable Historic | ✓ | Score warbirds/museum aircraft |
| Enable Rare | ✓ | Score rare types |
| Compact Mode | ✗ | Condensed list view |

## Tech Stack

- **TypeScript** — Full type safety
- **React 18** — UI
- **Tailwind CSS** — Styling (prefixed `if-`)
- **Zustand** — State management
- **Vite + CRXJS** — Build tooling
- **Vitest** — Unit testing

## License

MIT
