import { supabase } from "./supabase";
import { blogPosts } from "../data/blogPosts";

const newest = (a, b) => new Date(b.published_at) - new Date(a.published_at);

// Articles of the admin panel together with the ones in src/data/blogPosts.js.
// If the database cannot be reached, the articles in the file are still shown.
export async function getPosts() {
  let saved = [];
  try {
    const { data } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt, category, cover_url, published_at, updated_at, featured")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(200);
    saved = data || [];
  } catch {}
  const used = new Set(saved.map((p) => p.slug));
  return [...saved, ...blogPosts.filter((p) => !used.has(p.slug))].sort(newest);
}

export async function getPost(slug) {
  try {
    const { data } = await supabase.from("blog_posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
    if (data) return data;
  } catch {}
  return blogPosts.find((p) => p.slug === slug) || null;
}
