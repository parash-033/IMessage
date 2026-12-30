const express = require("express");
const { clerkMiddleware } = require("@clerk/express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDb } = require("./lib/_db.js");
const { job } = require("./lib/cron.js");
const fs = require("fs");
const path = require("path");
const authRouter = require("./routes/auth.router.js");
const messageRouter = require("./routes/message.router.js");
// Import Clerk webhook router
const clerkWebhook = require("./webhooks/clerk.webhook.js");
const { server, app } = require("./lib/socket.js");

dotenv.config();

const PORT = process.env.PORT || 5000;

// Webhook route MUST come before express.json()
app.use(
  "/api/webhooks/clerk",
  express.raw({ type: "application/json" }),
  clerkWebhook,
);

const publicDir = path.join(process.cwd(), "public");

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(clerkMiddleware());

// Health route
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.use("/api/auth", authRouter);
app.use("/api/message", messageRouter);

// Chat route
app.get("/chat", (req, res) => {
  res.status(200).send("In chat apps...");
});

// Static files
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

// Start server
server.listen(PORT, async () => {
  await connectDb();

  console.log(`Server is running on http://localhost:${PORT}`);

  if (process.env.NODE_ENV === "production") {
    job.start();
  }
});
