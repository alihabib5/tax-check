"use client";

import { useEffect, useState } from "react";
import { CalendarPlus, ExternalLink } from "lucide-react";
import { Card } from "@/components/Field";
import { FBR_SOURCE_URL, FILING_2026 } from "@/data/taxRules2026";

const STEPS = [
  "Register as an individual on FBR's IRIS portal with your CNIC, mobile number and email. This gives you your NTN.",
  "Gather your documents. The Wealth check tab has the list.",
  `File your return for tax year ${FILING_2026.taxYear} (${FILING_2026.periodLabel}) on IRIS.`,
  "Check that you appear on the Active Taxpayers List. Being on it is what makes you a Filer.",
];

/** A calendar file with a reminder two weeks before. Lines end in CRLF as the format requires. */
function calendarFile(): string {
  const d = FILING_2026.dueDate.replace(/-/g, "");
  const next = new Date(Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8) + 1)).toISOString().slice(0, 10).replace(/-/g, "");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TaxCheck PK//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:taxcheck-pk-ty${FILING_2026.taxYear}@taxcheck.local`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:File your income tax return (tax year ${FILING_2026.taxYear})`,
    "DESCRIPTION:Statutory due date under section 118. FBR can extend it, so check fbr.gov.pk.",
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Tax return due in 14 days", "TRIGGER:-P14D", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}

export default function FilerGuide() {
  const [days, setDays] = useState<number | null>(null); // computed after mount so server and browser agree
  useEffect(() => {
    const due = new Date(`${FILING_2026.dueDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setDays(Math.round((due.getTime() - today.getTime()) / 86_400_000));
  }, []);

  function download() {
    const url = URL.createObjectURL(new Blob([calendarFile()], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "tax-return-deadline.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <Card title="How to become a Filer" className="md:col-span-2">
      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <ol className="space-y-3 text-sm">
          {STEPS.map((t, i) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-pill text-xs font-extrabold text-pill-ink">{i + 1}</span>
              <span className="pt-0.5">{t}</span>
            </li>
          ))}
          <li>
            <a className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent underline" href={FILING_2026.irisUrl} target="_blank" rel="noreferrer">
              Open IRIS <ExternalLink size={14} aria-hidden />
            </a>
          </li>
        </ol>
        <div className="rounded-2xl bg-bg p-4 text-sm">
          <p className="text-xs font-medium text-muted">Return for tax year {FILING_2026.taxYear} is due</p>
          <p className="text-lg font-extrabold tracking-tight">{FILING_2026.dueLabel}</p>
          <p className="num mt-1 min-h-6 font-semibold text-brand" aria-live="polite">
            {days === null ? "" : days > 0 ? `${days.toLocaleString("en-US")} days left` : days === 0 ? "Due today" : "Date has passed"}
          </p>
          <button onClick={download} className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-line px-4 text-sm font-semibold transition-colors hover:bg-surface active:scale-[0.97]">
            <CalendarPlus size={16} aria-hidden /> Add reminder to calendar
          </button>
          <p className="mt-3 text-xs text-muted">
            Set by section 118 of the Income Tax Ordinance. FBR sometimes extends it, so confirm on{" "}
            <a className="text-accent underline" href={FBR_SOURCE_URL} target="_blank" rel="noreferrer">fbr.gov.pk</a>.
          </p>
        </div>
      </div>
    </Card>
  );
}
