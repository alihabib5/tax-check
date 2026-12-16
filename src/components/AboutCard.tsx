import { Lock } from "lucide-react";
import { calcNonFilerLoss, calcSalaryTrap } from "@/utils/fbrCalculator";
import { formatPKR } from "@/utils/formatCurrency";
import { SAMPLES } from "@/utils/appState";

/** Top-left, right under the header where eyes land first: the privacy answer in one line, linking to the full About section below. */
export function DataFlowCard() {
  const steps = ["Your phone or laptop", "Saved in this browser only", "TaxCheck PK servers: none"];
  return (
    <section id="data" aria-label="Where your numbers go" className="no-print flex flex-wrap items-center gap-x-4 gap-y-1 rounded-3xl bg-surface px-5 py-2.5 text-sm">
      <h2 className="flex items-center gap-2 font-extrabold tracking-tight">
        <Lock size={16} className="shrink-0 text-brand" aria-hidden /> Your numbers stay on this device.
      </h2>
      <ol className="hidden items-center gap-2 font-medium text-muted md:flex">
        {steps.map((t, i) => (
          <li key={t} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>→</span>}
            <span className={i === 2 ? "font-bold text-brand" : ""}>{t}</span>
          </li>
        ))}
      </ol>
      <a href="#about" className="inline-flex min-h-11 items-center font-bold text-brand hover:underline md:ml-auto">How this works →</a>
    </section>
  );
}

/** About TaxCheck PK: where the numbers go, what the app keeps, and a worked example from the sample profile (computed live, never typed in). */
export default function AboutCard() {
  const sample = SAMPLES.sideIncome.state;
  const r = calcSalaryTrap(sample.monthlySalary, sample.sideIncome, sample.adj);
  const loss = calcNonFilerLoss(sample.nonFiler);
  const figures = [
    { q: "What do I really take home each month?", a: formatPKR(r.annualTakeHome / 12) },
    { q: "How much tax is that each month?", a: formatPKR(r.tax / 12) },
    { q: "What does the 75% side-income trap cost me?", a: `${formatPKR(r.trapExtraTax)} / year` },
    { q: "What do I lose as a Non-Filer?", a: `${formatPKR(loss.filerSavings)} / year` },
  ];

  return (
    <section id="about" aria-label="About TaxCheck PK" className="no-print rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <h2 className="text-2xl font-extrabold tracking-tight">Your tax numbers, on your own device.</h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
        TaxCheck PK works out your real take-home pay, catches the salaried side-hustle tax trap, and shows what being a Non-Filer costs you.
        It runs in your browser. There is no account and no server, so your income never reaches us.
      </p>

      <div className="mt-6 border-t border-line pt-6">
        <h3 className="text-lg font-extrabold tracking-tight">You type the numbers. The app does the sums.</h3>
        <p className="mt-1 text-sm text-muted">From the sample profile: {formatPKR(sample.monthlySalary)} a month salary plus {formatPKR(sample.sideIncome)} a year side income. Example figures, not your own.</p>
        <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {figures.map((f) => (
            <div key={f.q}>
              <dd className="num text-3xl font-extrabold tracking-tight">{f.a}</dd>
              <dt className="mt-0.5 text-sm text-muted">{f.q}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          It also covers salary deductions, bonus months, freelancer invoices and sales tax on services, profit on savings, money sent from abroad, and a wealth check against your tax return.
        </p>
      </div>

      <div className="mt-6 border-t border-line pt-6">
        <h3 className="text-lg font-extrabold tracking-tight">What happens to your data</h3>
        <dl className="mt-4 grid gap-5 sm:grid-cols-3">
          <div>
            <dt className="font-bold">What it can open</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">Nothing. There is no sign-in, no Google or bank connection, and no access to your files.</dd>
          </div>
          <div>
            <dt className="font-bold">What it keeps</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">The numbers you type, and your expense list, in this browser&apos;s own storage so they are there next visit. A share link holds your scenario inside the link itself, so only send it to people you trust.</dd>
          </div>
          <div>
            <dt className="font-bold">If you leave</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">Press Reset, or clear this site&apos;s data in your browser settings, and it is gone. There is nothing to close at a server.</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 border-t border-line pt-6">
        <h3 className="text-lg font-extrabold tracking-tight">Why TaxCheck PK exists</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Most people in Pakistan guess what tax takes from their pay, and only find the side-income trap or the Non-Filer penalty when it is too late.
          So we made one place that answers in plain English, in seconds, with the rates from the Finance Act 2026 kept in a single file you can check.
        </p>
        <p className="mt-3 text-sm font-semibold">The TaxCheck PK team (Team A²)</p>
      </div>
    </section>
  );
}
