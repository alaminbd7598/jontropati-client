import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Payment not finished" };

export default function CancelledPage() {
  return (
    <div className="wrap max-w-[34rem]! py-16 text-center">
      <h1 className="section-title">You left before paying</h1>
      <p className="mt-3 text-lg text-muted">
        Nothing was charged. We are still holding the equipment for a short time, so you can finish the payment from My Rentals.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ButtonLink href="/dashboard/my-rentals" fullWidth className="h-12">Finish payment</ButtonLink>
        <ButtonLink href="/equipment" variant="outline" fullWidth className="h-12">Browse equipment</ButtonLink>
      </div>
    </div>
  );
}
