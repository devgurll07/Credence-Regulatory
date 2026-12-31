import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import BlogContent from "../../../components/BlogContent";
import EnquiryForm from "../../../components/EnquiryForm";
import { allServices } from "../../../data/allServices";
import "../../../components/home.css";
import "../../../components/service.css";

export const revalidate = 300;
const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Services shown under the article. A service is included if its title contains any of these words.
const MAIN_SERVICE_KEYWORDS = ["lmpc", "epr", "wpc", "global", "international", "foreign"];
const mainServices = allServices.filter((s) =>
  MAIN_SERVICE_KEYWORDS.some((k) => s.title.toLowerCase().includes(k))
);
const sidebarServices = mainServices.length > 0 ? mainServices : allServices;

function Row({ href, title, text }) {
  return (
    <li>
      <Link href={href} className="cr-svc-row">
        <span className="min-w-0">
          <span className="cr-svc-row-name">{title}</span>
          {text && <span className="mt-0.5 block text-[15px] leading-snug">{text}</span>}
        </span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </li>
  );
}

async function getPost(slug) {
  const { data } = await supabase.from("blog_posts").select("*").eq("slug", slug).eq("published", true).single();
  return data;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Credence Regulatory`,
    description: post.excerpt || undefined,
    openGraph: { title: post.title, description: post.excerpt || undefined, type: "article", ...(post.cover_url ? { images: [post.cover_url] } : {}) },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  let related = [];
  if (post.category) {
    const { data } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt")
      .eq("published", true)
      .eq("category", post.category)
      .neq("slug", slug)
      .order("published_at", { ascending: false })
      .limit(3);
    related = data || [];
  }

  const url = `${site}/blog/${post.slug}`;
  const words = post.content.split(/\s+/).length;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { "@type": "Organization", name: post.author || "Credence Regulatory" },
    publisher: { "@type": "Organization", name: "Credence Regulatory" },
    mainEntityOfPage: url,
    ...(post.cover_url ? { image: post.cover_url } : {}),
  };
  const enc = encodeURIComponent;
  const share = "cr-nav-btn cr-nav-line";

  return (
    <main className="cr-home cr-theme">
      <article>
        <header className="cr-svc-head">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/blog" className="hover:text-gold">Blog</Link>
              {post.category ? ` / ${post.category}` : ""}
            </nav>
            <h1 className="max-w-4xl">{post.title}</h1>
            <p className="mt-5">
              {post.author} · {new Date(post.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {Math.max(1, Math.round(words / 200))} min read
            </p>
          </div>
        </header>

        <div className="bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16 xl:gap-20">
            <div className="min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {post.cover_url && <img src={post.cover_url} alt="" className="mb-10 w-full rounded-2xl object-cover" />}
              <BlogContent content={post.content} />

              <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-navy/15 pt-6">
                <span className="font-semibold text-ink">Share:</span>
                <a className={share} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(`${post.title} ${url}`)}`}>WhatsApp</a>
                <a className={share} target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>LinkedIn</a>
                <a className={share} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(post.title)}`}>X</a>
              </div>
            </div>

            <aside id="enquiry" className="scroll-mt-28 space-y-6 lg:sticky lg:top-28 lg:self-start">
              <EnquiryForm sourceBlogSlug={post.slug} />
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20">
            <h2 className="cr-title">Related Articles</h2>
            <ul className="cr-svc-rows mt-6">
              {related.map((r) => <Row key={r.slug} href={`/blog/${r.slug}`} title={r.title} text={r.excerpt} />)}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="cr-title">Our Services</h2>
          <ul className="cr-svc-rows mt-6">
            {sidebarServices.map((s) => <Row key={s.slug} href={`/services/${s.slug}`} title={s.title} text={s.short} />)}
          </ul>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </main>
  );
}