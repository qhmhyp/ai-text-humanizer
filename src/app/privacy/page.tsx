import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - AI Text Humanizer",
  description: "Privacy policy for AI Text Humanizer. Learn how we handle your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-white dark:bg-slate-900 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-10">
          Last updated: March 1, 2026
        </p>

        <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              1. Information We Collect
            </h2>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              AI Text Humanizer is designed with privacy in mind. We collect
              minimal information necessary to provide our service:
            </p>
            <ul className="mt-3 space-y-2 text-gray-600 dark:text-slate-400">
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>Usage data:</strong> IP addresses for rate limiting
                  purposes only. We do not store these persistently beyond your
                  current session window.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>Analytics:</strong> Aggregated, anonymized page view
                  data via Google Analytics (GA4) to understand usage patterns.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>Text content:</strong> Text you submit for
                  humanization is sent to OpenAI&apos;s API for processing and
                  is immediately discarded. We do not store, log, or analyze
                  your text.
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              We use the minimal data we collect solely to: provide the text
              humanization service, enforce fair-use rate limits, and improve
              the performance of our tool through aggregated analytics.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              3. Third-Party Services
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-slate-400">
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>OpenAI:</strong> Your text is processed via
                  OpenAI&apos;s API. Please review{" "}
                  <a
                    href="https://openai.com/policies/privacy-policy"
                    className="text-indigo-600 dark:text-indigo-400 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    OpenAI&apos;s Privacy Policy
                  </a>
                  .
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>Google Analytics:</strong> Anonymized usage analytics.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500 shrink-0">•</span>
                <span>
                  <strong>Google AdSense:</strong> Advertising is served by
                  Google. They may use cookies to personalize ads.
                </span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              4. Cookies
            </h2>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              We use cookies only for Google Analytics and Google AdSense. You
              can disable cookies in your browser settings at any time. This
              will not affect your ability to use the tool.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              5. Data Retention
            </h2>
            <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
              We do not retain your text content. IP-based rate limit data is
              stored in memory and resets every 24 hours. We have no database of
              user data.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              6. Contact
            </h2>
            <p className="text-gray-600 dark:text-slate-400">
              Questions about this policy? Email us at{" "}
              <a
                href="mailto:privacy@aihumanizer.tools"
                className="text-indigo-600 dark:text-indigo-400 underline"
              >
                privacy@aihumanizer.tools
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
