# AI Text Humanizer - Project Specification

## Overview
A Next.js web application that transforms AI-generated text into natural, human-sounding content. Target market: US users (students, content creators, marketers). Monetization via Google Ads + Freemium subscription.

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **AI API:** OpenAI GPT-4o-mini (cost-effective for text rewriting)
- **Database:** None for MVP (add later for user accounts)
- **Deployment:** Vercel
- **Analytics:** Google Analytics 4
- **Ads:** Google AdSense placeholder slots

## Pages & Routes

### 1. Homepage `/`
- Hero section with value proposition
- Text input area (left) + humanized output (right), side-by-side layout
- Character count display (free: 500 chars/use, show upgrade CTA for more)
- "Humanize" button with loading state
- Before/After comparison examples (hardcoded)
- Feature highlights section
- FAQ section (SEO-rich)
- Testimonials section (placeholder)

### 2. About `/about`
- What is AI text humanization
- How it works (3-step process)
- Why choose us

### 3. Blog `/blog`
- Static MDX blog for SEO content
- Articles:
  - "How to Make AI Text Undetectable in 2026"
  - "ChatGPT vs Human Writing: Can You Tell the Difference?"
  - "Top 10 AI Detection Tools and How to Bypass Them"
  - "Why Your AI Content Gets Flagged (And How to Fix It)"
  - "AI Text Humanizer: The Complete Guide for Students"

### 4. Pricing `/pricing`
- Free tier: 500 characters, 3 uses/day
- Pro: $9.99/mo - unlimited characters, unlimited uses, priority processing
- Enterprise: $29.99/mo - API access, bulk processing, team accounts
- (Payment integration NOT needed for MVP - just display pricing)

### 5. API Documentation `/docs` (placeholder)
- For future API access tier

## SEO Optimization (CRITICAL)

### Meta Tags & Head
- Title: "AI Text Humanizer - Make AI Content Sound Natural & Human | Free Tool"
- Description: "Transform AI-generated text into natural, human-sounding content. Bypass AI detectors like Turnitin, GPTZero, and Originality.ai. Free online tool - no signup required."
- Keywords: ai text humanizer, humanize ai text, make ai text undetectable, bypass ai detection, ai to human text converter, chatgpt text humanizer, undetectable ai text, ai content humanizer

### Structured Data (JSON-LD)
- WebApplication schema
- FAQPage schema on homepage
- Article schema on blog posts
- Organization schema
- BreadcrumbList schema

### Technical SEO
- Sitemap.xml (auto-generated)
- robots.txt
- Canonical URLs
- Open Graph tags
- Twitter Card tags
- Mobile-first responsive design
- Core Web Vitals optimized (LCP < 2.5s, CLS < 0.1)
- Semantic HTML (h1, h2, h3 hierarchy)
- Internal linking between pages
- Alt text on all images

### Target Keywords by Page
- Homepage: "ai text humanizer", "humanize ai text", "make ai text undetectable"
- Pricing: "ai text humanizer pricing", "best ai humanizer tool"
- Blog: long-tail keywords per article
- About: "how does ai text humanizer work", "ai to human text converter"

## UI/UX Design

### Color Scheme
- Primary: #6366F1 (Indigo)
- Secondary: #8B5CF6 (Purple)
- Accent: #06B6D4 (Cyan)
- Background: #FAFAFA (Light gray)
- Dark mode support

### Layout
- Clean, modern, professional
- Sticky header with logo + nav
- Footer with sitemap links, legal pages, social links
- Mobile responsive (hamburger menu)
- Smooth animations (Framer Motion or CSS transitions)

### Components
- Navbar (logo, Home, Pricing, Blog, About, CTA button)
- Footer (sitemap, legal, social)
- TextEditor (input area with character count)
- ResultDisplay (output area with copy button)
- PricingCard (3 tiers)
- FeatureCard (icon + title + description)
- FAQAccordion
- TestimonialCard
- BlogCard (thumbnail + title + excerpt)
- AdSlot (Google AdSense placeholder)
- ProgressBar (humanization progress)

