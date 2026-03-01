import Link from "next/link";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  highlighted?: boolean;
  badge?: string;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  ctaHref,
  highlighted = false,
  badge,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-8 ${
        highlighted
          ? "bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-2xl shadow-indigo-500/30 scale-105"
          : "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700"
      }`}
    >
      {badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3
          className={`text-lg font-bold mb-1 ${
            highlighted ? "text-white" : "text-gray-900 dark:text-white"
          }`}
        >
          {name}
        </h3>
        <p
          className={`text-sm ${
            highlighted ? "text-indigo-200" : "text-gray-500 dark:text-slate-400"
          }`}
        >
          {description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-end gap-1">
          <span
            className={`text-4xl font-bold ${
              highlighted ? "text-white" : "text-gray-900 dark:text-white"
            }`}
          >
            {price}
          </span>
          <span
            className={`text-sm mb-1.5 ${
              highlighted ? "text-indigo-200" : "text-gray-500 dark:text-slate-400"
            }`}
          >
            {period}
          </span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <svg
              className={`w-5 h-5 mt-0.5 shrink-0 ${
                highlighted ? "text-indigo-200" : "text-indigo-500"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span
              className={`text-sm ${
                highlighted ? "text-indigo-100" : "text-gray-600 dark:text-slate-300"
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={ctaHref}
        className={`block text-center font-semibold py-3 px-6 rounded-xl transition-all ${
          highlighted
            ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg"
            : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 hover:shadow-lg hover:shadow-indigo-500/25"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
