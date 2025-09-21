// backend/server.js
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";   
import monumentRoutes from "./routes/monuments.js";

dotenv.config();
const app = express();

// ===== CORS Middleware =====
app.use(cors({
  origin: "http://localhost:3000", // frontend origin
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

// ===== JSON Parsing Middleware =====
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// ===== AI Route =====
app.post("/ask", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "llama3", prompt })
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("AI fetch error:", err);
    res.status(500).json({ error: "AI generation failed" });
  }
});

// ===== Monuments API =====
app.use("/api/monuments", monumentRoutes);

// ===== Start Server =====
const PORT = process.env.PORT || 5001; 
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
