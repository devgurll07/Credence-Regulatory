"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "../../lib/supabaseClient";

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
    <main className="bg-cream px-6 py-16">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-lg">
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy">
          {name ? `Welcome, ${name}` : "Welcome"}
        </h1>
        <p className="mt-2 text-gray-600">{user.email}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded bg-gold px-6 py-3 font-semibold text-white hover:opacity-90">
            Submit a new request
          </Link>
          <Link href="/services" className="rounded border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white">
            Browse services
          </Link>
          <button onClick={logout} className="rounded border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-50">
            Log out
          </button>
        </div>
      </div>
    </main>
  );
}