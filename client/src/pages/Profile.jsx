import React, { useEffect, useState } from "react";
import { apiFetch, useAuth } from "../lib/auth.jsx";

export default function Profile() {
  const { token, user, setUser } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || "", email: user?.email || "", password: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch("/api/user/me", { token });
        setProfile({ name: data.name, email: data.email, password: "" });
      } finally { setLoading(false); }
    })();
  }, [token]);

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const payload = { name: profile.name, email: profile.email };
      if (profile.password) payload.password = profile.password;
      const updated = await apiFetch("/api/user/me", { token, method: "PUT", body: payload });
      setUser(updated);
      setMsg("Saved");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold mb-4">Profile Settings</h1>
      <form onSubmit={onSubmit} className="space-y-4 bg-white p-4 rounded-lg shadow">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2" value={profile.name} onChange={e=>setProfile(p=>({...p, name:e.target.value}))} />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="w-full border rounded px-3 py-2" type="email" value={profile.email} onChange={e=>setProfile(p=>({...p, email:e.target.value}))} />
        </div>
        <div>
          <label className="block text-sm mb-1">New Password</label>
          <input className="w-full border rounded px-3 py-2" type="password" value={profile.password} onChange={e=>setProfile(p=>({...p, password:e.target.value}))} />
        </div>
        {msg && <div className="text-green-700 text-sm">{msg}</div>}
        <button disabled={saving} className="bg-zinc-900 text-white px-4 py-2 rounded">{saving?"Saving...":"Save changes"}</button>
      </form>
    </div>
  );
}


