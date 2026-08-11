// Priority Agent
// Responsibility: read the patient's symptoms and assign a queue priority.
// Tries the LLM first (via aiService); falls back to a deterministic
// rule-based classifier if the AI API is unavailable or misbehaves.
//
// IMPORTANT: this is a prototype triage/urgency classifier, not a medical
// diagnosis system.

const aiService = require("../services/aiService");

const EMERGENCY_KEYWORDS = [
  "chest pain",
  "difficulty breathing",
  "can't breathe",
  "cannot breathe",
  "not breathing",
  "unconscious",
  "unresponsive",
  "severe bleeding",
  "heavy bleeding",
  "heart attack",
  "stroke",
  "accident",
  "severe injury",
  "seizure",
  "choking",
];

const HIGH_KEYWORDS = [
  "high fever",
  "severe pain",
  "vomiting blood",
  "fracture",
  "broken bone",
  "severe headache",
  "burn",
  "allergic reaction",
  "weakness",
  "dehydration",
];

const MEDIUM_KEYWORDS = [
  "fever",
  "headache",
  "pain",
  "infection",
  "vomiting",
  "dizziness",
  "cough",
  "cold",
  "rash",
  "injury",
];

const containsAny = (text, keywords) => keywords.some((keyword) => text.includes(keyword));

const classifyRuleBased = (symptoms) => {
  const text = String(symptoms).toLowerCase();

  if (containsAny(text, EMERGENCY_KEYWORDS)) {
    return {
      priority: "Emergency",
      reason: "Symptoms match keywords associated with potentially life-threatening conditions.",
    };
  }

  if (containsAny(text, HIGH_KEYWORDS)) {
    return {
      priority: "High",
      reason: "Symptoms suggest a condition that should be seen soon.",
    };
  }

  if (containsAny(text, MEDIUM_KEYWORDS)) {
    return {
      priority: "Medium",
      reason: "Symptoms indicate a non-urgent but noteworthy condition.",
    };
  }

  return {
    priority: "Low",
    reason: "Symptoms appear routine or non-urgent.",
  };
};

const classify = async (symptoms) => {
  try {
    return await aiService.classifyWithAI(symptoms);
  } catch (error) {
    console.warn(
      "Priority Agent: AI classification unavailable, using rule-based fallback —",
      error.message
    );
    return classifyRuleBased(symptoms);
  }
};

module.exports = { classify, classifyRuleBased };
