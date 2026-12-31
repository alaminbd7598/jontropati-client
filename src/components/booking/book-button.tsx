"use client";

import { Button, toast } from "@heroui/react";
import { useEffect, useState, type FormEvent } from "react";
import { checkAvailability, createBooking } from "@/actions";
import { SheetModal } from "@/components/ui/sheet-modal";
import { money, plural, quote, today, UNIT } from "@/lib/format";
import type { RentalType } from "@/lib/types";

interface Props {
  item: { _id: string; name: string; price: number; rentalType: RentalType; quantity: number };
  contact: { phone: string; address: string };
  className?: string;
}

export function BookButton({ item, contact, className }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button className={className} fullWidth onPress={() => setOpen(true)}>Book Now</Button>
      <SheetModal isOpen={open} onOpenChange={setOpen} title={`Book ${item.name}`}>
        <BookingForm item={item} contact={contact} />
      </SheetModal>
    </>
  );
}

type Stock = { state: "idle" | "checking" } | { state: "known"; free: number } | { state: "error"; message: string };

function BookingForm({ item, contact }: Omit<Props, "className">) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [stock, setStock] = useState<Stock>({ state: "idle" });
  const [busy, setBusy] = useState(false);

  const count = Math.max(1, Math.floor(Number(quantity)) || 1);
  const price = start && end ? quote(item.price, item.rentalType, start, end, count) : null;

  useEffect(() => {
    if (!start || !end || end < start) {
      setStock({ state: "idle" });
      return;
    }
    let current = true;
    setStock({ state: "checking" });
    const timer = setTimeout(async () => {
      const result = await checkAvailability(item._id, start, end);
      if (current) setStock(result.ok ? { state: "known", free: result.data.free } : { state: "error", message: result.message });
    }, 250);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [start, end, item._id]);

  const tooMany = stock.state === "known" && count > stock.free;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    const result = await createBooking({
      equipmentId: item._id,
      startDate: start,
      endDate: end,
      quantity: count,
      phone: String(data.get("phone")),
      address: String(data.get("address")),
      notes: String(data.get("notes")),
    });
    if (result.ok) {
      window.location.assign(result.data.checkoutUrl);
      return;
    }
    setBusy(false);
    toast.danger(result.message);
  };

  const stockText = () => {
    switch (stock.state) {
      case "idle":
        return "Choose your dates to see what is free.";
      case "checking":
        return "Checking these dates…";
      case "error":
        return stock.message;
      case "known":
        if (stock.free === 0) return "Fully booked for these dates. Please try other dates.";
        return tooMany ? `Only ${stock.free} available for these dates.` : `${stock.free} available for these dates.`;
    }
  };
  const stockTone =
    stock.state === "error" || tooMany ? "text-[var(--bad)]" : stock.state === "known" ? "text-[var(--good)]" : "text-muted";

  return (
    <form method="post" onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <label className="block min-w-0 font-semibold">
          Start date
          <input
            name="startDate"
            type="date"
            required
            min={today()}
            value={start}
            onChange={(e) => {
              setStart(e.target.value);
              if (end && end < e.target.value) setEnd("");
            }}
            className="field mt-1.5 h-12 font-normal"
          />
        </label>
        <label className="block min-w-0 font-semibold">
          End date
          <input
            name="endDate"
            type="date"
            required
            min={start || today()}
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="field mt-1.5 h-12 font-normal"
          />
        </label>
      </div>
      <label className="block font-semibold">
        Required quantity
        <input
          name="quantity"
          type="number"
          required
          min={1}
          max={item.quantity}
          inputMode="numeric"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="field mt-1.5 h-12 font-normal"
        />
      </label>
      <p role="status" className={`font-medium ${stockTone}`}>{stockText()}</p>
      <label className="block font-semibold">
        Contact number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          defaultValue={contact.phone}
          pattern="\+?[\d\s\-]{7,18}"
          title="A phone number such as 01712 345678"
          className="field mt-1.5 h-12 font-normal"
        />
      </label>
      <label className="block font-semibold">
        Delivery address
        <input
          name="address"
          autoComplete="street-address"
          required
          minLength={5}
          maxLength={300}
          defaultValue={contact.address}
          className="field mt-1.5 h-12 font-normal"
        />
      </label>
      <label className="block font-semibold">
        Additional notes <span className="font-normal text-muted">(optional)</span>
        <textarea name="notes" maxLength={1000} className="field mt-1.5 font-normal" />
      </label>
      <div className="sticky bottom-0 -mx-1 border-t border-border bg-overlay px-1 pt-3">
        <div className="mb-3 flex items-end justify-between gap-4">
          <p className="text-muted">
            {price
              ? `${money(item.price)} × ${plural(price.units, UNIT[item.rentalType])} × ${count}`
              : `${money(item.price)} per ${UNIT[item.rentalType]}`}
          </p>
          <p className="text-right">
            <span className="block text-sm text-muted">Total</span>
            <span className="font-head text-3xl leading-none font-bold">{price ? money(price.amount) : "৳0"}</span>
          </p>
        </div>
        <Button type="submit" fullWidth className="h-12" isDisabled={busy || stock.state !== "known" || tooMany}>
          {busy ? "Opening payment…" : "Continue to payment"}
        </Button>
      </div>
    </form>
  );
}
