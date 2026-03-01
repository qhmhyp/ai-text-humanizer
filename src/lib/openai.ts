import OpenAI from "openai";

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "dummy-key-for-build",
    baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  });
}

const SYSTEM_PROMPT = `You are an expert editor who transforms AI-generated text into natural, human-sounding content. Your goals:
1. Vary sentence length and structure
2. Add natural imperfections (contractions, informal transitions)
3. Use more specific/concrete language instead of generic AI phrases
4. Remove common AI patterns (e.g., 'It's important to note', 'In conclusion', 'Furthermore')
5. Add personal voice and natural flow
6. Maintain the original meaning and information
7. Match the requested tone/mode
Output ONLY the rewritten text, no explanations.`;

const MODE_INSTRUCTIONS: Record<string, string> = {
  standard: "Write in a natural, conversational yet professional tone.",
  academic:
    "Write in an academic style that sounds like a knowledgeable student — thoughtful and clear, but not robotic.",
  creative:
    "Write with personality, flair, and varied rhythms. Make it engaging and vivid.",
  business:
    "Write in a professional business tone that feels warm and human, not corporate-speak.",
};

const STRENGTH_INSTRUCTIONS: Record<string, string> = {
  light: "Make subtle adjustments while preserving most of the original structure.",
  medium: "Make moderate changes to sentence structure, word choice, and flow.",
  heavy:
    "Significantly rework the text — restructure sentences, vary lengths dramatically, and inject strong personal voice.",
};

export async function humanizeText(
  text: string,
  mode: string = "standard",
  strength: string = "medium"
): Promise<string> {
  const modeInstruction = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.standard;
  const strengthInstruction =
    STRENGTH_INSTRUCTIONS[strength] || STRENGTH_INSTRUCTIONS.medium;

  const openai = getOpenAIClient();
  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "claude-sonnet-4-20250514",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `${modeInstruction} ${strengthInstruction}\n\nRewrite this text:\n\n${text}`,
      },
    ],
    temperature: 0.8,
    max_tokens: 2000,
  });

  return response.choices[0]?.message?.content || text;
}
