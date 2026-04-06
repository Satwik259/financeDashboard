import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mockTransactions } from "../data/mockTransactions";
import type { FinanceState } from "../types/finance";

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      role: "Viewer",
      transactions: mockTransactions,
      search: "",
      filterType: "All",

      setRole: (role) => set({ role }),
      setSearch: (search) => set({ search }),
      setFilterType: (filterType) => set({ filterType }),

      addTransaction: (transaction) =>
        set({
          transactions: [
            ...get().transactions,
            { ...transaction, id: Date.now() },
          ],
        }),

      deleteTransaction: (id) =>
        set({
          transactions: get().transactions.filter((t) => t.id !== id),
        }),
    }),
    {
      name: "finance-store",
      storage: createJSONStorage(() => localStorage),
      // Only persist what should survive reloads
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
      }),
    }
  )
);