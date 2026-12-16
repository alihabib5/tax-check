"use client";

import { NumField } from "@/components/Field";
import { SAMPLES, type AppState, type SampleId } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void; onSample: (id: SampleId) => void }

const seg = (on: boolean) =>
  `min-h-11 flex-1 whitespace-nowrap rounded-[9px] px-4 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${on ? "bg-surface text-ink shadow-[0_1px_3px_rgb(0_0_0/0.16)]" : "text-muted hover:text-ink"}`;
const group = "flex gap-0.5 rounded-xl bg-raised p-0.5";

/** The numbers every tab uses, always in view at the top. */
export default function IncomePanel({ s, set, onSample }: Props) {
  return (
    <section aria-label="Your numbers" className="rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <h2 className="mb-4 text-lg font-extrabold tracking-tight">Start here</h2>
      <div className="mb-5 grid gap-2">
        <div role="group" aria-label="Filer status" className={group}>
          <button className={seg(s.filer)} aria-pressed={s.filer} onClick={() => set({ filer: true })}>Filer</button>
          <button className={seg(!s.filer)} aria-pressed={!s.filer} onClick={() => set({ filer: false })}>Non-Filer</button>
        </div>
        <div role="group" aria-label="Period" className={group}>
          <button className={seg(s.period === "month")} aria-pressed={s.period === "month"} onClick={() => set({ period: "month" })}>Monthly</button>
          <button className={seg(s.period === "year")} aria-pressed={s.period === "year"} onClick={() => set({ period: "year" })}>Yearly</button>
        </div>
      </div>
      <div className="space-y-5">
        <NumField label="Monthly salary" value={s.monthlySalary} onChange={(v) => set({ monthlySalary: v })} hint="Before tax, as on your payslip" />
        <NumField label="Side income per year" value={s.sideIncome} onChange={(v) => set({ sideIncome: v })} hint="Freelancing, business, rent, anything outside salary" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Sample profiles">
        <span className="text-xs font-medium text-muted">Try a sample:</span>
        {(Object.keys(SAMPLES) as SampleId[]).map((id) => (
          <button key={id} onClick={() => onSample(id)} className="min-h-11 rounded-full border border-line px-3.5 text-sm font-semibold transition-colors hover:bg-bg active:scale-[0.97]">
            {SAMPLES[id].label}
          </button>
        ))}
      </div>
    </section>
  );
}
