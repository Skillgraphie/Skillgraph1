import { createContext, useContext, useState, type ReactNode } from "react";

const DEMO_EMAIL = "team@skillgraph.dev";
const DEMO_PASSWORD = "SkillGraph2026!";
const STORAGE_KEY = "sg_demo_auth";

interface DemoUser {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): DemoUser | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as DemoUser) : null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(readStoredUser);

  const login = (email: string, password: string) => {
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      return false;
    }
    const demoUser: DemoUser = { name: "Demo User", email: DEMO_EMAIL };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
