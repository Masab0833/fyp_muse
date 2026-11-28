import type { MockUser } from '../types/user';

// Plain comparison against the bundled test accounts. There is no
// hashing here on purpose: these are test logins only, and the real
// backend with proper password storage comes later.
export type LoginResult = { ok: true; user: MockUser } | { ok: false };

export function checkLogin(
  email: string,
  password: string,
  users: MockUser[],
): LoginResult {
  const typedEmail = email.trim().toLowerCase();
  const user = users.find(
    (candidate) => candidate.email.toLowerCase() === typedEmail,
  );
  if (user !== undefined && user.password === password) {
    return { ok: true, user };
  }
  return { ok: false };
}
