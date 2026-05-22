import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { api } from "../services/api";
import type { Role, User } from "../services/types";

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (input: { email: string; password: string; fullName: string; role?: Role }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("eventflow_user");
    return raw ? (JSON.parse(raw) as User) : null;
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      async login(email, password) {
        const response = await api.login({ email, password });
        localStorage.setItem("eventflow_token", response.accessToken);
        localStorage.setItem("eventflow_user", JSON.stringify(response.user));
        setUser(response.user);
      },
      async register(input) {
        const response = await api.register(input);
        localStorage.setItem("eventflow_token", response.accessToken);
        localStorage.setItem("eventflow_user", JSON.stringify(response.user));
        setUser(response.user);
      },
      logout() {
        localStorage.removeItem("eventflow_token");
        localStorage.removeItem("eventflow_user");
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
