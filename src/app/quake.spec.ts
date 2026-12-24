import { countByWeek } from './quake';

const WEEK = 7 * 24 * 60 * 60 * 1000;

describe('countByWeek', () => {
  it('groups times by week and ignores old ones', () => {
    const now = Date.now();
    const counts = countByWeek([now - 1000, now - WEEK - 1000, now - 60 * WEEK], now);
    expect(counts[0]).toBe(1);
    expect(counts[1]).toBe(1);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(2);
  });
});