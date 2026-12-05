import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import importedPosts from "../../data/live-blog-posts.json";
import { authoredBlogOverrides } from "../../data/authored-blog-overrides";

export const metadata = {
  title: "Streaming Guides, Apps & Device Tutorials | iptvprimego",
  description:
    "Explore streaming guides, app tutorials, Fire Stick setup tips, device help, and troubleshooting articles.",
  alternates: { canonical: "/blog" },
};

type ImportedPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
};

const posts = importedPosts as ImportedPost[];

function estimateReadTime(content: string) {
  const words = content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

export default function BlogPage() {
  const enrichedPosts = posts.map((post) => ({
    ...post,
    ...authoredBlogOverrides[post.slug],
  }));
  const featured = enrichedPosts[0];
  const articles = enrichedPosts.slice(1);

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
          <Search className="h-4 w-4" />
          Streaming knowledge hub
        </div>
        <h1 className="text-4xl font-extrabold text-white md:text-6xl">
          Streaming{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Guides
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
          Practical tutorials, setup guides, comparisons, and troubleshooting help for better streaming.
        </p>
      </header>

      {featured ? (
        <Link href={`/blog/${featured.slug}`} className="group block">
          <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm transition hover:border-emerald-400/40 md:p-10">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-white/55">
                <span className="rounded-full bg-emerald-400 px-3 py-1 font-semibold text-black">
                  Featured
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {formatDate(featured.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {estimateReadTime(featured.content)}
                </span>
              </div>
              <h2 className="max-w-4xl text-2xl font-bold text-white transition group-hover:text-emerald-300 md:text-4xl">
                {featured.title}
              </h2>
              {featured.excerpt ? (
                <p className="mt-5 max-w-3xl text-base leading-7 text-white/65 md:text-lg">
                  {featured.excerpt}
                </p>
              ) : null}
              <span className="mt-7 inline-flex items-center gap-2 font-semibold text-emerald-400">
                Read guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        </Link>
      ) : null}

      <section className="mt-16" aria-labelledby="latest-guides">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Browse the library
            </p>
            <h2 id="latest-guides" className="text-3xl font-bold text-white">
              Latest articles
            </h2>
          </div>
          <span className="text-sm text-white/50">{posts.length} guides</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-white/[0.07]">
                <div className="mb-4 flex items-center gap-3 text-xs text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(post.date)}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span>{estimateReadTime(post.content)}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug text-white transition group-hover:text-emerald-300">
                  {post.title}
                </h3>
                {post.excerpt ? (
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/60">
                    {post.excerpt}
                  </p>
                ) : null}
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-emerald-400">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
