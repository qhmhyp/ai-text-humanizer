import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "API Documentation - AI Text Humanizer",
  description:
    "API documentation for AI Text Humanizer. Integrate AI text humanization into your apps with our REST API.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <div className="bg-white dark:bg-slate-900 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
            Coming Soon
          </span>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            API Documentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-slate-300">
            The AI Text Humanizer API will allow you to integrate human-like
            text rewriting directly into your applications, workflows, and
            content pipelines.
          </p>
        </div>

        {/* API Preview */}
        <div className="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-8">
          <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-gray-400 text-xs ml-2">POST /api/humanize</span>
          </div>
          <pre className="bg-gray-950 p-6 text-sm text-green-400 overflow-x-auto">
            <code>{`// Request
{
  "text": "Your AI-generated text here...",
  "mode": "standard" | "academic" | "creative" | "business",
  "strength": "light" | "medium" | "heavy"
}

// Response
{
  "humanizedText": "Your naturally rewritten text...",
  "originalLength": 245,
  "humanizedLength": 312,
  "changes": 18,
  "readabilityScore": 84
}`}</code>
          </pre>
        </div>

        <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-indigo-900 dark:text-indigo-300 mb-2">
            API Access — Enterprise Plan
          </h2>
          <p className="text-indigo-700 dark:text-indigo-400 mb-4 text-sm leading-relaxed">
            API access is available on the Enterprise plan at $29.99/month.
            Includes 10,000 requests/day, bulk processing endpoints, and custom
            rate limits. Payment integration is coming soon.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            View Enterprise Pricing →
          </Link>
        </div>

        <div className="text-center">
          <p className="text-gray-500 dark:text-slate-400 mb-4">
            Interested in API access?{" "}
            <a
              href="mailto:api@aihumanizer.tools"
              className="text-indigo-600 dark:text-indigo-400 underline"
            >
              Contact us
            </a>{" "}
            to join the waitlist.
          </p>
          <Link
            href="/"
            className="text-sm text-gray-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            ← Back to the tool
          </Link>
        </div>
      </div>
    </div>
  );
}
