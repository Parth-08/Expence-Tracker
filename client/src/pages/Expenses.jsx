import React, { useEffect, useState } from "react";
import { apiFetch, useAuth } from "../lib/auth.jsx";

export default function Expenses() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ amount: "", category: "Other", note: "", date: new Date().toISOString().slice(0,10) });
  const [saving, setSaving] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const data = await apiFetch("/api/expenses", { token });
      setItems(data);
    } finally { setLoading(false); }
  }

  useEffect(() => { refresh(); }, [token]);

  async function addExpense(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/expenses", { token, method: "POST", body: { ...form, amount: Number(form.amount) } });
      setForm({ amount: "", category: "Other", note: "", date: new Date().toISOString().slice(0,10) });
      await refresh();
    } finally { setSaving(false); }
  }

  async function remove(id) {
    await apiFetch(`/api/expenses/${id}`, { token, method: "DELETE" });
    await refresh();
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1 bg-white rounded-lg shadow p-4">
        <h2 className="text-lg font-semibold mb-3">Add Expense</h2>
        <form onSubmit={addExpense} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Amount</label>
            <input className="w-full border rounded px-3 py-2" type="number" step="0.01" value={form.amount} onChange={e=>setForm(f=>({...f, amount:e.target.value}))} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Category</label>
            <select className="w-full border rounded px-3 py-2" value={form.category} onChange={e=>setForm(f=>({...f, category:e.target.value}))}>
              {['Food','Transport','Bills','Health','Shopping','Entertainment','Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Date</label>
            <input className="w-full border rounded px-3 py-2" type="date" value={form.date} onChange={e=>setForm(f=>({...f, date:e.target.value}))} required />
          </div>
          <div>
            <label className="block text-sm mb-1">Note</label>
            <input className="w-full border rounded px-3 py-2" value={form.note} onChange={e=>setForm(f=>({...f, note:e.target.value}))} />
          </div>
          <button disabled={saving} className="w-full bg-zinc-900 text-white px-4 py-2 rounded">{saving?"Adding...":"Add"}</button>
        </form>
      </div>
      <div className="md:col-span-2">
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold">Expenses</h2>
            <button onClick={refresh} className="px-3 py-1 border rounded">Refresh</button>
          </div>
          {loading ? (
            <div className="p-4">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="py-2 px-4">Date</th>
                    <th className="py-2 px-4">Category</th>
                    <th className="py-2 px-4">Note</th>
                    <th className="py-2 px-4">Amount</th>
                    <th className="py-2 px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id} className="border-t">
                      <td className="py-2 px-4">{new Date(item.date).toISOString().slice(0,10)}</td>
                      <td className="py-2 px-4">{item.category}</td>
                      <td className="py-2 px-4">{item.note}</td>
                      <td className="py-2 px-4 font-medium">${Number(item.amount).toFixed(2)}</td>
                      <td className="py-2 px-4 text-right"><button onClick={()=>remove(item.id)} className="text-red-600 hover:underline">Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


