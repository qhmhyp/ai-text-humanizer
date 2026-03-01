"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const FREE_CHAR_LIMIT = 500;

const MODES = [
  { value: "standard", label: "Standard", desc: "Natural & conversational" },
  { value: "academic", label: "Academic", desc: "Student voice" },
  { value: "creative", label: "Creative", desc: "Engaging & vivid" },
  { value: "business", label: "Business", desc: "Professional warmth" },
];

const STRENGTHS = [
  { value: "light", label: "Light" },
  { value: "medium", label: "Medium" },
  { value: "heavy", label: "Heavy" },
];

interface HumanizeResult {
  humanizedText: string;
  originalLength: number;
  humanizedLength: number;
  changes: number;
  readabilityScore: number;
  remaining: number;
}

function HumanLikenessMeter({ score }: { score: number }) {
  const color =
    score >= 80 ? "from-green-500 to-emerald-400" :
    score >= 60 ? "from-yellow-500 to-amber-400" :
    "from-red-500 to-orange-400";

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium text-gray-600 dark:text-slate-400">
          Human-Likeness Score
        </span>
        <span className="text-sm font-bold text-gray-900 dark:text-white">
          {score}/100
        </span>
      </div>
      <div className="h-2 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-slate-500">
        {score >= 80
          ? "Excellent — highly unlikely to be flagged"
          : score >= 60
          ? "Good — should pass most detectors"
          : "Fair — consider trying Heavy mode"}
      </p>
    </div>
  );
}

