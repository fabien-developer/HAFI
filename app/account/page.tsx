
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AccountPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? "");

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, phone")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        setErrorMessage(error.message);
      } else if (data) {
        setFullName(data.full_name ?? "");
        setPhone(data.phone ?? "");
      } else {
        setErrorMessage("Your profile could not be found.");
      }

      setLoading(false);
    }

    loadProfile();
  }, [router]);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setErrorMessage("");

    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      setSaving(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setErrorMessage("Your session has expired. Please log in again.");
      setSaving(false);
      router.replace("/login");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        phone: phone.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      setErrorMessage(error.message);
    } else {
      setMessage("Your profile has been updated successfully.");
    }

    setSaving(false);
  }

  async function handleLogout() {
    setLoggingOut(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setErrorMessage(error.message);
      setLoggingOut(false);
      return;
    }

    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F3F6FF]">
        <p className="text-[#59647D]">Loading your profile...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] px-4 py-10">
      <div className="mx-auto max-w-xl">

        <header className="mb-8 flex items-center justify-between">
          <a href="/" className="text-4xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </a>

          <a
            href="/"
            className="rounded-xl border border-[#E5EAF5] bg-white px-4 py-2 text-sm font-semibold text-[#2457FF]"
          >
            Home
          </a>
        </header>

        <section className="rounded-3xl border border-[#E5EAF5] bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#101B3F]">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-[#59647D]">
              Manage your personal information and account details.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-6">

            <div>
              <label className="mb-2 block text-sm font-bold text-[#101B3F]">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                disabled
                className="w-full rounded-xl border border-[#E5EAF5] bg-gray-100 p-4 text-[#59647D]"
              />

              <p className="mt-2 text-xs text-[#59647D]">
                Your email address is connected to your login account.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#101B3F]">
                Full Name
              </label>

              <input
                type="text"
                required
                maxLength={100}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E5EAF5] p-4 outline-none transition focus:border-[#2457FF] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#101B3F]">
                Phone Number
              </label>

              <input
                type="tel"
                maxLength={20}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+250 7XX XXX XXX"
                className="w-full rounded-xl border border-[#E5EAF5] p-4 outline-none transition focus:border-[#2457FF] focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-[#59647D]">
                Add your phone number so people can contact you when needed.
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#2457FF] p-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Saving Changes..." : "Save Changes"}
            </button>

          </form>

          {message && (
            <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              {message}
            </div>
          )}

          {errorMessage && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          <div className="mt-8 border-t border-[#E5EAF5] pt-6">
            <div className="mb-6 rounded-xl bg-yellow-100 p-5 text-black">
  TEST: PHONE NUMBER SECTION
</div>
            <h2 className="font-bold text-[#101B3F]">
              Account Security
            </h2>

            <a
              href="/forgot-password"
              className="mt-3 block text-sm font-semibold text-[#2457FF] hover:underline"
            >
              Change or reset password
            </a>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-6 w-full rounded-xl bg-[#FF6B00] p-4 font-bold text-white transition hover:bg-orange-700 disabled:opacity-50"
            >
              {loggingOut ? "Logging out..." : "Log Out"}
            </button>
          </div>

        </section>

        <p className="mt-6 text-center text-xs text-[#59647D]">
          HAFI — Your Everyday Life Platform
        </p>

      </div>
    </main>
  );
}
