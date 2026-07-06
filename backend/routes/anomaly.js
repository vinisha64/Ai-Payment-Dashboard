const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");
const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// POST /api/anomaly/check
// body: { newTransaction: {...}, recentTransactions: [...] }
// Returns: { isAnomaly, riskScore (0-100), reason, category }
router.post("/check", verifyToken, async (req, res) => {
  try {
    const { newTransaction, recentTransactions = [] } = req.body;

    if (!newTransaction) {
      return res.status(400).json({ error: "newTransaction is required" });
    }

    const historySummary = recentTransactions
      .slice(0, 25)
      .map(
        (t) =>
          `- ${t.type} of ₹${t.amount} in "${t.category}" at ${t.timestamp} (merchant: ${t.merchant || "N/A"})`
      )
      .join("\n");

    const prompt = `You are a fraud/anomaly detection engine for a personal UPI payments app.
Analyze the NEW transaction against the user's RECENT transaction history and decide if it looks anomalous
(unusual amount, unusual time, unusual merchant/category, duplicate/rapid-fire pattern, or a spike vs typical spend).

RECENT HISTORY (most recent first):
${historySummary || "No prior history available."}

NEW TRANSACTION:
- type: ${newTransaction.type}
- amount: ₹${newTransaction.amount}
- category: ${newTransaction.category}
- merchant: ${newTransaction.merchant || "N/A"}
- timestamp: ${newTransaction.timestamp}

Respond with ONLY a raw JSON object (no markdown, no code fences, no preamble) in exactly this shape:
{"isAnomaly": boolean, "riskScore": number (0-100), "reason": string (max 25 words), "category": "amount"|"frequency"|"time"|"merchant"|"none"}`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 300,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    let raw = textBlock ? textBlock.text.trim() : "{}";
    raw = raw.replace(/```json|```/g, "").trim();

    let result;
    try {
      result = JSON.parse(raw);
    } catch (parseErr) {
      console.error("Failed to parse Claude response:", raw);
      result = {
        isAnomaly: false,
        riskScore: 0,
        reason: "Could not analyze transaction",
        category: "none",
      };
    }

    res.json(result);
  } catch (err) {
    console.error("anomaly check error:", err);
    res.status(500).json({ error: "Anomaly detection failed" });
  }
});

module.exports = router;
