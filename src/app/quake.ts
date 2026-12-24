import { httpResource } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';

export interface Place {
  name: string;
  latitude: number;
  longitude: number;
}

interface QuakeResponse {
  features: { properties: { time: number; mag: number; place: string } }[];
}

const WEEK = 7 * 24 * 60 * 60 * 1000;

export function countByWeek(times: number[], now: number): number[] {
  // 53 boxes: [0] = the last 7 days, [1] to [52] = the weeks before
  const counts: number[] = new Array(53).fill(0);

  for (const time of times) {
    const week = Math.floor((now - time) / WEEK);
    if (week >= 0 && week < counts.length) {
      counts[week] += 1;
    }
  }

  return counts;
}

@Injectable({ providedIn: 'root' })
export class Quake {
  private now = Date.now();
  place = signal<Place>({ name: 'Beirut', latitude: 33.89, longitude: 35.5 });
  quakes = httpResource<QuakeResponse>(() => ({
    url: 'https://earthquake.usgs.gov/fdsnws/event/1/query',
    timeout: 15000,
    params: {
      format: 'geojson',
      latitude: this.place().latitude,
      longitude: this.place().longitude,
      maxradiuskm: 300,
      minmagnitude: 4,
      starttime: new Date(this.now - 53 * WEEK).toISOString(),
    },
  }));

  weeklyCounts = computed(() => {
    if (!this.quakes.hasValue()) return [];
    const times = this.quakes.value().features.map((f) => f.properties.time);
    return countByWeek(times, this.now);
  });
}