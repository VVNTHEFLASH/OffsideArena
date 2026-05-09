import type { TurfBooking, TurfBookingSnapshot, TurfSlot } from "~/data/moaDeck";

declare global {
  var __moaTurfBookings: TurfBooking[] | undefined;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const BOOKING_WINDOW_DAYS = 14;

export const turfSlots: TurfSlot[] = [
  { id: "08:00", label: "8:00 AM - 10:00 AM", period: "Morning" },
  { id: "10:00", label: "10:00 AM - 12:00 PM", period: "Morning" },
  { id: "12:00", label: "12:00 PM - 2:00 PM", period: "Afternoon" },
  { id: "14:00", label: "2:00 PM - 4:00 PM", period: "Afternoon" },
  { id: "16:00", label: "4:00 PM - 6:00 PM", period: "Evening" },
  { id: "18:00", label: "6:00 PM - 8:00 PM", period: "Evening" },
  { id: "20:00", label: "8:00 PM - 10:00 PM", period: "Night" },
];

type CreateTurfBookingArgs = {
  date: string;
  slotId: string;
  name: string;
  email: string;
  organization: string;
};

function toISODate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseISODate(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function addDays(date: string, days: number) {
  return toISODate(new Date(parseISODate(date).getTime() + days * DAY_MS));
}

export function getTurfBookingDates() {
  const today = toISODate(new Date());

  return Array.from({ length: BOOKING_WINDOW_DAYS }, (_, index) =>
    addDays(today, index),
  );
}

function createSeedBooking(
  date: string,
  slotId: string,
  name: string,
  organization: string,
): TurfBooking {
  const slot = turfSlots.find((candidate) => candidate.id === slotId) ?? turfSlots[0];

  return {
    id: `seed-${date}-${slotId}`,
    date,
    slotId: slot.id,
    slotLabel: slot.label,
    name,
    email: "bookings@moa-demo.local",
    organization,
    createdAt: new Date(`${date}T08:00:00`).toISOString(),
  };
}

function getStore() {
  if (!globalThis.__moaTurfBookings) {
    const dates = getTurfBookingDates();

    globalThis.__moaTurfBookings = [
      createSeedBooking(dates[1], "10:00", "MOA Sports Team", "Youth soccer clinic"),
      createSeedBooking(dates[2], "18:00", "Brand Events", "Sneaker launch tournament"),
      createSeedBooking(dates[5], "14:00", "Corporate Events", "Wellness league showcase"),
      createSeedBooking(dates[8], "16:00", "Community Program", "Family sports afternoon"),
    ];
  }

  return globalThis.__moaTurfBookings;
}

export function getTurfBookingSnapshot(): TurfBookingSnapshot {
  const dates = getTurfBookingDates();
  const dateSet = new Set(dates);
  const bookings = getStore()
    .filter((booking) => dateSet.has(booking.date))
    .sort((left, right) =>
      `${left.date}-${left.slotId}`.localeCompare(`${right.date}-${right.slotId}`),
    );

  return {
    dates,
    slots: turfSlots,
    bookings,
  };
}

export function isDateInTurfWindow(date: string) {
  return getTurfBookingDates().includes(date);
}

export function getTurfSlot(slotId: string) {
  return turfSlots.find((slot) => slot.id === slotId);
}

export function isTurfSlotBooked(date: string, slotId: string) {
  return getStore().some(
    (booking) => booking.date === date && booking.slotId === slotId,
  );
}

export function createTurfBooking({
  date,
  slotId,
  name,
  email,
  organization,
}: CreateTurfBookingArgs) {
  const slot = getTurfSlot(slotId);

  if (!slot) {
    throw new Error("Selected turf slot does not exist.");
  }

  if (!isDateInTurfWindow(date)) {
    throw new Error("Choose a date within the next two weeks.");
  }

  if (isTurfSlotBooked(date, slotId)) {
    throw new Error("That turf slot is already booked.");
  }

  const booking: TurfBooking = {
    id: `turf-${date}-${slotId}-${Date.now()}`,
    date,
    slotId,
    slotLabel: slot.label,
    name,
    email,
    organization,
    createdAt: new Date().toISOString(),
  };

  getStore().push(booking);

  return booking;
}
