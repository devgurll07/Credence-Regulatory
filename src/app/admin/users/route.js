import { NextResponse } from "next/server";
import { supabase } from "../../../../lib/supabase";
import { requireAdmin } from "../../../../lib/adminAuth";

export async function GET(request) {
  if (!(await requireAdmin(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admins = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  const all = [];
  for (let page = 1; page <= 10; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) {
      console.error("List users error:", error);
      return NextResponse.json({ error: "Could not load" }, { status: 500 });
    }
    all.push(...data.users);
    if (data.users.length < 200) break;
  }

  const users = all
    .filter((u) => !admins.includes((u.email || "").toLowerCase()))
    .map((u) => ({
      id: u.id,
      name: u.user_metadata?.full_name || "",
      email: u.email,
      provider: u.app_metadata?.provider || "email",
      created_at: u.created_at,
      last_sign_in_at: u.last_sign_in_at,
      confirmed: Boolean(u.email_confirmed_at),
    }))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return NextResponse.json({ users });
}