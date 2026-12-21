"use client";

import { ExternalLink } from "lucide-react";
import { Card, NumField } from "@/components/Field";
import FilerGuide from "@/components/FilerGuide";
import { calcNonFilerLoss } from "@/utils/fbrCalculator";
import { formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

interface Props { s: AppState; set: (p: Partial<AppState>) => void }

export default function NonFilerLossTab({ s, set }: Props) {
  const n = s.nonFiler;
  const up = (p: Partial<typeof n>) => set({ nonFiler: { ...n, ...p } });
  const r = calcNonFilerLoss(n);
  const pct = (v: number) => `${+(v * 100).toFixed(2)}%`;
  const maxExtra = Math.max(1, ...r.items.map((i) => i.extra));

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="Your yearly money moves">
        <div className="space-y-5">
          <NumField label="Cash withdrawn on days over Rs 50,000" value={n.cashWithdrawnOverLimit} onChange={(v) => up({ cashWithdrawnOverLimit: v })} hint="Yearly total from those days only" />
          <NumField label="Bank profit per year" value={n.bankProfit} onChange={(v) => up({ bankProfit: v })} hint="Savings, certificates, deposits" />
          <NumField label="Dividends per year" value={n.dividends} onChange={(v) => up({ dividends: v })} />
          <NumField label="Monthly electricity bill" value={n.monthlyElectricityBill} onChange={(v) => up({ monthlyElectricityBill: v })} hint="Counts only at Rs 25,000 a month or more" />
          <NumField label="Property bought (value)" value={n.propertyPurchase} onChange={(v) => up({ propertyPurchase: v })} />
          <NumField label="Property sold (value)" value={n.propertySale} onChange={(v) => up({ propertySale: v })} />
        </div>
      </Card>

      {/* one column: the answer goes above the long form once there is one */}
      <div className="space-y-4 @max-2xl:contents">
        <section className={`@max-2xl:order-first rounded-2xl p-5 sm:p-7 ${s.filer ? "border border-line bg-surface" : "bg-bad-bg"}`}>
          <h2 className="mb-3 text-lg font-extrabold tracking-tight">{s.filer ? "As a Filer you pay" : "As a Non-Filer you pay"}</h2>
          <p className={`display num text-[clamp(2.5rem,9vw,3.75rem)] ${s.filer ? "" : "text-bad"}`}><span className={s.filer ? "marked" : ""}>{formatPKR(s.filer ? r.filerTotal : r.nonFilerTotal)}</span></p>
          <p className={`mt-2 text-sm text-muted`}>in withholding taxes per year on these items</p>
          <p className={`num mt-4 rounded-2xl p-3.5 text-sm font-bold ${s.filer ? "border border-line" : "bg-surface"} ${r.filerSavings > 0 && !s.filer ? "text-bad" : ""}`}>
            {r.filerSavings <= 0
              ? "Enter your numbers to see what filing saves you."
              : s.filer
                ? `Being a Filer already saves you ${formatPKR(r.filerSavings)} a year.`
                : `Filing would save you ${formatPKR(r.filerSavings)} a year.`}
          </p>
        </section>
        <Card title="Where the money goes">
          {r.items.every((i) => i.base === 0) ? <p className="text-sm text-muted">Nothing entered yet.</p> : (
            <ul className="divide-y divide-line text-sm">
              {r.items.filter((i) => i.base > 0).map((i) => (
                <li key={i.id} className="py-3">
                  <div className="flex items-start justify-between gap-3">
                  <span className="font-semibold">
                    {i.label}
                    <span className="num block text-xs font-normal text-muted">
                      Filer {pct(i.filerRate)} vs Non-Filer {pct(i.nonFilerRate)}{" "}
                      <a href={i.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-medium text-accent underline">
                        source<ExternalLink size={11} aria-hidden />
                      </a>
                    </span>
                  </span>
                  <span className="num shrink-0 text-right text-base font-extrabold text-bad">+{formatPKR(i.extra)}</span>
                  </div>
                  <div aria-hidden className="mt-2 h-1.5 rounded-full bg-bad-bg"><div className="h-1.5 rounded-full bg-bad" style={{ width: `${(i.extra / maxExtra) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <FilerGuide />
    </div>
  );
}
