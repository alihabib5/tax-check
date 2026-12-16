"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface NumFieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
  prefix?: string;
  allowNegative?: boolean;
}

const fmt = (v: number): string => (v ? v.toLocaleString("en-US", { maximumFractionDigits: 20 }) : "");
const parse = (t: string): number => {
  const n = Number(t.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0; // "", "-", "." and "-." all read as 0
};

/** Keep digits, one dot and (optionally) a leading minus; add thousands commas but keep the typed decimals. */
function format(raw: string, allowNegative: boolean): string {
  const neg = allowNegative && raw.trim().startsWith("-") ? "-" : "";
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const dot = cleaned.indexOf(".");
  const intPart = (dot === -1 ? cleaned : cleaned.slice(0, dot)).replace(/^0+(?=\d)/, "");
  const frac = dot === -1 ? "" : "." + cleaned.slice(dot + 1).replace(/\./g, "");
  return neg + intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + frac;
}

/** Text input with comma formatting; 18px font so iOS Safari does not zoom. Keeps its own text so "5." and "-" can be typed. */
export function NumField({ label, value, onChange, hint, prefix = "Rs", allowNegative = false }: NumFieldProps) {
  const [text, setText] = useState(() => fmt(value));
  const ref = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);

  // Follow outside changes (Reset, Try Sample Profile) but never overwrite what the user is typing.
  useEffect(() => {
    if (parse(text) !== value) setText(fmt(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to the value prop
  }, [value]);

  // Put the caret back after commas were added or removed.
  useLayoutEffect(() => {
    if (caret.current !== null && ref.current) ref.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  }, [text]);

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <span className="flex items-center rounded-xl border border-line bg-bg transition-colors focus-within:border-ink focus-within:bg-surface">
        <span className="pl-4 text-sm font-bold text-muted">{prefix}</span>
        <input
          ref={ref}
          inputMode={allowNegative ? "text" : "decimal"} // iOS decimal keypad has no minus key
          autoComplete="off"
          className="num min-h-14 w-full bg-transparent px-2 py-2 text-xl font-bold outline-none placeholder:text-muted/50"
          value={text}
          placeholder="0"
          onChange={(e) => {
            const el = e.target;
            const before = el.value.slice(0, el.selectionStart ?? el.value.length);
            const next = format(el.value, allowNegative);
            const sig = before.replace(/[^0-9.-]/g, "").length; // characters that matter before the caret
            let seen = 0, pos = 0;
            while (pos < next.length && seen < sig) { if (/[0-9.-]/.test(next[pos])) seen++; pos++; }
            caret.current = pos;
            setText(next);
            onChange(parse(next));
          }}
        />
      </span>
      {hint && <span className="mt-1.5 block text-xs leading-snug text-muted">{hint}</span>}
    </label>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-line bg-surface p-5 sm:p-7 ${className}`}>
      {title && <h2 className="mb-5 text-lg font-extrabold tracking-tight">{title}</h2>}
      {children}
    </section>
  );
}

/** A card that opens and closes like a dropdown. The whole header is the button, so the arrow, title and hint all work as one big tap target.
 *  Closed content is inert: no tab stops, hidden from screen readers. The parent owns `open`, so typing in a field never closes it. */
export function Disclosure({ title, hint, open, onOpenChange, className = "", children }: {
  title: string; hint?: string; open: boolean; onOpenChange: (open: boolean) => void; className?: string; children: React.ReactNode;
}) {
  const panelId = useId();
  return (
    <section className={`rounded-3xl border border-line bg-surface ${className}`}>
      <h2>
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => onOpenChange(!open)}
          className="flex min-h-16 w-full items-center gap-4 rounded-3xl px-5 py-4 text-left transition-colors hover:bg-raised/50 sm:px-7">
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-extrabold tracking-tight">{title}</span>
            {hint && <span className="mt-0.5 block text-sm font-medium text-muted">{hint}</span>}
          </span>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-raised">
            <ChevronDown size={20} className={`transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </h2>
      <div id={panelId} className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" inert={!open}>
          <div className="px-5 pb-5 sm:px-7 sm:pb-7">{children}</div>
        </div>
      </div>
    </section>
  );
}
