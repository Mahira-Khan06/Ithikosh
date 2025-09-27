// routes/blogs.js
import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();

// Get blogs filtered by siteId
// backend route
router.get("/", async (req, res) => {
  const { siteId } = req.query;
  try {
const query = siteId ? { siteId: new RegExp(`^${siteId.trim()}$`, "i") } : {};

    const blogs = await Blog.find(query);
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Get single blog by _id
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (err) {
    console.error("Error fetching blog by ID:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
