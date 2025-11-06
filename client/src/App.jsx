import React from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Expenses from "./pages/Expenses.jsx";
import Profile from "./pages/Profile.jsx";
import { AuthProvider, useAuth } from "./lib/auth.jsx";

function Protected({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/signin" replace />;
  return children;
}

function Shell({ children }) {
  const { token, signout } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold">Expense Tracker</Link>
          <nav className="flex items-center gap-4">
            {token && (
              <>
                <Link to="/dashboard" className="hover:underline">Dashboard</Link>
                <Link to="/expenses" className="hover:underline">Expenses</Link>
                <Link to="/profile" className="hover:underline">Profile</Link>
                <button onClick={signout} className="px-3 py-1 rounded bg-zinc-900 text-white">Sign out</button>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/signin" element={<Shell><Signin /></Shell>} />
        <Route path="/signup" element={<Shell><Signup /></Shell>} />
        <Route path="/dashboard" element={<Protected><Shell><Dashboard /></Shell></Protected>} />
        <Route path="/expenses" element={<Protected><Shell><Expenses /></Shell></Protected>} />
        <Route path="/profile" element={<Protected><Shell><Profile /></Shell></Protected>} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}


