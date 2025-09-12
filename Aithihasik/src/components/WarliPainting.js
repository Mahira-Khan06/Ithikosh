import React from "react";
import "./WarliPainting.css";
import Navbar from "./navbar";
import Footer from "./Footer";
import A1 from "../images/A1.jpg";
import A2 from "../images/A2.jpg";
import A3 from "../images/A3.jpg";
import A4 from "../images/A4.jpg";
import A5 from "../images/A5.jpg";
import A6 from "../images/A6.jpg";
import A7 from "../images/A7.jpeg";

const WarliPainting = () => {
  return (
    <div className="warli-page">
      <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="warli-hero">
        <div className="hero-text">
          <h1>Warli Painting</h1>
          <p>
            Warli painting, a tribal art form from Maharashtra, thrives on
            simplicity. Using basic geometric patterns, the art reflects harmony
            with nature, rituals, and everyday tribal life.
          </p>
        </div>
        <div className="hero-img">
          <img src={A1} alt="Warli Painting Hero" />
        </div>
      </section>

      {/* Table of Contents */}
      <section className="toc">
        <h2>Table of Contents</h2>
        <div className="toc-grid">
          <div>1. Origins of Warli Art</div>
          <div>2. Artistic Style</div>
          <div>3. Symbolism</div>
          <div>4. Community & Rituals</div>
          <div>5. Contemporary Relevance</div>
          <div>6. Gallery</div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="content-block">
        <div className="content-text">
          <h2>Origins of Warli Art</h2>
          <p>
            Emerging as early as 2500 BCE, Warli paintings were traditionally
            created on the walls of huts using white rice paste. They are not
            merely decorative but serve as visual narratives of folklore,
            myths, and tribal traditions.
          </p>
        </div>
        <div className="content-img small">
          <img src={A2} alt="Warli Origins" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Artistic Style</h2>
          <p>
            Circles for the sun and moon, triangles for mountains and trees,
            squares for sacred spaces — Warli painting relies on these forms to
            depict farming, hunting, rituals, and festive dance scenes.
          </p>
        </div>
        <div className="content-img small">
          <img src={A3} alt="Warli Style" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Symbolism</h2>
          <p>
            Each form carries meaning. The "chauk" (square) is central in many
            works, dedicated to the mother goddess Palaghata. Together, these
            symbols create a cosmic map of tribal belief and culture.
          </p>
        </div>
        <div className="content-img small">
          <img src={A4} alt="Warli Symbolism" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Community and Rituals</h2>
          <p>
            Weddings, harvests, and festivals all carry Warli imagery. These
            paintings act as a cultural language of rituals, emphasizing
            togetherness and spiritual devotion rather than artistic vanity.
          </p>
        </div>
        <div className="content-img small">
          <img src={A5} alt="Warli Rituals" />
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery">
        <h2>Gallery</h2>
        <p>
          Explore some Warli works that showcase the tribe’s creative spirit and
          storytelling tradition.
        </p>
        <div className="gallery-grid">
          <img src={A6} alt="Warli Gallery 1" />
          <img src={A7} alt="Warli Gallery 2" />
          <img src={A2} alt="Warli Gallery 3" />
          <img src={A3} alt="Warli Gallery 4" />
        </div>
      </section>

      {/* Closing Section */}
      <section className="closing">
        <h2>Contemporary Relevance</h2>
        <p>
          Warli art has evolved from mud walls to canvases, textiles, and even
          digital platforms. Yet, it retains its essence — celebrating the
          enduring tribal bond with ecology, community, and spirituality.
        </p>
      </section>
    <Footer />
    </div>
  );
};

export default WarliPainting;
