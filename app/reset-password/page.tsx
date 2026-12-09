
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpdatePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setPassword("");
      setConfirmPassword("");
      setMessage(
        "Your password has been updated successfully. You can now log in with your new password."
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
          Create a new password
        </h2>

        <p className="mt-2 text-sm text-[#59647D]">
          Enter your new password below.
        </p>

        <form onSubmit={handleUpdatePassword} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              New password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#101B3F]">
              Confirm new password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Enter the password again"
              className="w-full rounded-xl border border-[#E5EAF5] p-3 outline-none focus:border-[#2457FF]"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-[#59647D]">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#2457FF] p-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Updating password..." : "Update Password"}
          </button>
        </form>

        {message && (
          <div className="mt-5 rounded-xl bg-[#F3F6FF] p-4 text-sm text-[#101B3F] break-words">
            {message}
          </div>
        )}

        <p className="mt-6 text-center text-sm text-[#59647D]">
          <a href="/login" className="font-bold text-[#2457FF]">
            Back to Login
          </a>
        </p>
      </div>
    </main>
  );
}
