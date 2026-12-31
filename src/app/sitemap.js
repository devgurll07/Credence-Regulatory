import { allServices } from "../data/allServices";
import { countryPages } from "../data/countryPages";
import { countryContent } from "../data/countries";
import { supabase } from "../lib/supabase";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap() {
  const pages = ["", "/services", "/countries", "/about", "/contact", "/blog", "/privacy-policy", "/terms"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));

  // svc = saari services ke page addresses
  const svc = allServices.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  // Country pages that have content, and the service pages below them
  const countries = countryPages
    .filter((c) => countryContent[c.slug])
    .flatMap((c) => [
      `/countries/${c.slug}`,
      ...countryContent[c.slug].services.filter((s) => s.overview).map((s) => `/countries/${c.slug}/${s.slug}`),
    ])
    .map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));

  let posts = [];
  try {
    const { data } = await supabase.from("blog_posts").select("slug, updated_at").eq("published", true);
    posts = (data || []).map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date(p.updated_at) }));
  } catch {}

  return [...pages, ...svc, ...countries, ...posts];
}