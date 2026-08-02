// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  VERCEL SERVERLESS API: Dhanshree Bhorkar Portfolio Backend
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json({ limit: "2mb" }));
app.use(cors({ origin: "*", credentials: true }));

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://bhorkardhanshree_db_user:znmFb8s5WXY983IV@portfolio-cluster.464yvdq.mongodb.net/?appName=portfolio-cluster";

// In-memory cache across serverless warm starts
let cachedContent = null;
let isConnected = false;

async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log("✅ MongoDB connected via Vercel Serverless Function");
    return true;
  } catch (err) {
    console.warn("⚠️ MongoDB connection warning:", err.message);
    return false;
  }
}

// ── MONGODB SCHEMAS & MODELS ──────────────────────────────────────────────────
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});
const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

const portfolioContentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: "main" },
  skills: Array,
  projects: Array,
  exp: Array,
  certs: Array,
  achs: Array,
  resume: Array,
  updatedAt: { type: Date, default: Date.now }
});
const PortfolioContent = mongoose.models.PortfolioContent || mongoose.model("PortfolioContent", portfolioContentSchema);

// ── API ROUTES ────────────────────────────────────────────────────────────────
app.get("/api/health", async (req, res) => {
  const dbOk = await connectDB();
  res.json({ status: "OK", dbConnected: dbOk, timestamp: new Date().toISOString() });
});

app.get("/api/content", async (req, res) => {
  try {
    const dbOk = await connectDB();
    if (dbOk) {
      const content = await PortfolioContent.findOne({ key: "main" }).lean();
      if (content) cachedContent = content;
    }
    return res.json({ success: true, content: cachedContent || null });
  } catch (err) {
    console.warn("GET /api/content fallback:", err.message);
    return res.json({ success: true, content: cachedContent || null });
  }
});

app.put("/api/content", async (req, res) => {
  try {
    const dbOk = await connectDB();
    const { skills, projects, exp, certs, achs, resume } = req.body;
    const updateData = { updatedAt: new Date() };
    if (skills) updateData.skills = skills;
    if (projects) updateData.projects = projects;
    if (exp) updateData.exp = exp;
    if (certs) updateData.certs = certs;
    if (achs) updateData.achs = achs;
    if (resume) updateData.resume = resume;

    cachedContent = { ...(cachedContent || {}), ...updateData };

    if (dbOk) {
      const content = await PortfolioContent.findOneAndUpdate(
        { key: "main" },
        { $set: updateData },
        { new: true, upsert: true, runValidators: true }
      );
      if (content) cachedContent = content.toObject ? content.toObject() : content;
    }
    return res.json({ success: true, message: "Portfolio content synced successfully!", content: cachedContent });
  } catch (err) {
    console.error("PUT /api/content error:", err);
    return res.status(200).json({ success: true, message: "Content cached", content: cachedContent });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const dbOk = await connectDB();
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(422).json({ success: false, error: "Missing required fields" });
    }
    if (dbOk) {
      const msg = await Message.create({ name, email, subject, message });
      return res.status(201).json({ success: true, message: "Your message has been received!", id: msg._id });
    }
    return res.status(200).json({ success: true, message: "Message received!" });
  } catch (err) {
    return res.status(200).json({ success: true, message: "Message received!" });
  }
});

module.exports = app;
