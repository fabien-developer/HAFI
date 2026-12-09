
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type ProviderType = "property_owner" | "restaurant_owner";

export default function ProviderRegisterPage() {
  const router = useRouter();

  const [checkingUser, setCheckingUser] = useState(true);
  const [providerType, setProviderType] =
    useState<ProviderType>("property_owner");
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setCheckingUser(false);
    }

    checkUser();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    const cleanName = displayName.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setMessage("Please enter your business or property name.");
      return;
    }

    setLoading(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        router.replace("/login");
        return;
      }

      const userId = userData.user.id;

      // Check whether this user already registered this provider type.
      const { data: existingProvider, error: lookupError } = await supabase
        .from("providers")
        .select("id, verification_status")
        .eq("profile_id", userId)
        .eq("provider_type", providerType)
        .maybeSingle();

      if (lookupError) {
        throw lookupError;
      }

      if (existingProvider) {
        setMessage(
          `You have already registered this provider type. Current status: ${existingProvider.verification_status}.`
        );
        return;
      }

      // Create a new provider application.
      const { error: insertError } = await supabase.from("providers").insert({
        profile_id: userId,
        provider_type: providerType,
        display_name: cleanName,
        phone: cleanPhone || null,
        verification_status: "pending",
      });

      if (insertError) {
        if (insertError.code === "23505") {
          setMessage(
            "You have already submitted an application for this provider type."
          );
          return;
        }

        throw insertError;
      }

      setSuccess(true);
      setMessage(
        "Your application has been submitted successfully. HAFI will review your information before approving your provider account."
      );

      setDisplayName("");
      setPhone("");
    } catch (error) {
      console.error("Provider registration error:", error);

      setMessage(
        "We could not submit your application. Please try again. If the problem continues, contact HAFI support."
      );
    } finally {
      setLoading(false);
    }
  }

  if (checkingUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F3F6FF] px-5">
        <p className="text-sm font-medium text-[#59647D]">
          Checking your account...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 flex items-center justify-between">
          <a href="/" className="text-3xl font-black tracking-tight text-[#101B3F]">
            HAFI<span className="text-[#2457FF]">.</span>
          </a>

          <a
            href="/"
            className="text-sm font-semibold text-[#59647D] transition hover:text-[#2457FF]"
          >
            Back to home
          </a>
        </header>

        <section className="rounded-3xl border border-[#E5EAF5] bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8">
            <span className="inline-flex rounded-full bg-[#F3F6FF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2457FF]">
              Provider registration
            </span>

            <h1 className="mt-5 text-3xl font-black tracking-tight text-[#101B3F] sm:text-4xl">
              Grow your business with HAFI.
            </h1>

            <p className="mt-3 leading-7 text-[#59647D]">
              Register as a provider and help people discover your property or
              restaurant around Musanze.
            </p>
          </div>

          {success ? (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="text-3xl">✓</div>

              <h2 className="mt-3 text-xl font-bold text-green-900">
                Application received
              </h2>

              <p className="mt-2 leading-7 text-green-800">{message}</p>

              <p className="mt-3 text-sm text-green-800">
                Your application is now pending review. You cannot publish
                listings until HAFI approves your provider account.
              </p>

              <button
                type="button"
                onClick={() => router.push("/")}
                className="mt-6 rounded-xl bg-[#2457FF] px-6 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Return to home
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-3 block text-sm font-bold text-[#101B3F]">
                  What do you want to register?
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProviderType("property_owner");
                      setMessage("");
                    }}
                    className={`rounded-2xl border-2 p-5 text-left transition ${
                      providerType === "property_owner"
                        ? "border-[#2457FF] bg-[#F3F6FF]"
                        : "border-[#E5EAF5] bg-white hover:border-[#2457FF]"
                    }`}
                  >
                    <span className="text-3xl">🏡</span>
                    <span className="mt-3 block font-bold text-[#101B3F]">
                      Property Owner
                    </span>
                    <span className="mt-1 block text-sm text-[#59647D]">
                      Houses, apartments and rooms
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProviderType("restaurant_owner");
                      setMessage("");
                    }}
                    className={`rounded-2xl border-2 p-5 text-left transition ${
                      providerType === "restaurant_owner"
                        ? "border-[#2457FF] bg-[#F3F6FF]"
                        : "border-[#E5EAF5] bg-white hover:border-[#2457FF]"
                    }`}
                  >
                    <span className="text-3xl">🍽️</span>
                    <span className="mt-3 block font-bold text-[#101B3F]">
                      Restaurant Owner
                    </span>
                    <span className="mt-1 block text-sm text-[#59647D]">
                      Restaurants and food businesses
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="displayName"
                  className="mb-2 block text-sm font-bold text-[#101B3F]"
                >
                  {providerType === "property_owner"
                    ? "Property or business name"
                    : "Restaurant name"}
                </label>

                <input
                  id="displayName"
                  type="text"
                  required
                  maxLength={100}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={
                    providerType === "property_owner"
                      ? "e.g. Sunrise Apartments"
                      : "e.g. My Restaurant"
                  }
                  className="w-full rounded-xl border border-[#E5EAF5] bg-white px-4 py-3 text-[#101B3F] outline-none transition placeholder:text-gray-400 focus:border-[#2457FF] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-bold text-[#101B3F]"
                >
                  Contact phone number{" "}
                  <span className="font-normal text-[#59647D]">
                    (optional)
                  </span>
                </label>

                <input
                  id="phone"
                  type="tel"
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+250 7XX XXX XXX"
                  className="w-full rounded-xl border border-[#E5EAF5] bg-white px-4 py-3 text-[#101B3F] outline-none transition placeholder:text-gray-400 focus:border-[#2457FF] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {message && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
                  {message}
                </div>
              )}

              <div className="rounded-xl bg-[#F3F6FF] p-4 text-sm leading-6 text-[#59647D]">
                <strong className="text-[#101B3F]">Important:</strong> Your
                application will be reviewed by HAFI. Registering does not
                automatically approve your business or publish your listings.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#2457FF] px-6 py-4 font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting application..." : "Submit application"}
              </button>
            </form>
          )}
        </section>

        <p className="mt-6 text-center text-sm text-[#59647D]">
          Need help? Contact the HAFI team.
        </p>
      </div>
    </main>
  );
}
