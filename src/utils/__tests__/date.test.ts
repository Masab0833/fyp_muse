import { describe, expect, it } from '@jest/globals';
import { todayLine } from '../date';

describe('todayLine', () => {
  it('writes the date in plain words', () => {
    // 29 November 2026 is a Sunday.
    expect(todayLine(new Date(2026, 10, 29))).toBe(
      'Sunday, 29 November 2026',
    );
  });

  it('uses the first day of a month', () => {
    // 1 January 2027 is a Friday.
    expect(todayLine(new Date(2027, 0, 1))).toBe('Friday, 1 January 2027');
  });
});