function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-white/80 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export default function TextHumanizer() {
  const [inputText, setInputText] = useState("");
  const [mode, setMode] = useState("standard");
  const [strength, setStrength] = useState("medium");
  const [result, setResult] = useState<HumanizeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);

  const charCount = inputText.length;
  const isOverLimit = charCount > FREE_CHAR_LIMIT;

  const handleHumanize = useCallback(async () => {
    if (!inputText.trim() || isOverLimit) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, mode, strength }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        if (data.remaining !== undefined) setRemaining(data.remaining);
        return;
      }

      setResult(data);
      setRemaining(data.remaining);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [inputText, mode, strength, isOverLimit]);

  const handleCopy = useCallback(async () => {
    if (!result?.humanizedText) return;
    await navigator.clipboard.writeText(result.humanizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [result]);

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Try It Now — Free
          </h2>
          <p className="text-gray-600 dark:text-slate-400">
            Paste your AI text below and click Humanize.{" "}
            {remaining !== null && (
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                {remaining} free {remaining === 1 ? "use" : "uses"} remaining today.
              </span>
            )}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-4 justify-center">
          {/* Mode selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
              Mode:
            </span>
            <div className="flex rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
              {MODES.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMode(m.value)}
                  title={m.desc}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    mode === m.value
                      ? "bg-indigo-600 text-white"
                      : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Strength selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
              Strength:
            </span>
            <div className="flex rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
              {STRENGTHS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setStrength(s.value)}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    strength === s.value
                      ? "bg-purple-600 text-white"
                      : "bg-white dark:bg-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main editor area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                AI-Generated Text
              </label>
              <span
                className={`text-xs font-medium ${
                  isOverLimit
                    ? "text-red-500"
                    : charCount > FREE_CHAR_LIMIT * 0.8
                    ? "text-amber-500"
                    : "text-gray-400 dark:text-slate-500"
                }`}
              >
                {charCount}/{FREE_CHAR_LIMIT}
              </span>
            </div>
            <div className="relative flex-1">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your AI-generated text here... (e.g. ChatGPT, Claude, Gemini output)"
                className={`w-full h-64 lg:h-80 resize-none rounded-xl border p-4 text-sm leading-relaxed bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                  isOverLimit
                    ? "border-red-400 dark:border-red-600"
                    : "border-gray-200 dark:border-slate-700"
                }`}
              />
              {isOverLimit && (
                <p className="mt-1 text-xs text-red-500">
                  Over free limit by {charCount - FREE_CHAR_LIMIT} chars.{" "}
                  <Link href="/pricing" className="underline font-medium">
                    Upgrade to Pro
                  </Link>{" "}
                  for unlimited text.
                </p>
              )}
            </div>

            {/* Humanize button */}
            <button
              onClick={handleHumanize}
              disabled={loading || !inputText.trim() || isOverLimit}
              className="mt-3 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-indigo-500/30 active:scale-[0.99] flex items-center justify-center gap-2"
              style={{ animation: !loading && !result ? "pulse-glow 2s infinite" : "none" }}
            >
              {loading ? (
                <>
                  <LoadingDots />
                  <span>Humanizing...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Humanize Text
                </>
              )}
            </button>

            {/* Upgrade CTA */}
            <p className="text-center text-xs text-gray-500 dark:text-slate-500 mt-2">
              Free: 500 chars · 3 uses/day ·{" "}
              <Link
                href="/pricing"
                className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
              >
                Upgrade for unlimited
              </Link>
            </p>
          </div>

          {/* Output */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                Humanized Text
              </label>
              {result && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  {copied ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            <div
              className={`flex-1 h-64 lg:h-80 rounded-xl border p-4 text-sm leading-relaxed overflow-y-auto ${
                result
                  ? "bg-white dark:bg-slate-800 border-green-300 dark:border-green-800 text-gray-900 dark:text-slate-100"
                  : loading
                  ? "bg-gray-50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 animate-pulse"
                  : "bg-gray-50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700"
              }`}
            >
              {error ? (
                <div className="flex items-start gap-3 text-red-600 dark:text-red-400">
                  <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-sm">{error}</p>
                    {error.includes("Rate limit") && (
                      <Link
                        href="/pricing"
                        className="text-indigo-600 dark:text-indigo-400 underline text-xs mt-1 block"
                      >
                        Upgrade to Pro for unlimited uses →
                      </Link>
                    )}
                  </div>
                </div>
              ) : loading ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                      Humanizing your text...
                    </p>
                  </div>
                </div>
              ) : result ? (
                <p className="whitespace-pre-wrap">{result.humanizedText}</p>
              ) : (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <div className="text-4xl mb-3">✨</div>
                    <p className="text-sm text-gray-400 dark:text-slate-500">
                      Your humanized text will appear here
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Metrics */}
            {result && (
              <div className="mt-3 space-y-3">
                <HumanLikenessMeter score={result.readabilityScore} />
                <div className="flex gap-4 text-xs text-gray-500 dark:text-slate-500">
                  <span>
                    <strong className="text-gray-700 dark:text-slate-300">{result.originalLength}</strong> →{" "}
                    <strong className="text-gray-700 dark:text-slate-300">{result.humanizedLength}</strong> chars
                  </span>
                  <span>
                    ~<strong className="text-gray-700 dark:text-slate-300">{result.changes}</strong> changes made
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Before/After examples */}
        <div className="mt-12 pt-10 border-t border-gray-200 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 text-center">
            See the Difference
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wide">
                  Before — AI Text
                </span>
                <span className="text-xs bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full">
                  Flagged
                </span>
              </div>
              <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                It is important to note that artificial intelligence has
                significantly transformed the landscape of content creation.
                Furthermore, these technological advancements have enabled
                unprecedented levels of productivity. In conclusion, the
                implications of this paradigm shift cannot be overstated.
              </p>
            </div>
            <div className="rounded-xl border border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-950/20 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wide">
                  After — Humanized
                </span>
                <span className="text-xs bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">
                  Passed
                </span>
              </div>
              <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                AI&apos;s changed how we create content — there&apos;s really no
                denying that. Writers who once spent days on a single article can
                now get a solid draft done in hours. Whether that&apos;s good or
                bad depends who you ask, but the productivity gains are real and
                they&apos;re here to stay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
