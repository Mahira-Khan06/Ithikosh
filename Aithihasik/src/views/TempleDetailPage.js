import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaMapMarkerAlt, FaClock, FaLandmark } from "react-icons/fa";
import "./templeDetailPage.css";

const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5001/api"
    : "https://ithikosh-production.up.railway.app/api";

export default function TempleDetailPage() {
  const { siteId } = useParams();
  const [templeData, setTempleData] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  useEffect(() => {
    const fetchTemple = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/monuments/${siteId}`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setTempleData(data);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchTemple();
  }, [siteId]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs?siteId=${siteId}`);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const blogsData = await res.json();
        setRelatedBlogs(blogsData);
      } catch (err) {
        console.error("Fetch blogs error:", err);
      }
    };
    fetchBlogs();
  }, [siteId]);

  if (!templeData) return <p className="temple-loading-text">Loading...</p>;

  return (
    <div className="temple-page">
      {/* Hero Section */}
      <div className="temple-hero-section">
        <img
          src={templeData.imageUrl || "/placeholder.svg"}
          alt={templeData.name}
          className="temple-hero-img"
        />
        <div className="temple-hero-overlay"></div>
        <div className="temple-hero-content">
          <span className="temple-badge">Sacred Temple</span>
          <h1 className="temple-hero-title">{templeData.name}</h1>
          <div className="temple-hero-meta">
            <span><FaMapMarkerAlt /> {templeData.location?.city}, {templeData.location?.state}</span>
            <span><FaClock /> {templeData.filters?.era}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="temple-main-container">
        <div className="temple-main-left">
          {/* Description Card */}
          <div className="temple-card temple-description-card">
            <div className="temple-card-content">
              <h2 className="temple-card-title">Divine Heritage</h2>
              <p>{templeData.description}</p>
              <p>{templeData.filters?.historicalSignificance}</p>
            </div>
          </div>

          {/* Sacred Spaces */}
          <div className="temple-card">
            <div className="temple-card-content">
              <h2 className="temple-card-title">Sacred Spaces</h2>
              {templeData.spots?.map((spot, idx) => (
                <div key={idx} className="temple-spot">
                  <h3>{spot.name}</h3>
                  {spot.description?.en && <p>{spot.description.en}</p>}
                  {spot.description?.hi && <p className="temple-spot-hi">{spot.description.hi}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Sacred Architecture */}
          <div className="temple-card">
            <div className="temple-card-content">
              <h2 className="temple-card-title">Sacred Architecture</h2>
              <div className="temple-architecture-grid">
                <div>
                  <h3><FaLandmark /> Built By</h3>
                  <p>{templeData.filters?.builtBy || "N/A"}</p>
                </div>
                <div>
                  <h3>Architecture Style</h3>
                  <p>{templeData.filters?.architectureStyle || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="temple-blogs-section">
              <h2>Related Blogs</h2>
              <div className="temple-blogs-grid">
                {relatedBlogs.map(blog => (
                  <div key={blog._id} className="temple-blog-card">
                    {blog.heroImage && <img src={blog.heroImage} alt={blog.title} className="temple-blog-img"/>}
                    <h3>{blog.title}</h3>
                    <p>{blog.summary}</p>
                    <a href={`/blog/${blog._id}`} className="temple-blog-readmore">Read More →</a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="temple-sidebar">
          {/* Cultural Significance */}
          <div className="temple-card temple-gradient-card">
            <div className="temple-card-content">
              <h3>Cultural Significance</h3>
              <p>{templeData.filters?.culturalSignificance}</p>
            </div>
          </div>

          {/* Divine Facts */}
          <div className="temple-card">
            <div className="temple-card-content">
              <h3>Divine Facts</h3>
              <ul>
                {templeData.filters?.specialFacts.map((fact, i) => <li key={i}>{fact}</li>)}
              </ul>
            </div>
          </div>

          {/* Darshan Timings */}
          <div className="temple-card temple-gradient-card-light">
            <div className="temple-card-content">
              <h3>Darshan Timings</h3>
              <p><FaClock /> {templeData.filters?.timings?.open} - {templeData.filters?.timings?.close}</p>
              <p><FaMapMarkerAlt /> {templeData.location?.city}, {templeData.location?.state}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
