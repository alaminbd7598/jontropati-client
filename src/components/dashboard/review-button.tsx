"use client";

import { Button, toast } from "@heroui/react";
import { Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { addReview } from "@/actions";
import { SheetModal } from "@/components/ui/sheet-modal";

export function ReviewButton({ bookingId, name }: { bookingId: string; name: string }) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const comment = String(new FormData(e.currentTarget).get("comment"));
    setBusy(true);
    const result = await addReview({ bookingId, rating, comment });
    setBusy(false);
    if (!result.ok) {
      toast.danger(result.message);
      return;
    }
    toast.success("Thank you for your review");
    setOpen(false);
  };

  return (
    <>
      <Button size="sm" className="h-11" onPress={() => setOpen(true)}>Write a review</Button>
      <SheetModal isOpen={open} onOpenChange={setOpen} title={`Review ${name}`}>
        <form method="post" onSubmit={submit} className="space-y-4">
          <fieldset>
            <legend className="font-semibold">Your rating</legend>
            <div className="mt-1 flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="grid size-12 cursor-pointer place-items-center rounded has-focus-visible:outline-2 has-focus-visible:outline-focus">
                  <input type="radio" name="rating" className="sr-only" checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} out of 5`} />
                  <Star size={30} className={n <= rating ? "fill-tag text-tag" : "fill-border text-border"} />
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block font-semibold">
            Your comment
            <textarea name="comment" required minLength={10} maxLength={500} className="field mt-1.5 font-normal" />
          </label>
          <Button type="submit" fullWidth className="h-12" isDisabled={busy}>{busy ? "Sending…" : "Send review"}</Button>
        </form>
      </SheetModal>
    </>
  );
}
