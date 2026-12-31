export type Role = "customer" | "owner" | "admin";
export type RentalType = "Daily" | "Weekly" | "Monthly";
export type EquipmentStatus = "pending" | "approved" | "rejected";
export type BookingStatus = "pending" | "confirmed" | "ongoing" | "completed" | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "refunded";

export const CATEGORIES = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
] as const;
export const RENTAL_TYPES: RentalType[] = ["Daily", "Weekly", "Monthly"];
export const CONDITIONS = ["New", "Excellent", "Good", "Fair"] as const;

export interface EquipmentCardData {
  _id: string;
  name: string;
  category: string;
  location: string;
  price: number;
  rentalType: RentalType;
  quantity: number;
  image: string;
  status: EquipmentStatus;
  freeNow: number;
  createdAt: string;
  timesRented?: number;
}

export interface Equipment extends Omit<EquipmentCardData, "freeNow"> {
  description: string;
  condition: string;
  brand: string;
  model: string;
  terms: string;
  ownerId: string;
  owner?: { name: string; email: string } | null;
}

export interface EquipmentDetails extends Omit<Equipment, "owner"> {
  freeNow: number;
  isFavorite: boolean;
  owner: { name: string; email: string; image?: string; phone?: string; createdAt: string; listed: number } | null;
  reviews: { _id: string; rating: number; comment: string; isDemo?: boolean; createdAt: string; customer?: string }[];
}

export interface Person {
  name: string;
  email: string;
  image?: string | null;
}

export interface Booking {
  _id: string;
  equipmentId: string;
  equipment: { name: string; image: string; category: string; price: number; rentalType: RentalType };
  startDate: string;
  endDate: string;
  days: number;
  units: number;
  quantity: number;
  amount: number;
  phone: string;
  address: string;
  notes: string;
  paymentStatus: PaymentStatus;
  status: BookingStatus;
  createdAt: string;
  checkoutUrl?: string | null;
  reviewed: boolean;
  customer?: Person;
  owner?: Person;
}

export interface Review {
  _id: string;
  rating: number;
  comment: string;
  isDemo?: boolean;
  createdAt: string;
  equipment?: string;
  customer: { name?: string; image?: string | null };
}

export interface UserRow extends Person {
  _id: string;
  role?: Role;
  phone?: string;
  address?: string;
  blocked?: boolean;
  createdAt: string;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
}
