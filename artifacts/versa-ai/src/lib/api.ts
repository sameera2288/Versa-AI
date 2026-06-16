import { setAuthTokenGetter } from "@workspace/api-client-react";

const TOKEN_KEY = "versa-ai-token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

setAuthTokenGetter(() => getToken());

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(body.error ?? res.statusText);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as T;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  role: string;
  theme: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: UserProfile;
}

export interface UserStats {
  messagesTotal: number;
  messagesToday: number;
  pdfsUploaded: number;
  imagesUploaded: number;
  quizzesGenerated: number;
  flashcardsCreated: number;
  studyTimeMinutes: number;
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null;
  xp: number;
  level: number;
  weeklyGoalProgress: number;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  xpReward: number;
  unlocked: boolean;
  unlockedAt: string | null;
}

export interface ActivityItem {
  id: string;
  type: string;
  title: string;
  createdAt: string;
}

export interface DailyActivity {
  date: string;
  intensity: number;
  studyMinutes: number;
  messagesCount: number;
}

export const api = {
  register: (name: string, email: string, password: string) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    request<void>("/auth/logout", { method: "POST" }),

  me: () =>
    request<UserProfile>("/auth/me"),

  stats: () =>
    request<UserStats>("/users/me/stats"),

  achievements: () =>
    request<Achievement[]>("/achievements"),

  activity: (limit = 10) =>
    request<ActivityItem[]>(`/activity?limit=${limit}`),

  dailyActivity: (days = 84) =>
    request<DailyActivity[]>(`/activity/daily?days=${days}`),

  updateProfile: (data: { name?: string; avatarUrl?: string | null }) =>
    request<UserProfile>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  setTheme: (theme: string) =>
    request<UserProfile>("/themes/active", {
      method: "PATCH",
      body: JSON.stringify({ theme }),
    }),

  logActivity: (type: string, title: string) =>
    request<ActivityItem>("/activity", {
      method: "POST",
      body: JSON.stringify({ type, title }),
    }),
};
