# Is this week unusual?

Compares the last 7 days of earthquakes around a city with the previous 52 weeks, using the USGS catalog.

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