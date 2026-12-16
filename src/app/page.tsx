"use client";

import { useEffect, useState } from "react";
import { Briefcase, ChevronDown, Info, Landmark, Lock, Scale, Wallet, Wrench, type LucideIcon } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SalaryTrapTab from "@/components/SalaryTrapTab";
import NonFilerLossTab from "@/components/NonFilerLossTab";
import IrisWealthTab from "@/components/IrisWealthTab";
import ExtraToolsTab from "@/components/ExtraToolsTab";
import IncomePanel from "@/components/IncomePanel";
import { FreelanceTools, SavingsTools } from "@/components/MoneyTools";
import AboutCard from "@/components/AboutCard";
import SummaryCard from "@/components/SummaryCard";
import { FBR_SOURCE_URL, RATES_LABEL, RATES_LAST_VERIFIED } from "@/data/taxRules2026";
import { SAMPLES, defaultState, restoreState, type AppState, type SampleId, type TabId } from "@/utils/appState";
import { readShareHash } from "@/utils/shareLink";

const STORAGE_KEY = "taxcheck-pk-v1";
const TABS: { id: TabId; label: string; short: string; Icon: LucideIcon }[] = [
  { id: "salary", label: "Salary & 75% trap", short: "Salary", Icon: Wallet },
  { id: "tools", label: "Salary tools", short: "Tools", Icon: Wrench },
  { id: "freelance", label: "Freelancers", short: "Freelance", Icon: Briefcase },
  { id: "nonfiler", label: "Non-Filer loss", short: "Non-Filer", Icon: Scale },
  { id: "iris", label: "Wealth & savings", short: "Wealth", Icon: Landmark },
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

  const notes = (
    <>
      <p className="inline-flex items-center gap-2 text-xs font-medium text-muted">
        <Lock size={14} className="text-brand" aria-hidden /> <a href="#data" className="underline-offset-2 hover:underline">Nothing leaves your device. No login, no server.</a>
      </p>
      <details className="group text-xs text-muted">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
          <Info size={16} className="shrink-0 text-brand" aria-hidden />
          <span><b className="font-semibold text-ink">Rates may change.</b> {RATES_LABEL}</span>
          <ChevronDown size={16} className="ml-1 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <p className="pb-2 pl-6 leading-relaxed">
          Based on {RATES_LABEL}; last verified: {RATES_LAST_VERIFIED}. Check the current rates on{" "}
          <a className="font-semibold text-brand underline" href={FBR_SOURCE_URL} target="_blank" rel="noreferrer">fbr.gov.pk</a>. Assumes a resident individual with no deductions or rebates.
        </p>
      </details>
    </>
  );

  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-4 pt-4 sm:pt-6 lg:px-8 lg:pb-4">
      <Header onSample={() => loadSample("sideIncome")} onReset={() => { setS(defaultState); setShared(false); }} />

      <div className="mt-5"><Hero s={s} /></div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[372px_minmax(0,1fr)] lg:items-start">
        <aside className="no-print space-y-2 lg:sticky lg:top-5">
          <IncomePanel s={s} set={set} onSample={loadSample} />
          <div className="px-2">{notes}</div>
        </aside>

        <main className="min-w-0 space-y-5">
          <div role="tablist" aria-label="Calculators" className="no-print fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-black/10 bg-surface/80 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:static lg:flex lg:flex-wrap lg:gap-1.5 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            {TABS.map(({ id, label, short, Icon }) => {
              const on = s.tab === id;
              return (
                <button key={id} role="tab" aria-selected={on} onClick={() => set({ tab: id })}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] active:scale-95 lg:min-h-12 lg:flex-row lg:gap-1.5 lg:rounded-full lg:px-3.5 lg:text-[13px] lg:font-bold ${on ? "text-brand lg:bg-brand lg:text-brand-ink" : "text-muted lg:bg-surface lg:text-ink lg:hover:bg-raised"}`}>
                  <Icon size={22} aria-hidden className="lg:size-[18px]" />
                  <span className="lg:hidden">{short}</span>
                  <span className="hidden lg:inline">{label}</span>
                </button>
              );
            })}
          </div>

          {shared && (
            <p role="status" className="no-print flex items-start gap-2 rounded-2xl bg-warn-bg p-3.5 text-sm font-medium text-warn">
              <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
              You opened a shared scenario. Edits stay on your device and do not change the link.
            </p>
          )}

          <div role="tabpanel">
            {s.tab === "salary" && <SalaryTrapTab s={s} set={set} />}
            {s.tab === "tools" && <ExtraToolsTab s={s} set={set} />}
            {s.tab === "freelance" && <FreelanceTools s={s} />}
            {s.tab === "nonfiler" && <NonFilerLossTab s={s} set={set} />}
            {s.tab === "iris" && (
              <div className="space-y-4">
                <IrisWealthTab s={s} set={set} />
                <SavingsTools s={s} />
              </div>
            )}
          </div>

          <SummaryCard s={s} />
          <AboutCard />
        </main>
      </div>
    </div>
  );
}
