"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SupabaseTestPage() {
  const [message, setMessage] = useState("Not tested yet");
  const [loading, setLoading] = useState(false);

  async function testConnection() {
    setLoading(true);
    setMessage("Testing connection...");

    const { data, error } = await supabase
      .from("listings")
      .select("id")
      .limit(1);

    if (error) {
      setMessage(`Connection/query failed: ${error.message}`);
    } else {
      setMessage(
        `Connection successful! Rows returned: ${data.length}`
      );
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#F3F6FF]">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm border border-[#E5EAF5]">
        <h1 className="text-2xl font-bold text-[#101B3F]">
          HAFI Supabase Test
        </h1>

        <p className="mt-3 text-[#59647D]">
          Test whether HAFI can query the Supabase listings table.
        </p>

        <button
          onClick={testConnection}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-[#2457FF] p-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Connection"}
        </button>

        <div className="mt-5 rounded-xl bg-[#F3F6FF] p-4 text-sm break-words">
          {message}
        </div>
      </div>
    </main>
  );
}