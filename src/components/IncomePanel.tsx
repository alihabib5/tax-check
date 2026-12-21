"use client";

import { NumField } from "@/components/Field";
import { calcSalaryTrap } from "@/utils/fbrCalculator";
import { formatPKR } from "@/utils/formatCurrency";
import { SAMPLES, type AppState, type SampleId } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void; onSample: (id: SampleId) => void; onSee: () => void }

const seg = (on: boolean) =>
  `min-h-11 flex-1 whitespace-nowrap rounded-[9px] px-4 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${on ? "bg-surface text-ink shadow-[0_1px_3px_rgb(0_0_0/0.16)]" : "text-muted hover:text-ink"}`;
const group = "flex gap-0.5 rounded-xl bg-raised p-0.5";

/** The numbers every tab uses, always in view at the top. */
export default function IncomePanel({ s, set, onSample, onSee }: Props) {
  const r = calcSalaryTrap(s.monthlySalary, s.sideIncome, s.adj);
  const yearly = s.period === "year";
  // stored as monthly salary and yearly side income; both fields show the period picked above
  const shown = (v: number) => Math.round(v * 100) / 100;
  return (
    <section id="numbers" aria-label="Your numbers" className="scroll-mt-3 rounded-3xl border border-line bg-surface p-5 sm:p-7">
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
      <div className="grid gap-5 sm:max-lg:grid-cols-2 sm:max-lg:items-start">
        <NumField label={yearly ? "Salary per year" : "Salary per month"} value={shown(yearly ? s.monthlySalary * 12 : s.monthlySalary)} onChange={(v) => set({ monthlySalary: yearly ? v / 12 : v })} hint="Before tax, as on your payslip" />
        <NumField label={yearly ? "Side income per year" : "Side income per month"} value={shown(yearly ? s.sideIncome : s.sideIncome / 12)} onChange={(v) => set({ sideIncome: yearly ? v : v * 12 })} hint="Freelancing, business, rent, anything outside salary" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Sample profiles">
        <span className="text-xs font-medium text-muted">Try a sample:</span>
        {(Object.keys(SAMPLES) as SampleId[]).map((id) => (
          <button key={id} onClick={() => onSample(id)} className="min-h-11 rounded-full border border-line px-3.5 text-sm font-semibold transition-colors hover:bg-bg active:scale-[0.97]">
            {SAMPLES[id].label}
          </button>
        ))}
      </div>
      {r.totalIncome > 0 && (
        <button type="button" onClick={onSee} className="mt-5 flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-hero px-4 py-2 text-left text-hero-ink lg:hidden">
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-hero-muted">You keep per {yearly ? "year" : "month"}</span>
            <span className="num block text-xl font-extrabold">{formatPKR(r.annualTakeHome / (yearly ? 1 : 12))}</span>
          </span>
          <span className="shrink-0 text-sm font-bold text-lime">See why ↓</span>
        </button>
      )}
    </section>
  );
}
