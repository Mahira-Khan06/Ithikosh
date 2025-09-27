import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  text: { type: String, required: true },
  image: { type: String }
});

const gallerySchema = new mongoose.Schema({
  src: { type: String, required: true },
  caption: { type: String }
});

const authorInfoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  avatar: { type: String },
  bio: { type: String }
});

const relatedSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String },
  image: { type: String }
});

const quoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: String }
});

const blogSchema = new mongoose.Schema({
  siteId: { type: String, required: true },
  heroImage: { type: String },
  tags: [{ type: String }],
  title: { type: String, required: true },
  summary: { type: String },
  author: { type: String, default: "Ithikosh Team" },
  date: { type: String },
  readTime: { type: String },
  sections: [sectionSchema],
  quote: quoteSchema,
  gallery: [gallerySchema],
  authorInfo: authorInfoSchema,
  related: [relatedSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Blog", blogSchema);
