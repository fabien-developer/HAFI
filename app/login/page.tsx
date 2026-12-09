
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setPassword("");
    window.location.href = "/";
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm border border-[#E5EAF5]">
        <h1 className="text-4xl font-black text-[#2457FF]">
          hafi<span className="text-[#FF6B00]">.</span>
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-[#101B3F]">
          Welcome back
        </h2>

        <p className="mt-2 text-sm text-[#59647D]">
          Log in to your HAFI account.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Email address
            </label>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#E5EAF5] p-3 pr-14 outline-none focus:border-[#2457FF]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#59647D] hover:bg-[#F3F6FF]"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#2457FF] p-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {message && (
          <div className="mt-5 rounded-xl bg-[#F3F6FF] p-4 text-sm text-[#101B3F] break-words">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-[#59647D]">
          Don't have an account?{" "}
          <a href="/signup" className="font-bold text-[#2457FF]">
            Sign up
          </a>
        </p>
      </div>
    </main>
  );
}
