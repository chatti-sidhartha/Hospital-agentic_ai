// Modular AI wrapper for the Priority Agent.
// Swap the provider by changing only this file — the rest of the app just
// calls classifyWithAI(symptoms) and never talks to the SDK directly.

const Anthropic = require("@anthropic-ai/sdk");
const { PRIORITIES } = require("../utils/constants");

const MODEL = process.env.AI_MODEL || "claude-haiku-4-5-20251001";

let client = null;
if (process.env.AI_API_KEY) {
  client = new Anthropic({ apiKey: process.env.AI_API_KEY });
}

const buildPrompt = (symptoms) => `You are a hospital triage priority classifier for a college prototype system.
This is NOT a medical diagnosis and must never be described as one — you are only
estimating how urgently a patient should be seen, based purely on the symptom text
they typed into a registration form.

Patient-reported symptoms: "${symptoms}"

Classify the urgency into exactly ONE of these four levels: Emergency, High, Medium, Low.

Respond with ONLY valid JSON and nothing else, in this exact shape:
{"priority": "Emergency", "reason": "short one-sentence reason"}`;

const extractJson = (text) => {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("AI response did not contain JSON");
  }
  return JSON.parse(match[0]);
};

const classifyWithAI = async (symptoms) => {
  if (!client) {
    throw new Error("AI_API_KEY is not configured");
  }

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    temperature: 0,
    messages: [{ role: "user", content: buildPrompt(symptoms) }],
  });

  const text = response.content?.[0]?.text || "";
  const parsed = extractJson(text);

  if (!parsed.priority || !PRIORITIES.includes(parsed.priority)) {
    throw new Error("AI returned an invalid priority value");
  }

  return {
    priority: parsed.priority,
    reason: parsed.reason || "Classified by AI priority agent.",
  };
};

module.exports = { classifyWithAI };
