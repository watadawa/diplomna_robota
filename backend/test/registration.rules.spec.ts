import { EventStatus } from "../src/modules/events/event-status.enum";
import { RegistrationRuleError, assertCanRegister } from "../src/modules/registrations/registration.rules";

describe("registration rules", () => {
  it("allows registration for published event with free capacity", () => {
    expect(() =>
      assertCanRegister({
        eventStatus: EventStatus.Published,
        alreadyRegistered: false,
        confirmedCount: 9,
        capacity: 10,
      }),
    ).not.toThrow();
  });

  it("blocks duplicate registration", () => {
    expect(() =>
      assertCanRegister({
        eventStatus: EventStatus.Published,
        alreadyRegistered: true,
        confirmedCount: 3,
        capacity: 10,
      }),
    ).toThrow(RegistrationRuleError);
  });

  it("blocks registration when event capacity is exhausted", () => {
    expect(() =>
      assertCanRegister({
        eventStatus: EventStatus.Published,
        alreadyRegistered: false,
        confirmedCount: 10,
        capacity: 10,
      }),
    ).toThrow("EVENT_SOLD_OUT");
  });
});
