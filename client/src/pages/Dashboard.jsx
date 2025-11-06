import React, { useEffect, useState } from "react";
import { apiFetch, useAuth } from "../lib/auth.jsx";

export default function Dashboard() {
  const { token } = useAuth();
  const [summary, setSummary] = useState({ total: 0, byCategory: [], byMonth: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await apiFetch("/api/analytics/summary", { token });
        if (mounted) setSummary(data);
      } finally { setLoading(false); }
    })();
    return () => { mounted = false; };
  }, [token]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-zinc-600">Total Spent</div>
          <div className="text-3xl font-semibold mt-2">${summary.total.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4 md:col-span-2">
          <div className="text-sm text-zinc-600 mb-2">By Category</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {summary.byCategory.map((c) => (
              <div key={c.category} className="border rounded p-3 flex items-center justify-between">
                <span>{c.category}</span>
                <span className="font-medium">${c.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-4">
        <div className="text-sm text-zinc-600 mb-2">Last 12 Months</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="py-2 pr-4">Month</th>
                <th className="py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {summary.byMonth.map((m) => (
                <tr key={m.month} className="border-t">
                  <td className="py-2 pr-4">{m.month}</td>
                  <td className="py-2">${m.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


