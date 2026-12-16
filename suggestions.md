# TaxCheck PK: suggestions backlog

Ideas only. Nothing here is built unless marked **Built**. Anything with a rate or limit must be verified against the Ordinance or Act first, with the finding recorded in `src/data/taxRules2026.ts` and `report.md`.

## Beyond tax (chosen direction, areas not picked yet)

**Everyday money**
1. Budget and savings goal: income, bills and a target; shows when you reach it and what to cut.
2. Loan and instalment calculator: car, house and personal loans; monthly payment, total interest, effect of an extra payment.
3. Zakat amount calculator: cash, gold, savings; feeds the zakat field. Needs the current threshold checked (gold and silver price).

**Business and accounting**
4. Simple bookkeeping: income and expense ledger with a monthly profit and loss (grows from the expense tracker).
5. Invoice maker: printable invoice showing sales tax and withholding (uses the invoice helper's numbers).
6. Break-even and pricing: what to charge to cover costs and taxes and still hit a target income.

**Planning**
7. Inflation and salary reality: what a raise is worth after rising prices.
8. Net worth tracker: assets and debts over time (builds on the Wealth check tab).

Suggested order: 4 and 5 together (a small freelancer toolkit), then 2.

## Tax features, not built

- Payslip checker (employer deduction against the law)
- All-in tax per year (slab tax plus withholding in one figure)
- Surcharge check on high non-salaried income (only the salaried case is verified)
- Low-cost housing loan interest credit (s.63A)
- Rental income
- Overseas and residency (183-day test)
- Freelancer and IT-export regimes (s.154A)
- Property gains
- Late filing penalty and default surcharge
- Advance tax instalments
- Multi-year projection
- Perks and allowances
- Return worksheet matching the IRIS return
- Rent or buy, car and vehicle tax, mobile and SIM tax
- Business registration: sales tax registration thresholds by province (needs official sources)
- Company or partnership comparison
- "What changed this year?" list
- Mistake finder quiz before filing
- Urdu mode

## Built (Round 5)

- **Built:** Profit on savings, invoice helper, foreign remittance, provincial sales tax rate, expense tracker (`src/components/MoneyTools.tsx`).
- Standard rates rechecked 2026-12-17 (see `report.md`). Still open: reduced rates for specific services (IT, accountants), registration thresholds, and reading the Islamabad services law itself.
