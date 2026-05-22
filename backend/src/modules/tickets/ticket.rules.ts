import { TicketStatus } from "./ticket-status.enum";

export type TicketCheckInFailure = "TICKET_ALREADY_USED" | "TICKET_CANCELLED";

export class TicketRuleError extends Error {
  constructor(public readonly code: TicketCheckInFailure) {
    super(code);
  }
}

export function assertCanCheckIn(status: TicketStatus): void {
  if (status === TicketStatus.CheckedIn) {
    throw new TicketRuleError("TICKET_ALREADY_USED");
  }
  if (status === TicketStatus.Cancelled) {
    throw new TicketRuleError("TICKET_CANCELLED");
  }
}

export function generateTicketCode(eventId: string, registrationId: string): string {
  return `EVT-${eventId.slice(0, 8).toUpperCase()}-${registrationId.slice(0, 8).toUpperCase()}`;
}
