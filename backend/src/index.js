const express = require("express");
const { clerkMiddleware } = require("@clerk/express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDb } = require("./lib/_db.js");
const { job } = require("./lib/cron.js");

const fs = require("fs");
const path = require("path");
const { type } = require("os");

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(
  "/api/webhooks/clerk",
  express.raw({ type: "application/json" }),
  clerkWebhook(),
);

const publicDir = path.join(process.cwd(), "public");

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(clerkMiddleware());

app.get("/health", (req, res) => {
  console.log(req);
  // res.send("hello! how are you...")
  res.status(200).json({ ok: "true" });
});

app.get("/chat", (req, res) => {
  console.log(req);
  // res.send("hello! how are you...")
  res.status(200).send("In chat apps...");
});

if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res, next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
  });
}

app.listen(PORT, () => {
  connectDb();
  console.log(`server is running on http://localhost:${PORT}`);

  if (process.env.NODE_ENV === "production") job.start();
});
