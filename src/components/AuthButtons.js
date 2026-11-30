"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "../lib/supabaseClient";

export default function AuthButtons({ variant = "desktop", onNavigate }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    supabaseBrowser.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabaseBrowser.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabaseBrowser.auth.signOut();
    onNavigate?.();
  }

  if (user === undefined) return <div className="h-9 w-32" />;

  const wrap = variant === "mobile" ? "flex flex-wrap items-center gap-3" : "flex items-center gap-3";
  const outline = "rounded border border-navy px-3 py-2 text-sm font-medium hover:bg-navy hover:text-white";

  if (user) {
    const first = (user.user_metadata?.full_name || user.email || "").split(/[ @]/)[0];
    return (
      <div className={wrap}>
        <Link href="/account" onClick={onNavigate} className="text-sm font-medium hover:text-gold">
          Hi, {first}
        </Link>
        <button onClick={logout} className={outline}>Log out</button>
      </div>
    );
  }

  return (
    <div className={wrap}>
      <Link href="/login" onClick={onNavigate} className="text-sm font-medium hover:text-gold">Login</Link>
      <Link href="/signup" onClick={onNavigate} className={outline}>Sign up</Link>
    </div>
  );
}