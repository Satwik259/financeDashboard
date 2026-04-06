import { useFinanceStore } from "../store/financeStore";
import type { UserRole } from "../types/finance";

export default function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);

  return (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      <span>Role</span>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as UserRole)}
        className="border rounded-xl px-4 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="Viewer">Viewer</option>
        <option value="Admin">Admin</option>
      </select>
    </label>
  );
}