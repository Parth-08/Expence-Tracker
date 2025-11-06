import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch, useAuth } from "../lib/auth.jsx";

export default function Signup() {
  const nav = useNavigate();
  const { setToken, setUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch("/api/auth/signup", { method: "POST", body: { name, email, password } });
      setToken(data.token);
      setUser(data.user);
      nav("/dashboard");
    } catch (e) {
      console.log("error",e);
      
      setError("Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-2">Create account</h1>
      <p className="text-sm text-zinc-600 mb-6">Start tracking your expenses today.</p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2" value={name} onChange={e=>setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="w-full border rounded px-3 py-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input className="w-full border rounded px-3 py-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={loading} className="w-full bg-zinc-900 text-white px-4 py-2 rounded">{loading?"Creating...":"Create account"}</button>
      </form>
      <p className="text-sm mt-4">Already have an account? <Link to="/signin" className="underline">Sign in</Link></p>
    </div>
  );
}


