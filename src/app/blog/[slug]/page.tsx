import { getPostBySlug, getAllSlugs } from "@/lib/blog";
import { notFound } from "next/navigation";
import AdSlot from "@/components/shared/AdSlot";
import Link from "next/link";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "AI Text Humanizer",
    },
    publisher: {
      "@type": "Organization",
      name: "AI Text Humanizer",
    },
  };

  // Simple MDX-like rendering: convert markdown to basic HTML
  const contentHtml = post.content
    .split("\n")
    .map((line) => {
      // Headers
      if (line.startsWith("### ")) return `<h3>${line.slice(4)}</h3>`;
      if (line.startsWith("## ")) return `<h2>${line.slice(3)}</h2>`;
      if (line.startsWith("# ")) return `<h1>${line.slice(2)}</h1>`;
      // Bold
      line = line.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      // Italic
      line = line.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      // Inline code
      line = line.replace(/`([^`]+)`/g, "<code>$1</code>");
      // Links
      line = line.replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-indigo-600 hover:text-indigo-700 underline">$1</a>'
      );
      // List items
      if (line.startsWith("- ")) return `<li>${line.slice(2)}</li>`;
      // Table rows (simple)
      if (line.startsWith("|") && !line.startsWith("|--"))
        return "";
      // Empty line = paragraph break
      if (line.trim() === "") return "<br/>";
      // Regular paragraph
      return `<p>${line}</p>`;
    })
    .join("\n");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
          >
            ← Back to Blog
          </Link>
        </div>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm">{post.date}</span>
            <span className="text-gray-500 text-sm">·</span>
            <span className="text-gray-500 text-sm">{post.readTime}</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {post.description}
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <AdSlot size="rectangle" />
        </div>

        <div
          className="prose prose-lg prose-indigo dark:prose-invert max-w-none
            prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
            prose-p:text-gray-700 dark:prose-p:text-gray-300
            prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-gray-900 dark:prose-strong:text-white
            prose-li:text-gray-700 dark:prose-li:text-gray-300"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        <div className="flex justify-center mt-12 mb-8">
          <AdSlot size="leaderboard" />
        </div>

        <div className="mt-12 p-8 bg-indigo-50 dark:bg-indigo-950 rounded-2xl text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Ready to Humanize Your AI Text?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try our free AI Text Humanizer — no signup required.
          </p>
          <Link
            href="/"
            className="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Try Free Now →
          </Link>
        </div>
      </article>
    </>
  );
}
