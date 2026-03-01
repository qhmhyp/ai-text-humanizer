import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";
import AdSlot from "@/components/shared/AdSlot";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - AI Writing Tips, Guides & Tutorials",
  description:
    "Expert guides on AI text humanization, bypassing AI detectors, and making AI content sound natural. Tips for students, writers, and marketers.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          AI Writing Blog
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Expert guides on humanizing AI content, bypassing detectors, and
          producing natural-sounding text.
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <AdSlot size="leaderboard" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            slug={post.slug}
            title={post.title}
            excerpt={post.description}
            date={post.date}
            readTime={post.readTime}
            category={post.category}
          />
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <AdSlot size="leaderboard" />
      </div>
    </div>
  );
}
