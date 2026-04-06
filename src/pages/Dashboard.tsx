import { useMemo } from "react";
import SummaryCard from "../components/SummaryCard";
import RoleSwitcher from "../components/RoleSwitcher";
import BalanceTrendChart from "../components/BalanceTrendChart";
import SpendingPieChart from "../components/SpendingPieChart";
import TransactionTable from "../components/TransactionTable";
import InsightsPanel from "../components/InsightsPanel";
import { useFinanceStore } from "../store/financeStore";
import { getTotals } from "../store/selectors";

export default function Dashboard() {
  const transactions = useFinanceStore((s) => s.transactions);

  const { income, expense, balance } = useMemo(
    () => getTotals(transactions),
    [transactions]
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Finance Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">
              Track your income, expenses, and trends
            </p>
          </div>
          <RoleSwitcher />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard
            title="Total Balance"
            amount={balance}
            variant="balance"
          />
          <SummaryCard
            title="Income"
            amount={income}
            variant="income"
          />
          <SummaryCard
            title="Expenses"
            amount={expense}
            variant="expense"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BalanceTrendChart />
          <SpendingPieChart />
        </div>

        <InsightsPanel />
        <TransactionTable />
      </div>
    </div>
  );
}