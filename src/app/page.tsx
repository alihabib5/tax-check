"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Info, Lock } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SalaryTrapTab from "@/components/SalaryTrapTab";
import NonFilerLossTab from "@/components/NonFilerLossTab";
import IrisWealthTab from "@/components/IrisWealthTab";
import ExtraToolsTab from "@/components/ExtraToolsTab";
import SummaryCard from "@/components/SummaryCard";
import { FBR_SOURCE_URL, RATES_LABEL, RATES_LAST_VERIFIED } from "@/data/taxRules2026";
import { SAMPLES, defaultState, restoreState, type AppState, type SampleId, type TabId } from "@/utils/appState";
import { readShareHash } from "@/utils/shareLink";

const STORAGE_KEY = "taxcheck-pk-v1";
const TABS: { id: TabId; label: string }[] = [
  { id: "salary", label: "Salary & 75% trap" },
  { id: "nonfiler", label: "Non-Filer loss" },
  { id: "iris", label: "Wealth check" },
  { id: "tools", label: "Extra tools" },
];

export default function Home() {
  const [s, setS] = useState<AppState>(defaultState);
  const [ready, setReady] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    try {
      const fromLink = readShareHash(location.hash); // a shared scenario wins over what is saved here
      if (fromLink) {
        setS(fromLink);
        setShared(true);
        history.replaceState(null, "", location.pathname + location.search); // drop the hash so edits do not look shared
      } else {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) setS(restoreState(JSON.parse(saved)));
      }
    } catch { /* shortcut: corrupt saved state is ignored, start clean */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* storage blocked (private mode) */ }
  }, [s, ready]);

  const set = (p: Partial<AppState>) => setS((prev) => ({ ...prev, ...p }));
  const loadSample = (id: SampleId) => { setS({ ...SAMPLES[id].state, tab: s.tab, period: s.period }); setShared(false); };

  return (
    <>
      <div className="no-print rounded-b-[2rem] bg-hero text-hero-ink">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-4 sm:pb-16 sm:pt-5">
          <Header
            onSample={() => loadSample("sideIncome")}
            onReset={() => { setS(defaultState); setShared(false); }}
            period={s.period} onPeriod={(period) => set({ period })}
            filer={s.filer} onFiler={(filer) => set({ filer })}
          />
          <Hero s={s} onSample={loadSample} />
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-hero-ink">
            <Lock size={14} className="text-lime" aria-hidden /> Nothing leaves your device. No login, no server.
          </p>
          <details className="group mt-1 text-xs text-hero-muted">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
              <Info size={16} className="shrink-0 text-lime" aria-hidden />
              <span><b className="font-semibold text-hero-ink">Rates may change.</b> {RATES_LABEL}</span>
              <ChevronDown size={16} className="ml-1 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="pb-2 pl-6 leading-relaxed">
              Based on {RATES_LABEL}; last verified: {RATES_LAST_VERIFIED}. Check the current rates on{" "}
              <a className="text-lime underline" href={FBR_SOURCE_URL} target="_blank" rel="noreferrer">fbr.gov.pk</a>. Assumes a resident individual with no deductions or rebates.
            </p>
          </details>
        </div>
      </div>

      <main className="mx-auto -mt-7 max-w-5xl space-y-5 px-4 pb-4">
        <div role="tablist" aria-label="Calculators" className="no-print grid grid-cols-2 gap-1 sm:grid-cols-4 rounded-2xl border border-line bg-surface p-1 shadow-[0_8px_24px_-12px_rgb(7_58_38/0.35)] dark:shadow-none">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={s.tab === t.id} onClick={() => set({ tab: t.id })}
              className={`min-h-12 rounded-xl px-2 text-center text-[13px] font-semibold leading-tight transition-colors sm:text-sm ${s.tab === t.id ? "bg-pill text-pill-ink" : "text-muted hover:bg-bg hover:text-ink"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {shared && (
          <p role="status" className="no-print flex items-start gap-2 rounded-2xl bg-warn-bg p-3.5 text-sm font-medium text-warn">
            <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
            You opened a shared scenario. Edits stay on your device and do not change the link.
          </p>
        )}

        <div role="tabpanel">
          {s.tab === "salary" && <SalaryTrapTab s={s} set={set} />}
          {s.tab === "nonfiler" && <NonFilerLossTab s={s} set={set} />}
          {s.tab === "iris" && <IrisWealthTab s={s} set={set} />}
          {s.tab === "tools" && <ExtraToolsTab s={s} set={set} />}
        </div>

        <SummaryCard s={s} />
      </main>
    </>
  );
}
