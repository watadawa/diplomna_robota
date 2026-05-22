import { TicketStatus } from "../src/modules/tickets/ticket-status.enum";
import { TicketRuleError, assertCanCheckIn, generateTicketCode } from "../src/modules/tickets/ticket.rules";

describe("ticket rules", () => {
  it("allows active ticket check-in", () => {
    expect(() => assertCanCheckIn(TicketStatus.Active)).not.toThrow();
  });

  it("blocks repeated check-in", () => {
    expect(() => assertCanCheckIn(TicketStatus.CheckedIn)).toThrow(TicketRuleError);
  });

  it("generates stable ticket code from event and registration ids", () => {
    expect(
      generateTicketCode("11111111-aaaa-bbbb-cccc-222222222222", "33333333-dddd-eeee-ffff-444444444444"),
    ).toBe("EVT-11111111-33333333");
  });
});
