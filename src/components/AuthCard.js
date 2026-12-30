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

function strength(p) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++;
  return s;
}

const titles = {
  login: ["Welcome back", "Log in to your Credence account."],
  signup: ["Create your account", "It takes less than a minute."],
  forgot: ["Reset your password", "Enter your email and we will send you a reset link."],
};

const points = [
  "Expert guidance on company registration, trademarks, licences and compliance",
  "Support on phone, email and WhatsApp",
  "Services for businesses across borders",
];

export default function AuthCard({ mode = "login" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    const f = Object.fromEntries(new FormData(e.target));
    const email = String(f.email || "").trim().toLowerCase();

    if (mode === "signup") {
      if (String(f.password).length < 8) return setError("Password must be at least 8 characters.");
      if (f.password !== f.confirm) return setError("Passwords do not match.");
      if (f.phone && !/^[+0-9\s-]{7,20}$/.test(String(f.phone))) return setError("Please enter a valid phone number.");
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabaseBrowser.auth.signInWithPassword({ email, password: f.password });
        if (error) return setError(friendly(error.message));
        router.replace("/");
        router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await supabaseBrowser.auth.signUp({
          email,
          password: f.password,
          options: {
            data: {
              full_name: String(f.name || "").trim().slice(0, 100),
              phone: String(f.phone || "").trim().slice(0, 25),
            },
          },
        });
        if (error) return setError(friendly(error.message));
        if (data.user && data.user.identities && data.user.identities.length === 0) {
          return setError("This email is already registered. Please log in.");
        }
        if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setInfo("Account created. Please check your email to confirm it, then log in.");
        }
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
      options: { redirectTo: window.location.origin },
    });
    if (error) setError(friendly(error.message));
  }

  const input =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";
  const [title, sub] = titles[mode];
  const sc = strength(pw);
  const bars = ["bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-green-500"];
  const labels = ["Weak", "Fair", "Good", "Strong"];

  return (
    <main className="grid min-h-[80vh] lg:grid-cols-2">
      {/* Brand panel */}
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-navy via-navy-light to-[#3b2a8f] text-white lg:flex lg:flex-col lg:justify-center lg:px-16">
        <div className="bg-dots absolute inset-0" />
        <div className="animate-float absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
        <div className="animate-float absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative">
          <p className="inline-block rounded-full border border-white/30 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
            🌍 Credence Regulatory
          </p>
          <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight xl:text-5xl">
            Your global business, one trusted partner
          </h2>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-gray-200">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-white">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form */}
      <section className="flex items-center justify-center bg-cream px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-black/5">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">{title}</h1>
          <p className="mt-2 text-sm text-gray-600">{sub}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <input name="name" required maxLength={100} placeholder="Full name" autoComplete="name" className={input} />
            )}
            <input name="email" type="email" required placeholder="Email address" autoComplete="email" className={input} />
            {mode === "signup" && (
              <input name="phone" type="tel" maxLength={25} placeholder="Phone / WhatsApp (optional)" autoComplete="tel" className={input} />
            )}

            {mode !== "forgot" && (
              <div className="relative">
                <input
                  name="password"
                  type={show ? "text" : "password"}
                  required
                  minLength={mode === "signup" ? 8 : undefined}
                  placeholder="Password"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  onChange={(e) => setPw(e.target.value)}
                  className={`${input} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gold"
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            )}

            {mode === "signup" && (
              <>
                {pw && (
                  <div>
                    <div className="flex gap-1">
                      {[0, 1, 2, 3].map((i) => (
                        <span key={i} className={`h-1.5 flex-1 rounded ${i < sc ? bars[Math.max(sc - 1, 0)] : "bg-gray-200"}`} />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Password strength: {sc ? labels[sc - 1] : "Too short"}
                    </p>
                  </div>
                )}
                <input
                  name="confirm"
                  type={show ? "text" : "password"}
                  required
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  className={input}
                />
                <label className="flex items-start gap-2 text-sm text-gray-600">
                  <input type="checkbox" required className="mt-1" />
                  <span>
                    I agree to the{" "}
                    <Link href="/terms" className="font-semibold text-gold underline">Terms</Link> and{" "}
                    <Link href="/privacy-policy" className="font-semibold text-gold underline">Privacy Policy</Link>.
                  </span>
                </label>
              </>
            )}

            {mode === "login" && (
              <div className="text-right">
                <Link href="/forgot-password" className="text-sm font-semibold text-gold">Forgot password?</Link>
              </div>
            )}

            <button
              disabled={loading}
              className="w-full rounded-lg bg-gold px-6 py-3 font-semibold text-white shadow transition hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Please wait..." : mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link"}
            </button>

            {error && <p className="rounded bg-red-50 px-3 py-2 text-center text-sm text-red-600">{error}</p>}
            {info && <p className="rounded bg-green-50 px-3 py-2 text-center text-sm text-green-700">{info}</p>}
          </form>

          {OAUTH && mode !== "forgot" && (
            <div className="mt-6 space-y-3">
              <p className="text-center text-xs uppercase tracking-widest text-gray-400">or</p>
              <button onClick={() => oauth("google")} className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-navy hover:bg-gray-50">
                Continue with Google
              </button>
              <button onClick={() => oauth("azure")} className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-navy hover:bg-gray-50">
                Continue with Microsoft
              </button>
            </div>
          )}

          <div className="mt-8 text-center text-sm text-gray-600">
            {mode === "login" && (
              <p>New here? <Link href="/signup" className="font-semibold text-gold">Create an account</Link></p>
            )}
            {mode === "signup" && (
              <p>Already have an account? <Link href="/login" className="font-semibold text-gold">Log in</Link></p>
            )}
            {mode === "forgot" && (
              <p><Link href="/login" className="font-semibold text-gold">Back to log in</Link></p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}