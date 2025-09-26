import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaUser,
  FaCalendarAlt,
  FaClock,
  FaShareAlt,
  FaComment
} from "react-icons/fa";
import "./blogDetail.css";

const BlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL =
    process.env.NODE_ENV === "development"
      ? "http://localhost:5001/api"
      : "https://ithikosh-production.up.railway.app/api"; 

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/blogs/${id}`);
        if (!res.ok) throw new Error("Failed to fetch blog");
        const data = await res.json();
        setBlog(data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);


  if (loading) return <div className="blog-loading">Loading...</div>;
  if (!blog) return <div className="blog-notfound">Blog not found</div>;

  return (
    <div className="blog-detail-page">

      {/* Navigation */}
      <nav className="blog-nav">
        <div className="blog-nav-container">
          <h1 className="blog-logo">Blog Chronicles</h1>
          <div className="blog-nav-links">
            <a href="#">Stories</a>
            <a href="#">Artifacts</a>
            <a href="#">Culture</a>
            <a href="#">About</a>
          </div>
          <button className="blog-back-btn" onClick={() => navigate("/blogs")}>
            <FaArrowLeft /> Back
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="blog-hero">
        <img
          src={blog?.heroImage || "https://via.placeholder.com/1200x600"}
          alt={blog?.title || "Hero"}
          className="blog-hero-img"
        />
        <div className="blog-hero-text">
          <div className="blog-hero-tags">
            {blog?.tags?.map((tag, i) => (
              <span key={i} className="blog-badge">{tag}</span>
            ))}
          </div>
          <h1 className="blog-hero-title">{blog?.title}</h1>
          <p className="blog-hero-summary">{blog?.summary}</p>
          <div className="blog-hero-meta">
            <span><FaUser /> {blog?.author}</span>
            <span><FaCalendarAlt /> {blog?.date}</span>
            <span><FaClock /> {blog?.readTime}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="blog-main">
        <article className="blog-article">
          {blog?.sections?.map((sec, i) => (
            <article
              key={i}
              className={`blog-article ${i % 2 !== 0 ? 'reverse' : ''}`}
            >
              <div className="blog-img">
                {sec.image && <img src={sec.image} alt={sec.title} />}
              </div>
              <div className="blog-text">
                <h2>{sec.title}</h2>
                <p>{sec.text}</p>
              </div>
            </article>
          ))}


          {blog?.quote && (
            <div className="blog-quote">
              <blockquote>{blog.quote.text}</blockquote>
              <cite>{blog.quote.author}</cite>
            </div>
          )}

          {blog?.gallery && (
            <div className="blog-gallery">
              {blog.gallery.map((img, i) => (
                <div key={i} className="blog-gallery-item">
                  <img src={img.src} alt={img.caption || "Gallery"} />
                  {img.caption && <p>{img.caption}</p>}
                </div>
              ))}
            </div>
          )}

          <div className="blog-cta">
            <h3>Share This Story</h3>
            <p>Help preserve and share cultural heritage.</p>
            <div className="blog-cta-buttons">
              <button><FaShareAlt /> Share</button>
              <button><FaComment /> Discuss</button>
            </div>
          </div>

          <div className="blog-navigation-buttons">
            <button><FaArrowLeft /> Previous</button>
            <button>Next <FaArrowRight /></button>
          </div>
        </article>

        <aside className="blog-sidebar">
          {blog?.authorInfo && (
            <div className="blog-author-card">
              <img
                src={blog.authorInfo.avatar || "https://via.placeholder.com/100"}
                alt={blog.authorInfo.name}
              />
              <h3 className="blog-author-name">{blog.authorInfo.name}</h3>
              <p className="blog-author-bio">{blog.authorInfo.bio}</p>
            </div>
          )}

          {blog?.related?.length > 0 && (
            <div className="blog-related">
              <h3>Related Stories</h3>
              {blog.related.map((rel, i) => (
                <div key={i} className="blog-related-item">
                  <img src={rel.image || "https://via.placeholder.com/80"} alt={rel.title} />
                  <div>
                    <h4>{rel.title}</h4>
                    <p>{rel.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="blog-newsletter">
            <h3>Subscribe</h3>
            <p>Get updates about new blog stories.</p>
            <button>Subscribe</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogDetailPage;
