"use client";

import { MoonStar } from "lucide-react";
import { calcNonFilerLoss, calcSalaryTrap } from "@/utils/fbrCalculator";
import { formatPercent, formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

/** The one number that matters. Mint = money you keep, coral = money you lose. Same height empty or full, so nothing jumps. */
export default function Hero({ s, onSample }: { s: AppState; onSample?: () => void }) {
  const r = calcSalaryTrap(s.monthlySalary, s.sideIncome, s.adj);
  const loss = calcNonFilerLoss(s.nonFiler);
  const yearly = s.period === "year";
  const per = (annual: number) => (yearly ? annual : annual / 12);
  const unit = yearly ? "year" : "month";
  const taxPct = r.totalIncome ? (r.tax / r.totalIncome) * 100 : 0;
  const hasIncome = r.totalIncome > 0;
  const hasLoss = loss.filerSavings > 0;

  const stats: { label: string; value: string; tone: "keep" | "lose" | "plain" }[] = [];
  if (hasIncome) {
    stats.push({ label: `Tax per ${unit}`, value: formatPKR(per(r.tax)), tone: "plain" });
    stats.push(
      r.trapTriggered
        ? { label: "75% trap costs you", value: `${formatPKR(r.trapExtraTax)} / year`, tone: "lose" }
        : { label: "75% trap", value: r.annualSalary === 0 ? "Not applicable" : "Clear", tone: "keep" },
    );
  }
  if (hasLoss) {
    stats.push(
      s.filer
        ? { label: "Filing saves you", value: `${formatPKR(loss.filerSavings)} / year`, tone: "keep" }
        : { label: "Non-Filer loss", value: `${formatPKR(loss.filerSavings)} / year`, tone: "lose" },
    );
  }

  const R = 52, C = 2 * Math.PI * R;
  const taxLen = (Math.min(taxPct, 100) / 100) * C;
  const GAP = 3; // visible gap between the two arcs

  return (
    <section aria-label="Your result" className="relative overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#04472b_0%,#0a6b41_100%)] p-5 text-hero-ink sm:p-8">
      <MoonStar aria-hidden strokeWidth={1.25} className="pointer-events-none absolute -right-8 -top-10 size-60 rotate-12 text-white/[0.07]" />
      <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-base font-semibold text-hero-muted">Your real take-home per {unit}</p>
          <p key={Math.round(per(r.annualTakeHome))} className={`display settle num mt-3 text-[clamp(3rem,10vw,6rem)] ${hasIncome ? "" : "opacity-40"}`}>
            {formatPKR(hasIncome ? per(r.annualTakeHome) : 0)}
          </p>
          {hasIncome ? (
            <p className="num mt-4 text-lg font-medium">
              after {formatPKR(per(r.tax))} tax <span className="text-hero-muted">({formatPercent(taxPct / 100)} of your income)</span>
            </p>
          ) : (
            <>
              <p className="mt-4 max-w-sm text-lg text-hero-muted">Enter your monthly salary to see what you really keep.</p>
              {onSample && (
                <button type="button" onClick={onSample} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-lime px-5 text-base font-bold text-[#04472b] transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] hover:scale-[1.03] active:scale-95">
                  See a real example
                </button>
              )}
            </>
          )}
          {r.adjustmentSaving > 0 && (
            <p className="num mt-2 text-sm font-semibold text-lime">
              Your deductions and credits save you {formatPKR(per(r.adjustmentSaving))} per {unit}
            </p>
          )}
        </div>
        <figure className="relative hidden shrink-0 sm:block" aria-label={hasIncome ? `You keep ${formatPercent(1 - taxPct / 100)} of your income, ${formatPercent(taxPct / 100)} goes to tax` : "Income split"}>
          <svg viewBox="0 0 120 120" className="size-32 -rotate-90 sm:size-40" aria-hidden>
            <circle cx="60" cy="60" r={R} fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="11" />
            {hasIncome && <circle cx="60" cy="60" r={R} fill="none" stroke="var(--lime)" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${Math.max(C - taxLen - GAP, 0)} ${C}`} strokeDashoffset={-(taxLen + GAP / 2)} className="transition-[stroke-dasharray,stroke-dashoffset] duration-700 ease-out" />}
            {hasIncome && taxLen > 0 && <circle cx="60" cy="60" r={R} fill="none" stroke="#ff9d8e" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${Math.max(taxLen - GAP, 0)} ${C}`} strokeDashoffset={-GAP / 2} className="transition-[stroke-dasharray] duration-700 ease-out" />}
          </svg>
          <figcaption className="num absolute inset-0 grid place-content-center text-center">
            <span className="text-3xl font-extrabold">{hasIncome ? formatPercent(1 - taxPct / 100) : "–"}</span>
            <span className="text-xs font-medium text-hero-muted">kept</span>
          </figcaption>
        </figure>
      </div>
      {hasIncome && (
        <div className="relative mt-5 hidden gap-5 text-xs sm:flex font-semibold text-hero-muted">
          <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-full bg-[#ff9d8e]" />Tax</span>
          <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-full bg-lime" />You keep</span>
        </div>
      )}

      {stats.length > 0 && (
        <dl className="relative mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-3 sm:gap-3">
          {stats.map((x) => (
            <div key={x.label} className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.13] px-4 py-2.5 sm:block sm:py-3.5">
              <dt className="text-xs font-semibold text-hero-muted">{x.label}</dt>
              <dd className={`num text-right text-base font-extrabold sm:mt-1 sm:text-left sm:text-xl ${x.tone === "lose" ? "text-[#ffb3a8]" : x.tone === "keep" ? "text-lime" : ""}`}>{x.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
