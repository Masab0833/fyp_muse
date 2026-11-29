import { describe, expect, it } from '@jest/globals';
import { firstNameOf } from '../user';

describe('firstNameOf', () => {
  it('takes the first word of a full name', () => {
    expect(firstNameOf('Muhammad Masab')).toBe('Muhammad');
  });

  it('keeps a single-word name as it is', () => {
    expect(firstNameOf('Ali')).toBe('Ali');
  });

  it('falls back to there for a blank name', () => {
    expect(firstNameOf('   ')).toBe('there');
  });
});
