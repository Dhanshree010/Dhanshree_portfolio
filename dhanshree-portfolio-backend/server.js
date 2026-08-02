// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  BACKEND: Dhanshree Bhorkar Portfolio
//  Stack  : Node.js + Express + MongoDB (Mongoose)
//  Deploy : Render.com  →  set env vars in Render dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const app = express();

// ── MIDDLEWARE ────────────────────────────────────────────────────────────────
app.use(express.json({ limit: "2mb" }));
app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
}));

// Rate limiter – 10 contact submissions per 15 min per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many requests. Please try again after 15 minutes." },
});

// ── MONGODB CONNECTION ────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ── SCHEMAS ───────────────────────────────────────────────────────────────────
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, required: true, trim: true, maxlength: 200 },
  message: { type: String, required: true, trim: true, maxlength: 2000 },
  ip: { type: String },
  createdAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false },
});

const Message = mongoose.model("Message", messageSchema);

const portfolioContentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: "main" },
  skills: { type: Array, default: undefined },
  projects: { type: Array, default: undefined },
  exp: { type: Array, default: undefined },
  certs: { type: Array, default: undefined },
  achs: { type: Array, default: undefined },
  resume: { type: Array, default: undefined },
  updatedAt: { type: Date, default: Date.now }
});

const PortfolioContent = mongoose.model("PortfolioContent", portfolioContentSchema);

// ── EMAIL HELPER (optional) ───────────────────────────────────────────────────
async function sendNotificationEmail(data) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return;
  const transporter = nodemailer.createTransport({
    service: "gmail",  // or use SMTP_HOST / SMTP_PORT for custom provider
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: "bhorkardhanshree@gmail.com",
    subject: `📬 New message from ${data.name}: ${data.subject}`,
    html: `
      <h2>New Portfolio Contact</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr><td style="padding:8px;font-weight:bold">Name</td><td style="padding:8px">${data.name}</td></tr>
        <tr><td style="padding:8px;font-weight:bold">Email</td><td style="padding:8px"><a href="mailto:${data.email}">${data.email}</a></td></tr>
        <tr><td style="padding:8px;font-weight:bold">Subject</td><td style="padding:8px">${data.subject}</td></tr>
        <tr><td style="padding:8px;font-weight:bold">Message</td><td style="padding:8px;white-space:pre-wrap">${data.message}</td></tr>
        <tr><td style="padding:8px;font-weight:bold">Received</td><td style="padding:8px">${new Date().toLocaleString()}</td></tr>
      </table>
    `,
  });
}

// ── VALIDATION HELPERS ────────────────────────────────────────────────────────
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ── ROUTES ────────────────────────────────────────────────────────────────────

// Health check
app.get("/api/health", (_, res) => res.json({ status: "OK", timestamp: new Date().toISOString() }));

// POST /api/contact – save message to MongoDB + optional email notification
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Server-side validation
    const errors = {};
    if (!name || !name.trim()) errors.name = "Name is required";
    if (!email || !isValidEmail(email)) errors.email = "A valid email is required";
    if (!subject || !subject.trim()) errors.subject = "Subject is required";
    if (!message || message.trim().length < 10) errors.message = "Message must be at least 10 characters";

    if (Object.keys(errors).length) {
      return res.status(422).json({ success: false, errors });
    }

    // Save to MongoDB
    const msg = await Message.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      ip: req.ip,
    });

    // Send email notification (non-blocking)
    sendNotificationEmail(msg).catch(err => console.warn("Email notification failed:", err.message));

    return res.status(201).json({
      success: true,
      message: "Your message has been received! I will get back to you shortly.",
      id: msg._id,
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return res.status(500).json({ success: false, error: "Internal server error. Please try again." });
  }
});

// GET /api/messages – retrieve all messages (protect this in production with JWT!)
app.get("/api/messages", async (req, res) => {
  // TODO: Add JWT authentication middleware before exposing this endpoint
  // Example: if (req.headers.authorization !== `Bearer ${process.env.ADMIN_TOKEN}`) return res.status(401).json({ error: "Unauthorized" });
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: messages.length, messages });
  } catch (err) {
    console.error("Get messages error:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// PATCH /api/messages/:id/read – mark message as read
app.patch("/api/messages/:id/read", async (req, res) => {
  try {
    await Message.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ success: true });
  } catch (err) {
    console.error("Mark read error:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

// ── PORTFOLIO CONTENT SYNC ENDPOINTS ──────────────────────────────────────────
// GET /api/content – retrieve live portfolio data from MongoDB
app.get("/api/content", async (req, res) => {
  try {
    let content = await PortfolioContent.findOne({ key: "main" }).lean();
    if (!content) {
      return res.json({ success: true, content: null });
    }
    return res.json({ success: true, content });
  } catch (err) {
    console.error("GET /api/content error:", err);
    return res.status(500).json({ success: false, error: "Failed to fetch content" });
  }
});

// PUT /api/content – update and save live portfolio data to MongoDB
app.put("/api/content", async (req, res) => {
  try {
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
    return res.json({ success: true, message: "Portfolio content updated and synced successfully!", content });
  } catch (err) {
    console.error("PUT /api/content error:", err);
    return res.status(500).json({ success: false, error: "Failed to save content" });
  }
});

// 404 fallback
app.use((_, res) => res.status(404).json({ error: "Route not found" }));
// Error handler
app.use((err, _req, res, _next) => {
  console.error("Server error handler:", err);
  res.status(500).json({ error: "Something went wrong" });
});

// ── START ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Portfolio backend running on port ${PORT}`);
  console.log(`🌐 CORS allowed origin: ${process.env.FRONTEND_URL || "*"}`);
});
