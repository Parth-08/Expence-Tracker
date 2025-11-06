import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch, useAuth } from "../lib/auth.jsx";

export default function Signin() {
  const nav = useNavigate();
  const { setToken, setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch("/api/auth/signin", { method: "POST", body: { email, password } });
      setToken(data.token);
      setUser(data.user);
      nav("/dashboard");
    } catch (e) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
      <p className="text-sm text-zinc-600 mb-6">Welcome back! Please enter your details.</p>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="w-full border rounded px-3 py-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input className="w-full border rounded px-3 py-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={loading} className="w-full bg-zinc-900 text-white px-4 py-2 rounded">{loading?"Signing in...":"Sign in"}</button>
      </form>
      <p className="text-sm mt-4">Don't have an account? <Link to="/signup" className="underline">Sign up</Link></p>
    </div>
  );
}


