import { Component, computed, inject, effect, signal } from '@angular/core';
import { Quake, Place } from '../quake';

@Component({
  selector: 'app-comparison',
  imports: [],
  templateUrl: './comparison.html',
  styleUrl: './comparison.css',
})
export class Comparison {

  slow = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (!this.quake.quakes.isLoading()) return;
      const timer = setTimeout(() => this.slow.set(true), 4000);
      onCleanup(() => {
        clearTimeout(timer);
        this.slow.set(false);
      });
    });
  }

  quake = inject(Quake);

  places: Place[] = [
    { name: 'Beirut', latitude: 33.89, longitude: 35.5 },
    { name: 'Damascus', latitude: 33.51, longitude: 36.29 },
    { name: 'Amman', latitude: 31.95, longitude: 35.93 },
    { name: 'Cairo', latitude: 30.04, longitude: 31.24 },
    { name: 'Baghdad', latitude: 33.31, longitude: 44.37 },
    { name: 'Algiers', latitude: 36.75, longitude: 3.06 },
    { name: 'Marrakech', latitude: 31.63, longitude: -7.99 },
    { name: 'Tokyo', latitude: 35.68, longitude: 139.69 },
    { name: 'Santiago', latitude: -33.45, longitude: -70.67 },
    { name: 'Istanbul', latitude: 41.01, longitude: 28.98 },
    { name: 'Jakarta', latitude: -6.21, longitude: 106.85 },
    { name: 'Manila', latitude: 14.6, longitude: 120.98 },
    { name: 'Los Angeles', latitude: 34.05, longitude: -118.24 },
    { name: 'Mexico City', latitude: 19.43, longitude: -99.13 },
    { name: 'Athens', latitude: 37.98, longitude: 23.73 },
    { name: 'Wellington', latitude: -41.29, longitude: 174.78 },
  ];

  summary = computed(() => {
    const counts = this.quake.weeklyCounts();
    if (counts.length === 0) return null;

    const thisWeek = counts[0];
    const past = counts.slice(1);
    const quieter = past.filter((c) => c < thisWeek).length;
    const busier = past.filter((c) => c > thisWeek).length;
    let verdict = 'Typical';
    if (quieter >= 39) {
      verdict = 'Busier than usual';
    } else if (busier >= 39) {
      verdict = 'Quieter than usual';
    };
    return { thisWeek, quieter, busier, verdict };
  });

  choose(name: string) {
    const found = this.places.find((p) => p.name === name);
    if (found) this.quake.place.set(found);
  }

  chart = computed(() => {
    const counts = this.quake.weeklyCounts();
    const max = Math.max(1, ...counts);
    return [...counts].reverse().map((count) => ({ count, height: (count / max) * 100 }));
  });
}
