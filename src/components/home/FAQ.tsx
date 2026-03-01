"use client";

import { useState } from "react";
import AdSlot from "@/components/shared/AdSlot";

const faqs = [
  {
    question: "What is an AI text humanizer?",
    answer:
      "An AI text humanizer is a tool that rewrites AI-generated content (from ChatGPT, Claude, Gemini, etc.) to sound natural and human-written. It varies sentence structure, adds contractions, removes common AI patterns, and injects a more personal voice — making the text undetectable by AI detection tools.",
  },
  {
    question: "Can this bypass Turnitin, GPTZero, and Originality.ai?",
    answer:
      "Yes. Our humanizer is specifically designed to produce text that defeats popular AI detectors including Turnitin, GPTZero, Originality.ai, Winston AI, Copyleaks, and ZeroGPT. Our Heavy mode provides the most thorough transformation for the most strict detectors.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Yes! The free plan allows up to 500 characters per use and 3 uses per day with no signup required. For unlimited characters and uses, check out our Pro plan at $9.99/month.",
  },
  {
    question: "Will it change the meaning of my text?",
    answer:
      "No. Our AI is trained to preserve the original meaning, facts, and information in your text while only changing the style, tone, and structure. Light mode makes the most conservative changes, while Heavy mode does a thorough rewrite while still preserving content.",
  },
  {
    question: "What modes are available?",
    answer:
      "We offer four humanization modes: Standard (natural, conversational), Academic (thoughtful student voice), Creative (engaging with personality), and Business (professional yet warm). You can also adjust the strength: Light, Medium, or Heavy.",
  },
  {
    question: "Is my text stored or shared?",
    answer:
      "No. Your privacy is our priority. We process your text to generate the humanized version and immediately discard it. We do not store, sell, or analyze your text content. See our Privacy Policy for full details.",
  },
  {
    question: "How many characters can I humanize for free?",
    answer:
      "Free users can humanize up to 500 characters per request, with a limit of 3 requests per day. Pro users get unlimited characters (up to 5,000 per request) and unlimited daily uses.",
  },
  {
    question: "What is AI text detection and why does it matter?",
    answer:
      "AI text detection is technology used by schools, publishers, and platforms to identify content written by AI. Tools like Turnitin and GPTZero scan text for patterns common in AI writing. If your content is flagged, it can lead to academic penalties or content rejections. Our humanizer helps you avoid this by making your AI-assisted content sound genuinely human.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden">
      <button
        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-indigo-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-6 pb-4">
          <p className="text-gray-600 dark:text-slate-400 text-sm leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const half = Math.ceil(faqs.length / 2);

  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-300">
            Everything you need to know about AI text humanization.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.slice(0, half).map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}

          {/* Native ad between FAQ items */}
          <div className="flex justify-center py-2">
            <AdSlot size="native" />
          </div>

          {faqs.slice(half).map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
