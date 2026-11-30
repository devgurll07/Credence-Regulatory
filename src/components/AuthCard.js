"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "../lib/supabaseClient";

const OAUTH = process.env.NEXT_PUBLIC_ENABLE_OAUTH === "true";

function friendly(msg = "") {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Incorrect email or password.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "This email is already registered. Please log in.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Check your inbox.";
  if (m.includes("at least")) return "Password must be at least 8 characters.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Too many attempts. Please wait a few minutes and try again.";
  if (m.includes("unsupported provider") || m.includes("not enabled"))
    return "This login option is not available yet.";
  return "Something went wrong. Please try again.";
}

const titles = {
  login: ["Welcome back", "Log in to your Credence account."],
  signup: ["Create your account", "Sign up to submit and manage your requests."],
  forgot: ["Reset your password", "Enter your email and we will send you a reset link."],
};

export default function AuthCard({ mode = "login" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    const f = Object.fromEntries(new FormData(e.target));
    const email = String(f.email || "").trim().toLowerCase();

    if (mode === "signup") {
      if (String(f.password).length < 8) return setError("Password must be at least 8 characters.");
      if (f.password !== f.confirm) return setError("Passwords do not match.");
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabaseBrowser.auth.signInWithPassword({ email, password: f.password });
        if (error) return setError(friendly(error.message));
        router.replace("/account");
      } else if (mode === "signup") {
        const { data, error } = await supabaseBrowser.auth.signUp({
          email,
          password: f.password,
          options: { data: { full_name: String(f.name || "").trim().slice(0, 100) } },
        });
        if (error) return setError(friendly(error.message));
        if (data.user && data.user.identities && data.user.identities.length === 0) {
          return setError("This email is already registered. Please log in.");
        }
        if (data.session) router.replace("/account");
        else setInfo("Account created. Please check your email to confirm it, then log in.");
      } else {
        const { error } = await supabaseBrowser.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return setError(friendly(error.message));
        setInfo("If this email is registered, a reset link has been sent. Please check your inbox.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function oauth(provider) {
    setError("");
    const { error } = await supabaseBrowser.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/account` },
    });
    if (error) setError(friendly(error.message));
  }

  const input =
    "w-full rounded border border-gray-300 px-4 py-3 text-gray-800 focus:border-gold focus:outline-none";
  const [title, sub] = titles[mode];

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-cream px-6 py-16">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-center font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">{title}</h1>
        <p className="mt-2 text-center text-sm text-gray-600">{sub}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {mode === "signup" && (
            <input name="name" required maxLength={100} placeholder="Full name" autoComplete="name" className={input} />
          )}
          <input name="email" type="email" required placeholder="Email address" autoComplete="email" className={input} />
          {mode !== "forgot" && (
            <input
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={mode === "signup" ? 8 : undefined}
              placeholder="Password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              className={input}
            />
          )}
          {mode === "signup" && (
            <input
              name="confirm"
              type={show ? "text" : "password"}
              required
              placeholder="Confirm password"
              autoComplete="new-password"
              className={input}
            />
          )}
          {mode !== "forgot" && (
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
              Show password
            </label>
          )}

          <button
            disabled={loading}
            className="w-full rounded bg-gold px-6 py-3 font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Please wait..." : mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link"}
          </button>

          {error && <p className="text-center text-sm text-red-600">{error}</p>}
          {info && <p className="text-center text-sm text-green-700">{info}</p>}
        </form>

        {OAUTH && mode !== "forgot" && (
          <div className="mt-6 space-y-3">
            <p className="text-center text-xs uppercase tracking-widest text-gray-400">or</p>
            <button onClick={() => oauth("google")} className="w-full rounded border border-gray-300 px-4 py-3 font-medium text-navy hover:bg-gray-50">
              Continue with Google
            </button>
            <button onClick={() => oauth("azure")} className="w-full rounded border border-gray-300 px-4 py-3 font-medium text-navy hover:bg-gray-50">
              Continue with Microsoft
            </button>
          </div>
        )}

        <div className="mt-8 space-y-2 text-center text-sm text-gray-600">
          {mode === "login" && (
            <>
              <p><Link href="/forgot-password" className="font-semibold text-gold">Forgot password?</Link></p>
              <p>New here? <Link href="/signup" className="font-semibold text-gold">Sign up</Link></p>
            </>
          )}
          {mode === "signup" && (
            <p>Already have an account? <Link href="/login" className="font-semibold text-gold">Log in</Link></p>
          )}
          {mode === "forgot" && (
            <p><Link href="/login" className="font-semibold text-gold">Back to log in</Link></p>
          )}
        </div>
      </div>
    </main>
  );
}