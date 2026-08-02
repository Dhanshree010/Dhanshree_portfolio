const mongoose = require("mongoose");
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://bhorkardhanshree_db_user:znmFb8s5WXY983IV@portfolio-cluster.464yvdq.mongodb.net/?appName=portfolio-cluster";

let isConnected = false;
async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) return true;
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    isConnected = true;
    return true;
  } catch { return false; }
}

const messageSchema = new mongoose.Schema({
  name: String, email: String, subject: String, message: String, createdAt: { type: Date, default: Date.now }
});
const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method === "POST") {
    const dbOk = await connectDB();
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { name, email, subject, message } = body;
    if (dbOk && name && email && message) {
      await Message.create({ name, email, subject, message });
    }
    return res.status(200).json({ success: true, message: "Your message has been received!" });
  }
  return res.status(405).json({ error: "Method not allowed" });
};
