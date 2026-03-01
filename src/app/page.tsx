import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TextHumanizer from "@/components/home/TextHumanizer";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import AdSlot from "@/components/shared/AdSlot";

export const metadata: Metadata = {
  title:
    "AI Text Humanizer - Make AI Content Sound Natural & Human | Free Tool",
  description:
    "Transform AI-generated text into natural, human-sounding content. Bypass AI detectors like Turnitin, GPTZero, and Originality.ai. Free online tool - no signup required.",
  alternates: {
    canonical: "/",
  },
};

// JSON-LD structured data
const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AI Text Humanizer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aihumanizer.tools",
  description:
    "Transform AI-generated text into natural, human-sounding content. Bypass AI detectors instantly.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "2847",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an AI text humanizer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An AI text humanizer rewrites AI-generated content to sound natural and human-written, making it undetectable by AI detection tools like Turnitin and GPTZero.",
      },
    },
    {
      "@type": "Question",
      name: "Is it free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! The free plan allows up to 500 characters per use and 3 uses per day with no signup required.",
      },
    },
    {
      "@type": "Question",
      name: "Can this bypass Turnitin and GPTZero?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Our humanizer is designed to defeat popular AI detectors including Turnitin, GPTZero, Originality.ai, Winston AI, and more.",
      },
    },
  ],
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AI Text Humanizer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aihumanizer.tools",
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://aihumanizer.tools"}/og-image.png`,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      <Hero />

      <div className="flex justify-center py-4 bg-white dark:bg-slate-900">
        <AdSlot size="leaderboard" />
      </div>

      <TextHumanizer />
      <HowItWorks />
      <Features />

      <div className="flex justify-center py-6 bg-gray-50 dark:bg-slate-950">
        <AdSlot size="leaderboard" />
      </div>

      <Testimonials />
      <FAQ />
    </>
  );
}
