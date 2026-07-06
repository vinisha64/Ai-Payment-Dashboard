const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/payment/create-order
// body: { amount: number (in rupees), currency: "INR" }
router.post("/create-order", verifyToken, async (req, res) => {
  try {
    const { amount, currency = "INR" } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "A valid amount is required" });
    }

    const options = {
      amount: Math.round(amount * 100), // Razorpay expects paise
      currency,
      receipt: `receipt_${Date.now()}`,
      notes: { uid: req.user.uid },
    };

    const order = await razorpay.orders.create(options);
    res.json({ order, key: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error("create-order error:", err);
    res.status(500).json({ error: "Failed to create Razorpay order" });
  }
});

// POST /api/payment/verify
// body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
router.post("/verify", verifyToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing payment verification fields" });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    if (!isValid) {
      return res.status(400).json({ verified: false, error: "Signature mismatch — possible tampering" });
    }

    res.json({ verified: true });
  } catch (err) {
    console.error("verify error:", err);
    res.status(500).json({ error: "Verification failed" });
  }
});

module.exports = router;
