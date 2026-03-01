import type { Metadata } from "next";
import PricingCard from "@/components/pricing/PricingCard";
import AdSlot from "@/components/shared/AdSlot";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing - AI Text Humanizer Plans",
  description:
    "Choose the right plan for you. Free tier with 500 characters and 3 uses/day. Pro at $9.99/mo for unlimited access. Enterprise API access at $29.99/mo.",
  alternates: { canonical: "/pricing" },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for occasional use. No signup needed.",
    features: [
      "500 characters per use",
      "3 uses per day",
      "Standard & Academic modes",
      "Medium strength only",
      "Copy to clipboard",
      "No signup required",
    ],
    cta: "Start Free",
    ctaHref: "/#humanizer",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    description: "For students, writers, and creators who need more.",
    features: [
      "5,000 characters per use",
      "Unlimited daily uses",
      "All 4 modes (Standard, Academic, Creative, Business)",
      "All strengths (Light, Medium, Heavy)",
      "Priority processing",
      "Human-likeness score",
      "Email support",
    ],
    cta: "Get Pro",
    ctaHref: "#",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "$29.99",
    period: "/month",
    description: "For teams, agencies, and high-volume users.",
    features: [
      "API access (10,000 req/day)",
      "Bulk processing",
      "Team accounts (up to 5 seats)",
      "Custom integrations",
      "All Pro features",
      "Priority support & SLA",
      "Custom billing",
    ],
    cta: "Contact Us",
    ctaHref: "mailto:enterprise@aihumanizer.tools",
    highlighted: false,
  },
];

const comparisons = [
  { feature: "Characters per use", free: "500", pro: "5,000", enterprise: "Unlimited" },
  { feature: "Daily uses", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  { feature: "Modes", free: "2", pro: "4", enterprise: "4" },
  { feature: "Strength levels", free: "1", pro: "3", enterprise: "3" },
  { feature: "API access", free: "✗", pro: "✗", enterprise: "✓" },
  { feature: "Priority processing", free: "✗", pro: "✓", enterprise: "✓" },
  { feature: "Team accounts", free: "✗", pro: "✗", enterprise: "✓" },
  { feature: "Support", free: "Community", pro: "Email", enterprise: "Priority SLA" },
];

export default function PricingPage() {
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "AI Text Humanizer Pro",
    description: "Unlimited AI text humanization with all modes and strengths.",
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "9.99",
        priceCurrency: "USD",
        billingIncrement: "P1M",
      },
      {
        "@type": "Offer",
        name: "Enterprise",
        price: "29.99",
        priceCurrency: "USD",
        billingIncrement: "P1M",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />

      <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Simple, Transparent{" "}
              <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
              Start free, upgrade when you need more. No hidden fees, no
              contracts — cancel anytime.
            </p>
          </div>

          <div className="flex justify-center mb-10">
            <AdSlot size="leaderboard" />
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-16">
            {plans.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </div>

          {/* Comparison table */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden mb-14">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Feature Comparison
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-slate-700">
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-slate-400">
                      Feature
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-500 dark:text-slate-400">
                      Free
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      Pro
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-500 dark:text-slate-400">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={
                        i % 2 === 0
                          ? "bg-white dark:bg-slate-800"
                          : "bg-gray-50 dark:bg-slate-800/50"
                      }
                    >
                      <td className="px-6 py-3 text-sm text-gray-700 dark:text-slate-300">
                        {row.feature}
                      </td>
                      <td className="px-6 py-3 text-center text-sm text-gray-600 dark:text-slate-400">
                        {row.free}
                      </td>
                      <td className="px-6 py-3 text-center text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {row.pro}
                      </td>
                      <td className="px-6 py-3 text-center text-sm text-gray-600 dark:text-slate-400">
                        {row.enterprise}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Questions?
            </h2>
            <p className="text-gray-600 dark:text-slate-300">
              Payment integration coming soon. For now,{" "}
              <Link
                href="/"
                className="text-indigo-600 dark:text-indigo-400 underline"
              >
                try the free tool
              </Link>{" "}
              and{" "}
              <a
                href="mailto:hello@aihumanizer.tools"
                className="text-indigo-600 dark:text-indigo-400 underline"
              >
                contact us
              </a>{" "}
              for Pro access.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
