import type { Transaction} from "../types/finance";

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    date: "2026-04-01",
    amount: 50000,
    category: "Salary",
    type: "Income",
  },
  {
    id: 2,
    date: "2026-04-02",
    amount: 2500,
    category: "Food",
    type: "Expense",
  },
  {
    id: 3,
    date: "2026-04-03",
    amount: 4000,
    category: "Shopping",
    type: "Expense",
  },
  {
    id: 4,
    date: "2026-04-04",
    amount: 3000,
    category: "Travel",
    type: "Expense",
  },
  {
    id: 5,
    date: "2026-04-05",
    amount: 10000,
    category: "Freelance",
    type: "Income",
  },
];