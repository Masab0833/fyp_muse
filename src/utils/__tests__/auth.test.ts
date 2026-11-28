import { describe, expect, it } from '@jest/globals';
import type { MockUser } from '../../types/user';
import { checkLogin } from '../auth';

const users: MockUser[] = [
  {
    id: 'demo',
    name: 'Demo traveller',
    email: 'demo@safesafar.app',
    password: 'demo1234',
  },
  {
    id: 'masab',
    name: 'Muhammad Masab',
    email: 'masab@safesafar.app',
    password: 'hunza2026',
  },
];

describe('checkLogin', () => {
  it('accepts a correct email and password', () => {
    expect(checkLogin('demo@safesafar.app', 'demo1234', users)).toEqual({
      ok: true,
      user: users[0],
    });
  });

  it('rejects a wrong password', () => {
    expect(checkLogin('demo@safesafar.app', 'wrong', users)).toEqual({
      ok: false,
    });
  });

  it('rejects an unknown email', () => {
    expect(checkLogin('nobody@safesafar.app', 'demo1234', users)).toEqual({
      ok: false,
    });
  });

  it('ignores case and surrounding spaces in the email', () => {
    expect(checkLogin('  Demo@SafeSafar.app ', 'demo1234', users).ok).toBe(true);
  });

  it('rejects an empty email or password', () => {
    expect(checkLogin('', 'demo1234', users)).toEqual({ ok: false });
    expect(checkLogin('demo@safesafar.app', '', users)).toEqual({ ok: false });
  });
});
