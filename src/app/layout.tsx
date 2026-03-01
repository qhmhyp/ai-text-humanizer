import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://aihumanizer.tools"
  ),
  title: {
    default:
      "AI Text Humanizer - Make AI Content Sound Natural & Human | Free Tool",
    template: "%s | AI Text Humanizer",
  },
  description:
    "Transform AI-generated text into natural, human-sounding content. Bypass AI detectors like Turnitin, GPTZero, and Originality.ai. Free online tool - no signup required.",
  keywords: [
    "ai text humanizer",
    "humanize ai text",
    "make ai text undetectable",
    "bypass ai detection",
    "ai to human text converter",
    "chatgpt text humanizer",
    "undetectable ai text",
    "ai content humanizer",
  ],
  authors: [{ name: "AI Text Humanizer" }],
  creator: "AI Text Humanizer",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://aihumanizer.tools",
    siteName: "AI Text Humanizer",
    title:
      "AI Text Humanizer - Make AI Content Sound Natural & Human | Free Tool",
    description:
      "Transform AI-generated text into natural, human-sounding content. Bypass AI detectors like Turnitin, GPTZero, and Originality.ai. Free online tool - no signup required.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Text Humanizer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AI Text Humanizer - Make AI Content Sound Natural & Human | Free Tool",
    description:
      "Transform AI-generated text into natural, human-sounding content. Free online tool.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
