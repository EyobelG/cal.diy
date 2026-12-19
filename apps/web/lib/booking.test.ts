import { describe, expect, test, vi } from "vitest";

import { handleSeatsEventTypeOnBooking } from "./booking";

vi.mock("@calcom/prisma", () => ({
  default: {
    bookingSeat: {
      findUnique: vi.fn(),
    },
  },
}));

describe("handleSeatsEventTypeOnBooking", () => {
  test("preserves existing responses for unseated bookings created before Offer seats was enabled", async () => {
    const bookingInfo = {
      responses: { name: "Sky Sample", email: "sky@example.com" },
      attendees: [{ name: "Sky Sample", email: "sky@example.com", phoneNumber: null }],
      seatsReferences: [],
    };

    await handleSeatsEventTypeOnBooking(
      {
        seatsPerTimeSlot: 5,
        seatsShowAttendees: false,
        seatsShowAvailabilityCount: true,
      },
      bookingInfo,
      undefined,
      true
    );

    expect(bookingInfo.responses).toEqual({ name: "Sky Sample", email: "sky@example.com" });
  });

  test("clears top-level responses when a booking has seated references and no seatReferenceUid is selected", async () => {
    const bookingInfo = {
      responses: { name: "Should Clear" },
      attendees: [{ name: "Sky Sample", email: "sky@example.com", phoneNumber: null }],
      seatsReferences: [{ referenceUid: "seat-123" }],
    };

    await handleSeatsEventTypeOnBooking(
      {
        seatsPerTimeSlot: 5,
        seatsShowAttendees: false,
        seatsShowAvailabilityCount: true,
      },
      bookingInfo,
      undefined,
      true
    );

    expect(bookingInfo.responses).toEqual({});
  });
});
