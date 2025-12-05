const express = require("express");
const crypto = require("crypto");
const app = express();

// Use raw body for signature verification
app.use(express.raw({ type: "application/json" }));

app.post("/", (req, res) => {
  // const EXPECTED_SECRET =
  //   process.env.WEBHOOK_SECRET ||
  //   "whsec_48075633b778817dbccf340c84b9f64f5c9dbb940a851d707dcef039d9690db6";

  // // Get headers
  // const signature = req.headers["x-webhook-signature"];

  // // Convert raw body to string
  // const rawBody = req.body.toString("utf8");
 
  // console.log("\n=== Webhook Received ===");
  // console.log("Signature Header:", signature);

  // // Method 1: Verify HMAC signature (recommended)
  // if (signature) {
  //   const expectedSignature = crypto
  //     .createHmac("sha256", EXPECTED_SECRET)
  //     .update(rawBody)
  //     .digest("hex");

  //   if (signature !== expectedSignature) {
  //     console.log("❌ Invalid HMAC signature");
  //     console.log("Expected:", expectedSignature);
  //     console.log("Received:", signature);
  //     return res.status(401).json({ error: "Invalid signature" });
  //   }

  //   console.log("✅ HMAC signature verified");
  // }

  // // No authentication provided
  // else {
  //   console.log("❌ No authentication headers provided");
  //   return res.status(401).json({ error: "Missing authentication" });
  // }

  // Parse and display the payload
  const payload = JSON.parse(req.body);
  console.log(payload);

  return res.status(200).json({
    received: true,
    conversationId: payload.conversationId,
  });
});

const PORT = process.env.PORT || 7860;
app.listen(PORT, () => {
  console.log(`\n🚀 Webhook tester listening on http://localhost:${PORT}`);
  console.log(`📝 Set WEBHOOK_SECRET env var to use a custom secret\n`);
});
