"use client";

import { useEffect, useMemo, useState, useCallback } from "react";

const DAY = 24 * 60 * 60 * 1000;
const fmt = (d) =>
  d
    ? new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "Never";

function Stat({ label, value, hint }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

export default function UsersTab({ authFetch, onDenied }) {
  const [users, setUsers] = useState([]);
  const [state, setState] = useState("loading");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  const load = useCallback(async () => {
    const res = await authFetch("/api/admin/users");
    if (!res) return;
    if (res.status === 401) return onDenied();
    if (!res.ok) return setState("error");
    setUsers((await res.json()).users);
    setState("ready");
  }, [authFetch, onDenied]);

  useEffect(() => {
    load();
  }, [load]);

  const now = Date.now();
  const stats = useMemo(
    () => ({
      total: users.length,
      new7: users.filter((u) => now - new Date(u.created_at) < 7 * DAY).length,
      active7: users.filter((u) => u.last_sign_in_at && now - new Date(u.last_sign_in_at) < 7 * DAY).length,
      never: users.filter((u) => !u.last_sign_in_at).length,
    }),
    [users, now]
  );

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return users.filter((u) => {
      if (filter === "New (7 days)" && !(now - new Date(u.created_at) < 7 * DAY)) return false;
      if (filter === "Active (7 days)" && !(u.last_sign_in_at && now - new Date(u.last_sign_in_at) < 7 * DAY)) return false;
      if (filter === "Never logged in" && u.last_sign_in_at) return false;
      if (needle && !`${u.name} ${u.email}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [users, q, filter, now]);

  if (state === "loading") return <p className="py-10 text-center">Loading...</p>;
  if (state === "error") return <p className="py-10 text-center text-red-600">Could not load users.</p>;

  const sel = "rounded border border-gray-300 bg-white px-3 py-2 text-sm";

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Total users" value={stats.total} hint="Signed up on the website" />
        <Stat label="New in 7 days" value={stats.new7} />
        <Stat label="Active in 7 days" value={stats.active7} hint="Logged in at least once" />
        <Stat label="Never logged in" value={stats.never} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name or email..."
          className={`${sel} min-w-64 flex-1`}
        />
        {["All", "New (7 days)", "Active (7 days)", "Never logged in"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm ${filter === f ? "bg-navy text-white" : "bg-white ring-1 ring-black/10"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-gray-500">{shown.length} of {users.length} users</p>

      <div className="mt-3 overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-black/5">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream text-ink">
            <tr>
              {["Name", "Email", "Signed up", "Last login", "Method", "Status"].map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-500">No users found.</td></tr>
            )}
            {shown.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="px-4 py-3 font-medium">{u.name || "-"}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="whitespace-nowrap px-4 py-3">{fmt(u.created_at)}</td>
                <td className="whitespace-nowrap px-4 py-3">{fmt(u.last_sign_in_at)}</td>
                <td className="px-4 py-3 capitalize">{u.provider}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${u.confirmed ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {u.confirmed ? "Confirmed" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}