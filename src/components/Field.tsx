"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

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
      <span className="flex items-center rounded-2xl border-2 border-transparent bg-bg transition-colors focus-within:border-brand focus-within:bg-surface">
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
