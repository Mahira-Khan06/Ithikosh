// src/pages/Blog.js
import React, { useState, useEffect } from "react";
import "./Blog.css";
import Img1 from "../images/Img1.jpeg";
import Img2 from "../images/Img2.jpeg";
import Img3 from "../images/Img3.jpeg";
import Navbar from "./navbar.js";
import Footer from "./Footer.js";
import { db, storage } from "../firebase";
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [heroPanelOpen, setHeroPanelOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [uploadPreview, setUploadPreview] = useState({ temple: null, authorThumb: null });

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
    date: "",
    author: "",
    templeFile: null,
    authorFile: null,
  });

  // Fetch blogs from Firestore
  useEffect(() => {
    async function fetchBlogs() {
      try {
        const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const fetchedBlogs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBlogs(fetchedBlogs);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    }
    fetchBlogs();
  }, []);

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
      if (name === "templeFile") setUploadPreview((p) => ({ ...p, temple: URL.createObjectURL(file) }));
      else if (name === "authorFile") setUploadPreview((p) => ({ ...p, authorThumb: URL.createObjectURL(file) }));
    } else setForm((p) => ({ ...p, [name]: value }));
  }

  async function handleUploadSubmit(e) {
    e.preventDefault();
    try {
      let imageUrl = "";

      // Upload temple image if exists
      if (form.templeFile) {
        const imageRef = ref(storage, `blogs/${Date.now()}_${form.templeFile.name}`);
        await uploadBytes(imageRef, form.templeFile);
        imageUrl = await getDownloadURL(imageRef);
      } else {
        imageUrl = Img1; // fallback image
      }

      // Save blog to Firestore
      const docRef = await addDoc(collection(db, "blogs"), {
        title: form.title || "Untitled",
        excerpt: (form.content || "").slice(0, 120) + (form.content?.length > 120 ? "…" : ""),
        content: form.content || "",
        image: imageUrl,
        author: form.author || "Anonymous",
        date: form.date || new Date().toISOString().split("T")[0],
        category: form.category || "General",
        createdAt: Timestamp.now(),
      });

      // Add newly uploaded blog to local state
      setBlogs((prev) => [{ id: docRef.id, title: form.title, excerpt: (form.content || "").slice(0, 120), content: form.content, image: imageUrl, author: form.author, date: form.date || new Date().toISOString().split("T")[0], category: form.category }, ...prev]);

      // Reset form
      setForm({ title: "", content: "", category: "", date: "", author: "", templeFile: null, authorFile: null });
      setUploadPreview({ temple: null, authorThumb: null });
      closeModal();
    } catch (err) {
      console.error("Error uploading blog:", err);
      alert("Failed to upload blog. Check console.");
    }
  }

  return (
    <div className="student-blog-page">
      <Navbar fixed={true} />
      {/* HERO */}
      <header className="hero">
        <div className="hero-image-wrap">
          <img src={Img1} alt="Hero" className="hero-image" />
          <aside className="hero-panel">
            <div className="panel-inner">
              <h1>Blogs</h1>
              <p className="panel-sub">Discover student research & stories</p>
              <nav className="panel-actions">
                <button className="panel-btn" onClick={openUploadModal}>+ Upload Blog</button>
                <button className="panel-btn ghost" onClick={() => document.getElementById("filter-list")?.scrollIntoView({ behavior: "smooth" })}>Filter by Category</button>
                <button className="panel-btn ghost" onClick={() => alert("Student resources / guidelines coming soon")}>Student Section</button>
                <button className="panel-btn ghost" onClick={() => setHeroPanelOpen((s) => !s)}>About</button>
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
              <select onChange={(e) => {
                const cat = e.target.value;
                if (cat === "All") return setBlogs(blogs); 
                setBlogs((prev) => prev.filter((b) => b.category === cat));
              }}>
                <option>All</option>
                {[...new Set(blogs.map((b) => b.category))].map((c) => <option key={c}>{c}</option>)}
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
                  <button className="read-btn" onClick={() => openBlogModal(b.id)}>Read More</button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />

      {/* VIEW MODAL */}
      {activeModal?.type === "view" && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(ev) => ev.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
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
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-content">
              <h2>Upload Blog</h2>
              <form className="upload-form" onSubmit={handleUploadSubmit}>
                <label>Title<input name="title" value={form.title} onChange={handleFormChange} required /></label>
                <label>Author name<input name="author" value={form.author} onChange={handleFormChange} required /></label>
                <label>Category<input name="category" value={form.category} onChange={handleFormChange} /></label>
                <label>Date<input type="date" name="date" value={form.date} onChange={handleFormChange} /></label>
                <label>Content<textarea name="content" value={form.content} onChange={handleFormChange} rows="6" required /></label>
                <label>Temple Image<input type="file" name="templeFile" accept="image/*" onChange={handleFormChange} /></label>
                {uploadPreview.temple && <div className="preview-row"><small>Temple preview</small><img src={uploadPreview.temple} alt="preview" /></div>}
                <div className="form-actions">
                  <button type="submit" className="primary">Publish</button>
                  <button type="button" className="ghost" onClick={closeModal}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
