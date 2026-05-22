export type Role = "Participant" | "Organizer" | "VenueAdmin" | "SystemAdmin";

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  startAt: string;
  endAt: string;
  capacity: number;
  status: "draft" | "published" | "closed" | "archived";
  registrations?: Array<{ id: string; status: string }>;
}

export interface Ticket {
  id: string;
  ticketCode: string;
  status: "active" | "checked_in" | "cancelled";
  checkedInAt?: string | null;
}

export interface Analytics {
  eventId: string;
  capacity: number;
  totalRegistrations: number;
  confirmedRegistrations: number;
  checkedIn: number;
  remainingSeats: number;
  capacityUsage: number;
}
