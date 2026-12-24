import { Component, computed, inject } from '@angular/core';
import { Quake, Place } from '../quake';

@Component({
  selector: 'app-comparison',
  imports: [],
  templateUrl: './comparison.html',
  styleUrl: './comparison.css',
})
export class Comparison {
  quake = inject(Quake);

  places: Place[] = [
    { name: 'Tokyo', latitude: 35.68, longitude: 139.69 },
    { name: 'Santiago', latitude: -33.45, longitude: -70.67 },
    { name: 'Istanbul', latitude: 41.01, longitude: 28.98 },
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
}
