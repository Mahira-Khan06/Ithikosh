import React from "react";
import "./StoneCarvings.css";
import A4 from "../images/A4.jpg"; 
import Navbar from "./navbar";
import Footer from "./Footer";

const StoneCarvings = () => {
  return (
    <div className="stonecarvings-page">
      <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="stonecarvings-hero">
        <div className="hero-text">
          <h1>Temple Stone Carvings</h1>
          <p>
            Intricate stone carvings form the heart of Indian temple
            architecture, capturing not just religious devotion but also the
            artistic brilliance of centuries of craftsmen. These carvings,
            etched into granite, sandstone, and marble, are living chronicles of
            India’s cultural and spiritual legacy.
          </p>
        </div>
        <img src={A4} alt="Temple Stone Carving" className="hero-img" />
      </section>

      {/* Table of Contents */}
      <section className="toc">
        <h2>Table of Contents</h2>
        <ul>
          <li>1. Historical Context</li>
          <li>2. Carving Techniques</li>
          <li>3. Iconography & Symbolism</li>
          <li>4. Regional Styles</li>
          <li>5. Cultural & Spiritual Significance</li>
          <li>6. Preservation in the Modern Era</li>
        </ul>
      </section>

      {/* Content Sections */}
      <section className="content-block">
        <div className="content-text">
          <h2>Historical Context</h2>
          <p>
            Stone carvings in temples date back to the early centuries of Indian
            civilization, with examples found in ancient cave temples like
            Ellora, Ajanta, and Badami. Over time, dynasties such as the Cholas,
            Pallavas, and Hoysalas advanced the art form, transforming simple
            rock-cut reliefs into breathtaking masterpieces of architectural
            grandeur. These carvings reflected not only religious devotion but
            also the prosperity, patronage, and cultural identity of kingdoms.
          </p>
        </div>
        <div className="content-img">
          <img src={A4} alt="Historical Stone Carving" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Carving Techniques</h2>
          <p>
            Ancient artisans employed a combination of chiseling, engraving, and
            polishing techniques using rudimentary tools like hammers, chisels,
            and metal rods. Despite limited technology, their mastery produced
            sculptures of extraordinary precision — from delicate floral
            patterns to colossal deities carved into monolithic stones. Many
            temples, such as those in Khajuraho and Konark, stand as testimony
            to the endurance of these skills across centuries.
          </p>
        </div>
        <div className="content-img">
          <img src={A4} alt="Carving Techniques" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Iconography & Symbolism</h2>
          <p>
            The carvings embody layers of meaning: gods and goddesses, cosmic
            myths, epic battles, and celestial beings all find a place on
            temple walls. Lotus motifs symbolize purity, animals like elephants
            and lions represent strength and guardianship, while geometric
            mandalas guide spiritual meditation. Every element was
            intentionally designed to transform temples into sacred
            storybooks carved in stone.
          </p>
        </div>
        <div className="content-img">
          <img src={A4} alt="Iconography" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Regional Styles</h2>
          <p>
            Each region of India developed its own carving traditions. In South
            India, Dravidian temples feature towering gopurams decorated with
            detailed stone sculptures. Hoysala temples in Karnataka stand out
            for their star-shaped platforms and miniature narrative friezes.
            Odisha temples like the Sun Temple at Konark emphasize grandeur with
            large, bold sculptures, while North Indian Nagara temples favor
            vertical elegance with intricate iconography.
          </p>
        </div>
        <div className="content-img">
          <img src={A4} alt="Regional Styles" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Cultural & Spiritual Significance</h2>
          <p>
            Beyond aesthetics, carvings served as visual scriptures. For
            illiterate communities, they became a medium to learn about myths,
            rituals, and ethical values. Worshippers believed these carvings
            embodied divine energy, turning temples into not just places of
            prayer but living sanctuaries of art, faith, and collective memory.
          </p>
        </div>
        <div className="content-img">
          <img src={A4} alt="Cultural Significance" />
        </div>
      </section>

      {/* Closing */}
      <section className="closing">
        <h2>Preservation in the Modern Era</h2>
        <p>
          Today, temple stone carvings face threats from environmental erosion,
          pollution, and urban development. Conservation efforts by
          archaeologists and heritage organizations are vital to ensure these
          treasures endure. As digital technology grows, 3D scans and virtual
          museums are being used to archive carvings, allowing future
          generations to explore the timeless beauty of India’s sacred stones.
        </p>
      </section>
      <Footer/>
    </div>
  );
};

export default StoneCarvings;
