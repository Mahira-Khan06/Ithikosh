import mongoose from "mongoose";

const SpotSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    description: {
        en: { type: String },
        hi: { type: String }
    }
});

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: String,
    tags: [String],
    author: String,
    content: String
});

const MonumentSchema = new mongoose.Schema({
    siteId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: String,
    era: String,
    dynasty: String,
    architectureStyle: String,
    location: {
        state: String,
        city: String,
        coordinates: { lat: Number, lng: Number },
    },
    imageUrl: String,
    model3DUrl: String,
    featuredBlogs: [String],
    blogs: [BlogSchema],
    spots: [SpotSchema], // 👈 added
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Monument", MonumentSchema, "monuments");
