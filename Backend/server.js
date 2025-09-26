import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import monumentRoutes from "./routes/monuments.js";
import blogRoutes from "./routes/blogs.js";
import cors from "cors";

dotenv.config();
const app = express();

// ✅ DEV + PROD CORS
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = [
      "http://localhost:3000",   // local dev
      "https://ithikosh.vercel.app" // deployed frontend
    ];

    if (!origin || allowedOrigins.includes(origin)) {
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

// ✅ Blogs routes
app.use("/api/blogs", blogRoutes);

// Root
app.get("/", (req, res) => res.send("Backend running..."));

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
