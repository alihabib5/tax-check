const clean = (n: number): number => (Number.isFinite(n) ? n : 0);

export const formatPKR = (n: number): string => {
  const v = Math.round(clean(n));
  return `${v < 0 ? "-" : ""}Rs ${Math.abs(v).toLocaleString("en-US")}`;
};

export const formatUSD = (n: number): string => {
  const v = Math.round(clean(n));
  return `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US")}`;
};

export const formatPercent = (ratio: number, digits = 1): string => `${(clean(ratio) * 100).toFixed(digits)}%`;
