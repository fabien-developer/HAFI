
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Provider = {
  id: string;
  provider_type: "property_owner" | "restaurant_owner";
  display_name: string;
  verification_status:
    | "pending"
    | "under_review"
    | "approved"
    | "rejected"
    | "suspended";
  created_at: string;
};

const statusInformation = {
  pending: {
    title: "Application Pending",
    description:
      "HAFI has received your application. Our team has not reviewed it yet.",
    icon: "⏳",
    color: "border-yellow-200 bg-yellow-50 text-yellow-800",
  },
  under_review: {
    title: "Under Review",
    description:
      "Your application is being reviewed by the HAFI team.",
    icon: "🔎",
    color: "border-blue-200 bg-blue-50 text-blue-800",
  },
  approved: {
    title: "Approved",
    description:
      "Your provider account has been approved. You can now proceed with the next steps.",
    icon: "✓",
    color: "border-green-200 bg-green-50 text-green-800",
  },
  rejected: {
    title: "Application Rejected",
    description:
      "Your application was not approved. Please contact the HAFI team for more information.",
    icon: "✕",
    color: "border-red-200 bg-red-50 text-red-800",
  },
  suspended: {
    title: "Account Suspended",
    description:
      "Your provider account is currently suspended. Please contact the HAFI team.",
    icon: "⚠",
    color: "border-gray-200 bg-gray-50 text-gray-800",
  },
};

export default function ProviderStatusPage() {
  const router = useRouter();

  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadApplications() {
      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || !userData.user) {
          router.replace("/login");
          return;
        }

        const { data, error } = await supabase
          .from("providers")
          .select(
            "id, provider_type, display_name, verification_status, created_at"
          )
          .eq("profile_id", userData.user.id)
          .order("created_at", { ascending: false });

        if (error) throw error;

        if (active) {
          setProviders((data ?? []) as Provider[]);
        }
      } catch (error) {
        console.error("Provider status error:", error);

        if (active) {
          setMessage(
            "We could not load your applications. Please refresh and try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadApplications();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <main className="min-h-screen bg-[#F3F6FF] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex items-center justify-between">
          <a
            href="/"
            className="text-3xl font-black tracking-tight text-[#101B3F]"
          >
            HAFI<span className="text-[#2457FF]">.</span>
          </a>

          <a
            href="/"
            className="text-sm font-semibold text-[#59647D] hover:text-[#2457FF]"
          >
            Back to home
          </a>
        </header>

        <section className="mb-8">
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2457FF]">
            Provider dashboard
          </span>

          <h1 className="mt-5 text-3xl font-black text-[#101B3F] sm:text-4xl">
            Your applications
          </h1>

          <p className="mt-3 leading-7 text-[#59647D]">
            Track the review progress of your property or restaurant
            applications.
          </p>
        </section>

        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-center text-[#59647D]">
            Loading your applications...
          </div>
        ) : message ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            {message}
          </div>
        ) : providers.length === 0 ? (
          <div className="rounded-2xl border border-[#E5EAF5] bg-white p-8 text-center">
            <div className="text-4xl">📋</div>

            <h2 className="mt-4 text-xl font-bold text-[#101B3F]">
              No applications yet
            </h2>

            <p className="mt-2 text-[#59647D]">
              You have not registered as a HAFI provider yet.
            </p>

            <button
              onClick={() => router.push("/provider/register")}
              className="mt-6 rounded-xl bg-[#2457FF] px-6 py-3 font-bold text-white hover:bg-blue-700"
            >
              Register as a provider
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {providers.map((provider) => {
              const info = statusInformation[provider.verification_status];

              return (
                <article
                  key={provider.id}
                  className="rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#59647D]">
                        {provider.provider_type === "property_owner"
                          ? "Property Owner"
                          : "Restaurant Owner"}
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-[#101B3F]">
                        {provider.display_name}
                      </h2>

                      <p className="mt-2 text-sm text-[#59647D]">
                        Submitted on{" "}
                        {new Date(provider.created_at).toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>

                    <span className="w-fit rounded-full bg-[#F3F6FF] px-4 py-2 text-xs font-bold uppercase text-[#2457FF]">
                      {provider.verification_status.replace("_", " ")}
                    </span>
                  </div>

                  <div
                    className={`mt-6 rounded-xl border p-5 ${info.color}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{info.icon}</span>
                      <h3 className="font-bold">{info.title}</h3>
                    </div>

                    <p className="mt-2 text-sm leading-6">
                      {info.description}
                    </p>
                  </div>

                  {provider.verification_status === "approved" && (
                    <p className="mt-5 text-sm font-medium text-green-700">
                      Your provider application is approved. Listing
                      management will be available through the next HAFI
                      development step.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <footer className="mt-10 border-t border-[#E5EAF5] pt-6 text-center text-sm text-[#59647D]">
          Need help? Contact the HAFI team.
        </footer>
      </div>
    </main>
  );
}
