import { useMemo, useState } from "react";
import { useFinanceStore } from "../store/financeStore";
import type { FilterType } from "../types/finance";
import { formatCurrency, formatDate } from "../utils/format";
import AddTransactionForm from "./AddTransactionForm";

export default function TransactionTable() {
  const {
    transactions,
    search,
    filterType,
    setSearch,
    setFilterType,
    role,
    deleteTransaction,
  } = useFinanceStore();

  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return transactions
      .filter((txn) => {
        const matchesSearch =
          !q ||
          txn.category.toLowerCase().includes(q) ||
          txn.type.toLowerCase().includes(q);
        const matchesFilter =
          filterType === "All" || txn.type === filterType;
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, search, filterType]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex flex-col md:flex-row gap-3 justify-between mb-4">
        <input
          type="text"
          value={search}
          placeholder="Search category or type..."
          className="border rounded-xl px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search transactions"
        />

        <select
          value={filterType}
          className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setFilterType(e.target.value as FilterType)}
          aria-label="Filter by type"
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        {role === "Admin" && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No transactions found
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-gray-500">
                <th className="py-2">Date</th>
                <th className="py-2">Category</th>
                <th className="py-2">Type</th>
                <th className="py-2 text-right">Amount</th>
                {role === "Admin" && <th className="py-2"></th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3">{formatDate(txn.date)}</td>
                  <td>{txn.category}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        txn.type === "Income"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {txn.type}
                    </span>
                  </td>
                  <td
                    className={`text-right font-medium ${
                      txn.type === "Income"
                        ? "text-emerald-600"
                        : "text-rose-600"
                    }`}
                  >
                    {txn.type === "Income" ? "+" : "−"}
                    {formatCurrency(txn.amount)}
                  </td>
                  {role === "Admin" && (
                    <td className="text-right">
                      <button
                        onClick={() => deleteTransaction(txn.id)}
                        className="text-gray-400 hover:text-rose-600 px-2"
                        aria-label={`Delete ${txn.category} transaction`}
                      >
                        ✕
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && <AddTransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
}