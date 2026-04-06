import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { useMemo } from "react";
import { useFinanceStore } from "../store/financeStore";
import { formatCurrency } from "../utils/format";
import { getMonthlyTrend } from "../store/selectors";

export default function BalanceTrendChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = useMemo(() => getMonthlyTrend(transactions), [transactions]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-80">
      <h2 className="font-semibold mb-4">Balance Trend</h2>

      {data.length === 0 ? (
        <div className="h-full flex items-center justify-center text-gray-400">
          No data yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" />
            <YAxis
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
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
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}