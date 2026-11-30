// AI endpoint used by index.html.
// Request:  POST /.netlify/functions/ask  { "prompt": "..." }
// Response: { "text": "..." } on success, { "error": "..." } on failure.
// Uses Netlify AI Gateway: credentials are injected at runtime, so no
// ANTHROPIC_API_KEY needs to be configured.
import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-haiku-5-5";
const MAX_TOKENS = 4096;
// Largest prompt index.html sends is the past-paper analyzer (12,000 chars of
// pasted text plus instructions); anything far bigger is not from the site.
const MAX_PROMPT_CHARS = 20000;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export default async (req) => {
  if (req.method !== "POST") {
    return json({ error: "Sirf POST request allowed hai." }, 405);
  }

  let prompt;
  try {
    ({ prompt } = await req.json());
  } catch {
    return json({ error: "Request ghalat hai (invalid JSON)." }, 400);
  }

  if (typeof prompt !== "string" || !prompt.trim()) {
    return json({ error: "Sawal khaali hai." }, 400);
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return json({ error: "Sawal bohat lamba hai, chhota karke dobara bhejein." }, 413);
  }

  try {
    const anthropic = new Anthropic();
    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    if (!text) {
      return json({ error: "AI ne koi jawab nahi diya, dobara try karein." }, 502);
    }
    return json({ text });
  } catch (err) {
    console.error("ask: AI request failed", err?.status, err?.message);
    if (err?.status === 429) {
      return json({ error: "AI par abhi rush hai, thori der baad try karein." }, 429);
    }
    return json({ error: "AI abhi available nahi hai, thori der baad try karein." }, 502);
  }
};
