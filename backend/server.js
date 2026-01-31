const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// URL Shortener routes
const urlRoutes = require("./routes/urlRoutes");
app.use("/api/url", urlRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ message: "URL Shortener API running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
