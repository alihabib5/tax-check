"use client";

import { Card, NumField } from "@/components/Field";
import { FISCAL_MONTHS, calcBonus, calcSalarySlip, calcSalaryTrap, solveGross } from "@/utils/fbrCalculator";
import { formatPercent, formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void }

/** Optional tools. They reuse the salary, side income and deductions already entered on the Salary tab. */
export default function ExtraToolsTab({ s, set }: Props) {
  const gross = solveGross(s.targetTakeHome, s.sideIncome, s.adj);
  const bonus = calcBonus(s.monthlySalary, s.bonus, s.sideIncome, s.adj);
  const slip = calcSalarySlip(s.monthlySalary, s.bonus, s.bonusMonth, s.sideIncome, s.adj);
  const hasSalary = s.monthlySalary > 0;
  const uplift = gross && s.targetTakeHome > 0 ? gross.grossMonthly / s.targetTakeHome - 1 : 0;
  const atGross = gross && !gross.coveredBySideIncome ? calcSalaryTrap(gross.grossMonthly, s.sideIncome, s.adj) : null;

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="What gross salary should I ask for?" className="@2xl:col-span-2">
        <div className="grid gap-5 sm:grid-cols-2 sm:items-start">
          <NumField label="Monthly take-home I want" value={s.targetTakeHome} onChange={(v) => set({ targetTakeHome: v })}
            hint="Works backwards from the money you want in your pocket. Uses the side income and deductions from the Salary tab." />
          <div className="text-sm" role="status" aria-live="polite">
            {!gross ? (
              <p className="text-muted">Enter the take-home you want to see the gross salary to negotiate.</p>
            ) : gross.coveredBySideIncome ? (
              <p className="num">Your side income already gives you <b>{formatPKR(gross.monthlyTakeHome)}</b> a month, so you need no salary to reach that.</p>
            ) : (
              <>
                <p className="text-muted">Ask for a gross monthly salary of</p>
                <p className="display num text-[clamp(2.25rem,8vw,3.25rem)] text-brand">{formatPKR(gross.grossMonthly)}</p>
                <p className="num mt-2">Tax <b>{formatPKR(gross.monthlyTax)}</b> a month, so you keep <b>{formatPKR(gross.monthlyTakeHome)}</b>.</p>
                <p className="num text-muted">
                  {uplift >= 0 ? `That is ${formatPercent(uplift, 0)} above the take-home you want.` : "Your side income covers part of the target, so the salary can be lower than the take-home you want."}
                </p>
                {gross.trapped && atGross && (
                  <p className="mt-2 font-medium text-warn">Your side income is large next to this salary, so the 75% trap still applies and all income is taxed at business rates. See the Salary tab.</p>
                )}
              </>
            )}
          </div>
        </div>
      </Card>

      <Card title="What do I keep from a bonus?">
        <div className="space-y-5">
          <NumField label="Bonus (one time)" value={s.bonus} onChange={(v) => set({ bonus: v })} hint="Uses the monthly salary from the Salary tab" />
          <div className="text-sm" role="status" aria-live="polite">
            {!hasSalary ? <p className="text-muted">Enter a monthly salary on the Salary tab first.</p>
              : bonus.bonus === 0 ? <p className="text-muted">Enter a bonus to see what is left after tax.</p>
              : (
                <>
                  {bonus.extraTax >= 0 ? (
                    <>
                      <p className="num text-lg">You keep <b className="font-extrabold text-brand">{formatPKR(bonus.kept)}</b> <span className="text-sm text-muted">of {formatPKR(bonus.bonus)}</span></p>
                      <p className="num">Extra tax: <b>{formatPKR(bonus.extraTax)}</b> ({formatPercent(bonus.effectiveRate, 1)} of the bonus)</p>
                    </>
                  ) : (
                    <>
                      <p className="num text-lg">You keep the full <b className="font-extrabold text-brand">{formatPKR(bonus.bonus)}</b></p>
                      <p className="num">And your tax for the year goes <b>down by {formatPKR(-bonus.extraTax)}</b>.</p>
                    </>
                  )}
                  {bonus.leavesTrap && <p className="mt-1 font-medium text-brand">Why: with this bonus, salary is more than 75% of your income, so you leave the trap.</p>}
                </>
              )}
          </div>
        </div>
      </Card>

      <Card title="Month-by-month salary slip">
        {!hasSalary ? <p className="text-sm text-muted">Enter a monthly salary on the Salary tab to see your year, July to June.</p> : (
          <>
            <label className="mb-3 flex items-center gap-2 text-sm">
              <span className="font-semibold">Bonus paid in</span>
              <select value={s.bonusMonth} onChange={(e) => set({ bonusMonth: Number(e.target.value) })}
                className="min-h-11 rounded-xl border-2 border-line bg-surface px-2 text-base font-semibold">
                {FISCAL_MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
              </select>
            </label>
            <p className="mb-3 rounded-2xl bg-raised p-3.5 text-sm" role="status">
              This is your payslip: only the tax your employer takes from your salary, {formatPKR(slip.withheldTotal)} over the year.
              {slip.settledAtFiling > 0 && <> <b>Your side income tax, {formatPKR(slip.settledAtFiling)}, is not in this table.</b> You pay it when you file.</>}
            </p>
            <div className="overflow-x-auto">
              <table className="num w-full text-right text-sm">
                <thead className="text-xs text-muted">
                  <tr><th className="py-1 text-left font-medium">Month</th><th className="font-medium">Employer tax</th><th className="font-medium">Paid to you</th><th className="font-medium">Tax so far</th></tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {slip.rows.map((r, i) => (
                    <tr key={r.month} className={i === s.bonusMonth && s.bonus > 0 ? "bg-good-bg font-semibold" : ""}>
                      <td className="py-1.5 text-left">{r.month}</td><td>{formatPKR(r.tax)}</td><td>{formatPKR(r.takeHome)}</td><td className="text-muted">{formatPKR(r.cumulativeTax)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
