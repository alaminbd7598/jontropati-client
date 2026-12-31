"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { money, monthName, plural, shortMoney } from "@/lib/format";

type Unit = "money" | "count";
interface Point {
  label: string;
  value: number;
}
interface Props {
  title: string;
  name: string;
  data: Point[];
  unit: Unit;
  /** Months run along the bottom. Names read better as rows. */
  layout?: "months" | "rows";
}

const text = { fill: "var(--muted)", fontSize: 13 };

export function ChartCard({ title, name, data, unit, layout = "months" }: Props) {
  const [table, setTable] = useState(false);
  const full = (n: number) => (unit === "money" ? money(n) : n.toLocaleString("en-US"));
  const short = (n: number) => (unit === "money" ? shortMoney(n) : String(n));
  const rows = data.map((d) => ({ ...d, short: layout === "months" ? monthName(d.label) : d.label }));
  const empty = data.every((d) => d.value === 0);
  const longLabel = (label: string) => (layout === "months" ? `${monthName(label)} ${label.slice(0, 4)}` : label);

  return (
    <section className="panel p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl">{title}</h2>
        {!empty && (
          <button type="button" onClick={() => setTable(!table)} className="h-11 shrink-0 px-1 font-semibold text-link">
            {table ? "Show chart" : "Show table"}
          </button>
        )}
      </div>
      {empty ? (
        <p className="py-14 text-center text-muted">Nothing to show yet.</p>
      ) : table ? (
        <table className="mt-2 w-full">
          <thead>
            <tr className="border-b border-border text-left text-muted">
              <th className="py-2 font-semibold">{layout === "months" ? "Month" : "Name"}</th>
              <th className="py-2 text-right font-semibold">{name}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-b border-separator last:border-0">
                <td className="py-2">{longLabel(d.label)}</td>
                <td className="py-2 text-right tabular-nums">{full(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="mt-4" role="img" aria-label={`${title}. ${plural(data.length, "bar")}. Use Show table to read the values.`}>
          <ResponsiveContainer width="100%" height={layout === "months" ? 260 : rows.length * 46 + 10}>
            {layout === "months" ? (
              <BarChart data={rows} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--separator)" />
                <XAxis dataKey="short" tickLine={false} axisLine={{ stroke: "var(--border)" }} tick={text} interval="preserveStartEnd" minTickGap={6} />
                <YAxis width={52} tickLine={false} axisLine={false} tick={text} tickFormatter={short} allowDecimals={false} />
                <Tooltip cursor={{ fill: "var(--surface-tertiary)", opacity: 0.6 }} content={<Tip name={name} format={full} label={longLabel} />} />
                <Bar dataKey="value" fill="var(--chart-1)" radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
              </BarChart>
            ) : (
              <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 56, bottom: 0, left: 0 }}>
                <XAxis type="number" hide allowDecimals={false} />
                <YAxis type="category" dataKey="short" width={132} tickLine={false} axisLine={false} tick={{ ...text, fill: "var(--foreground)" }} />
                <Tooltip cursor={{ fill: "var(--surface-tertiary)", opacity: 0.6 }} content={<Tip name={name} format={full} label={longLabel} />} />
                <Bar dataKey="value" fill="var(--chart-1)" radius={[0, 4, 4, 0]} maxBarSize={18} isAnimationActive={false}>
                  <LabelList dataKey="value" position="right" formatter={(v) => short(Number(v))} fill="var(--foreground)" fontSize={13} />
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

interface TipProps {
  name: string;
  format: (n: number) => string;
  label: (s: string) => string;
  active?: boolean;
  payload?: { payload: Point }[];
}

function Tip({ active, payload, name, format, label }: TipProps) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="rounded border border-border bg-overlay px-3 py-2 shadow-md">
      <p className="text-sm text-muted">{label(point.label)}</p>
      <p className="font-semibold">{name}: {format(point.value)}</p>
    </div>
  );
}
