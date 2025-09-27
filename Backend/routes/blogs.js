// routes/blogs.js
import express from "express";
import Blog from "../models/Blog.js";

const router = express.Router();
router.get("/", async (req, res) => {
  const { siteId } = req.query;


  try {
    const query = siteId ? { siteId: siteId.trim() } : {};
    const blogs = await Blog.find(query);
    console.log("✅ Blogs found:", blogs.length);
    res.json(blogs);
  } catch (err) {
    console.error("❌ Error fetching blogs:", err);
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
