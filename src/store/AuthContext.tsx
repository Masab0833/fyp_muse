import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { getMockUsers } from '../data/mock-users';
import type { MockUser } from '../types/user';

// The shared account list for the login and signup screens. The two
// screens are separate routes, so the list cannot travel as props: it
// lives in one Context at the root, per AGENTS.md. It starts from the
// bundled mock-users.json (validated at load); accounts created by
// signup are added in memory only and last while the app runs, since
// there is no backend yet. The signed-in user is kept here too, so the
// Home screen can greet them by name: the login and signup routes call
// signIn with the user id their form hands back, and Home reads
// currentUser. Nobody is signed in before login, so it starts null.
export type AccountsState = { ok: true; users: MockUser[] } | { ok: false };

type AuthContextValue = {
  accounts: AccountsState;
  addAccount: (name: string, email: string, password: string) => MockUser;
  currentUser: MockUser | null;
  signIn: (userId: string) => void;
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
  const [currentUser, setCurrentUser] = useState<MockUser | null>(null);

  // The list changes when signup adds an account, but signIn is
  // called later, from the form's delayed callback, so it cannot
  // close over the list from one render: it reads the latest list
  // from this ref instead. Without it, a brand-new account could
  // never sign in, because the id is not in the old list yet.
  const accountsRef = useRef<AccountsState>(accounts);
  useEffect(() => {
    accountsRef.current = accounts;
  }, [accounts]);

  const signIn = (userId: string) => {
    const current = accountsRef.current;
    if (!current.ok) {
      return;
    }
    const user = current.users.find((entry) => entry.id === userId);
    if (user !== undefined) {
      setCurrentUser(user);
    }
  };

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
    <AuthContext.Provider
      value={{ accounts, addAccount, currentUser, signIn }}
    >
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
