"use client";

import { setBookingStatus, setUserRole } from "@/actions";
import type { BookingStatus, Role } from "@/lib/types";
import { ChangeSelect } from "./change-select";

export function RoleSelect({ userId, name, role }: { userId: string; name: string; role: Role }) {
  return (
    <ChangeSelect
      label={`Role of ${name}`}
      value={role}
      done="Role changed"
      action={(v) => setUserRole(userId, v as Role)}
      options={[
        { value: "customer", label: "Customer" },
        { value: "owner", label: "Owner" },
        { value: "admin", label: "Admin", warning: `${name} will be able to manage every user, listing and rental.` },
      ]}
    />
  );
}

const NEXT: Partial<Record<BookingStatus, BookingStatus[]>> = {
  pending: ["cancelled"],
  confirmed: ["ongoing", "completed", "cancelled"],
  ongoing: ["completed", "cancelled"],
};
const LABEL: Record<BookingStatus, string> = {
  pending: "Pending", confirmed: "Confirmed", ongoing: "Ongoing", completed: "Completed", cancelled: "Cancelled",
};

export function BookingStatusSelect({ bookingId, status, paid }: { bookingId: string; status: BookingStatus; paid: boolean }) {
  const next = NEXT[status];
  if (!next) return null;
  const warnings: Partial<Record<BookingStatus, string>> = {
    cancelled: paid ? "The booking is cancelled and the full amount goes back to the customer’s card. This can’t be undone." : "The booking is cancelled. This can’t be undone.",
    completed: "The rental is marked as finished and the equipment becomes free. This can’t be undone.",
  };
  return (
    <ChangeSelect
      label="Change booking status"
      value={status}
      done="Booking updated"
      action={(v) => setBookingStatus(bookingId, v as BookingStatus)}
      options={[status, ...next].map((s) => ({ value: s, label: LABEL[s], warning: warnings[s] }))}
    />
  );
}
