const steps = [
  {
    number: "01",
    title: "Paste Your AI Text",
    description:
      "Copy your ChatGPT, Claude, Gemini, or any AI-generated text and paste it into the editor. Up to 500 characters free.",
    icon: "📋",
  },
  {
    number: "02",
    title: "Choose Your Mode",
    description:
      "Select the tone that fits your needs — Standard, Academic, Creative, or Business. Adjust the humanization strength.",
    icon: "🎛️",
  },
  {
    number: "03",
    title: "Get Human-Like Text",
    description:
      "Click Humanize and receive natural, undetectable text in seconds. Copy and use it anywhere — no AI detectors will flag it.",
    icon: "✨",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:to-indigo-950/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
            Three simple steps to transform your AI text into undetectable,
            human-sounding content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-indigo-300 to-purple-300 dark:from-indigo-700 dark:to-purple-700" />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white dark:bg-slate-800 shadow-lg border border-indigo-100 dark:border-slate-700 mb-6 text-4xl">
                {step.icon}
              </div>
              <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center hidden md:flex">
                {step.number.replace("0", "")}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
