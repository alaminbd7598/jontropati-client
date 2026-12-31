"use client";

import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { HERO_PHOTO } from "@/lib/photos";
import { CATEGORIES } from "@/lib/types";

const spring = { type: "spring", stiffness: 90, damping: 18 } as const;

export function Banner({ locations }: { locations: string[] }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 overflow-hidden lg:left-[38%]">
        <motion.div className="size-full" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: "easeOut" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_PHOTO}
            alt="An excavator parked on open ground at dusk"
            fetchPriority="high"
            className="size-full object-cover object-[42%_60%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/30 lg:bg-gradient-to-r lg:from-navy lg:via-navy/25 lg:to-transparent" />
      </div>

      <div className="wrap relative pt-24 pb-8 sm:pt-52 lg:pt-28 lg:pb-14">
        <motion.div initial={{ y: 30 }} animate={{ y: 0 }} transition={spring} className="max-w-[34rem]">
          <h1 className="text-[2.9rem] leading-[0.98] sm:text-6xl lg:text-[4.6rem]">Rent the machine. Skip the price tag.</h1>
          <p className="mt-4 max-w-[44ch] text-lg text-white/90 lg:text-xl">
            Diggers, cameras, tractors and tents from local owners. Choose your dates, see the full cost, and pay online.
          </p>
        </motion.div>

        <motion.form
          action="/equipment"
          initial={{ y: 40 }}
          animate={{ y: 0 }}
          transition={{ ...spring, delay: 0.12 }}
          className="mt-8 grid gap-3 rounded-md bg-surface p-4 text-foreground sm:grid-cols-2 lg:mt-14 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:p-5"
        >
          <label className="font-semibold">
            What do you need?
            <select name="category" className="field mt-1.5 h-12 font-normal" defaultValue="">
              <option value="">Any category</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="font-semibold">
            Where?
            <select name="search" className="field mt-1.5 h-12 font-normal" defaultValue="">
              <option value="">Anywhere in Bangladesh</option>
              {locations.map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <label className="font-semibold">
            For how long?
            <select name="rentalType" className="field mt-1.5 h-12 font-normal" defaultValue="">
              <option value="">Any rental type</option>
              <option value="Daily">A few days (daily rate)</option>
              <option value="Weekly">Some weeks (weekly rate)</option>
              <option value="Monthly">A month or more (monthly rate)</option>
            </select>
          </label>
          <Button type="submit" className="h-12 w-full sm:self-end lg:w-auto">
            <Search size={18} /> Find equipment
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
