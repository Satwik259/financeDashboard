import type { SummaryCardProps } from "../types/finance";
import { formatCurrency } from "../utils/format";

const variantStyles: Record<
  NonNullable<SummaryCardProps["variant"]>,
  string
> = {
  balance: "from-blue-500 to-indigo-600 text-white",
  income: "from-emerald-500 to-green-600 text-white",
  expense: "from-rose-500 to-red-600 text-white",
};

export default function SummaryCard({
  title,
  amount,
  variant = "balance",
  trend,
}: SummaryCardProps) {
  return (
    <div
      className={`rounded-2xl shadow-md p-6 hover:shadow-lg transition-all bg-linear-to-br ${variantStyles[variant]}`}
    >
      <p className="text-sm opacity-90">{title}</p>
      <h2 className="text-3xl font-bold mt-2">
        {formatCurrency(amount)}
      </h2>
      {typeof trend === "number" && (
        <p className="text-xs mt-2 opacity-90">
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend).toFixed(1)}% vs last month
        </p>
      )}
    </div>
  );
}