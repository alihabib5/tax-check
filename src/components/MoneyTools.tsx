"use client";

import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Card, NumField } from "@/components/Field";
import { SERVICES_SALES_TAX_2026, SERVICE_WITHHOLDING_2026, REMITTANCE_LIMIT_2026, SAVINGS_2026, type ServiceKind } from "@/data/taxRules2026";
import { calcExpenseSaving, calcInvoice, calcRemittance, calcSavings, num, type SavingsKind } from "@/utils/fbrCalculator";
import { formatPercent, formatPKR } from "@/utils/formatCurrency";
import type { AppState } from "@/utils/appState";

const selectCls = "min-h-11 w-full rounded-xl border-2 border-line bg-surface px-2 text-base font-semibold";
const EXPENSE_KEY = "taxcheck-pk-expenses-v1";
interface Expense { id: number; label: string; amount: number }

const REMITTANCE_PAPERWORK = [
  "Send through a bank, exchange company or money transfer operator, never cash or a personal account abroad with no record.",
  "Ask the receiving bank for the encashment certificate when the money is converted to rupees. It is the proof the law asks for.",
  "Keep the sender's name, relationship and the transfer receipt. The bank may ask for them.",
  "Show the amount in your wealth statement when you file, even when no tax applies.",
];

export function FreelanceTools({ s }: { s: AppState }) {
  const [invoice, setInvoice] = useState(0);
  const [service, setService] = useState<ServiceKind>("it");
  const [paidBefore, setPaidBefore] = useState(0);
  const [province, setProvince] = useState("punjab");
  const [sale, setSale] = useState(0);
  const [items, setItems] = useState<Expense[]>([]);
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Expenses stay in this browser only (nothing is sent anywhere).
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(EXPENSE_KEY) ?? "[]");
      if (Array.isArray(raw)) setItems(raw.filter((e): e is Expense => e && typeof e.id === "number" && typeof e.label === "string" && Number.isFinite(e.amount)));
    } catch { /* corrupt data: start empty */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(EXPENSE_KEY, JSON.stringify(items)); }, [items, loaded]);

  const inv = calcInvoice(invoice, service, s.filer, paidBefore);
  const invOther = calcInvoice(invoice, service, !s.filer, paidBefore);
  const prov = SERVICES_SALES_TAX_2026.find((p) => p.id === province) ?? SERVICES_SALES_TAX_2026[0];
  const expenseTotal = items.reduce((t, e) => t + e.amount, 0);
  const exp = calcExpenseSaving(s.monthlySalary, s.sideIncome, expenseTotal, s.adj);

  const addItem = () => {
    if (!label.trim() || num(amount) <= 0) return;
    setItems([...items, { id: Date.now(), label: label.trim().slice(0, 60), amount: num(amount) }]);
    setLabel(""); setAmount(0);
  };

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="Invoice helper">
        <div className="space-y-4">
          <NumField label="Invoice amount" value={invoice} onChange={setInvoice} hint="For a client who must deduct tax: a company, government body, or business with turnover of Rs 50 million or more" />
          <label className="block"><span className="mb-1.5 block text-sm font-semibold">What you do</span>
            <select value={service} onChange={(e) => setService(e.target.value as ServiceKind)} className={selectCls}>
              {(Object.keys(SERVICE_WITHHOLDING_2026) as ServiceKind[]).map((k) => <option key={k} value={k}>{SERVICE_WITHHOLDING_2026[k].label}</option>)}
            </select>
          </label>
          <NumField label="Already paid by this client this year" value={paidBefore} onChange={setPaidBefore} hint="Nothing is deducted while a client's payments stay under Rs 30,000 in the year" />
          <div className="text-sm" role="status" aria-live="polite">
            {invoice <= 0 ? <p className="text-muted">Enter an invoice to see what lands in your account.</p> : (
              <>
                <p className="num text-lg">You receive <b className="font-extrabold text-brand">{formatPKR(inv.received)}</b> <span className="text-sm text-muted">of {formatPKR(invoice)}</span></p>
                <p className="num">{inv.belowLimit ? "No tax is deducted on a small invoice like this." : <>Withheld: <b>{formatPKR(inv.withheld)}</b> ({formatPercent(inv.rate, 0)} as a {s.filer ? "Filer" : "Non-Filer"})</>}</p>
                {!inv.belowLimit && <p className="num text-muted">{s.filer ? "A Non-Filer" : "A Filer"} would {s.filer ? "lose" : "keep"} {formatPKR(Math.abs(invOther.withheld - inv.withheld))} more on this invoice.</p>}
                <p className="mt-1 text-xs text-muted">This is a minimum tax: it counts toward your yearly bill, so you are not taxed twice. If your real tax is lower, the difference is not refunded.</p>
              </>
            )}
          </div>
        </div>
      </Card>
      <Card title="Sales tax on services">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1.5 block text-sm font-semibold">Province</span>
              <select value={province} onChange={(e) => setProvince(e.target.value)} className={selectCls}>
                {SERVICES_SALES_TAX_2026.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </label>
            <NumField label="Your fee (before tax)" value={sale} onChange={setSale} />
          </div>
          <div className="text-sm" role="status" aria-live="polite">
            {prov.rate === null ? (
              <p className="font-medium text-warn">We could not confirm {prov.label}&apos;s current rate. Check it with the {prov.authority}.</p>
            ) : (
              <>
                <p className="num">Standard rate in {prov.label}: <b>{formatPercent(prov.rate, 0)}</b></p>
                {sale > 0 && <p className="num">Add <b>{formatPKR(sale * prov.rate)}</b> to your bill, so the client pays <b>{formatPKR(sale * (1 + prov.rate))}</b>.</p>}
              </>
            )}
            <p className="mt-2 text-xs text-muted">
              This is the standard rate. Each province sets its own rule on who must register, and some services, such as IT or accounting, have lower rates or exemptions. We did not model those, so ask the {prov.authority} before you register or skip it.
              <span className="mt-1 block">{prov.source}</span>
            </p>
          </div>
        </div>
      </Card>
      <Card title="Expense tracker" className="@2xl:col-span-2">
        <div className="grid gap-5 @2xl:grid-cols-2 @2xl:items-start">
          <div className="space-y-3">
            <p className="text-sm text-muted">Business costs lower the side or freelance income you are taxed on. Stored on this device only.</p>
            <div className="grid grid-cols-[1fr_auto] items-end gap-3 sm:grid-cols-[1fr_9rem_auto]">
              <label className="col-span-2 block sm:col-span-1"><span className="mb-1.5 block text-sm font-semibold">What for</span>
                <input value={label} onChange={(e) => setLabel(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addItem()} maxLength={60}
                  className="min-h-11 w-full rounded-xl border-2 border-line bg-surface px-3 text-lg" placeholder="Internet, software, rent…" />
              </label>
              <NumField label="Amount" value={amount} onChange={setAmount} />
              <button type="button" onClick={addItem} aria-label="Add expense"
                className="flex min-h-11 items-center gap-1 rounded-xl bg-pill px-4 font-bold text-pill-ink"><Plus size={18} aria-hidden /> Add</button>
            </div>
            {items.length > 0 && (
              <ul className="num divide-y divide-line text-sm">
                {items.map((e) => (
                  <li key={e.id} className="flex items-center justify-between gap-2 py-1.5">
                    <span className="min-w-0 truncate">{e.label}</span>
                    <span className="flex items-center gap-1">{formatPKR(e.amount)}
                      <button type="button" aria-label={`Remove ${e.label}`} onClick={() => setItems(items.filter((i) => i.id !== e.id))}
                        className="grid size-8 place-items-center rounded-lg text-muted hover:text-bad"><X size={16} aria-hidden /></button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="text-sm" role="status" aria-live="polite">
            {s.sideIncome <= 0 ? <p className="text-muted">Enter your side or freelance income on the Salary tab to see what these costs save.</p>
              : expenseTotal <= 0 ? <p className="text-muted">Add an expense to see the tax it saves.</p> : (
                <>
                  <p className="num text-lg">Costs of <b>{formatPKR(expenseTotal)}</b> save you <b className="font-extrabold text-brand">{formatPKR(exp.taxSaved)}</b> a year</p>
                  <p className="num">Income taxed falls from {formatPKR(s.sideIncome)} to <b>{formatPKR(exp.netIncome)}</b>.</p>
                  <p className="mt-1 text-xs text-muted">Keep receipts. Only costs that are wholly for the business count, and the tax office can ask for proof.</p>
                </>
              )}
          </div>
        </div>
      </Card>
    </div>
  );
}

export function SavingsTools({ s }: { s: AppState }) {
  const [deposit, setDeposit] = useState(0);
  const [ratePct, setRatePct] = useState(11);
  const [kind, setKind] = useState<SavingsKind>("bank");
  const [remit, setRemit] = useState(0);

  const savings = calcSavings(deposit, ratePct, kind, s.filer);
  const other = calcSavings(deposit, ratePct, kind, !s.filer);
  const rem = calcRemittance(remit);

  return (
    <div className="grid gap-4 @2xl:grid-cols-2">
      <Card title="Profit on savings">
        <div className="space-y-4">
          <NumField label="Amount saved" value={deposit} onChange={setDeposit} />
          <div className="grid grid-cols-2 gap-3">
            <NumField label="Yearly profit rate" value={ratePct} onChange={setRatePct} prefix="%" />
            <label className="block"><span className="mb-1.5 block text-sm font-semibold">Where</span>
              <select value={kind} onChange={(e) => setKind(e.target.value as SavingsKind)} className={selectCls}>
                <option value="bank">Bank account</option><option value="certificates">Savings certificates</option>
              </select>
            </label>
          </div>
          <div className="text-sm" role="status" aria-live="polite">
            {deposit <= 0 ? <p className="text-muted">Enter an amount to see your profit after tax.</p> : (
              <>
                <p className="num text-lg">You keep <b className="font-extrabold text-brand">{formatPKR(savings.afterTax)}</b> <span className="text-sm text-muted">of {formatPKR(savings.profit)} a year</span></p>
                <p className="num">Tax at source: <b>{formatPKR(savings.tax)}</b> ({formatPercent(savings.rate, 0)} as a {s.filer ? "Filer" : "Non-Filer"})</p>
                <p className="num text-muted">{s.filer ? "Non-Filers" : "Filers"} would {s.filer ? "lose" : "keep"} {formatPKR(Math.abs(other.tax - savings.tax))} more.</p>
                {savings.overLimit && <p className="mt-1 font-medium text-warn">Profit above {formatPKR(SAVINGS_2026.finalTaxLimit)} a year is not covered by this final tax. It is taxed on the income slabs instead.</p>}
              </>
            )}
          </div>
        </div>
      </Card>
      <Card title="Money sent from abroad">
        <div className="space-y-4">
          <NumField label="Received from family abroad this tax year" value={remit} onChange={setRemit} hint="Through a bank, exchange company or money transfer operator" />
          <div className="text-sm" role="status" aria-live="polite">
            {remit <= 0 ? <p className="text-muted">Enter an amount to see what the bank will ask for.</p> : (
              <>
                <p className="num text-lg font-extrabold text-brand">Within the limit, the bank certificate is enough</p>
                <p className="num">The tax office will not ask where the first {formatPKR(REMITTANCE_LIMIT_2026)} a year came from if you hold the bank&apos;s encashment certificate. Yours: <b>{formatPKR(rem.exempt)}</b>.</p>
                {rem.needsProof > 0 && <p className="mt-1 font-medium text-warn">The extra {formatPKR(rem.needsProof)} needs proof of where it came from, or the tax office can treat it as undeclared income.</p>}
              </>
            )}
            <p className="mt-3 text-sm font-semibold">Paperwork</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">{REMITTANCE_PAPERWORK.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
