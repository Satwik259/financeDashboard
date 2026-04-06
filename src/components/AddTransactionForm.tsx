import { useState } from "react";
import { useFinanceStore } from "../store/financeStore";
import type {
  SpendingCategory,
  TransactionType,
} from "../types/finance";

const CATEGORIES: SpendingCategory[] = [
  "Salary",
  "Freelance",
  "Food",
  "Shopping",
  "Travel",
  "Bills",
  "Investment",
  "Entertainment",
];

interface Props {
  onClose: () => void;
}

export default function AddTransactionForm({ onClose }: Props) {
  const addTransaction = useFinanceStore((s) => s.addTransaction);

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<SpendingCategory>("Food");
  const [type, setType] = useState<TransactionType>("Expense");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(amount);
    if (!parsed || parsed <= 0) return;

    addTransaction({ date, amount: parsed, category, type });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md space-y-4"
      >
        <h3 className="text-lg font-semibold">Add Transaction</h3>

        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm">
            Date
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 border rounded-lg px-3 py-2 w-full"
              required
            />
          </label>

          <label className="text-sm">
            Amount
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 border rounded-lg px-3 py-2 w-full"
              required
            />
          </label>

          <label className="text-sm">
            Category
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as SpendingCategory)
              }
              className="mt-1 border rounded-lg px-3 py-2 w-full"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            Type
            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as TransactionType)
              }
              className="mt-1 border rounded-lg px-3 py-2 w-full"
            >
              <option>Expense</option>
              <option>Income</option>
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}