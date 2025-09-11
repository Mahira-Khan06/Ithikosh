// src/pages/Blog.js
import React, { useState } from "react";
import "./Blog.css";
import Img1 from "../images/Img1.jpeg";
import Img2 from "../images/Img2.jpeg";

/*
  NOTE:
  - Ensure Img1.jpeg and Img2.jpeg exist in src/images/.
  - If they live in public/, use '/images/Img1.jpeg' instead and remove the imports.
*/

const initialBlogs = [
  {
    id: 1,
    title: "The Forgotten Temples of Madhya Pradesh",
    excerpt:
      "Exploring Chausath Yogini and other hidden temples — carved stones, lost rituals and a fading landscape of devotion.",
    content:
      "Exploring Chausath Yogini and other hidden temples in Madhya Pradesh. These monuments, many dating from the 10th–12th centuries, carry carved narratives that speak of lost rituals and local dynasties. On-site observations reveal weathered sculptures, unique iconography unlike major temples, and deserving attention for preservation. This article dives into architecture, local myths and why preservation matters.",
    image: Img1,
    author: "Ananya Sharma",
    date: "2025-09-11",
    category: "Archaeology",
  },
  {
    id: 2,
    title: "Hoysala Mastery: Hoysaleswara and Beyond",
    excerpt:
      "A photographic study of Hoysala sculpture and masonry — details that reveal the patronage and craft of medieval Karnataka.",
    content:
      "Hoysaleswara and the Hoysala tradition showcase exquisite soapstone carvings, figural panels and friezes that mark a unique chapter in South Indian temple architecture. This piece documents key panels, inscriptions, and conservation notes gathered during field visits.",
    image: Img2,
    author: "Mahira khan",
    date: "2025-09-07",
    category: "History",
  },
  {
    id: 3,
    title: "Bhojeshwar: The Engineering of a Lost Sanctuary",
    excerpt:
      "Uncovering the engineering choices at Bhojpur — unfinished plans, massive masonry and a hint of imperial ambition.",
    content:
      "Bhojeshwar is fascinating because of its scale and the visible traces of planning and abandonment. This post examines the temple's plan, the surviving shikhara fragments, and what they tell us about medieval engineering and political ambition.",
    image: Img1,
    author: "L. S.",
    date: "2025-08-30",
    category: "Architecture",
  },
  {
    id: 4,
    title: "Temple Water Systems: Wells, Canals and Ritual",
    excerpt:
      "How water shaped temple life — for ritual, agriculture, and community identity around ancient shrines.",
    content:
      "From stepwells to reservoirs, water features around temples played both ritual and pragmatic roles. This article maps a few examples and discusses their conservation.",
    image: Img2,
    author: "Deepak",
    date: "2025-07-22",
    category: "Anthropology",
  },
  {
    id: 5,
    title: "Stone Inscriptions as Social Records",
    excerpt:
      "Inscriptions do more than name donors — they provide social, economic, and administrative glimpses of the past.",
    content:
      "By reading temple inscriptions we reconstruct the networks of patronage, tax exemptions, and local trade patterns. This post presents selected translations and interpretations.",
    image: Img1,
    author: "R. K.",
    date: "2025-06-14",
    category: "Epigraphy",
  },
  {
    id: 6,
    title: "Reviving Rituals: Community-led Conservation",
    excerpt:
      "How local communities are leading small-scale conservation and the lessons they offer for larger initiatives.",
    content:
      "Community stewardship can be transformational for lesser-known sites. Stories from fieldwork show how local festivals, oral histories, and small conservation acts keep places alive.",
    image: Img2,
    author: "Dashika",
    date: "2025-05-02",
    category: "Conservation",
  },
];

