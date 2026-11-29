import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { getMockUsers } from '../data/mock-users';
import type { MockUser } from '../types/user';

// The shared account list for the login and signup screens. The two
// screens are separate routes, so the list cannot travel as props: it
// lives in one Context at the root, per AGENTS.md. It starts from the
// bundled mock-users.json (validated at load); accounts created by
// signup are added in memory only and last while the app runs, since
// there is no backend yet. The signed-in user is not kept here: the
// routes pass the user id through their callbacks, and home does not
// need it yet.
export type AccountsState = { ok: true; users: MockUser[] } | { ok: false };

type AuthContextValue = {
  accounts: AccountsState;
  addAccount: (name: string, email: string, password: string) => MockUser;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<AccountsState>(() => {
    try {
      return { ok: true, users: getMockUsers() };
    } catch {
      return { ok: false };
    }
  });

  const addAccount = (
    name: string,
    email: string,
    password: string,
  ): MockUser => {
    const user: MockUser = {
      id: `user-${Math.random().toString(36).slice(2, 10)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };
    setAccounts((current) => {
      if (!current.ok) {
        return current;
      }
      return { ok: true, users: [...current.users, user] };
    });
    return user;
  };

  return (
    <AuthContext.Provider value={{ accounts, addAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (value === null) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return value;
}
