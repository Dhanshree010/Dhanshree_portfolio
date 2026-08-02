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

let isConnected = false;
async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) return;
  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("✅ MongoDB connected via Vercel Serverless Function");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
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
  await connectDB();
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.get("/api/content", async (req, res) => {
  try {
    await connectDB();
    let content = await PortfolioContent.findOne({ key: "main" }).lean();
    return res.json({ success: true, content: content || null });
  } catch (err) {
    console.error("GET /api/content error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.put("/api/content", async (req, res) => {
  try {
    await connectDB();
    const { skills, projects, exp, certs, achs, resume } = req.body;
    const updateData = { updatedAt: new Date() };
    if (skills) updateData.skills = skills;
    if (projects) updateData.projects = projects;
    if (exp) updateData.exp = exp;
    if (certs) updateData.certs = certs;
    if (achs) updateData.achs = achs;
    if (resume) updateData.resume = resume;

    const content = await PortfolioContent.findOneAndUpdate(
      { key: "main" },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({ success: true, message: "Portfolio content synced successfully!", content });
  } catch (err) {
    console.error("PUT /api/content error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    await connectDB();
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(422).json({ success: false, error: "Missing required fields" });
    }
    const msg = await Message.create({ name, email, subject, message });
    return res.status(201).json({ success: true, message: "Your message has been received!", id: msg._id });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
});

module.exports = app;
