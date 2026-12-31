import type { RentalType } from "./types";

export const money = (n: number) => `৳${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

/** Shorter money for charts: ৳12k, ৳1.5M */
export const shortMoney = (n: number) =>
  `৳${n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 })}`;

export const UNIT: Record<RentalType, string> = { Daily: "day", Weekly: "week", Monthly: "month" };

export const plural = (n: number, word: string) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;

/** Works for full timestamps (shown in Bangladesh time) and for plain dates. */
export function day(value: string): string {
  const plain = value.length === 10;
  return new Date(plain ? `${value}T00:00:00Z` : value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: plain ? "UTC" : "Asia/Dhaka",
  });
}

export const monthName = (value: string) =>
  new Date(`${value}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });

/** Today in Bangladesh, as YYYY-MM-DD. */
export const today = () => new Date(Date.now() + 6 * 3_600_000).toISOString().slice(0, 10);

const DAYS: Record<RentalType, number> = { Daily: 1, Weekly: 7, Monthly: 30 };

/** Mirrors the API's price rule so the form can show the total. The API always calculates it again. */
export function quote(price: number, type: RentalType, start: string, end: string, quantity: number) {
  const days = Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86_400_000) + 1;
  if (!(days > 0)) return null;
  const units = Math.ceil(days / DAYS[type]);
  return { days, units, amount: price * units * quantity };
}
