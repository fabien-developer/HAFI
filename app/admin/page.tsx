
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Role = "super_admin" | "provider_manager" | "listing_manager";

type Provider = {
  id: string;
  display_name: string;
  provider_type: string;
  phone: string | null;
  verification_status: string;
  created_at: string;
};

type Listing = {
  id: string;
  title: string;
  listing_type: string;
  location: string;
  price: number | null;
  currency: string;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const router = useRouter();

  const [role, setRole] = useState<Role | null>(null);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setMessage("");

    // Check the currently logged-in user.
    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData.user) {
      router.replace("/login");
      return;
    }

    // Check the user's HAFI admin role.
    const { data: adminRole, error: roleError } =
      await supabase.rpc("current_admin_role");

    if (roleError) {
      console.error("Admin role error:", roleError);

      setMessage("Role check failed: " + roleError.message);
      setLoading(false);
      return;
    }

    // Show account details if no admin role is returned.
    if (!adminRole) {
      setMessage(
        `No admin role returned. User ID: ${authData.user.id} | Email: ${authData.user.email}`
      );
      setLoading(false);
      return;
    }

    setRole(adminRole as Role);

    // Load providers for authorized roles.
    if (
      adminRole === "super_admin" ||
      adminRole === "provider_manager"
    ) {
      const { data, error } = await supabase
        .from("providers")
        .select(
          "id, display_name, provider_type, phone, verification_status, created_at"
        )
        .order("created_at", { ascending: false });

      if (error) {
        setMessage("Could not load providers: " + error.message);
      } else {
        setProviders((data || []) as Provider[]);
      }
    }

    // Load listings for authorized roles.
    if (
      adminRole === "super_admin" ||
      adminRole === "listing_manager"
    ) {
      const { data, error } = await supabase
        .from("listings")
        .select(
          "id, title, listing_type, location, price, currency, status, created_at"
        )
        .order("created_at", { ascending: false });

      if (error) {
        setMessage("Could not load listings: " + error.message);
      } else {
        setListings((data || []) as Listing[]);
      }
    }

    setLoading(false);
  }, [router]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  async function updateProviderStatus(
    id: string,
    status: string
  ) {
    setSaving(id);
    setMessage("");

    const { error } = await supabase
      .from("providers")
      .update({
        verification_status: status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) {
      setMessage("Provider update failed: " + error.message);
    } else {
      setMessage("Provider status updated successfully.");
      await loadDashboard();
    }

    setSaving(null);
  }

  async function updateListingStatus(
    id: string,
    status: string
  ) {
    setSaving(id);
    setMessage("");

    const { error } = await supabase
      .from("listings")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) {
      setMessage("Listing update failed: " + error.message);
    } else {
      setMessage("Listing status updated successfully.");
      await loadDashboard();
    }

    setSaving(null);
  }

  const pendingProviders = providers.filter(
    (item) =>
      item.verification_status === "pending" ||
      item.verification_status === "under_review"
  ).length;

  const pendingListings = listings.filter(
    (item) =>
      item.status === "pending" ||
      item.status === "under_review"
  ).length;

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F3F6FF]">
        <p className="font-semibold text-[#101B3F]">
          Loading HAFI Admin Dashboard...
        </p>
      </main>
    );
  }

  if (!role) {
    return (
      <main className="min-h-screen bg-[#F3F6FF] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-[#101B3F]">
            Access denied
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#59647D] break-words">
            {message}
          </p>

          <Link
            href="/"
            className="mt-6 inline-block font-bold text-[#2457FF]"
          >
            Back to HAFI
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F3F6FF]">
      <header className="border-b border-[#E5EAF5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-3xl font-black text-[#2457FF]">
            hafi<span className="text-[#FF6B00]">.</span>
          </Link>

          <div className="text-right">
            <p className="text-sm font-bold text-[#101B3F]">
              Admin Dashboard
            </p>
            <p className="text-xs text-[#59647D]">
              {role.replaceAll("_", " ")}
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-[#101B3F]">
            Dashboard overview
          </h1>
          <p className="mt-2 text-[#59647D]">
            Manage HAFI providers and marketplace listings.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-[#E5EAF5] bg-white p-4 text-sm text-[#101B3F]">
            {message}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {role !== "listing_manager" && (
            <>
              <StatCard title="Total providers" value={providers.length} />
              <StatCard title="Pending providers" value={pendingProviders} />
            </>
          )}

          {role !== "provider_manager" && (
            <>
              <StatCard title="Total listings" value={listings.length} />
              <StatCard title="Pending listings" value={pendingListings} />
            </>
          )}
        </div>

        {(role === "super_admin" || role === "provider_manager") && (
          <section className="mt-10 rounded-2xl border border-[#E5EAF5] bg-white p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#101B3F]">
                  Provider management
                </h2>
                <p className="mt-1 text-sm text-[#59647D]">
                  Review provider registration applications.
                </p>
              </div>

              <span className="rounded-full bg-[#FFF3E8] px-4 py-2 text-sm font-bold text-[#FF6B00]">
                {pendingProviders} pending
              </span>
            </div>

            {providers.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#59647D]">
                No provider applications found.
              </p>
            ) : (
              <div className="space-y-4">
                {providers.map((provider) => (
                  <div
                    key={provider.id}
                    className="rounded-xl border border-[#E5EAF5] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-[#101B3F]">
                          {provider.display_name}
                        </h3>

                        <p className="mt-1 text-sm text-[#59647D]">
                          {provider.provider_type.replaceAll("_", " ")}
                        </p>

                        <p className="mt-1 text-sm text-[#59647D]">
                          Phone: {provider.phone || "Not provided"}
                        </p>

                        <p className="mt-1 text-xs text-[#59647D]">
                          Submitted:{" "}
                          {new Date(provider.created_at).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="text-sm font-bold text-[#2457FF]">
                        {provider.verification_status.replaceAll("_", " ")}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <ActionButton
                        label="Approve"
                        disabled={saving === provider.id}
                        onClick={() =>
                          updateProviderStatus(provider.id, "approved")
                        }
                      />

                      <ActionButton
                        label="Under review"
                        disabled={saving === provider.id}
                        onClick={() =>
                          updateProviderStatus(provider.id, "under_review")
                        }
                      />

                      <ActionButton
                        label="Reject"
                        disabled={saving === provider.id}
                        onClick={() =>
                          updateProviderStatus(provider.id, "rejected")
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {(role === "super_admin" || role === "listing_manager") && (
          <section className="mt-10 rounded-2xl border border-[#E5EAF5] bg-white p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#101B3F]">
                  Listing management
                </h2>
                <p className="mt-1 text-sm text-[#59647D]">
                  Review housing and restaurant listings.
                </p>
              </div>

              <span className="rounded-full bg-[#FFF3E8] px-4 py-2 text-sm font-bold text-[#FF6B00]">
                {pendingListings} pending
              </span>
            </div>

            {listings.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#59647D]">
                No listings found.
              </p>
            ) : (
              <div className="space-y-4">
                {listings.map((listing) => (
                  <div
                    key={listing.id}
                    className="rounded-xl border border-[#E5EAF5] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-[#101B3F]">
                          {listing.title}
                        </h3>

                        <p className="mt-1 text-sm text-[#59647D]">
                          {listing.listing_type} · {listing.location}
                        </p>

                        <p className="mt-1 text-sm text-[#59647D]">
                          Price: {listing.price ?? "Not provided"}{" "}
                          {listing.currency}
                        </p>

                        <p className="mt-1 text-xs text-[#59647D]">
                          Submitted:{" "}
                          {new Date(listing.created_at).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="text-sm font-bold text-[#2457FF]">
                        {listing.status.replaceAll("_", " ")}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <ActionButton
                        label="Approve"
                        disabled={saving === listing.id}
                        onClick={() =>
                          updateListingStatus(listing.id, "approved")
                        }
                      />

                      <ActionButton
                        label="Under review"
                        disabled={saving === listing.id}
                        onClick={() =>
                          updateListingStatus(listing.id, "under_review")
                        }
                      />

                      <ActionButton
                        label="Reject"
                        disabled={saving === listing.id}
                        onClick={() =>
                          updateListingStatus(listing.id, "rejected")
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <div className="mt-10 flex flex-wrap gap-4">
          <button
            onClick={loadDashboard}
            className="rounded-xl bg-[#2457FF] px-5 py-3 font-bold text-white hover:bg-blue-700"
          >
            Refresh dashboard
          </button>

          <Link
            href="/"
            className="rounded-xl border border-[#E5EAF5] bg-white px-5 py-3 font-bold text-[#101B3F]"
          >
            Back to HAFI
          </Link>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF5] bg-white p-6">
      <p className="text-sm font-medium text-[#59647D]">{title}</p>
      <p className="mt-3 text-3xl font-black text-[#2457FF]">{value}</p>
    </div>
  );
}

function ActionButton({
  label,
  disabled,
  onClick,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-lg border border-[#E5EAF5] px-4 py-2 text-sm font-bold text-[#101B3F] hover:border-[#2457FF] hover:text-[#2457FF] disabled:opacity-50"
    >
      {disabled ? "Saving..." : label}
    </button>
  );
}
