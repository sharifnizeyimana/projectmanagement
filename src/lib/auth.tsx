import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { loginUser } from "./api";
import { supabase } from "./supabase";

export type User = {
  email: string;
  name: string;
};

type AuthContextValue = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isInitializing: boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "pm_mvp_auth_v1";
const BACKEND = import.meta.env.VITE_BACKEND ?? "json";
const useSupabase = BACKEND === "supabase" && supabase;

const loadUser = (): User | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    if (!parsed || typeof parsed.email !== "string" || typeof parsed.name !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
};

const saveUser = (user: User | null) => {
  try {
    if (!user) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage errors in demo mode.
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => (useSupabase ? null : loadUser()));
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(useSupabase ? true : false);

  useEffect(() => {
    if (!useSupabase) return;
    if (!supabase) return;
    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) return;
      const sessionUser = data.session?.user;
      if (sessionUser) {
        const name = sessionUser.user_metadata?.name || sessionUser.email?.split("@")[0] || "User";
        setUser({ email: sessionUser.email ?? "", name });
      }
      setIsInitializing(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user;
      if (sessionUser) {
        const name = sessionUser.user_metadata?.name || sessionUser.email?.split("@")[0] || "User";
        setUser({ email: sessionUser.email ?? "", name });
      } else {
        setUser(null);
      }
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (!email.trim()) return false;
    setIsLoading(true);
    try {
      const next = await loginUser(email, password);
      if (!next) return false;
      setUser(next);
      if (!useSupabase) saveUser(next);
      return true;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    if (supabase) {
      supabase.auth.signOut().catch(() => undefined);
    }
    setUser(null);
    if (!useSupabase) saveUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, login, logout, isLoading, isInitializing }),
    [user, login, logout, isLoading, isInitializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
