import React, { useRef } from "react";
import bg1 from "../images/Bg1.jpeg";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/navbar";
import Mission from "../components/Mission";
import CTA from "../components/CTA";
import Blog1 from "../images/Blog1.jpg";
import Blog2 from "../images/Blog3.jpg";
import Blog3 from "../images/Blog2.jpg";
import Footer from "../components/Footer";
import "./Homepage.css";
import Arts from "../components/Arts";
import IndiaMap from "../components/Map";
import { useNavigate } from "react-router-dom";

const Homepage = () => {
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="homepage">

      {/* --- Header Image & Navbar --- */}
      <img src={bg1} alt="Header" className="header-image" />
      <Navbar fixed={false} />
      <HeroSection />

      {/* --- Blogs Showcase --- */}
      <section className="blogs-showcase">
        <div className="blogs-left">
          <h3>Encouraging Tourism & Revenue</h3>
          <h1>Discover India’s Hidden Heritage</h1>
          <p>
            By promoting lesser-known temples and heritage sites, our platform
            boosts tourism, supports local communities, and motivates
            authorities like the Archaeological Survey of India (ASI) to
            preserve these treasures.
          </p>
          <button className="explore-btn">Explore →</button>
        </div>

        <div className="blogs-right-wrapper">
          <button className="arrow left" onClick={() => scroll("left")}>
            ‹
          </button>
          <div className="blogs-right" ref={carouselRef}>
            {/* Blog Card for Qutub Minar */}
            <div className="blog-card">
              <img src={require("../images/QutubMinar.jpg")} alt="Qutub Minar" />
              <h4>Delhi</h4>
              <h3>Qutub Minar</h3>
              <p>★★★★★</p>
              <button
                className="read-more-btn"
                onClick={() => navigate("/monuments/qutub-minar")}

              >
                Read More
              </button>
            </div>

            {/* Blog Card 1 */}
            <div className="blog-card">
              <img src={Blog1} alt="Chausath Yogini Temple" />
              <h4>Morena</h4>
              <h3>Chausath Yogini Temple</h3>
              <p>★★★★☆</p>
              <button
                className="read-more-btn"
                onClick={() => navigate("/chausath-yogini")}
              >
                Read More
              </button>
            </div>

            {/* Blog Card 2 */}
            <div className="blog-card">
              <img src={Blog2} alt="Bhojeshwar Temple" />
              <h4>Bhojpur</h4>
              <h3>Bhojeshwar Temple</h3>
              <p>★★★★★</p>
              <button
                className="read-more-btn"
                onClick={() => navigate("/bhojeshwar")}
              >
                Read More
              </button>
            </div>

            {/* Blog Card 3 */}
            <div className="blog-card">
              <img src={Blog3} alt="Hoysaleswara" />
              <h4>Karnataka</h4>
              <h3>Hoysaleswara Temple</h3>
              <p>★★★☆☆</p>
              <button
                className="read-more-btn"
                onClick={() => navigate("/Hoysaleswara")}
              >
                Read More
              </button>
            </div>

            {/* Blog Card 4 */}
            <div className="blog-card">
              <img src={Blog3} alt="Another Gem" />
              <h4>Unknown</h4>
              <h3>Another Gem</h3>
              <p>★★★☆☆</p>
              <button
                className="read-more-btn"
                onClick={() => navigate("/another-gem")}
              >
                Read More
              </button>
            </div>

          </div>
          <button className="arrow right" onClick={() => scroll("right")}>
            ›
          </button>
        </div>
      </section>

      {/* --- Explore Blogs Section --- */}
      <section className="homepage-blog-section">
        <h2>Explore Blogs</h2>
        <div className="blog-preview-grid">

          {/* Blog Preview 1 */}
          <div className="blog-preview-card">
            <img src={require("../images/Img1.jpeg")} alt="Temple 1" />
            <div className="blog-preview-content">
              <h3>The Forgotten Glory of Temple X</h3>
              <p>
                Temple X, hidden deep in the forests of southern India, has been a silent witness
                to centuries of history. Its carvings tell stories of kings, warriors, and devotion...
              </p>
              <a href="/blogs" className="blog-preview-readmore">Read More →</a>
              <div className="blog-preview-meta">
                <span>By Ananya Sharma</span>
                <span>Sep 2025</span>
              </div>
            </div>
          </div>

          {/* Blog Preview 2 */}
          <div className="blog-preview-card">
            <img src={require("../images/Img2.jpeg")} alt="Temple 2" />
            <div className="blog-preview-content">
              <h3>Rediscovering the Sun Temple</h3>
              <p>
                Once a grand center of learning and worship, the Sun Temple remains an architectural
                marvel. Its alignment with the rising sun still amazes archaeologists today...
              </p>
              <a href="/blogs" className="blog-preview-readmore">Read More →</a>
              <div className="blog-preview-meta">
                <span>By Deepak</span>
                <span>Aug 2025</span>
              </div>
            </div>
          </div>

          {/* Blog Preview 3 */}
          <div className="blog-preview-card">
            <img src={require("../images/Img3.jpeg")} alt="Temple 3" />
            <div className="blog-preview-content">
              <h3>Echoes of Halebidu</h3>
              <p>
                The Hoysala capital, Halebidu, is home to the Hoysaleswara Temple, a masterpiece
                of soapstone craftsmanship. Its walls are a canvas of deities, animals, and mythology...
              </p>
              <a href="/blogs" className="blog-preview-readmore">Read More →</a>
              <div className="blog-preview-meta">
                <span>By Kavya Nair</span>
                <span>Jul 2025</span>
              </div>
            </div>
          </div>

        </div>
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button
            className="explore-btn"
            onClick={() => navigate("/blogs")}
          >
            Explore All Blogs →
          </button>
        </div>
      </section>

      {/* New Arts & Culture Section */}
      <Arts />

      {/* --- India Map Section --- */}
      <IndiaMap />

      {/* --- Mission Section --- */}
      <Mission />

      {/* --- CTA Section (Contributor) --- */}
      <CTA />

      {/* --- Footer --- */}
      <Footer />
    </div>
  );
};

export default Homepage;



