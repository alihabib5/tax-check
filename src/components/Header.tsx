"use client";

import { ReceiptText, RotateCcw, Sparkles } from "lucide-react";

interface Props {
  onSample: () => void;
  onReset: () => void;
  period: "month" | "year";
  onPeriod: (p: "month" | "year") => void;
  filer: boolean;
  onFiler: (f: boolean) => void;
}

const seg = (on: boolean) =>
  `min-h-11 flex-1 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition-colors sm:px-4 ${on ? "bg-lime text-lime-ink" : "text-hero-ink/85 hover:bg-white/10"}`;
const group = "flex gap-0.5 rounded-full border border-hero-line bg-white/5 p-0.5";

/** Sits on the dark ledger band. */
export default function Header({ onSample, onReset, period, onPeriod, filer, onFiler }: Props) {
  return (
    <header className="no-print">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto sm:flex-1">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime text-lime-ink" aria-hidden>
            <ReceiptText size={22} strokeWidth={2.25} />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-extrabold leading-tight tracking-tight">TaxCheck PK</h1>
            <p className="truncate text-xs text-hero-muted">Your real take-home, in plain English</p>
          </div>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <button onClick={onSample} className="inline-flex min-h-11 flex-1 items-center justify-center sm:flex-none gap-1.5 rounded-full bg-lime px-4 text-sm font-bold text-lime-ink transition-[filter,transform] hover:brightness-95 active:scale-[0.97]">
            <Sparkles size={16} aria-hidden /> <span>Try Sample Profile</span>
          </button>
          <button onClick={onReset} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-hero-line px-3.5 text-sm font-semibold text-hero-ink transition-colors hover:bg-white/10 active:scale-[0.97]">
            <RotateCcw size={16} aria-hidden /> Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:w-fit">
        <div role="group" aria-label="Filer status" className={group}>
          <button className={seg(filer)} aria-pressed={filer} onClick={() => onFiler(true)}>Filer</button>
          <button className={seg(!filer)} aria-pressed={!filer} onClick={() => onFiler(false)}>Non-Filer</button>
        </div>
        <div role="group" aria-label="Period" className={group}>
          <button className={seg(period === "month")} aria-pressed={period === "month"} onClick={() => onPeriod("month")}>Monthly</button>
          <button className={seg(period === "year")} aria-pressed={period === "year"} onClick={() => onPeriod("year")}>Yearly</button>
        </div>
      </div>
    </header>
  );
}
