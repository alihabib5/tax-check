"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { LogoMark } from "@/components/Logo";
import { ClipboardCopy, Download, Link2, Printer } from "lucide-react";
import { Card } from "@/components/Field";
import { calcNonFilerLoss, calcSalaryTrap } from "@/utils/fbrCalculator";
import { formatPKR } from "@/utils/formatCurrency";
import { DISCLAIMER, RATES_LABEL } from "@/data/taxRules2026";
import type { AppState } from "@/utils/appState";
import { encodeState } from "@/utils/shareLink";

export default function SummaryCard({ s }: { s: AppState }) {
  const ref = useRef<HTMLDivElement>(null);
  const [msg, setMsg] = useState("");
  const salary = calcSalaryTrap(s.monthlySalary, s.sideIncome, s.adj);
  const loss = calcNonFilerLoss(s.nonFiler);
  const empty = salary.totalIncome === 0 && loss.nonFilerTotal === 0;

  const lines = [
    `TaxCheck PK (${RATES_LABEL})`,
    salary.totalIncome > 0 && `Monthly take-home: ${formatPKR(salary.monthlyTakeHome)} (tax ${formatPKR(salary.monthlyTax)})`,
    salary.trapTriggered && `75% trap: costs ${formatPKR(salary.trapExtraTax / 12)} more tax per month`,
    loss.filerSavings > 0 && (s.filer ? `Filing saves you ${formatPKR(loss.filerSavings)} a year` : `Non-Filer loss: ${formatPKR(loss.filerSavings)} a year`),
    ...(s.filer ? [] : loss.topLeaks.map((l, i) => `${i + 1}. ${l.label}: +${formatPKR(l.extra)}`)),
    "Estimate only, not tax advice.",
  ].filter(Boolean) as string[];

  async function download() {
    if (!ref.current) return;
    try {
      // Safari can render blank images/fonts on the first call, so warm up once.
      await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
      const url = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
      const a = document.createElement("a");
      a.download = "taxcheck-pk-summary.png";
      a.href = url;
      a.click();
      setMsg("");
    } catch {
      setMsg("Could not create the image. Try again.");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setMsg("Copied. Paste it into WhatsApp.");
    } catch {
      setMsg("Copy is blocked in this browser.");
    }
  }

  async function share() {
    const url = `${location.origin}${location.pathname}${encodeState(s)}`;
    try {
      if (navigator.share) { await navigator.share({ title: "TaxCheck PK scenario", url }); setMsg(""); return; }
      await navigator.clipboard.writeText(url);
      setMsg("Link copied. Anyone with it sees these numbers; nothing is stored on a server.");
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMsg("Could not copy the link in this browser.");
    }
  }

  return (
    <Card title="Your summary">
      <div className="overflow-x-auto">
        <div ref={ref} className="export-card w-full max-w-[560px] overflow-hidden rounded-2xl border border-line">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-extrabold tracking-tight"><LogoMark size={28} /> TaxCheck PK</span>
            <span className="text-xs text-muted">{RATES_LABEL}</span>
          </div>
          <div className="space-y-5 p-5 sm:p-6">
            {empty ? (
              <p className="text-sm text-muted">Fill in a tab or load the sample profile to build your card.</p>
            ) : (
              <>
                {salary.totalIncome > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted">Your real monthly take-home</p>
                    <p className="display num mt-1 text-5xl"><span className="marked">{formatPKR(salary.monthlyTakeHome)}</span></p>
                    <p className="mt-2 text-sm text-muted">monthly take-home after {formatPKR(salary.monthlyTax)} tax</p>
                  </div>
                )}
                {salary.trapTriggered && (
                  <p className="num rounded-2xl bg-bad-bg px-4 py-3 text-sm font-bold text-bad">
                    75% trap: costs you {formatPKR(salary.trapExtraTax)} extra a year
                  </p>
                )}
                {loss.filerSavings > 0 && s.filer && (
                  <p className="num border-t border-line pt-4 text-lg font-extrabold text-brand">Filing saves you {formatPKR(loss.filerSavings)} a year</p>
                )}
                {loss.filerSavings > 0 && !s.filer && (
                  <div className="border-t border-line pt-4">
                    <p className="num text-xl font-extrabold tracking-tight text-bad">You lose {formatPKR(loss.filerSavings)} a year as a Non-Filer</p>
                    <ol className="mt-2 divide-y divide-line text-sm">
                      {loss.topLeaks.map((l, i) => (
                        <li key={l.id} className="num flex justify-between gap-3 py-1.5">
                          <span>{i + 1}. {l.label}</span>
                          <span className="shrink-0 font-bold">+{formatPKR(l.extra)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </>
            )}
            <p className="border-t border-line pt-3 text-[10px] leading-snug text-muted">{DISCLAIMER}</p>
          </div>
        </div>
      </div>
      <div className="no-print mt-3 flex flex-wrap items-center gap-2">
        <button onClick={download} disabled={empty} className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-pill px-5 text-sm font-bold text-pill-ink transition-[opacity,transform] hover:opacity-85 active:scale-[0.97] disabled:opacity-40">
          <Download size={16} aria-hidden /> Download Summary Card
        </button>
        <button onClick={copy} disabled={empty} className="inline-flex min-h-12 items-center gap-1.5 rounded-full border-2 border-line px-4 text-sm font-semibold transition-colors hover:bg-bg active:scale-[0.97] disabled:opacity-40">
          <ClipboardCopy size={16} aria-hidden /> Copy as text
        </button>
        <button onClick={share} className="inline-flex min-h-12 items-center gap-1.5 rounded-full border-2 border-line px-4 text-sm font-semibold transition-colors hover:bg-bg active:scale-[0.97]">
          <Link2 size={16} aria-hidden /> Share link
        </button>
        <button onClick={() => window.print()} className="inline-flex min-h-12 items-center gap-1.5 rounded-full border-2 border-line px-4 text-sm font-semibold transition-colors hover:bg-bg active:scale-[0.97]"><Printer size={16} aria-hidden /> Print / Save PDF</button>
        <span className="text-xs text-muted" role="status" aria-live="polite">{msg}</span>
      </div>
    </Card>
  );
}
