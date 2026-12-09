
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage(
        "If an account exists with this email, you will receive a password reset link. Please check your inbox."
      );
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm border border-[#E5EAF5]">
        <h1 className="text-4xl font-black text-[#2457FF]">
          hafi<span className="text-[#FF6B00]">.</span>
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-[#101B3F]">
          Forgot your password?
        </h2>

        <p className="mt-2 text-sm text-[#59647D]">
          Enter your email address and we will send you a password reset link.
        </p>

        <form onSubmit={handleReset} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#2457FF] p-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className="mt-5 rounded-xl bg-[#F3F6FF] p-4 text-sm text-[#101B3F] break-words">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-[#59647D]">
          Remember your password?{" "}
          <a href="/login" className="font-bold text-[#2457FF]">
            Back to Login
          </a>
        </p>
      </div>
    </main>
  );
}
