import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - AI Text Humanizer",
  description: "Terms of service for AI Text Humanizer.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-white dark:bg-slate-900 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mb-10">
          Last updated: March 1, 2026
        </p>

        <div className="space-y-8">
          {[
            {
              title: "1. Acceptance of Terms",
              content:
                "By accessing or using AI Text Humanizer, you agree to be bound by these Terms of Service. If you do not agree, please do not use our service.",
            },
            {
              title: "2. Use of Service",
              content:
                "AI Text Humanizer is provided for lawful purposes only. You may not use this service to create content that is fraudulent, defamatory, or in violation of any third party's rights. You are responsible for the content you submit and the resulting output.",
            },
            {
              title: "3. Academic Integrity",
              content:
                "While our tool can help make AI-assisted writing sound more natural, you are solely responsible for complying with your institution's academic integrity policies. We do not endorse academic dishonesty.",
            },
            {
              title: "4. Free Tier Limitations",
              content:
                "The free tier is limited to 500 characters per use and 3 uses per day per IP address. We reserve the right to modify these limits at any time. Circumventing rate limits via VPNs, proxies, or other means is prohibited.",
            },
            {
              title: "5. No Warranty",
              content:
                "The service is provided 'as is' without warranty of any kind. We do not guarantee that humanized text will bypass any specific AI detection tool, as those tools are continuously updated. Results may vary.",
            },
            {
              title: "6. Limitation of Liability",
              content:
                "AI Text Humanizer shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our service. Our total liability shall not exceed the amount you paid us in the past 12 months.",
            },
            {
              title: "7. Modifications",
              content:
                "We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.",
            },
            {
              title: "8. Contact",
              content: "Questions? Email legal@aihumanizer.tools.",
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {section.title}
              </h2>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                {section.content}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
