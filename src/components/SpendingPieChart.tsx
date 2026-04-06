import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useMemo } from "react";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";
import { getSpendingByCategory } from "../store/selectors";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

export default function SpendingPieChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions]
  );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-80">
      <h2 className="font-semibold mb-4">Spending Breakdown</h2>

      {data.length === 0 ? (
        <div className="h-full flex items-center justify-center text-gray-400">
          No expenses recorded
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="85%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              innerRadius={50}
              paddingAngle={2}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                formatCurrency(Number(value ?? 0))
              }
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}