## API Route

### POST `/api/humanize`
```typescript
// Request
{
  text: string;        // max 500 chars (free) or 5000 chars (pro)
  mode?: "standard" | "academic" | "creative" | "business";
  strength?: "light" | "medium" | "heavy";
}

// Response
{
  humanizedText: string;
  originalLength: number;
  humanizedLength: number;
  changes: number;       // approximate number of changes made
  readabilityScore: number; // 0-100
}
```

### Rate Limiting
- Free: 3 requests/day (by IP, stored in memory for MVP)
- Display remaining uses count

### OpenAI Prompt
System prompt for humanization:
"You are an expert editor who transforms AI-generated text into natural, human-sounding content. Your goals:
1. Vary sentence length and structure
2. Add natural imperfections (contractions, informal transitions)
3. Use more specific/concrete language instead of generic AI phrases
4. Remove common AI patterns (e.g., 'It's important to note', 'In conclusion', 'Furthermore')
5. Add personal voice and natural flow
6. Maintain the original meaning and information
7. Match the requested tone/mode
Output ONLY the rewritten text, no explanations."

## Ad Placement (Google AdSense)
- Leaderboard ad below navbar (728x90)
- Rectangle ad in sidebar on desktop (300x250)
- In-article ads in blog posts
- Footer banner ad (728x90)
- Native ad between FAQ items
- Use placeholder divs with "Ad" text for MVP

## Performance
- Server-side rendering for SEO pages
- Client-side for the tool interaction
- Image optimization with next/image
- Font optimization (Inter from Google Fonts)
- Lazy loading for below-fold content

## Environment Variables
```
OPENAI_API_KEY=sk-xxx
NEXT_PUBLIC_GA_ID=G-xxx        # Google Analytics
NEXT_PUBLIC_SITE_URL=https://aihumanizer.tools
```

## File Structure
```
ai-text-humanizer/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── about/page.tsx
│   │   ├── pricing/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx        # Blog list
│   │   │   └── [slug]/page.tsx # Blog post
│   │   ├── docs/page.tsx       # API docs placeholder
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   └── api/
│   │       └── humanize/route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── TextHumanizer.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── FAQ.tsx
│   │   ├── blog/
│   │   │   └── BlogCard.tsx
│   │   ├── pricing/
│   │   │   └── PricingCard.tsx
│   │   └── shared/
│   │       ├── AdSlot.tsx
│   │       └── SEOHead.tsx
│   ├── lib/
│   │   ├── openai.ts           # OpenAI API client
│   │   ├── rateLimit.ts        # IP-based rate limiting
│   │   └── seo.ts              # SEO helpers
│   ├── content/
│   │   └── blog/               # MDX blog posts
│   │       ├── how-to-make-ai-text-undetectable.mdx
│   │       ├── chatgpt-vs-human-writing.mdx
│   │       ├── top-ai-detection-tools.mdx
│   │       ├── why-ai-content-gets-flagged.mdx
│   │       └── ai-text-humanizer-guide-students.mdx
│   └── styles/
│       └── globals.css
├── public/
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── og-image.png
│   └── favicon.ico
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── SPEC.md
```

## MVP Priorities (in order)
1. Homepage with working text humanizer tool
2. SEO optimization (meta tags, structured data, sitemap)
3. Blog with 5 SEO articles
4. Pricing page
5. About page
6. Ad placement slots
7. Mobile responsive
8. Dark mode

## Notes
- Do NOT implement payment/Stripe for MVP
- Do NOT implement user authentication for MVP
- Focus on SEO and conversion
- The tool should work immediately without signup (reduce friction)
- Make the "Humanize" button prominent and satisfying to click
- Show a "humanization score" or "human-likeness meter" for engagement
- Include social proof elements (user count, reviews)
