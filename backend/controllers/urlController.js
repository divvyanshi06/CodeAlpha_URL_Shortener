const Url = require("../models/urlModel");
const crypto = require("crypto");

// Create short URL
exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({ message: "Original URL required" });
    }

    const shortCode = crypto.randomBytes(3).toString("hex");

    const url = await Url.create({ originalUrl, shortCode });

    res.status(201).json({
      shortUrl: `${req.protocol}://${req.get("host")}/${shortCode}`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Redirect
exports.redirectUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const url = await Url.findOne({ shortCode: code });

    if (!url) {
      return res.status(404).json({ message: "URL not found" });
    }

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
