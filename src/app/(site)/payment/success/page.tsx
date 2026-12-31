import { CircleCheck, CircleX } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { api, ApiError } from "@/lib/api";
import { day, money } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment" };

interface Receipt {
  equipment: { name: string };
  startDate: string;
  endDate: string;
  quantity: number;
  amount: number;
  transactionId?: string;
  paidAt?: string;
}

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const sessionId = (await searchParams).session_id ?? "";
  await requireUser(`/payment/success?session_id=${encodeURIComponent(sessionId)}`);

  let receipt: Receipt | null = null;
  let problem = "";
  try {
    receipt = await api<Receipt>("/payments/confirm", { method: "POST", body: { sessionId } });
  } catch (err) {
    if (!(err instanceof ApiError)) throw err;
    problem = err.message;
  }

  if (!receipt) {
    return (
      <div className="wrap max-w-[34rem]! py-16 text-center">
        <CircleX size={56} className="mx-auto text-[var(--bad)]" aria-hidden />
        <h1 className="section-title mt-4">We could not confirm this payment</h1>
        <p className="mt-3 text-lg text-muted">{problem} If you were charged, open My Rentals in a minute to see the update.</p>
        <ButtonLink href="/dashboard/my-rentals" className="mt-6 h-12">Go to My Rentals</ButtonLink>
      </div>
    );
  }
  const rows = [
    ["Equipment", receipt.equipment.name],
    ["Rental dates", `${day(receipt.startDate)} to ${day(receipt.endDate)}`],
    ["Quantity", String(receipt.quantity)],
    ...(receipt.paidAt ? [["Paid on", day(receipt.paidAt)]] : []),
    ...(receipt.transactionId ? [["Transaction ID", receipt.transactionId]] : []),
  ];
  return (
    <div className="wrap max-w-[34rem]! py-10 lg:py-16">
      <CircleCheck size={56} className="text-[var(--good)]" aria-hidden />
      <h1 className="section-title mt-4">Payment successful</h1>
      <p className="mt-2 text-lg text-muted">Your booking is confirmed. The owner can now see your dates and delivery address.</p>
      <div className="panel mt-6 p-5 sm:p-6">
        <dl className="divide-y divide-separator">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3">
              <dt className="shrink-0 text-muted">{k}</dt>
              <dd className="min-w-0 text-right font-semibold break-all">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 flex items-end justify-between border-t border-border pt-4">
          <span className="font-semibold">Total paid</span>
          <span className="font-head text-4xl leading-none font-bold">{money(receipt.amount)}</span>
        </p>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ButtonLink href="/dashboard/my-rentals" fullWidth className="h-12">Go to My Rentals</ButtonLink>
        <ButtonLink href="/equipment" variant="outline" fullWidth className="h-12">Find more equipment</ButtonLink>
      </div>
    </div>
  );
}
