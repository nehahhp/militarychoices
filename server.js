import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";

app.use(express.json({ limit: "1mb" }));
app.use(express.static(__dirname));

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const MENTOR_INSTRUCTIONS = `You are a friendly mentor helping someone think through a military life choices cashflow scenario.

Write a short, natural response in plain language (a few short paragraphs). Mention what stands out in their scenario, anything worth watching, and one question they could discuss with a trusted mentor. Keep it practical and encouraging. Do not recommend specific financial products.

Respond with ONLY valid JSON (no markdown fences):
{ "advice": "your full response as one string; use line breaks between paragraphs" }`;

function parseMentorJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error("Could not parse mentor response.");
    }
    return JSON.parse(match[0]);
  }
}

function normalizeMentorResponse(parsed) {
  if (typeof parsed.advice === "string" && parsed.advice.trim()) {
    return { advice: parsed.advice.trim() };
  }

  const parts = [];
  if (Array.isArray(parsed.observations)) parts.push(...parsed.observations);
  if (Array.isArray(parsed.risks)) parts.push(...parsed.risks);
  if (
    typeof parsed.mentorQuestion === "string" &&
    parsed.mentorQuestion.trim()
  ) {
    parts.push(parsed.mentorQuestion.trim());
  }

  return {
    advice:
      parts.join("\n\n") ||
      "Review your scenario with a mentor and adjust choices as needed.",
  };
}

app.post("/api/mentor", async (req, res) => {
  if (!openai) {
    return res.status(500).json({
      error:
        "Server is not configured with an OpenAI API key. Set OPENAI_API_KEY and restart.",
    });
  }

  try {
    const scenario = req.body || {};
    const userInput = `Review this military life choices scenario and provide mentor feedback.

Scenario data (JSON):
${JSON.stringify(scenario, null, 2)}`;

    const response = await openai.responses.create({
      model: MODEL,
      instructions: MENTOR_INSTRUCTIONS,
      input: userInput,
      temperature: 0.7,
      max_output_tokens: 1200,
    });

    const text = response.output_text?.trim();
    if (!text) {
      return res.status(502).json({
        error: "AI mentor returned an empty response. Please try again.",
      });
    }

    const parsed = parseMentorJson(text);
    res.json(normalizeMentorResponse(parsed));
  } catch (error) {
    console.error("Mentor API error:", error);
    const message =
      error?.error?.message ||
      error?.message ||
      "Unable to generate mentor feedback right now. Please try again.";
    res.status(500).json({ error: message });
  }
});

app.get("/favicon.ico", (req, res) => {
  res.type("image/svg+xml");
  res.sendFile(path.join(__dirname, "favicon.svg"));
});

app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Not found." });
  }
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Military Life Choices running at http://localhost:${PORT}`);
});
