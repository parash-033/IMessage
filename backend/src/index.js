
const express = require("express");
const { clerkMiddleware } = require("@clerk/express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDb } = require("./lib/_db.js");
const { job } = require("./lib/cron.js");
const fs = require("fs");
const path = require("path");

const clerkWebhook = require("./webhooks/clerk.webhook.js");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Clerk webhook
app.use(
  "/api/webhooks/clerk",
  express.raw({ type: "application/json" }),
  clerkWebhook
);

const publicDir = path.join(process.cwd(), "public");

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(clerkMiddleware());

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "iMessage API is running!",
  });
});

// Health route
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

// Chat route
app.get("/chat", (req, res) => {
  res.status(200).send("In chat apps...");
});

// Static files
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    res.sendFile(
      path.join(publicDir, "index.html"),
      (err) => next(err)
    );
  });
}

// Start server
async function startServer() {
  try {
    await connectDb();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);

      if (process.env.NODE_ENV === "production") {
        job.start();
      }
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();
