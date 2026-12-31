"use server";

import { revalidatePath } from "next/cache";
import { api, ApiError } from "@/lib/api";
import type { BookingStatus, Role } from "@/lib/types";

export type Result<T = unknown> = { ok: true; data: T } | { ok: false; message: string };

/** Every change goes through here, so forms always get a clear answer instead of a crash. */
async function run<T>(work: () => Promise<T>, ...paths: string[]): Promise<Result<T>> {
  try {
    const data = await work();
    for (const path of paths) revalidatePath(path);
    return { ok: true, data };
  } catch (err) {
    if (err instanceof ApiError) return { ok: false, message: err.message };
    console.error(err);
    return { ok: false, message: "We could not reach the server. Please try again." };
  }
}

const id = (value: string) => encodeURIComponent(value);

export async function setFavorite(equipmentId: string, on: boolean) {
  return run(
    () => api(`/favorites/${id(equipmentId)}`, { method: on ? "PUT" : "DELETE" }),
    "/dashboard/favorites",
    `/equipment/${equipmentId}`,
  );
}

export async function checkAvailability(equipmentId: string, start: string, end: string) {
  return run(() =>
    api<{ free: number }>(`/equipment/${id(equipmentId)}/availability?start=${id(start)}&end=${id(end)}`),
  );
}

export interface BookingInput {
  equipmentId: string;
  startDate: string;
  endDate: string;
  quantity: number;
  phone: string;
  address: string;
  notes: string;
}

export async function createBooking(input: BookingInput) {
  return run(
    () => api<{ bookingId: string; checkoutUrl: string }>("/bookings", { method: "POST", body: input }),
    "/dashboard/my-rentals",
  );
}

export async function cancelBooking(bookingId: string) {
  return run(() => api(`/bookings/${id(bookingId)}/cancel`, { method: "POST" }), "/dashboard/my-rentals");
}

export async function setBookingStatus(bookingId: string, status: BookingStatus) {
  return run(
    () => api(`/bookings/${id(bookingId)}/status`, { method: "PATCH", body: { status } }),
    "/dashboard/all-rentals",
  );
}

export async function addReview(input: { bookingId: string; rating: number; comment: string }) {
  return run(() => api("/reviews", { method: "POST", body: input }), "/dashboard/my-rentals", "/");
}

export async function saveEquipment(equipmentId: string | null, input: Record<string, unknown>) {
  return run(
    () =>
      equipmentId
        ? api(`/equipment/${id(equipmentId)}`, { method: "PUT", body: input })
        : api("/equipment", { method: "POST", body: input }),
    "/dashboard/my-equipment",
    "/dashboard/all-equipment",
    "/equipment",
  );
}

export async function setEquipmentStatus(equipmentId: string, status: "approved" | "rejected") {
  return run(
    () => api(`/equipment/${id(equipmentId)}/status`, { method: "PATCH", body: { status } }),
    "/dashboard/all-equipment",
    "/equipment",
    "/",
  );
}

export async function deleteEquipment(equipmentId: string) {
  return run(
    () => api(`/equipment/${id(equipmentId)}`, { method: "DELETE" }),
    "/dashboard/my-equipment",
    "/dashboard/all-equipment",
    "/equipment",
  );
}

export async function saveProfile(input: { name: string; image: string; phone: string; address: string }) {
  return run(async () => {
    await api("/users/me", { method: "PATCH", body: input });
    revalidatePath("/", "layout");
  });
}

export async function setUserRole(userId: string, role: Role) {
  return run(() => api(`/users/${id(userId)}/role`, { method: "PATCH", body: { role } }), "/dashboard/all-users");
}

export async function setUserBlocked(userId: string, blocked: boolean) {
  return run(() => api(`/users/${id(userId)}/block`, { method: "PATCH", body: { blocked } }), "/dashboard/all-users");
}

export async function deleteUser(userId: string) {
  return run(() => api(`/users/${id(userId)}`, { method: "DELETE" }), "/dashboard/all-users");
}
