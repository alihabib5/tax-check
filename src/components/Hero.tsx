"use client";

import { calcNonFilerLoss, calcSalaryTrap } from "@/utils/fbrCalculator";
import { formatPercent, formatPKR } from "@/utils/formatCurrency";
import { SAMPLES, type AppState, type SampleId } from "@/utils/appState";

/** The one number that matters, big, on the dark ledger band. Lime = money you keep, vermilion = money you lose. */
export default function Hero({ s, onSample }: { s: AppState; onSample: (id: SampleId) => void }) {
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

  return (
    <section aria-label="Your result" className="mt-8">
      {hasIncome ? (
        <>
          <p className="text-sm font-medium text-hero-muted">Your real take-home per {unit}</p>
          <p key={Math.round(per(r.annualTakeHome))} className="display settle num mt-2 text-[clamp(3.25rem,13vw,6.5rem)] text-lime">
            {formatPKR(per(r.annualTakeHome))}
          </p>
          <p className="num mt-3 text-base text-hero-ink">
            after {formatPKR(per(r.tax))} tax <span className="text-hero-muted">({formatPercent(taxPct / 100)} of your income)</span>
          </p>
          <div aria-hidden className="mt-5 flex h-4 gap-1 overflow-hidden rounded-full">
            <div className="rounded-full bg-hot transition-[width] duration-700 ease-out" style={{ width: `${Math.max(taxPct, taxPct > 0 ? 1.5 : 0)}%` }} />
            <div className="flex-1 rounded-full bg-lime" />
          </div>
          <div className="mt-2 flex justify-between text-xs font-medium text-hero-muted">
            <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-full bg-hot" />Tax</span>
            <span className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-full bg-lime" />You keep</span>
          </div>
        </>
      ) : (
        <>
          <p className="display text-[clamp(2.5rem,10vw,4.75rem)]">See what you<br />really keep.</p>
          <p className="mt-4 max-w-md text-base text-hero-muted">
            Type your monthly salary below, or tap Try Sample Profile. Pakistan only, no login, nothing leaves your phone.
          </p>
        </>
      )}

      {r.adjustmentSaving > 0 && (
        <p className="num mt-4 inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-lime">
          Your deductions and credits save you {formatPKR(per(r.adjustmentSaving))} per {unit}
        </p>
      )}

      {stats.length > 0 && (
        <dl className="mt-6 grid grid-cols-1 divide-y divide-hero-line border-t border-hero-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((x) => (
            <div key={x.label} className="py-3 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <dt className="text-xs font-medium text-hero-muted">{x.label}</dt>
              <dd className={`num mt-0.5 text-lg font-bold ${x.tone === "lose" ? "text-hot" : x.tone === "keep" ? "text-lime" : "text-hero-ink"}`}>{x.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Sample profiles">
        <span className="text-xs font-medium text-hero-muted">Try a sample:</span>
        {(Object.keys(SAMPLES) as SampleId[]).map((id) => (
          <button key={id} onClick={() => onSample(id)} className="min-h-11 rounded-full border border-hero-line px-3.5 text-sm font-semibold text-hero-ink transition-colors hover:bg-white/10 active:scale-[0.97]">
            {SAMPLES[id].label}
          </button>
        ))}
      </div>
    </section>
  );
}
