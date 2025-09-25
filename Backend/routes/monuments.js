import express from "express";
import Monument from "../models/monuments.js";

const router = express.Router();

// ✅ GET all monuments
router.get("/", async (req, res) => {
    try {
        const monuments = await Monument.find();
        console.log("✅ All monuments fetched:", monuments.length);
        res.json(monuments);
    } catch (err) {
        console.error("❌ Error fetching monuments:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// ✅ GET temples
router.get("/category/temples", async (req, res) => {
    try {
        const temples = await Monument.find({ category: "temple" });
        res.json(temples);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// ✅ GET forts
router.get("/category/forts", async (req, res) => {
    try {
        const forts = await Monument.find({ category: "fort" });
        res.json(forts);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// ✅ GET museums
router.get("/category/museums", async (req, res) => {
    try {
        const museums = await Monument.find({ category: "museum" });
        res.json(museums);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// ✅ GET single monument by siteId (sabse last rakhna hai)
router.get("/:siteId", async (req, res) => {
    const { siteId } = req.params;
    try {
        const monument = await Monument.findOne({ siteId });
        if (!monument) {
            return res.status(404).json({ error: "Monument not found" });
        }
        res.json(monument);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
