import { chipVariants } from "@heroui/styles";
import type { BookingStatus, EquipmentStatus, PaymentStatus } from "@/lib/types";

const LOOK: Record<BookingStatus | EquipmentStatus | PaymentStatus, { text: string; tone: string }> = {
  pending: { text: "Pending", tone: "warn" },
  approved: { text: "Approved", tone: "good" },
  rejected: { text: "Rejected", tone: "bad" },
  confirmed: { text: "Confirmed", tone: "good" },
  ongoing: { text: "Ongoing", tone: "good" },
  completed: { text: "Completed", tone: "plain" },
  cancelled: { text: "Cancelled", tone: "bad" },
  unpaid: { text: "Unpaid", tone: "warn" },
  paid: { text: "Paid", tone: "good" },
  refunded: { text: "Refunded", tone: "plain" },
};
const TONE: Record<string, string> = {
  good: "text-[var(--good)]",
  bad: "text-[var(--bad)]",
  warn: "text-[var(--warn)]",
  plain: "text-foreground",
};

export function StatusChip({ status }: { status: keyof typeof LOOK }) {
  const { text, tone } = LOOK[status];
  return (
    <span className={`${chipVariants({ size: "md" }).base()} rounded! font-semibold! ${TONE[tone]}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}
