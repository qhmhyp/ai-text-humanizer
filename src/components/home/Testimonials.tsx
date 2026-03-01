const testimonials = [
  {
    name: "Sarah K.",
    role: "College Student",
    avatar: "S",
    rating: 5,
    text: "I was so stressed about my AI-detected essay. This tool saved me — it rewrote everything perfectly and it passed Turnitin with zero AI flags. Absolute lifesaver!",
  },
  {
    name: "Marcus T.",
    role: "Content Creator",
    avatar: "M",
    rating: 5,
    text: "I use AI to draft content but it always sounds robotic. This humanizer makes it sound exactly like me. My engagement has gone up 40% since I started using it.",
  },
  {
    name: "Jennifer L.",
    role: "Marketing Manager",
    avatar: "J",
    rating: 5,
    text: "Game changer for our agency. We produce 10x more content now and it all sounds natural and on-brand. The business mode is perfect for our clients.",
  },
  {
    name: "David R.",
    role: "Freelance Writer",
    avatar: "D",
    rating: 4,
    text: "I was skeptical at first, but the results are genuinely impressive. The academic mode does a great job making text sound like a thoughtful student wrote it.",
  },
  {
    name: "Priya S.",
    role: "PhD Candidate",
    avatar: "P",
    rating: 5,
    text: "I use AI to help structure my thoughts, then run them through this. It sounds like my actual writing voice now. Passed originality checks at my university.",
  },
  {
    name: "Alex M.",
    role: "Blogger",
    avatar: "A",
    rating: 5,
    text: "Super easy to use and the results are fantastic. The creative mode adds so much personality to otherwise bland AI output. Highly recommend the Pro plan.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-amber-400" : "text-gray-300 dark:text-slate-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Loved by Students & Creators
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-300">
            Join 50,000+ users who trust our AI humanizer every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 flex flex-col gap-4"
            >
              <Stars count={t.rating} />
              <p className="text-gray-700 dark:text-slate-300 text-sm leading-relaxed italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
