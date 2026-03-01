import { NextRequest, NextResponse } from "next/server";
import { humanizeText } from "@/lib/openai";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  try {
    // Get client IP
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

    // Check rate limit
    const { allowed, remaining, resetAt } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Rate limit exceeded. You have used all 3 free requests today.",
          remaining: 0,
          resetAt,
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(resetAt),
          },
        }
      );
    }

    // Parse body
    const body = await req.json();
    const { text, mode = "standard", strength = "medium" } = body;

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid text parameter." },
        { status: 400 }
      );
    }

    // Enforce free tier character limit
    const FREE_CHAR_LIMIT = 500;
    if (text.length > FREE_CHAR_LIMIT) {
      return NextResponse.json(
        {
          error: `Free tier is limited to ${FREE_CHAR_LIMIT} characters. Upgrade to Pro for unlimited text.`,
        },
        { status: 400 }
      );
    }

    if (text.trim().length < 10) {
      return NextResponse.json(
        { error: "Text is too short to humanize." },
        { status: 400 }
      );
    }

    // Validate mode and strength
    const validModes = ["standard", "academic", "creative", "business"];
    const validStrengths = ["light", "medium", "heavy"];
    const safeMode = validModes.includes(mode) ? mode : "standard";
    const safeStrength = validStrengths.includes(strength) ? strength : "medium";

    // Humanize
    const humanizedText = await humanizeText(text, safeMode, safeStrength);

    // Calculate simple metrics
    const originalWords = text.trim().split(/\s+/).length;
    const humanizedWords = humanizedText.trim().split(/\s+/).length;
    const changes = Math.abs(humanizedWords - originalWords) + Math.floor(humanizedWords * 0.3);

    // Simple readability score (Flesch-Kincaid approximation)
    const sentences = humanizedText.split(/[.!?]+/).filter(Boolean).length;
    const avgWordsPerSentence = humanizedWords / Math.max(sentences, 1);
    const readabilityScore = Math.min(
      100,
      Math.max(0, Math.round(100 - avgWordsPerSentence * 1.5))
    );

    return NextResponse.json(
      {
        humanizedText,
        originalLength: text.length,
        humanizedLength: humanizedText.length,
        changes,
        readabilityScore,
        remaining,
      },
      {
        headers: {
          "X-RateLimit-Remaining": String(remaining),
          "X-RateLimit-Reset": String(resetAt),
        },
      }
    );
  } catch (error) {
    console.error("Humanize API error:", error);
    return NextResponse.json(
      { error: "An error occurred while humanizing your text. Please try again." },
      { status: 500 }
    );
  }
}
