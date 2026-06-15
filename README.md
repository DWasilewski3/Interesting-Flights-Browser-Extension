# Interesting Flights

A Chrome/Edge Manifest V3 browser extension that discovers the most interesting aircraft currently flying worldwide.

Click the extension icon to open a ranked feed of unusual, rare, military, emergency, historical, or otherwise noteworthy aircraft.

**Setup:** See [setup.md](setup.md) for build steps, enabling Developer mode, and loading the `dist/` folder in Chrome or Edge.

## What It Does

Instead of searching for flights, you browse a continuously updating feed of scored aircraft. Think "Reddit for live aviation."

The extension reads live flight data through an open Flightradar24 tab, scores aircraft across 9 categories, and presents the most interesting ones in a ranked list with explanations.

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

## Development

```bash
npm install
npm run dev      # Watch mode
npm run build    # Production build → dist/
npm test         # Run all tests
```

## Usage

1. Open [Flightradar24](https://www.flightradar24.com) in a tab.
2. Click the extension icon in your toolbar.
3. Browse the ranked list of interesting flights.
4. Select a region (Worldwide, North America, Europe, etc.).
5. Use category tabs to filter (Military, Emergency, Rare, etc.).
6. Click any flight to see full details and reasons.
7. Click "View on Flightradar24" to open that aircraft on FR24.
8. Adjust scoring and display via Settings.

## Architecture

```
src/
├── background/       Service worker
├── content/          FR24 content script (same-origin data fetch)
├── popup/            Main application UI
│   ├── App.tsx       Root component
│   ├── store.ts      Zustand state management
│   └── components/   Header, FlightList, FlightCard, FlightDetail, Settings
├── scoring/          Modular scoring engine (9 categories)
├── services/         Popup ↔ content script messaging
├── data/             Local JSON databases (aircraft, military, VIP, routes)
└── shared/           Types, constants
```

### Key Design Decisions

- **Popup-based UI** — self-contained panel opened from the toolbar
- **FR24 tab bridge** — content script fetches FR24 data without CORS issues
- **On-demand injection** — programmatic injection if the FR24 tab was open before the extension loaded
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
