import { emptyNonFilerInputs, noAdjustments, type Adjustments, type NonFilerInputs } from "@/utils/fbrCalculator";
import type { WealthInput } from "@/utils/accountingEngine";

export type Period = "month" | "year";
export type TabId = "salary" | "tools" | "freelance" | "nonfiler" | "iris";
export const TAB_IDS: TabId[] = ["salary", "tools", "freelance", "nonfiler", "iris"];

export interface AppState {
  tab: TabId;
  period: Period;
  filer: boolean;
  monthlySalary: number;
  sideIncome: number;
  monthlyRaise: number;
  adj: Adjustments; // zakat, donations, pension paid in the year
  bonus: number;
  bonusMonth: number; // 0 = Jul ... 11 = Jun
  targetTakeHome: number; // monthly take-home wanted, for the gross-up tool
  nonFiler: NonFilerInputs;
  wealth: WealthInput;
  checked: string[];
}

export const emptyWealth: WealthInput = {
  openingNetWorth: 0, revenueInflows: 0, capitalInflows: 0, estimatedPersonalExpenses: 0, declaredClosingNetWorth: 0,
};

export const defaultState: AppState = {
  tab: "salary", period: "month", filer: true,
  monthlySalary: 0, sideIncome: 0, monthlyRaise: 0,
  adj: noAdjustments, bonus: 0, bonusMonth: 5, targetTakeHome: 0,
  nonFiler: emptyNonFilerInputs, wealth: emptyWealth, checked: [],
};

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const numOr = (v: unknown, d: number): number => (typeof v === "number" && Number.isFinite(v) ? v : d);

/** Rebuild state from saved JSON field by field, so old, edited, shared or corrupt data can never crash the page. */
export function restoreState(raw: unknown): AppState {
  if (!isObj(raw)) return defaultState;
  const d = defaultState;
  const group = <T extends object>(saved: unknown, base: T): T => {
    const out = { ...base } as Record<string, number>;
    if (isObj(saved)) for (const k of Object.keys(base)) out[k] = numOr(saved[k], out[k]);
    return out as T;
  };
  return {
    tab: TAB_IDS.find((t) => t === raw.tab) ?? "salary", // also drops tabs removed in earlier versions
    period: raw.period === "year" ? "year" : "month",
    filer: typeof raw.filer === "boolean" ? raw.filer : d.filer,
    monthlySalary: numOr(raw.monthlySalary, 0),
    sideIncome: numOr(raw.sideIncome, 0),
    monthlyRaise: numOr(raw.monthlyRaise, 0),
    adj: group(raw.adj, d.adj),
    bonus: numOr(raw.bonus, 0),
    bonusMonth: Math.min(11, Math.max(0, Math.round(numOr(raw.bonusMonth, d.bonusMonth)))),
    targetTakeHome: numOr(raw.targetTakeHome, 0),
    nonFiler: group(raw.nonFiler, d.nonFiler),
    wealth: group(raw.wealth, d.wealth),
    checked: Array.isArray(raw.checked) ? raw.checked.filter((c): c is string => typeof c === "string") : [],
  };
}

export type SampleId = "salaried" | "sideIncome" | "freelancer";

// Synthetic demo profiles, not real people. "sideIncome" sits exactly on the 75% line so the trap shows immediately.
export const SAMPLES: Record<SampleId, { label: string; state: AppState }> = {
  salaried: {
    label: "Salaried",
    state: {
      ...defaultState,
      monthlySalary: 150_000, filer: false, targetTakeHome: 150_000,
      adj: { zakat: 0, donations: 30_000, pension: 120_000 },
      nonFiler: { cashWithdrawnOverLimit: 600_000, bankProfit: 300_000, dividends: 0, propertyPurchase: 0, propertySale: 0, monthlyElectricityBill: 28_000 },
      wealth: { openingNetWorth: 2_500_000, revenueInflows: 1_950_000, capitalInflows: 0, estimatedPersonalExpenses: 1_100_000, declaredClosingNetWorth: 3_350_000 },
    },
  },
  sideIncome: {
    label: "Salary + side income",
    state: {
      ...defaultState,
      monthlySalary: 200_000, sideIncome: 800_000, monthlyRaise: 50_000, filer: false, bonus: 500_000, targetTakeHome: 250_000,
      nonFiler: { cashWithdrawnOverLimit: 2_000_000, bankProfit: 800_000, dividends: 300_000, propertyPurchase: 0, propertySale: 0, monthlyElectricityBill: 32_000 },
      wealth: { openingNetWorth: 6_000_000, revenueInflows: 3_200_000, capitalInflows: 500_000, estimatedPersonalExpenses: 1_800_000, declaredClosingNetWorth: 7_400_000 },
    },
  },
  freelancer: {
    label: "Freelancer",
    state: {
      ...defaultState,
      monthlySalary: 0, sideIncome: 3_600_000, filer: false, targetTakeHome: 300_000,
      adj: { zakat: 40_000, donations: 100_000, pension: 200_000 },
      nonFiler: { cashWithdrawnOverLimit: 1_500_000, bankProfit: 500_000, dividends: 0, propertyPurchase: 12_000_000, propertySale: 0, monthlyElectricityBill: 40_000 },
      wealth: { openingNetWorth: 4_000_000, revenueInflows: 3_600_000, capitalInflows: 0, estimatedPersonalExpenses: 1_600_000, declaredClosingNetWorth: 6_100_000 },
    },
  },
};
