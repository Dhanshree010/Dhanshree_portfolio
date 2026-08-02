const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://bhorkardhanshree_db_user:znmFb8s5WXY983IV@portfolio-cluster.464yvdq.mongodb.net/?appName=portfolio-cluster";

let isConnected = false;
async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    isConnected = true;
    return true;
  } catch (err) {
    console.warn("MongoDB connection warning:", err.message);
    return false;
  }
}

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

let cachedContent = null;

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const dbOk = await connectDB();

    if (req.method === "GET") {
      if (dbOk) {
        const content = await PortfolioContent.findOne({ key: "main" }).lean();
        if (content) cachedContent = content;
      }
      return res.status(200).json({ success: true, content: cachedContent || null });
    }

    if (req.method === "PUT") {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const { skills, projects, exp, certs, achs, resume } = body;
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
      return res.status(200).json({ success: true, message: "Content updated successfully!", content: cachedContent });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API error:", err);
    return res.status(200).json({ success: true, content: cachedContent || null });
  }
};
