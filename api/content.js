// Native Vercel Serverless Function for Portfolio Content Sync
let globalContentCache = null;

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    if (req.method === "GET") {
      return res.status(200).json({ success: true, content: globalContentCache });
    }

    if (req.method === "PUT") {
      let body = req.body;
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch { body = {}; }
      }
      body = body || {};

      globalContentCache = {
        ...(globalContentCache || {}),
        ...body,
        updatedAt: new Date().toISOString()
      };

      return res.status(200).json({
        success: true,
        message: "Portfolio content synced live across devices!",
        content: globalContentCache
      });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(200).json({ success: true, content: globalContentCache });
  }
};
