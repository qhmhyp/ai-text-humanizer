const features = [
  {
    icon: "🛡️",
    title: "Bypass AI Detectors",
    description:
      "Our humanizer defeats Turnitin, GPTZero, Originality.ai, Winston AI, and more. Your content looks 100% human-written.",
  },
  {
    icon: "🎯",
    title: "Multiple Modes",
    description:
      "Choose from Standard, Academic, Creative, or Business modes to match your exact needs and audience.",
  },
  {
    icon: "⚡",
    title: "Instant Results",
    description:
      "Get humanized text in under 5 seconds. No waiting, no queues — just fast, reliable results every time.",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    description:
      "Your text is never stored or shared. We process your content and immediately discard it. Zero data retention.",
  },
  {
    icon: "📝",
    title: "Meaning Preserved",
    description:
      "Our AI understands context deeply. It rewrites naturally while keeping your original message completely intact.",
  },
  {
    icon: "🎚️",
    title: "Adjustable Strength",
    description:
      "Light touch or heavy rewrite — control how much transformation you want with our strength slider.",
  },
];

export default function Features() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why 50,000+ Users Choose Us
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
            The most powerful AI text humanizer, built for students, creators,
            and professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
