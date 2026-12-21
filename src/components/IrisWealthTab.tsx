"use client";

import { Card, NumField } from "@/components/Field";
import { FILING_CHECKLIST, reconcileWealth } from "@/utils/accountingEngine";
import { formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void }

export default function IrisWealthTab({ s, set }: Props) {
  const w = s.wealth;
  const up = (p: Partial<typeof w>) => set({ wealth: { ...w, ...p } });
  const r = reconcileWealth(w);
  const empty = Object.values(w).every((v) => !v);
  const toggle = (item: string) =>
    set({ checked: s.checked.includes(item) ? s.checked.filter((c) => c !== item) : [...s.checked, item] });

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="Wealth statement check">
        <div className="space-y-5">
          <NumField label="Net worth at start of year" value={w.openingNetWorth} onChange={(v) => up({ openingNetWorth: v })} hint="Assets minus loans. Use a minus sign if loans are bigger" allowNegative />
          <NumField label="Income received (revenue)" value={w.revenueInflows} onChange={(v) => up({ revenueInflows: v })} hint="Salary, business, bank profit, dividends" />
          <NumField label="Other money in (capital)" value={w.capitalInflows} onChange={(v) => up({ capitalInflows: v })} hint="Sale of property or vehicle, gifts, loans received" />
          <NumField label="Personal spending (estimate)" value={w.estimatedPersonalExpenses} onChange={(v) => up({ estimatedPersonalExpenses: v })} />
          <NumField label="Net worth you will declare at year end" value={w.declaredClosingNetWorth} onChange={(v) => up({ declaredClosingNetWorth: v })} allowNegative />
        </div>
      </Card>
      {/* one column: the answer sits above the long form */}
      <div className="space-y-4 @max-2xl:contents">
        <Card title="Does it add up?" className="@max-2xl:order-first">
          <p className="num text-sm font-medium text-muted">Expected year-end net worth</p>
          <p className="display num mt-1 text-[clamp(2.25rem,8vw,3.25rem)]">{formatPKR(r.expectedClosingNetWorth)}</p>
          <p className={`num mt-4 rounded-2xl p-3.5 text-sm font-bold ${r.status === "balanced" || empty ? "border border-line" : "bg-warn-bg text-warn"}`} role="status" aria-live="polite">
            {empty ? "Enter your numbers below to check." : r.status === "balanced" && "Balanced. Your numbers reconcile."}
            {r.status === "over" && `Unexplained gap: you declared ${formatPKR(r.unreconciledDelta)} more than your income explains.`}
            {r.status === "short" && `Unexplained gap: ${formatPKR(Math.abs(r.unreconciledDelta))} of money is missing from your declared net worth.`}
          </p>
          <p className="mt-2 text-xs text-muted">Fix gaps before filing; FBR compares your wealth statement against your income.</p>
        </Card>
        <Card title="Filing checklist">
          <ul className="space-y-1">
            {FILING_CHECKLIST.map((item) => (
              <li key={item}>
                <label className="flex min-h-11 items-center gap-3 text-sm">
                  <input type="checkbox" className="size-6 accent-[var(--brand)]" checked={s.checked.includes(item)} onChange={() => toggle(item)} />
                  {item}
                </label>
              </li>
            ))}
          </ul>
          <p className="num mt-3 text-sm font-semibold text-brand">{FILING_CHECKLIST.filter((c) => s.checked.includes(c)).length} of {FILING_CHECKLIST.length} ready</p>
        </Card>
      </div>
    </div>
  );
}
