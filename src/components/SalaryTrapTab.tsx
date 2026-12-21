"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Info } from "lucide-react";
import { ADJUSTMENT_RULES_2026 } from "@/data/taxRules2026";
import { Card, Disclosure, NumField } from "@/components/Field";
import { FBR_SOURCE_URL, SALARY_SHARE_THRESHOLD } from "@/data/taxRules2026";
import { calcRaiseWarning, calcSalaryTrap, quickCompare } from "@/utils/fbrCalculator";
import { formatPercent, formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void }

export default function SalaryTrapTab({ s, set }: Props) {
  const r = calcSalaryTrap(s.monthlySalary, s.sideIncome, s.adj);
  const setAdj = (p: Partial<AppState["adj"]>) => set({ adj: { ...s.adj, ...p } });
  const hasAdj = s.adj.zakat + s.adj.donations + s.adj.pension > 0;
  // Open by default when saved or shared numbers already include deductions; opens by itself once if they appear later, and never closes while you edit.
  const [adjOpen, setAdjOpen] = useState(hasAdj);
  useEffect(() => { if (hasAdj) setAdjOpen(true); }, [hasAdj]);
  const [stepsOpen, setStepsOpen] = useState(false);
  const raise = calcRaiseWarning(s.monthlySalary, s.monthlyRaise, s.sideIncome, s.adj);
  const yearly = s.period === "year";
  const per = (annual: number) => (yearly ? annual : annual / 12);
  const unit = yearly ? "year" : "month";

  const safeSide = formatPKR(Math.floor(per(r.maxSafeSideIncome))); // rounded down so the advice is never over the line
  const sliderMax = Math.max(r.annualSalary, 1_200_000);
  const tickLeft = Math.min(100, (r.maxSafeSideIncome / sliderMax) * 100);

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="What if my side income was…">
        <div>
            <label htmlFor="side-slider" className="mb-1 block text-sm font-semibold">Drag to try a different side income</label>
            <div className="relative mt-7">
              {r.annualSalary > 0 && (
                <>
                  <span className="absolute -top-5 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold text-bad" style={{ left: `calc(13px + (100% - 26px) * ${tickLeft / 100})` }}>
                    75% line
                  </span>
                  <span aria-hidden className="pointer-events-none absolute top-1/2 z-10 h-6 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bad" style={{ left: `calc(13px + (100% - 26px) * ${tickLeft / 100})` }} />
                </>
              )}
              <input
                id="side-slider" type="range" min={0} max={sliderMax} step={10_000}
                value={Math.min(s.sideIncome, sliderMax)} onChange={(e) => set({ sideIncome: Number(e.target.value) })}
                className="w-full"
              />
            </div>
            <p className="num text-sm font-semibold text-muted">{formatPKR(per(s.sideIncome))} a {unit}</p>
          </div>
      </Card>

      {r.totalIncome === 0 ? (
        <Card title="The 75% trap" className="order-first @2xl:order-none">
          <div className="flex gap-3 text-sm text-muted">
            <Info className="mt-0.5 shrink-0" size={20} aria-hidden />
            <p>If your salary is 75% or less of your total income, FBR taxes <b className="text-ink">all</b> of it at higher business rates. Enter a salary and some side income to see where you stand.</p>
          </div>
        </Card>
      ) : (
        <section className={`order-first self-start @2xl:order-none rounded-2xl border p-5 sm:p-7 ${r.trapTriggered ? "border-bad/40 bg-bad-bg" : "border-transparent bg-good-bg"}`}>
          <div className="flex gap-3" role="status" aria-live="polite">
            {r.trapTriggered ? <AlertTriangle className="mt-0.5 shrink-0 text-bad" size={24} aria-hidden /> : <CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={24} aria-hidden />}
            <div className="space-y-1.5 text-sm">
              {r.trapTriggered ? (
                <>
                  <p className="num text-lg font-extrabold leading-snug tracking-tight text-bad">
                    {r.trapExtraTax > 0 ? `Your side income is costing you ${formatPKR(per(r.trapExtraTax))} extra tax every ${unit}.` : "You are in the 75% trap, but it costs you nothing at this income."}
                  </p>
                  <p>Your salary must be more than {formatPercent(SALARY_SHARE_THRESHOLD, 0)} of your total income to get the lower tax rates. Yours is {r.salaryRatio === SALARY_SHARE_THRESHOLD ? "exactly 75%" : formatPercent(r.salaryRatio, 2)}.</p>
                  <p className="num font-semibold">To stay safe, keep side income under {safeSide} a {unit}.</p>
                </>
              ) : r.annualSalary === 0 ? (
                <p>No salary entered, so all of your income is taxed at business rates. The 75% trap only applies when you also earn a salary.</p>
              ) : r.annualSideIncome > 0 ? (
                <>
                  <p className="text-lg font-extrabold leading-snug tracking-tight">Safe: salary is {formatPercent(r.salaryRatio, 2)} of income, above the 75% line.</p>
                  <p className="num">You can earn up to {safeSide} a {unit} on the side before the 75% trap.</p>
                </>
              ) : (
                <p className="num">No side income. You can earn up to {safeSide} a {unit} on the side before the 75% trap.</p>
              )}
            </div>
          </div>
          <div className="relative mt-5 h-3 rounded-full bg-ink/10" aria-hidden>
            <div className={`h-3 rounded-full transition-all duration-500 ${r.trapTriggered ? "bg-bad" : "bg-brand"}`} style={{ width: `${r.salaryRatio * 100}%` }} />
            <div className="absolute -top-1.5 h-6 w-0.5 bg-ink" style={{ left: "75%" }} />
          </div>
          <div className="relative mt-1.5 h-4 text-[11px] font-semibold text-muted" aria-hidden><span className="absolute -translate-x-1/2" style={{ left: "75%" }}>75%</span></div>
        </section>
      )}

      <Disclosure title="Deductions and rebates (optional)" className="@2xl:col-span-2" open={adjOpen} onOpenChange={setAdjOpen}
        hint={r.totalIncome > 0 && r.adjustmentSaving > 0 ? `Saving you ${formatPKR(r.adjustmentSaving)} a year` : "Zakat, donations, pension"}>
        <>
          <p className="mb-4 text-sm text-muted">Yearly amounts you paid. They change your tax and, because the 75% rule uses taxable income, can change your trap result too.</p>
          <div className="grid gap-5 sm:grid-cols-3">
            <NumField label="Zakat paid" value={s.adj.zakat} onChange={(v) => setAdj({ zakat: v })} hint="Section 60: taken off your income before tax" />
            <NumField label="Donations" value={s.adj.donations} onChange={(v) => setAdj({ donations: v })} hint="Section 61: a tax credit. Counts up to 30% of taxable income; cash only by crossed cheque" />
            <NumField label="Pension contribution" value={s.adj.pension} onChange={(v) => setAdj({ pension: v })} hint="Section 63: approved pension fund credit. Counts up to 20% of taxable income" />
          </div>
          {r.totalIncome > 0 && hasAdj && (
            <ul className="num mt-5 space-y-1 rounded-2xl bg-good-bg p-4 text-sm">
              {r.zakatAllowance > 0 && <li>Zakat lowers your taxable income to <b>{formatPKR(r.taxableIncome)}</b>.</li>}
              {r.donationCredit > 0 && <li>Donation credit: <b>{formatPKR(r.donationCredit)}</b> off your tax.</li>}
              {r.pensionCredit > 0 && <li>Pension credit: <b>{formatPKR(r.pensionCredit)}</b> off your tax.</li>}
              <li className="font-bold text-brand">Total saved: {formatPKR(r.adjustmentSaving)} a year.</li>
            </ul>
          )}
          <p className="mt-4 flex gap-2 text-xs text-muted">
            <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
            <span>The 25% teacher and researcher rebate ended after tax year {ADJUSTMENT_RULES_2026.teacherRebateEndedAfterTaxYear} and the Finance Act 2026 does not bring it back, so it is not applied. Donations are assumed to go to non-associates.</span>
          </p>
        </>
      </Disclosure>

      <Card title="Quick compare (salary only)" className="@2xl:col-span-2">
        <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {quickCompare([50_000, 100_000, 200_000]).map((q) => (
            <div key={q.monthlySalary} className="py-4 first:pt-0 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0">
              <p className="num text-sm font-semibold text-muted">{formatPKR(q.monthlySalary)} / month</p>
              <p className="num mt-1 text-2xl font-extrabold tracking-tight text-brand">{formatPKR(per(q.monthlyTakeHome * 12))}</p>
              <p className="num text-xs text-muted">take-home / {unit}</p>
              <p className="num mt-1 text-sm">Tax: <b>{formatPKR(per(q.annualTax))}</b> / {unit}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="If I get a raise…" className="@2xl:col-span-2">
        <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
          <NumField label="Monthly raise" value={s.monthlyRaise} onChange={(v) => set({ monthlyRaise: v })} />
          <div className="text-sm">
            {s.monthlySalary > 0 && s.monthlyRaise > 0 ? (
              <>
                {raise.extraMonthlyTax < 0
                  ? <p className="num">Your tax <b>drops</b> by <b>{formatPKR(-raise.extraMonthlyTax)}</b> / month</p>
                  : <p className="num">Extra tax: <b>{formatPKR(raise.extraMonthlyTax)}</b> / month</p>}
                <p className="num mt-1 text-lg">You keep: <b className="font-extrabold text-brand">{formatPKR(raise.keptMonthly)}</b> <span className="text-sm text-muted">{raise.keptMonthly > s.monthlyRaise ? `(more than the ${formatPKR(s.monthlyRaise)} raise)` : `of the ${formatPKR(s.monthlyRaise)}`}</span></p>
                {raise.leavesTrap && <p className="mt-2 font-medium text-brand">This raise lifts your salary above 75% of income, so you leave the trap and pay salaried rates.</p>}
                {raise.slabChanged && <p className="mt-2 font-medium text-warn">This raise moves you into a higher tax slab ({formatPercent(raise.newMarginalRate, 0)} on every extra rupee).</p>}
              </>
            ) : <p className="text-muted">Enter a salary and a raise to see how much you really keep.</p>}
          </div>
        </div>
      </Card>

      <Disclosure title="How we calculated this" hint="Show the slab steps" className="@2xl:col-span-2" open={stepsOpen} onOpenChange={setStepsOpen}>
        <>
          {r.rows.length === 0 ? <p className="text-sm text-muted">Nothing taxable yet.</p> : (
            <>
              {hasAdj && (
                <p className="num mb-2 text-sm text-muted">
                  Income {formatPKR(r.totalIncome)}{r.zakatAllowance > 0 && <> less zakat {formatPKR(r.zakatAllowance)} = taxable income {formatPKR(r.taxableIncome)}</>}.
                  {" "}Tax before credits {formatPKR(r.taxBeforeCredits)}{(r.donationCredit > 0 || r.pensionCredit > 0) && <> less credits {formatPKR(r.donationCredit + r.pensionCredit)} = {formatPKR(r.tax)}</>}.
                </p>
              )}
              <p className="mb-2 text-sm text-muted">Using {r.businessSlabs ? "non-salaried (business)" : "salaried"} slabs on {formatPKR(r.taxableIncome)} a year:</p>
              <ul className="space-y-1 text-sm">
                {r.rows.map((row) => (
                  <li key={row.from} className="num">
                    {formatPKR(row.from)} to {formatPKR(row.to)} taxed at {formatPercent(row.rate, 0)} = {formatPKR(row.taxInSlab)}
                  </li>
                ))}
              </ul>
              <a className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent underline" href={FBR_SOURCE_URL} target="_blank" rel="noreferrer">
                FBR source <ExternalLink size={14} aria-hidden />
              </a>
            </>
          )}
        </>
      </Disclosure>
    </div>
  );
}
