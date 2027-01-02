"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone, User } from "lucide-react";
import { supabaseBrowser, isOffline, OFFLINE_TEXT } from "../lib/supabaseClient";
import AuthShell from "./AuthShell";
import { Field, PasswordField } from "./AuthFields";
import CountryPicker, { findCountry } from "./CountryPicker";

const OAUTH = process.env.NEXT_PUBLIC_ENABLE_OAUTH === "true";

function friendly(err) {
  if (isOffline(err)) return OFFLINE_TEXT;
  const m = (err?.message || "").toLowerCase();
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

const sides = {
  login: "Your global business, one trusted partner",
  signup: "Start your global journey with one account",
  forgot: "Your account, safe and secure",
};

export default function AuthCard({ mode = "login" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [pw, setPw] = useState("");
  const [country, setCountry] = useState("");
  const [dial, setDial] = useState(""); // empty = same as the chosen country

  const dialIso = dial || country || "IN";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    const f = Object.fromEntries(new FormData(e.target));
    const home = findCountry(country);
    const number = String(f.phone || "").trim();
    const email = String(f.email || "").trim().toLowerCase();

    if (mode === "signup") {
      if (String(f.password).length < 8) return setError("Password must be at least 8 characters.");
      if (f.password !== f.confirm) return setError("Passwords do not match.");
      if (!home) return setError("Please select your country.");
      if (number && !/^[+0-9\s-]{6,20}$/.test(number)) return setError("Please enter a valid phone number.");
    }

    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabaseBrowser.auth.signInWithPassword({ email, password: f.password });
        if (error) return setError(friendly(error));
        router.replace("/");
        router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await supabaseBrowser.auth.signUp({
          email,
          password: f.password,
          options: {
            data: {
              full_name: String(f.name || "").trim().slice(0, 100),
              phone: number && (number.startsWith("+") ? number : `${findCountry(dialIso).dial} ${number}`).slice(0, 25),
              country: home.name,
              country_code: home.iso,
              continent: home.continent,
            },
          },
        });
        if (error) return setError(friendly(error));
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
        if (error) return setError(friendly(error));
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
    if (error) setError(friendly(error));
  }

  const [title, sub] = titles[mode];
  const sc = strength(pw);
  const bars = ["bg-red-500", "bg-orange-400", "bg-yellow-400", "bg-green-600"];
  const labels = ["Weak", "Fair", "Good", "Strong"];

  return (
    <AuthShell side={sides[mode]} title={title} sub={sub}>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        {mode === "signup" && (
          <Field label="Full name" icon={User} name="name" required maxLength={100} placeholder="Your full name" autoComplete="name" />
        )}
        <Field label="Email address" icon={Mail} name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
        {mode === "signup" && (
          <>
            <div className="cr-pick-row">
              <label className="cr-auth-label" htmlFor="country">Country</label>
              <CountryPicker id="country" label="Country" value={country} onChange={setCountry} />
            </div>
            <div>
              <label className="cr-auth-label" htmlFor="phone">Phone or WhatsApp (optional)</label>
              <div className="cr-pick-row flex gap-2.5">
                <CountryPicker label="Country code" showDial value={dialIso} onChange={setDial} className="w-[7.6rem] shrink-0" />
                <div className="cr-auth-field min-w-0 flex-1">
                  <Phone aria-hidden="true" />
                  <input id="phone" name="phone" type="tel" maxLength={20} placeholder="Phone number" autoComplete="tel-national" className="cr-auth-input" />
                </div>
              </div>
            </div>
          </>
        )}

        {mode !== "forgot" && (
          <div>
            <PasswordField
              label="Password"
              name="password"
              required
              minLength={mode === "signup" ? 8 : undefined}
              placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              onChange={(e) => setPw(e.target.value)}
            />
            {mode === "signup" && pw && (
              <div className="mt-2.5" aria-live="polite">
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={`h-1.5 flex-1 rounded-full ${i < sc ? bars[Math.max(sc - 1, 0)] : "bg-[#e3e6f2]"}`} />
                  ))}
                </div>
                <p className="mt-1.5 text-sm">Password strength: {sc ? labels[sc - 1] : "Too short"}</p>
              </div>
            )}
            {mode === "login" && (
              <p className="mt-2.5 text-right text-sm">
                <Link href="/forgot-password" className="cr-auth-link">Forgot password?</Link>
              </p>
            )}
          </div>
        )}

        {mode === "signup" && (
          <>
            <PasswordField label="Confirm password" name="confirm" required placeholder="Type it once more" autoComplete="new-password" />
            <label className="flex items-start gap-3 text-[15px]">
              <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#6a2cc4]" />
              <span>
                I agree to the <Link href="/terms" className="cr-auth-link underline">Terms</Link> and{" "}
                <Link href="/privacy-policy" className="cr-auth-link underline">Privacy Policy</Link>.
              </span>
            </label>
          </>
        )}

        <button disabled={loading} className="cr-nav-btn cr-btn-big cr-auth-submit">
          {loading ? "Please wait..." : mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link"}
        </button>

        {error && <p role="alert" className="cr-auth-note bg-red-50 text-red-700">{error}</p>}
        {info && <p role="status" className="cr-auth-note bg-green-50 text-green-800">{info}</p>}
      </form>

      {OAUTH && mode !== "forgot" && (
        <div className="mt-6 space-y-3">
          <p className="text-center text-sm">or</p>
          <button onClick={() => oauth("google")} className="cr-nav-btn cr-nav-line cr-btn-big w-full">Continue with Google</button>
          <button onClick={() => oauth("azure")} className="cr-nav-btn cr-nav-line cr-btn-big w-full">Continue with Microsoft</button>
        </div>
      )}

      <p className="mt-7 text-center">
        {mode === "login" && <>New here? <Link href="/signup" className="cr-auth-link">Create an account</Link></>}
        {mode === "signup" && <>Already have an account? <Link href="/login" className="cr-auth-link">Log in</Link></>}
        {mode === "forgot" && <Link href="/login" className="cr-auth-link">Back to log in</Link>}
      </p>
    </AuthShell>
  );
}
