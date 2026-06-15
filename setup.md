# Setup Guide

This guide walks through building the extension and loading it in Chrome or Edge for local development.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- Google Chrome or Microsoft Edge

## 1. Build the extension

From the project root:

```bash
npm install
npm run build
```

This creates a `dist/` folder with the packaged extension. Load that folder into your browser — not the project root.

For development with automatic rebuilds:

```bash
npm run dev
```

After each rebuild, reload the extension in your browser (see step 4 below).

## 2. Open the extensions page

**Chrome**

1. Open a new tab and go to `chrome://extensions`
2. Or open the menu (⋮) → **Extensions** → **Manage Extensions**

**Edge**

1. Open a new tab and go to `edge://extensions`
2. Or open the menu (⋯) → **Extensions** → **Manage extensions**

## 3. Enable Developer mode and load the extension

1. Turn on **Developer mode** using the toggle in the top-right corner of the extensions page.
2. Click **Load unpacked**.
3. In the file picker, select the **`dist`** folder inside this project.

   Example path:

   ```
   .../Interesting-Flights/dist
   ```

4. Confirm that **Interesting Flights** appears in your extensions list.

If Chrome asks you to confirm loading an unpacked extension, accept the prompt.

## 4. Pin the extension (recommended)

1. Click the puzzle-piece icon in the browser toolbar.
2. Find **Interesting Flights**.
3. Click the pin icon so the extension stays visible in the toolbar.

## 5. First use

1. Open [Flightradar24](https://www.flightradar24.com) in a tab and wait for the map to load.
2. Click the **Interesting Flights** extension icon.
3. The popup should connect to the FR24 tab and show scored flights.

If you see “Flightradar24 tab required”:

- Make sure an FR24 tab is open.
- Click **Retry connection**, or refresh the FR24 tab and try again.

## 6. After code changes

Whenever you change the extension source:

1. Run `npm run build` (or keep `npm run dev` running).
2. Go back to `chrome://extensions` or `edge://extensions`.
3. Click the **Reload** button on the Interesting Flights card.

If the popup still behaves oddly after a reload, refresh the Flightradar24 tab as well.

## Troubleshooting

| Problem | What to try |
|---------|-------------|
| Extension does not appear after Load unpacked | Make sure you selected the `dist` folder, not the repo root |
| “Flightradar24 tab required” with FR24 open | Refresh the FR24 tab, then click **Retry connection** in the popup |
| Changes not showing up | Run `npm run build`, reload the extension, then refresh FR24 |
| Build fails | Run `npm install` again, then `npm run build` |

## Uninstall

1. Open `chrome://extensions` or `edge://extensions`.
2. Find **Interesting Flights**.
3. Click **Remove**.
