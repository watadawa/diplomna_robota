import type { Analytics, EventItem, Role, Ticket, User } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

interface AuthResponse {
  accessToken: string;
  user: User;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("eventflow_token");
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload?.error?.message ?? payload?.message ?? response.statusText);
  }

  return response.json() as Promise<T>;
}

export const api = {
  register(input: { email: string; password: string; fullName: string; role?: Role }) {
    return request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  login(input: { email: string; password: string }) {
    return request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  listEvents() {
    return request<EventItem[]>("/events");
  },

  getEvent(id: string) {
    return request<EventItem>(`/events/${id}`);
  },

  createEvent(input: Partial<EventItem>) {
    return request<EventItem>("/events", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  publishEvent(id: string) {
    return request<EventItem>(`/events/${id}/publish`, { method: "POST" });
  },

  registerForEvent(eventId: string) {
    return request<{ registration: unknown; ticket: Ticket }>(`/events/${eventId}/register`, {
      method: "POST",
    });
  },

  checkIn(ticketCode: string) {
    return request<Ticket>("/tickets/check-in", {
      method: "POST",
      body: JSON.stringify({ ticketCode }),
    });
  },

  getAnalytics(eventId: string) {
    return request<Analytics>(`/events/${eventId}/analytics`);
  },
};
