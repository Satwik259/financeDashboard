export type TransactionType = "Income" | "Expense";
export type UserRole = "Viewer" | "Admin";
export type FilterType = "All" | TransactionType;

export type SpendingCategory =
  | "Salary"
  | "Freelance"
  | "Food"
  | "Shopping"
  | "Travel"
  | "Bills"
  | "Investment"
  | "Entertainment";

export interface Transaction {
  id: number;
  date: string; // ISO: YYYY-MM-DD
  amount: number;
  category: SpendingCategory;
  type: TransactionType;
  note?: string;
}

export interface SummaryCardProps {
  title: string;
  amount: number;
  variant?: "balance" | "income" | "expense";
  trend?: number; // percent change
}

export interface ChartDataPoint {
  month: string;
  balance: number;
  income: number;
  expense: number;
}

export interface PieChartDataPoint {
  name: SpendingCategory;
  value: number;
}

export interface Insight {
  id: string;
  label: string;
  tone: "positive" | "negative" | "neutral";
}

export interface FinanceState {
  role: UserRole;
  transactions: Transaction[];
  search: string;
  filterType: FilterType;

  setRole: (role: UserRole) => void;
  setSearch: (search: string) => void;
  setFilterType: (filterType: FilterType) => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: number) => void;
}