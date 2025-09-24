import express from "express";
import Monument from "../models/monuments.js";

const router = express.Router();

// GET all monuments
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

// GET single monument by siteId
router.get("/:siteId", async (req, res) => {
    const { siteId } = req.params;

    try {
        const monument = await Monument.findOne({ siteId: req.params.siteId });
        console.log("Fetched monument:", monument);

        if (!monument) {
            console.log("⚠️ Monument not found:", siteId);
            return res.status(404).json({ error: "Monument not found" });
        }

        console.log("✅ Single monument fetched:", monument.name);
        res.json(monument);
    } catch (err) {
        console.error("❌ Error fetching monument:", err);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;

