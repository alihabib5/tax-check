import { num } from "@/utils/fbrCalculator";

export interface WealthInput {
  openingNetWorth: number;
  revenueInflows: number; // salary, business/freelance receipts, bank profit, dividends
  capitalInflows: number; // sale proceeds, gifts, loans received (kept apart from revenue)
  estimatedPersonalExpenses: number;
  declaredClosingNetWorth: number;
}

export interface WealthResult {
  netInflows: number;
  expectedClosingNetWorth: number;
  unreconciledDelta: number;
  status: "balanced" | "over" | "short";
}

// Net worth can be negative, so only inflows/expenses are clamped.
const finite = (v: number): number => (Number.isFinite(v) ? v : 0);

export function reconcileWealth(i: WealthInput): WealthResult {
  const netInflows = num(i.revenueInflows) + num(i.capitalInflows);
  const expectedClosingNetWorth = finite(i.openingNetWorth) + netInflows - num(i.estimatedPersonalExpenses);
  const unreconciledDelta = finite(i.declaredClosingNetWorth) - expectedClosingNetWorth;
  const status = Math.abs(unreconciledDelta) < 1 ? "balanced" : unreconciledDelta > 0 ? "over" : "short";
  return { netInflows, expectedClosingNetWorth, unreconciledDelta, status };
}

export const FILING_CHECKLIST = [
  "CNIC and active NTN",
  "Salary certificate / payslips",
  "Bank statements and profit certificates",
  "Withholding tax certificates",
  "Property and vehicle documents",
  "Opening and closing net worth statement",
];
