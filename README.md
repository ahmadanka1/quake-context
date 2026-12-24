# Is this week unusual?

Compares the last 7 days of earthquakes around a city with the previous 52 weeks, using the USGS catalog.

Live demo: https://quake-context.vercel.app/

## Prerequisites
Git, Node.js v24.23.0, npm 11.6.2 and an internet connection.

## Architecture
- `src/app/quake.ts`: fetches a year of data from USGS and counts it by week.
- `src/app/comparison/`: city picker, verdict and chart.
- Hosted on Vercel as a static site.

## Decisions
- No backend: the USGS API can be called from the browser and needs no key.
- Client rendering only, since the data loads live.
- Weekly counts, so this week is compared with periods of the same length.

## Tests
`npm test` checks the weekly grouping.

## Not included
The city list is fixed, and only the weekly grouping is tested.

## Run it
Requires Node.js v24.23.0 and npm 11.6.2. No environment variables or API key.

```bash
git clone https://github.com/ahmadanka1/quake-context.git
cd quake-context
npm install
npm start
```
Open http://localhost:4200.

## Slow and failing responses
A notice appears after 4 seconds, and requests stop after 15. To see the error, set DevTools → Network to "Offline", then change the place.

## Limits of the data
- Only magnitude 4+ within 300 km is counted.
- Detection and reporting vary by region and recent entries can be revised.
- Aftershocks can inflate a single week.
- "Unusual" means above or below at least 39 of 52 weeks, a threshold I chose.
- This does not predict earthquakes or measure risk.
- In places with few earthquakes, one event can be enough to count as "Busier than usual".