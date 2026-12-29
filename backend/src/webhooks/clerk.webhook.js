
const express = require("express");
const User = require("../models/User.model.js");
const { verifyWebhook } = require("@clerk/backend/webhooks");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("Clerk webhook received!");

console.log(
  "Webhook secret:",
  !!process.env.CLERK_WEBHOOK_SIGNING_SECRET
);
    const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;

    if (!signingSecret) {
      return res.status(503).json({
        message: "Webhook secret is not provided",
      });
    }

    // Convert raw body into string
    const payload = Buffer.isBuffer(req.body)
      ? req.body.toString("utf8")
      : String(req.body);

    // Create Web Request
    const request = new Request("http://internal/webhooks/clerk", {
      method: "POST",
      headers: new Headers(req.headers),
      body: payload,
    });

    // Verify webhook signature
    const evt = await verifyWebhook(request, {
      signingSecret,
    });

    // Handle user created and updated events
    if (
      evt.type === "user.created" ||
      evt.type === "user.updated"
    ) {
      const u = evt.data;

      const email =
        u.email_addresses?.find(
          (e) => e.id === u.primary_email_address_id
        )?.email_address ??
        u.email_addresses?.[0]?.email_address;

      const fullName =
        [u.first_name, u.last_name].filter(Boolean).join(" ") ||
        u.username ||
        email?.split("@")[0];

      await User.findOneAndUpdate(
        { clerkId: u.id },
        {
          clerkId: u.id,
          email,
          fullName,
          profilePic: u.image_url,
        },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      );
    }

    // Handle user deleted event
    if (evt.type === "user.deleted") {
      if (evt.data.id) {
        await User.findOneAndDelete({
          clerkId: evt.data.id,
        });
      }
    }

    return res.status(200).json({
      received: true,
    });

  } catch (error) {
    console.error("Error in Clerk webhook:", error);

    return res.status(400).json({
      message: "Webhook verification failed",
    });
  }
});

module.exports = router;
