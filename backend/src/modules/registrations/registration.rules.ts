import { EventStatus } from "../events/event-status.enum";

export type RegistrationRuleFailure = "EVENT_NOT_PUBLISHED" | "DUPLICATE_REGISTRATION" | "EVENT_SOLD_OUT";

export class RegistrationRuleError extends Error {
  constructor(public readonly code: RegistrationRuleFailure) {
    super(code);
  }
}

interface RegistrationRuleInput {
  eventStatus: EventStatus;
  alreadyRegistered: boolean;
  confirmedCount: number;
  capacity: number;
}

export function assertCanRegister(input: RegistrationRuleInput): void {
  if (input.eventStatus !== EventStatus.Published) {
    throw new RegistrationRuleError("EVENT_NOT_PUBLISHED");
  }
  if (input.alreadyRegistered) {
    throw new RegistrationRuleError("DUPLICATE_REGISTRATION");
  }
  if (input.confirmedCount >= input.capacity) {
    throw new RegistrationRuleError("EVENT_SOLD_OUT");
  }
}
