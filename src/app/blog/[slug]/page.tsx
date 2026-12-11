import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import importedPosts from "../../../data/live-blog-posts.json";
import { authoredBlogOverrides } from "../../../data/authored-blog-overrides";

type ImportedPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
};

const articles = importedPosts as ImportedPost[];

function slugify(value: string) {
  return value
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function prepareArticleHtml(html: string) {
  let result = html
    .replace(/https:\/\/iptvprimego\.com\/([a-z0-9-]+)\/?/gi, (_match, slug: string) =>
      slug === "streaming-blog" ? "/blog" : `/blog/${slug}`
    )
    .replace(/<style[\s\S]*?<\/style>/gi, "");

  result = result.replace(/<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi, (_match, tag: string, attrs: string, text: string) => {
    const id = slugify(text);
    if (!id) return _match;
    const cleanAttrs = attrs.replace(/\s*id="[^"]*"/gi, "");
    return `<${tag}${cleanAttrs} id="${id}">${text}</${tag}>`;
  });

  return result;
}

function getTableOfContents(html: string) {
  const headings: Array<{ id: string; text: string; level: number }> = [];
  const matches = html.matchAll(/<(h2|h3)[^>]*>([\s\S]*?)<\/\1>/gi);
  for (const match of matches) {
    const text = match[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    const id = slugify(text);
    if (text && id) headings.push({ id, text, level: match[1].toLowerCase() === "h2" ? 2 : 3 });
  }
  return headings;
}

function estimateReadTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = articles.find((item) => item.slug === slug);
  const override = authoredBlogOverrides[slug];
  const article = post ? { ...post, ...override } : undefined;

  if (!article) notFound();

  return {
    title: `${article.title} | iptvprimego`,
    description: article.excerpt || "Streaming guides and IPTV tutorials from iptvprimego.",
    alternates: { canonical: `https://iptvprimego.com/blog/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `https://iptvprimego.com/blog/${article.slug}`,
      type: "article",
      publishedTime: `${article.date}T12:00:00.000Z`,
      siteName: "iptvprimego",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: ["/logo.png"],
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = articles.find((item) => item.slug === slug);
  const override = authoredBlogOverrides[slug];
  const article = post ? { ...post, ...override } : undefined;

  if (!article) notFound();

  const articleHtml = prepareArticleHtml(article.content);
  const toc = getTableOfContents(articleHtml);
  const articleWordCount = articleHtml.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: `${article.date}T12:00:00.000Z`,
    wordCount: articleWordCount,
    articleSection: override?.category ?? "Streaming guide",
    keywords: [article.title, "IPTV", "streaming guide", "iptvprimego"],
    author: { "@type": "Organization", name: "iptvprimego" },
    publisher: {
      "@type": "Organization",
      name: "iptvprimego",
      url: "https://iptvprimego.com",
      logo: { "@type": "ImageObject", url: "https://iptvprimego.com/logo.png" },
    },
    mainEntityOfPage: `https://iptvprimego.com/blog/${article.slug}`,
  };
  const relatedArticles = override?.category
    ? articles
        .filter(
          (candidate) =>
            candidate.slug !== article.slug &&
            authoredBlogOverrides[candidate.slug]?.category === override.category
        )
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3)
        .map((candidate) => ({
          ...candidate,
          ...authoredBlogOverrides[candidate.slug],
        }))
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Back to Blog */}
      <Link href="/blog" className="inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a] mb-8">
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      {/* Article Header */}
      <header className="mb-10 max-w-4xl">
        <div className="flex items-center gap-2 mb-5 text-sm text-white/60">
          <Calendar className="h-4 w-4" />
          <time dateTime={article.date}>{new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(`${article.date}T12:00:00`))}</time>
          <span className="h-1 w-1 rounded-full bg-white/30" />
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{estimateReadTime(articleHtml)}</span>
          {override?.category ? (
            <>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">{override.category}</span>
            </>
          ) : null}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-5">{article.title}</h1>
        {article.excerpt ? (
          <p className="text-lg md:text-xl leading-relaxed text-white/70">{article.excerpt}</p>
        ) : null}
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article
          className="article-content min-w-0"
          dangerouslySetInnerHTML={{ __html: articleHtml }}
        />
        {toc.length > 0 ? (
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-400">On this page</h2>
              <nav aria-label="Article sections" className="mt-4 space-y-2">
                {toc.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block border-l border-white/10 py-1 text-sm leading-5 text-white/60 transition hover:border-emerald-400 hover:text-emerald-300 ${
                      heading.level === 3 ? "pl-5" : "pl-3"
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        ) : null}
      </div>
      {relatedArticles.length > 0 ? (
        <section className="mt-14 border-t border-white/10 pt-10" aria-labelledby="related-guides">
          <h2 id="related-guides" className="text-2xl font-bold text-white">
            More {override.category.toLowerCase()} guides
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-emerald-400/30 hover:bg-white/[0.07]"
              >
                <h3 className="font-semibold leading-snug text-white">{related.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/60">
                  {related.excerpt}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-emerald-400">
                  Read guide
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
