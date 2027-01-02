"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabaseBrowser, isOffline, OFFLINE_TEXT } from "../../lib/supabaseClient";
import AuthShell from "../../components/AuthShell";
import { PasswordField } from "../../components/AuthFields";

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
    if (error) return setError(isOffline(error) ? OFFLINE_TEXT : "Could not update the password. Please request a new reset link.");
    setDone(true);
    setTimeout(() => router.replace("/"), 1500);
  }

  return (
    <AuthShell side="Your account, safe and secure" title="Set a new password">
      {done ? (
        <p role="status" className="cr-auth-note mt-6 bg-green-50 text-green-800">Password updated. Redirecting...</p>
      ) : !ready ? (
        <>
          <p className="mt-4 leading-relaxed">
            Open this page from the reset link in your email. If the link has expired, request a new one.
          </p>
          <Link href="/forgot-password" className="cr-nav-btn cr-btn-big cr-auth-submit mt-7">Request a new link</Link>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <PasswordField label="New password" name="password" required minLength={8} placeholder="At least 8 characters" autoComplete="new-password" />
          <PasswordField label="Confirm new password" name="confirm" required placeholder="Type it once more" autoComplete="new-password" />
          <button disabled={loading} className="cr-nav-btn cr-btn-big cr-auth-submit">
            {loading ? "Please wait..." : "Update password"}
          </button>
          {error && <p role="alert" className="cr-auth-note bg-red-50 text-red-700">{error}</p>}
        </form>
      )}
    </AuthShell>
  );
}
