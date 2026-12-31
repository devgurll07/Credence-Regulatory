"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "../../lib/supabaseClient";
import AuthShell from "../../components/AuthShell";

export default function Account() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabaseBrowser.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login");
      else setUser(data.session.user);
    });
  }, [router]);

  async function logout() {
    await supabaseBrowser.auth.signOut();
    router.replace("/");
  }

  if (!user) return <p className="p-16 text-center">Loading...</p>;

  const name = user.user_metadata?.full_name;

  return (
    <AuthShell side="Your global business, one trusted partner" title={name ? `Welcome, ${name}` : "Welcome"} sub={user.email}>
      <div className="mt-8 grid gap-3">
        <Link href="/contact" className="cr-nav-btn cr-btn-big cr-auth-submit">Submit a new request</Link>
        <Link href="/services" className="cr-nav-btn cr-nav-line cr-btn-big">Browse services</Link>
        <button onClick={logout} className="cr-auth-link mt-3 justify-self-center">Log out</button>
      </div>
    </AuthShell>
  );
}
