import { useEffect, useMemo, useState } from "react";
import { useFetcher } from "react-router";

import type {
  RouteActionResponse,
  TurfBookingSnapshot,
  TurfBooking as TurfBookingRecord,
} from "~/data/moaDeck";

const VISIBLE_DAY_COUNT = 7;

type TurfBookingProps = {
  snapshot: TurfBookingSnapshot;
};

function formatDateLabel(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function formatBookedBy(booking: TurfBookingRecord) {
  return booking.organization || booking.name;
}

export function TurfBooking({ snapshot }: TurfBookingProps) {
  const fetcher = useFetcher<RouteActionResponse>();
  const turfAction =
    fetcher.data?.intent === "turf-booking" ? fetcher.data : undefined;
  const activeSnapshot = turfAction?.snapshot ?? snapshot;
  const [selectedDate, setSelectedDate] = useState(activeSnapshot.dates[0]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [visibleStartIndex, setVisibleStartIndex] = useState(0);
  const isSubmitting = fetcher.state !== "idle";
  const maxVisibleStart = Math.max(0, activeSnapshot.dates.length - VISIBLE_DAY_COUNT);
  const visibleDates = activeSnapshot.dates.slice(
    visibleStartIndex,
    visibleStartIndex + VISIBLE_DAY_COUNT,
  );
  const canMoveBackward = visibleStartIndex > 0;
  const canMoveForward = visibleStartIndex < maxVisibleStart;

  useEffect(() => {
    if (!activeSnapshot.dates.includes(selectedDate)) {
      setSelectedDate(activeSnapshot.dates[0]);
      setSelectedSlotId("");
    }
  }, [activeSnapshot.dates, selectedDate]);

  useEffect(() => {
    setVisibleStartIndex((startIndex) => Math.min(startIndex, maxVisibleStart));
  }, [maxVisibleStart]);

  const bookingsForDate = useMemo(() => {
    return activeSnapshot.bookings.filter((booking) => booking.date === selectedDate);
  }, [activeSnapshot.bookings, selectedDate]);

  const bookedBySlot = useMemo(() => {
    return new Map(bookingsForDate.map((booking) => [booking.slotId, booking]));
  }, [bookingsForDate]);

  const selectedSlot = activeSnapshot.slots.find((slot) => slot.id === selectedSlotId);
  const totalSlots = activeSnapshot.dates.length * activeSnapshot.slots.length;

  const moveVisibleRange = (direction: "backward" | "forward") => {
    const nextStartIndex =
      direction === "forward"
        ? Math.min(maxVisibleStart, visibleStartIndex + 1)
        : Math.max(0, visibleStartIndex - 1);
    const nextVisibleDates = activeSnapshot.dates.slice(
      nextStartIndex,
      nextStartIndex + VISIBLE_DAY_COUNT,
    );

    setVisibleStartIndex(nextStartIndex);

    if (!nextVisibleDates.includes(selectedDate)) {
      setSelectedDate(nextVisibleDates[0] ?? activeSnapshot.dates[0]);
      setSelectedSlotId("");
    }
  };

  return (
    <section className="turf-booking-section" id="turf-booking" aria-labelledby="turf-booking-title">
      <div className="turf-heading">
        <div>
          <p className="section-eyebrow">Turf booking</p>
          <h2 id="turf-booking-title">Book the final-floor turf</h2>
          <p>
            Visitors can review existing bookings, choose an open two-hour slot,
            and reserve the MOA Turf Arena for the rolling two-week window.
          </p>
        </div>
        <div className="turf-summary" aria-label="Turf booking summary">
          <div>
            <strong>{activeSnapshot.dates.length}</strong>
            <span>days open</span>
          </div>
          <div>
            <strong>{activeSnapshot.slots.length}</strong>
            <span>slots per day</span>
          </div>
          <div>
            <strong>{activeSnapshot.bookings.length}</strong>
            <span>booked slots</span>
          </div>
          <div>
            <strong>{totalSlots - activeSnapshot.bookings.length}</strong>
            <span>available</span>
          </div>
        </div>
      </div>

      <div className="turf-board">
        <div className="date-range-control">
          <button
            type="button"
            className={!canMoveBackward ? "is-hidden" : ""}
            disabled={!canMoveBackward}
            onClick={() => moveVisibleRange("backward")}
            aria-label="Show previous turf booking date range"
          >
            &lt;&lt;
          </button>
          <div className="date-rail" aria-label="Select booking date">
            {visibleDates.map((date) => {
              const absoluteIndex = activeSnapshot.dates.indexOf(date);

              return (
                <button
                  type="button"
                  key={date}
                  className={date === selectedDate ? "is-active" : ""}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedSlotId("");
                  }}
                >
                  <span>{absoluteIndex === 0 ? "Today" : formatDateLabel(date)}</span>
                  <strong>{date}</strong>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className={!canMoveForward ? "is-hidden" : ""}
            disabled={!canMoveForward}
            onClick={() => moveVisibleRange("forward")}
            aria-label="Show next turf booking date range"
          >
            &gt;&gt;
          </button>
        </div>

        <div className="slot-workspace">
          <div className="slot-grid" aria-label={`Slots for ${selectedDate}`}>
            {activeSnapshot.slots.map((slot) => {
              const booking = bookedBySlot.get(slot.id);
              const isBooked = Boolean(booking);
              const isSelected = selectedSlotId === slot.id;

              return (
                <button
                  type="button"
                  key={slot.id}
                  disabled={isBooked}
                  className={`${isBooked ? "is-booked" : "is-open"} ${
                    isSelected ? "is-selected" : ""
                  }`}
                  onClick={() => setSelectedSlotId(slot.id)}
                >
                  <span>{slot.label}</span>
                  <strong>{isBooked ? "Booked" : "Available"}</strong>
                  <em>{isBooked && booking ? formatBookedBy(booking) : slot.period}</em>
                </button>
              );
            })}
          </div>

          <aside className="turf-booking-panel">
            <p className="section-eyebrow">Reserve slot</p>
            <h3>{selectedSlot ? selectedSlot.label : "Select an available slot"}</h3>
            <fetcher.Form method="post" action="/?index" className="turf-form">
              <input type="hidden" name="intent" value="turf-booking" />
              <input type="hidden" name="date" value={selectedDate} />
              <input type="hidden" name="slotId" value={selectedSlotId} />

              <label htmlFor="turf-name">Name</label>
              <input
                id="turf-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Your name"
              />

              <label htmlFor="turf-email">Email</label>
              <input
                id="turf-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
              />

              <label htmlFor="turf-organization">Team / organization</label>
              <input
                id="turf-organization"
                name="organization"
                autoComplete="organization"
                placeholder="Brand, team, or event name"
              />

              <button type="submit" disabled={!selectedSlot || isSubmitting}>
                {isSubmitting ? "Booking..." : "Book turf slot"}
              </button>
            </fetcher.Form>
            {turfAction ? (
              <span
                className={`turf-message ${turfAction.ok ? "is-success" : "is-error"}`}
                role="status"
              >
                {turfAction.message}
              </span>
            ) : null}
          </aside>
        </div>

        <div className="booked-slots-panel">
          <div>
            <p className="section-eyebrow">Existing booked slots</p>
            <h3>{formatDateLabel(selectedDate)}</h3>
          </div>
          {bookingsForDate.length > 0 ? (
            <ul>
              {bookingsForDate.map((booking) => (
                <li key={booking.id}>
                  <strong>{booking.slotLabel}</strong>
                  <span>{formatBookedBy(booking)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No booked slots for this date yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
