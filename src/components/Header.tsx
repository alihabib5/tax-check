"use client";

import { RotateCcw, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/Logo";

interface Props { onSample: () => void; onReset: () => void }

export default function Header({ onSample, onReset }: Props) {
  return (
    <header className="no-print flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="flex w-full min-w-0 items-center gap-3 sm:w-auto sm:flex-1">
        <LogoMark size={48} />
        <div className="min-w-0">
          <h1 className="text-[26px] font-extrabold leading-tight tracking-tight sm:text-[30px]">TaxCheck PK</h1>
          <p className="truncate text-xs text-muted">Your real take-home, in plain English</p>
        </div>
      </div>
      <div className="flex w-full items-center gap-2 sm:w-auto">
        <button onClick={onSample} className="inline-flex min-h-11 flex-1 items-center justify-center sm:flex-none gap-1.5 rounded-full bg-pill px-5 text-sm font-bold text-pill-ink transition-[opacity,transform] hover:opacity-85 active:scale-[0.96]">
          <Sparkles size={16} aria-hidden /> <span>Try Sample Profile</span>
        </button>
        <button onClick={onReset} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-4 text-sm font-semibold transition-colors hover:bg-raised active:scale-[0.97]">
          <RotateCcw size={16} aria-hidden /> Reset
        </button>
      </div>
    </header>
  );
}
