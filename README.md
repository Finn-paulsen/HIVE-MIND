# HIVE-MIND

A map of 200 infrastructure sites, mostly in Germany, with a simulated control panel for each building type. A hobby project built with React, Leaflet, MUI and Zustand. The interface is in German.

![Map with clustered sites, search, filters and layer list](docs/screenshot.png)

> **Everything is simulated.** The gauges show made-up numbers. There is no connection to any real system.

## What it does

- **Map** with clustered markers, heatmap, connection lines and optional overlays for borders, roads, railways and topography
- **Search** by name, airport code or coordinates
- **Filters** by building type, status and country, plus CSV export
- **17 control panels**, from power plant to town hall, with gauges, switches and tabs

## Run it

```bash
npm install
npm run dev
```

Open the address shown in the terminal and click the brain. `npm run build` creates the production version, `npm run lint` checks the code.

## Where things are

| Path | Content |
|------|---------|
| `src/App.jsx` | Layout, map, filtering |
| `src/components/terminals/` | Control panels and their gauges and switches |
| `src/search/` | Search field and coordinate parser |
| `src/assets/AssetDrawer.jsx` | Site details |
| `src/state/hive.js` | Shared state |
| `public/data/locations.json`, `src/data/assets.js` | The sites |

To add a site, add an entry to `public/data/locations.json`.

## Search

The search field understands:

| Mode | Example | Behavior |
|------|---------|----------|
| Text / Name | `Berlin`, `Heathrow` | Matches asset name, description, tags |
| Code identifier | `LHR`, `EDDF` | Matches IATA or ICAO codes in asset data |
| Decimal coordinates | `52.5, 13.4` or `52.5 13.4` | Navigates map to coordinates |
| Directional decimal | `N52.5 E13.4` | Navigates map to coordinates |
| DMS coordinates | `52°30'N 13°24'E` | Navigates map to coordinates |

Search is debounced (300 ms). Results are grouped by category. Keyboard navigation (Arrow Up/Down, Enter, Escape) is supported.

---

## Layer / Category Model

Layers are managed in the Zustand store (`activeLayers`) and toggled via `LayerManager`. Each asset belongs to a category that maps to a layer:

| Layer Key | Asset Categories |
|-----------|-----------------|
| `airports` | airport |
| `rail` | rail, metro |
| `energy` | energy |
| `datacenters` | datacenter, server |
| `power` | power |
| `water` | water |
| `hospital` | hospital |
| `police` | police |
| `military` | military |
| `banks` | bank |

---

## Asset Data Model

Assets are defined in `src/data/assets.js` with the following normalized structure:

```js
/**
 * @typedef {Object} Asset
 * @property {string} id
 * @property {string} name
 * @property {string} category        // airport | rail | bank | energy | datacenter | ...
 * @property {[number, number]} coordinates  // [lat, lon]
 * @property {string[]} tags
 * @property {string} source          // data provider / attribution
 * @property {string} updatedAt       // ISO date string
 * @property {number} confidence      // 0–1, shown as colored badge in drawer
 * @property {string} [description]
 * @property {string} [status]        // active | critical | offline
 * @property {Object} [codes]         // { iata, icao, ... }
 * @property {string} [country]
 */
```

The `normalizeLocation()` helper converts the legacy `locations.json` format to this schema.

## Map data

Satellite images and overlays by Esri. Railway layer by OpenRailwayMap (CC-BY-SA 2.0), based on data from OpenStreetMap contributors.
