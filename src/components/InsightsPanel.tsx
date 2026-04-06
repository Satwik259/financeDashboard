import { useMemo } from "react";
import { useFinanceStore } from "../store/financeStore";
import { getInsights } from "../store/selectors";

const toneStyles = {
  positive: "bg-emerald-50 text-emerald-700 border-emerald-200",
  negative: "bg-rose-50 text-rose-700 border-rose-200",
  neutral: "bg-gray-50 text-gray-700 border-gray-200",
};

export default function InsightsPanel() {
  const transactions = useFinanceStore((s) => s.transactions);
  const insights = useMemo(() => getInsights(transactions), [transactions]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="font-semibold mb-4">Insights</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {insights.map((i) => (
          <li
            key={i.id}
            className={`border rounded-xl px-4 py-3 text-sm ${toneStyles[i.tone]}`}
          >
            {i.label}
          </li>
        ))}
      </ul>
    </div>
  );
}