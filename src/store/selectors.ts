import type {
  Transaction,
  ChartDataPoint,
  PieChartDataPoint,
  Insight,
  SpendingCategory,
} from "../types/finance";
import { monthKey } from "../utils/format";

export const getTotals = (transactions: Transaction[]) => {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === "Income") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
};

export const getMonthlyTrend = (
  transactions: Transaction[]
): ChartDataPoint[] => {
  const map = new Map<string, ChartDataPoint>();
  // Sort chronologically so months render in order
  const sorted = [...transactions].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  for (const t of sorted) {
    const key = monthKey(t.date);
    const entry =
      map.get(key) ??
      { month: key, balance: 0, income: 0, expense: 0 };

    if (t.type === "Income") entry.income += t.amount;
    else entry.expense += t.amount;
    entry.balance = entry.income - entry.expense;

    map.set(key, entry);
  }
  return Array.from(map.values());
};

export const getSpendingByCategory = (
  transactions: Transaction[]
): PieChartDataPoint[] => {
  const map = new Map<SpendingCategory, number>();
  for (const t of transactions) {
    if (t.type !== "Expense") continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return Array.from(map, ([name, value]) => ({ name, value })).sort(
    (a, b) => b.value - a.value
  );
};

export const getInsights = (transactions: Transaction[]): Insight[] => {
  const insights: Insight[] = [];
  const spending = getSpendingByCategory(transactions);

  if (spending.length > 0) {
    insights.push({
      id: "top-category",
      label: `Highest spending category: ${spending[0].name}`,
      tone: "neutral",
    });
  }

  // Compare last two months
  const trend = getMonthlyTrend(transactions);
  if (trend.length >= 2) {
    const prev = trend[trend.length - 2];
    const curr = trend[trend.length - 1];

    if (prev.expense > 0) {
      const change = ((curr.expense - prev.expense) / prev.expense) * 100;
      insights.push({
        id: "expense-change",
        label: `Expenses ${change >= 0 ? "increased" : "decreased"} ${Math.abs(
          change
        ).toFixed(0)}% this month`,
        tone: change >= 0 ? "negative" : "positive",
      });
    }

    if (prev.income > 0) {
      const change = ((curr.income - prev.income) / prev.income) * 100;
      insights.push({
        id: "income-change",
        label: `Income ${change >= 0 ? "grew" : "fell"} ${Math.abs(
          change
        ).toFixed(0)}% from last month`,
        tone: change >= 0 ? "positive" : "negative",
      });
    }
  }

  if (insights.length === 0) {
    insights.push({
      id: "empty",
      label: "Add transactions to see personalized insights",
      tone: "neutral",
    });
  }

  return insights;
};