export default function Blog() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [heroPanelOpen, setHeroPanelOpen] = useState(false); // not used but for toggles if needed
  const [activeModal, setActiveModal] = useState(null); // blog id or 'upload'
  const [uploadPreview, setUploadPreview] = useState({
    temple: null,
    authorThumb: null,
  });

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
    date: "",
    author: "",
    templeFile: null,
    authorFile: null,
  });

  function openBlogModal(id) {
    setActiveModal({ type: "view", id });
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    setActiveModal(null);
    document.body.style.overflow = "";
  }

  function openUploadModal() {
    setActiveModal({ type: "upload" });
    document.body.style.overflow = "hidden";
  }

  function handleFormChange(e) {
    const { name, value, files } = e.target;
    if (files) {
      const file = files[0];
      setForm((p) => ({ ...p, [name]: file }));
      if (name === "templeFile") {
        setUploadPreview((p) => ({ ...p, temple: URL.createObjectURL(file) }));
      } else if (name === "authorFile") {
        setUploadPreview((p) => ({ ...p, authorThumb: URL.createObjectURL(file) }));
      }
    } else {
      setForm((p) => ({ ...p, [name]: value }));
    }
  }

  function handleUploadSubmit(e) {
    e.preventDefault();
    // Simulate adding blog (no backend). Use uploaded preview if present.
    const image = uploadPreview.temple || Img1;
    const newPost = {
      id: Date.now(),
      title: form.title || "Untitled",
      excerpt: (form.content || "").slice(0, 120) + (form.content?.length > 120 ? "…" : ""),
      content: form.content || "",
      image,
      author: form.author || "Anonymous",
      date: form.date || new Date().toISOString().split("T")[0],
      category: form.category || "General",
    };
    setBlogs((prev) => [newPost, ...prev]);
    // reset
    setForm({
      title: "",
      content: "",
      category: "",
      date: "",
      author: "",
      templeFile: null,
      authorFile: null,
    });
    setUploadPreview({ temple: null, authorThumb: null });
    closeModal();
  }

  return (
    <div className="student-blog-page">
      {/* HERO */}
      <header className="hero">
        <div className="hero-image-wrap">
          <img src={Img1} alt="Hero" className="hero-image" />
          {/* angled left panel */}
          <aside className="hero-panel">
            <div className="panel-inner">
              <h1>Blogs</h1>
              <p className="panel-sub">Discover student research & stories</p>

              <nav className="panel-actions">
                <button className="panel-btn" onClick={openUploadModal}>
                  + Upload Blog
                </button>
                <button
                  className="panel-btn ghost"
                  onClick={() => {
                    // optional: open filters area
                    document.getElementById("filter-list")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Filter by Category
                </button>
                <button
                  className="panel-btn ghost"
                  onClick={() => alert("Student resources / guidelines coming soon")}
                >
                  Student Section
                </button>
                <button className="panel-btn ghost" onClick={() => setHeroPanelOpen((s) => !s)}>
                  About
                </button>
              </nav>

              <p className="panel-note">Share field notes, analyses & photos.</p>
            </div>
          </aside>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="content">
        <section className="recent-header">
          <h2>Recent posts</h2>
          <div className="filter-row" id="filter-list">
            <label>
              Category:
              <select
                onChange={(e) => {
                  const cat = e.target.value;
                  if (cat === "All") setBlogs(initialBlogs);
                  else setBlogs(initialBlogs.filter((b) => b.category === cat));
                }}
              >
                <option>All</option>
                {[...new Set(initialBlogs.map((b) => b.category))].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Sort:
              <select
                onChange={(e) => {
                  if (e.target.value === "Newest") setBlogs((b) => [...b].sort((x, y) => (x.id < y.id ? 1 : -1)));
                  else setBlogs(initialBlogs);
                }}
              >
                <option>Default</option>
                <option>Newest</option>
              </select>
            </label>
          </div>
        </section>

        <section className="grid">
          {blogs.map((b) => (
            <article className="card" key={b.id}>
              <div className="card-image-wrap">
                <img src={b.image} alt={b.title} className="card-image" />
              </div>

              <div className="card-body">
                <h3 className="card-title">{b.title}</h3>
                <p className="card-excerpt">{b.excerpt}</p>

                <div className="card-meta">
                  <span className="meta-author">{b.author}</span>
                  <span className="meta-dot">•</span>
                  <span className="meta-date">{b.date}</span>
                  <span className="meta-dot">•</span>
                  <span className="meta-cat">{b.category}</span>
                </div>

                <div className="card-actions">
                  <button className="read-btn" onClick={() => openBlogModal(b.id)}>
                    Read More
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* VIEW MODAL */}
      {activeModal?.type === "view" && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(ev) => ev.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            {(() => {
              const post = blogs.find((p) => p.id === activeModal.id);
              if (!post) return <div>Not found</div>;
              return (
                <div className="modal-content">
                  <img src={post.image} alt={post.title} className="modal-image" />
                  <h2>{post.title}</h2>
                  <div className="modal-meta">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.category}</span>
                  </div>
                  <p className="modal-text">{post.content}</p>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* UPLOAD MODAL */}
      {activeModal?.type === "upload" && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(ev) => ev.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            <div className="modal-content">
              <h2>Upload Blog</h2>
              <form className="upload-form" onSubmit={handleUploadSubmit}>
                <label>
                  Title
                  <input name="title" value={form.title} onChange={handleFormChange} required />
                </label>

                <label>
                  Author name
                  <input name="author" value={form.author} onChange={handleFormChange} required />
                </label>

                <label>
                  Category
                  <input name="category" value={form.category} onChange={handleFormChange} />
                </label>

                <label>
                  Date
                  <input type="date" name="date" value={form.date} onChange={handleFormChange} />
                </label>

                <label>
                  Content
                  <textarea name="content" value={form.content} onChange={handleFormChange} rows="6" required />
                </label>

                <label>
                  Temple Image
                  <input type="file" name="templeFile" accept="image/*" onChange={handleFormChange} />
                </label>

                <div className="preview-row">
                  {uploadPreview.temple && (
                    <div className="preview-item">
                      <small>Temple preview</small>
                      <img src={uploadPreview.temple} alt="preview" />
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="primary">
                    Publish
                  </button>
                  <button type="button" className="ghost" onClick={closeModal}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
