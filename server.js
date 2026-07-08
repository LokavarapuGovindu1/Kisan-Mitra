/**
 * Kisan Mitra Backend
 * -------------------
 * Express server exposing two endpoints:
 *   POST /api/advisory  -> Text-based crop recommendation (Gemini)
 *   POST /api/diagnose  -> Image-based leaf disease diagnosis (Gemini multimodal)
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠️  GEMINI_API_KEY is not set. Add it to your .env file before deploying.");
}
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// ---------------------------------------------------------------------------
// POST /api/advisory
// ---------------------------------------------------------------------------
app.post("/api/advisory", async (req, res) => {
  try {
    const { location, rainfall, soil, season, temperature, humidity } = req.body;

    if (!location || !rainfall || !soil || !season) {
      return res.status(400).json({ error: "Missing required fields." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are an agricultural advisor for Indian farmers. Based on the details below,
recommend the 3 best crops to plant, with brief reasons, ideal sowing time, and one practical tip
for each. Keep the tone simple and farmer-friendly.

Location: ${location}
Average Annual Rainfall: ${rainfall} mm
Soil Type: ${soil}
Cropping Season: ${season}
Current Temperature: ${temperature}°C
Current Humidity: ${humidity}%`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ recommendation: text });
  } catch (err) {
    console.error("Advisory error:", err);
    res.status(500).json({ error: "Failed to generate crop recommendation." });
  }
});

// ---------------------------------------------------------------------------
// POST /api/diagnose  (multipart/form-data, field name: "image")
// ---------------------------------------------------------------------------
app.post("/api/diagnose", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const imagePart = {
      inlineData: {
        data: req.file.buffer.toString("base64"),
        mimeType: req.file.mimetype,
      },
    };

    const prompt = `You are a plant pathologist assisting Indian farmers. Examine this leaf photo and:
1. Identify the likely disease or nutrient deficiency (or state if the plant looks healthy).
2. Explain the visible symptoms you see.
3. Suggest a simple, low-cost treatment or preventive action.
Keep the response short, clear, and farmer-friendly.`;

    const result = await model.generateContent([prompt, imagePart]);
    const text = result.response.text();

    res.json({ diagnosis: text });
  } catch (err) {
    console.error("Diagnosis error:", err);
    res.status(500).json({ error: "Failed to analyze the image." });
  }
});

app.get("/", (req, res) => {
  res.send("Kisan Mitra API is running.");
});

app.listen(PORT, () => {
  console.log(`Kisan Mitra server running on http://localhost:${PORT}`);
});
