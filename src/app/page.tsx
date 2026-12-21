"use client";

import { useEffect, useState } from "react";
import { Briefcase, ChevronDown, Info, Landmark, Scale, Wallet, Wrench, type LucideIcon } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SalaryTrapTab from "@/components/SalaryTrapTab";
import NonFilerLossTab from "@/components/NonFilerLossTab";
import IrisWealthTab from "@/components/IrisWealthTab";
import ExtraToolsTab from "@/components/ExtraToolsTab";
import IncomePanel from "@/components/IncomePanel";
import { FreelanceTools, SavingsTools } from "@/components/MoneyTools";
import AboutCard, { DataFlowCard } from "@/components/AboutCard";
import SummaryCard from "@/components/SummaryCard";
import { FBR_SOURCE_URL, RATES_LABEL, RATES_LAST_VERIFIED } from "@/data/taxRules2026";
import { SAMPLES, defaultState, restoreState, type AppState, type SampleId, type TabId } from "@/utils/appState";
import { readShareHash } from "@/utils/shareLink";

const STORAGE_KEY = "taxcheck-pk-v1";
const TABS: { id: TabId; label: string; short: string; hint: string; Icon: LucideIcon }[] = [
  { id: "salary", label: "Salary & 75% trap", short: "Salary", hint: "What you keep, and whether side income pushes you into higher rates.", Icon: Wallet },
  { id: "tools", label: "Salary tools", short: "Tools", hint: "Gross salary to ask for, bonus tax and your month-by-month slip.", Icon: Wrench },
  { id: "freelance", label: "Freelancers", short: "Freelance", hint: "Tax a client holds back, sales tax on your bill and your expenses.", Icon: Briefcase },
  { id: "nonfiler", label: "Non-Filer loss", short: "Non-Filer", hint: "What not filing a tax return costs you in a year.", Icon: Scale },
  { id: "iris", label: "Wealth & savings", short: "Wealth", hint: "Check your wealth statement, savings tax and money from abroad.", Icon: Landmark },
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

  const active = TABS.find((t) => t.id === s.tab) ?? TABS[0];
  // below lg the tool sits far under the result and inputs, so a tab tap or "see why" must take you there
  const goTo = (id: string) => requestAnimationFrame(() => {
    if (window.innerWidth < 1024) document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  const openTab = (tab: TabId) => { set({ tab }); goTo("tool"); };
  const set = (p: Partial<AppState>) => setS((prev) => ({ ...prev, ...p }));
  const loadSample = (id: SampleId) => { setS({ ...SAMPLES[id].state, tab: s.tab, period: s.period, filer: s.filer }); setShared(false); };

  const notes = (
    <>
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

      <div className="mt-3"><DataFlowCard /></div>

      <div className="mt-3"><Hero s={s} onSample={() => loadSample("sideIncome")} /></div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[372px_minmax(0,1fr)] lg:items-start">
        <aside className="no-print space-y-2 lg:sticky lg:top-5">
          <IncomePanel s={s} set={set} onSample={loadSample} onSee={() => openTab("salary")} />
          <div className="px-2">{notes}</div>
        </aside>

        <main id="tool" className="min-w-0 scroll-mt-3 space-y-5">
          <div role="tablist" aria-label="Calculators" className="no-print fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-surface/95 px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(13,26,19,0.06)] backdrop-blur-xl lg:static lg:flex lg:flex-nowrap lg:gap-1.5 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            {TABS.map(({ id, label, short, Icon }) => {
              const on = s.tab === id;
              return (
                <button key={id} role="tab" aria-selected={on} onClick={() => openTab(id)}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] active:scale-95 lg:min-h-12 lg:flex-row lg:gap-1.5 lg:rounded-full lg:px-3.5 lg:text-[13px] lg:font-bold ${on ? "text-brand lg:bg-brand lg:text-brand-ink" : "text-muted lg:bg-surface lg:text-ink lg:hover:bg-raised"}`}>
                  <Icon size={22} aria-hidden className="lg:size-[18px]" />
                  <span className="lg:hidden">{short}</span>
                  <span className="hidden 2xl:inline">{label}</span><span className="hidden lg:inline 2xl:hidden">{short}</span>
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

          <div className="no-print flex items-start justify-between gap-3 px-1">
            <div className="min-w-0">
              <h2 className="text-2xl font-extrabold tracking-tight">{active.label}</h2>
              <p className="mt-1 text-sm text-muted">{active.hint}</p>
            </div>
            {(s.tab === "salary" || s.tab === "tools" || s.tab === "freelance") && (
              <button type="button" onClick={() => goTo("numbers")} className="min-h-11 shrink-0 rounded-full bg-surface px-4 text-sm font-bold text-brand lg:hidden">
                Edit numbers
              </button>
            )}
          </div>

          <div role="tabpanel" className="@container">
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
