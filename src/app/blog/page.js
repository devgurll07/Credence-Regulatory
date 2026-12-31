import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { supabase } from "../../lib/supabase";
import "../../components/home.css";
import "../../components/service.css";

export const metadata = {
  title: "Blog | Credence Regulatory",
  description: "Guides and updates on company registration, trademarks, compliance, trade and more.",
};

const fields = "slug, title, excerpt, category, cover_url, published_at, featured";

const day = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Card({ p, featured = false }) {
  return (
    <Link href={`/blog/${p.slug}`} className="cr-card">
      <span className="cr-card-img block aspect-video">
        {/* Cover images are uploaded in the admin panel, so their address can be on any site */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.cover_url || "/images/light/blog/blog-cover.webp"} alt="" loading="lazy" />
      </span>
      <span className="flex flex-1 flex-col p-6">
        {(p.category || featured) && (
          <span className="text-sm font-semibold text-gold">{[featured && "Featured", p.category].filter(Boolean).join(" · ")}</span>
        )}
        <span className="mt-1.5 block text-xl font-bold leading-snug text-ink">{p.title}</span>
        {p.excerpt && <span className="mt-3 line-clamp-4 block leading-relaxed">{p.excerpt}</span>}
        <span className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
          <span>{p.published_at && day(p.published_at)}</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
            Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </span>
      </span>
    </Link>
  );
}

export default async function BlogPage({ searchParams }) {
  const { category, q } = await searchParams;
  const search = String(q || "").replace(/[%_,()]/g, "").slice(0, 60);
  const filtering = Boolean(category || search);

  let query = supabase
    .from("blog_posts")
    .select(fields)
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(60);
  if (category) query = query.eq("category", category);
  if (search) query = query.ilike("title", `%${search}%`);

  const [{ data }, { data: cats }] = await Promise.all([
    query,
    supabase.from("blog_posts").select("category").eq("published", true),
  ]);

  const posts = data || [];
  const featured = filtering ? [] : posts.filter((p) => p.featured);
  const rest = filtering ? posts : posts.filter((p) => !p.featured);
  const categories = [...new Set((cats || []).map((c) => c.category).filter(Boolean))];

  return (
    <main className="cr-home cr-theme">
      <section className="cr-banner">
        <Image src="/images/light/blog/blog-hero.webp" alt="" width={1920} height={820} sizes="100vw" priority />
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 md:py-24 lg:py-32">
          <div className="max-w-md lg:max-w-xl">
            <h1>
              Guides for Doing Business <span>Across Borders</span>
            </h1>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 md:pb-28">
          {(posts.length > 0 || filtering) && (
            <div className="cr-svc-tools">
              <form action="/blog" className="cr-svc-search" role="search">
                <Search aria-hidden="true" />
                <input type="search" name="q" defaultValue={search} placeholder="Search articles" aria-label="Search articles" />
              </form>
              <nav className="cr-svc-tabs no-scrollbar" aria-label="Article categories">
                <Link href="/blog" aria-current={!filtering ? "page" : undefined}>All</Link>
                {categories.map((c) => (
                  <Link key={c} href={`/blog?category=${encodeURIComponent(c)}`} aria-current={category === c ? "page" : undefined}>
                    {c}
                  </Link>
                ))}
              </nav>
            </div>
          )}

          {posts.length === 0 && (
            <div className="mx-auto max-w-xl py-14 text-center">
              <h2 className="cr-title">{filtering ? "No articles match" : "Articles are on the way"}</h2>
              <p className="mt-4 text-lg">
                {filtering ? "Try another word or category." : "Until then, you can read about each service in detail."}
              </p>
              <Link href={filtering ? "/blog" : "/services"} className="cr-nav-btn cr-nav-solid cr-btn-big mt-7">
                {filtering ? "Show all articles" : "See all services"} <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          )}

          {featured.length > 0 && (
            <section className="pt-14">
              <h2 className="cr-title">Featured Articles</h2>
              <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featured.map((p) => <Card key={p.slug} p={p} featured />)}
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="pt-14">
              <h2 className="cr-title">{filtering ? `${rest.length} ${rest.length === 1 ? "article" : "articles"} found` : "Latest Articles"}</h2>
              <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => <Card key={p.slug} p={p} />)}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
