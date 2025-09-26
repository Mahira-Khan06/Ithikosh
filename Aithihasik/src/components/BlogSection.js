// src/components/BlogSection.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./blogSection.css";

const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api"; // Vercel/Railway production

const BlogSection = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs`);
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  // redirect by MongoDB _id
  const getRoute = (item) => `/blogs/${item._id}`;

  return (
    <section className="blog-section-wrapper">
      <div className="blog-section-carousel">
        {posts.map((post) => (
          <div key={post._id} className="blog-card">
            <img
              src={post.heroImage || "https://via.placeholder.com/300x450"}
              alt={post.title}
              className="blog-card-image"
            />
            <span className="blog-card-category">
              {post.tags?.[0] || "General"}
            </span>
            <h3 className="blog-card-title">{post.title}</h3>
            <button
              className="blog-card-btn"
              onClick={() => navigate(getRoute(post))}
            >
              Read More
            </button>
          </div>
        ))}
      </div>

      <div className="blog-section-header">
        <h1 className="blog-section-title">Featured Heritage Insights</h1>
        <p className="blog-section-subtext">
          Discover captivating stories, hidden histories, and cultural gems from around the world.
        </p>
        <button className="blog-section-discover-btn">Discover More</button>
      </div>
    </section>
  );
};

export default BlogSection;
