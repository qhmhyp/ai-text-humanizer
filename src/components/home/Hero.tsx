import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950 py-16 sm:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-purple-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Free · No signup required · 50,000+ users
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
          Make AI Text Sound{" "}
          <span className="gradient-text">Naturally Human</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-gray-600 dark:text-slate-300 mb-8 leading-relaxed">
          Transform ChatGPT, Claude, and other AI-generated content into
          undetectable, natural-sounding text. Bypass Turnitin, GPTZero, and
          Originality.ai — instantly.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            "✓ Bypasses AI detectors",
            "✓ Preserves meaning",
            "✓ Multiple modes",
            "✓ Free to start",
          ].map((feature) => (
            <span
              key={feature}
              className="text-sm font-medium text-gray-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-1 rounded-full shadow-sm"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
          {[
            { value: "50K+", label: "Users" },
            { value: "2M+", label: "Texts Humanized" },
            { value: "98%", label: "Detection Bypass Rate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
