"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "../../lib/supabaseClient";

export default function ResetPassword() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data } = supabaseBrowser.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    supabaseBrowser.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const f = Object.fromEntries(new FormData(e.target));
    if (String(f.password).length < 8) return setError("Password must be at least 8 characters.");
    if (f.password !== f.confirm) return setError("Passwords do not match.");
    setLoading(true);
    const { error } = await supabaseBrowser.auth.updateUser({ password: f.password });
    setLoading(false);
    if (error) return setError("Could not update the password. Please request a new reset link.");
    setDone(true);
    setTimeout(() => router.replace("/account"), 1500);
  }

  const input = "w-full rounded border border-gray-300 px-4 py-3 focus:border-gold focus:outline-none";

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-cream px-6 py-16">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-center font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
          Set a new password
        </h1>
        {done ? (
          <p className="mt-6 text-center text-green-700">Password updated. Redirecting...</p>
        ) : !ready ? (
          <p className="mt-6 text-center text-sm text-gray-600">
            Open this page from the reset link in your email. If the link has expired, request a new one.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input name="password" type="password" required minLength={8} placeholder="New password" autoComplete="new-password" className={input} />
            <input name="confirm" type="password" required placeholder="Confirm new password" autoComplete="new-password" className={input} />
            <button disabled={loading} className="w-full rounded bg-gold px-6 py-3 font-semibold text-white disabled:opacity-60">
              {loading ? "Please wait..." : "Update password"}
            </button>
            {error && <p className="text-center text-sm text-red-600">{error}</p>}
          </form>
        )}
      </div>
    </main>
  );
}