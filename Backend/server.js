import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import monumentRoutes from "./routes/monuments.js";
import cors from "cors";

dotenv.config();
const app = express();

// ✅ DEV-only CORS
app.use(cors({
  origin: (origin, callback) => {
    // allow localhost requests or Postman/curl (no origin)
    if (!origin || origin.includes("localhost")) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
  credentials: true
}));

// JSON parser
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Monuments routes
app.use("/api/monuments", monumentRoutes);

// Root
app.get("/", (req, res) => res.send("Backend running..."));

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
