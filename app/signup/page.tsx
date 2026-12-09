
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setMessage(error.message);
    } else if (data.session) {
      setMessage("Account created successfully! You are signed in.");
    } else {
      setMessage(
        "Account created! Please check your email to confirm your account."
      );
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm border border-[#E5EAF5]">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </h1>

          <h2 className="mt-6 text-2xl font-bold text-[#101B3F]">
            Create your account
          </h2>

          <p className="mt-2 text-sm text-[#59647D]">
            Join HAFI and discover everyday places around you.
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Full name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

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

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#2457FF] p-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {message && (
          <div className="mt-5 rounded-xl bg-[#F3F6FF] p-4 text-sm text-[#101B3F] break-words">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-[#59647D]">
          Already have an account?{" "}
          <a href="/login" className="font-bold text-[#2457FF]">
            Log in
          </a>
        </p>
      </div>
    </main>
  );
}
