import Link from "next/link";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  readTime,
  category,
}: BlogCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
      {/* Thumbnail placeholder */}
      <div className="h-44 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950/50 dark:to-purple-950/50 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-indigo-400" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-purple-400" />
        </div>
        <span className="text-4xl relative z-10">📝</span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full">
            {category}
          </span>
          <span className="text-xs text-gray-400 dark:text-slate-500">
            {readTime}
          </span>
        </div>

        <Link href={`/blog/${slug}`} className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
            {title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed line-clamp-3">
            {excerpt}
          </p>
        </Link>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
          <time className="text-xs text-gray-400 dark:text-slate-500">{date}</time>
          <Link
            href={`/blog/${slug}`}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            Read more
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
