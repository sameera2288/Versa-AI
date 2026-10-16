import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { api, type UserProfile, type UserStats, getToken, setToken, clearToken } from "./api";

const USER_KEY = "versa-ai-user";

interface AuthState {
  user: UserProfile | null;
  stats: UserStats | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, theme?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshStats: () => Promise<void>;
  updateUser: (u: UserProfile) => void;
}

const AuthContext = createContext<AuthState | null>(null);

function loadCachedUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

function cacheUser(user: UserProfile | null): void {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(USER_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() =>
    import.meta.env.DEV ? null : loadCachedUser()
  );
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(
    !import.meta.env.DEV && !!getToken() && !loadCachedUser()
  );

  const updateUser = useCallback((u: UserProfile) => {
    setUser(u);
    cacheUser(u);
  }, []);

  const refreshStats = useCallback(async () => {
    if (!getToken()) return;
    try {
      const s = await api.stats();
      setStats(s);
    } catch {
      // silently ignore
    }
  }, []);

  useEffect(() => {
    if (import.meta.env.DEV) {
      clearToken();
      cacheUser(null);
      setUser(null);
      setStats(null);
      setIsLoading(false);
      return;
    }

    const token = getToken();
    if (!token) {
      setIsLoading(false);
      return;
    }
    (async () => {
      try {
        const [me, s] = await Promise.all([api.me(), api.stats()]);
        updateUser(me);
        setStats(s);
      } catch {
        clearToken();
        cacheUser(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [updateUser]);

  const login = useCallback(async (email: string, password: string) => {
    const { accessToken, user: u } = await api.login(email, password);
    setToken(accessToken);
    updateUser(u);
    const s = await api.stats().catch(() => null);
    if (s) setStats(s);
  }, [updateUser]);

  const register = useCallback(async (name: string, email: string, password: string, theme?: string) => {
    const { accessToken, user: u } = await api.register(name, email, password);
    setToken(accessToken);
    const userWithTheme = theme ? { ...u, theme } : u;
    updateUser(userWithTheme);
    if (theme) {
      api.setTheme(theme).catch(() => {});
    }
    const s = await api.stats().catch(() => null);
    if (s) setStats(s);
  }, [updateUser]);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    clearToken();
    cacheUser(null);
    setUser(null);
    setStats(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        isLoading,
        isAuthenticated: !!user && !!getToken(),
        login,
        register,
        logout,
        refreshStats,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
