import React from "react";
import "./Mojarto.css";
import A2 from "../images/A2.jpg"; 
import Navbar from "./navbar";
import Footer from "./Footer";

const Mojarto = () => {
  return (
    <div className="mojarto-page">
      <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="mojarto-hero">
        <div className="hero-text">
          <h1>Mojarto</h1>
          <p>
            A digital-first platform that bridges India’s traditional arts with
            modern audiences. Mojarto empowers artists, revives heritage, and
            creates a vibrant ecosystem where culture thrives in the digital age.
          </p>
        </div>
        <div className="hero-img">
          <img src={A2} alt="Mojarto Art" />
        </div>
      </section>

      {/* Table of Contents */}
      <section className="toc">
        <h2>Table of Contents</h2>
        <ul>
          <li>1. Introduction to Mojarto</li>
          <li>2. Vision & Purpose</li>
          <li>3. Artists & Communities</li>
          <li>4. Heritage Meets Technology</li>
          <li>5. Challenges & Opportunities</li>
          <li>6. The Future of Digital Art Platforms</li>
        </ul>
      </section>

      {/* Content Sections */}
      <section className="content-block">
        <div className="content-text">
          <h2>Introduction to Mojarto</h2>
          <p>
            Mojarto is one of India’s leading online art marketplaces,
            showcasing contemporary, modern, and folk art. It functions as a
            gateway for Indian artists to connect with global audiences,
            bringing India’s cultural richness into the mainstream of
            international art appreciation.
          </p>
          <p>
            The platform features curated collections, exhibitions, and art
            experiences that make it easy for collectors, institutions, and
            first-time buyers to explore and acquire original artworks.
          </p>
        </div>
        <div className="content-img">
          <img src={A2} alt="Mojarto Intro" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Vision & Purpose</h2>
          <p>
            Mojarto’s vision is to democratize art — ensuring it is not
            restricted to galleries or elite circles. By blending e-commerce
            with heritage, the platform makes authentic Indian art accessible
            to anyone, anywhere.
          </p>
          <p>
            Its purpose extends beyond commerce. Mojarto acts as a cultural
            movement that nurtures creative livelihoods and amplifies India’s
            diverse artistic voices in the digital economy.
          </p>
        </div>
        <div className="content-img">
          <img src={A2} alt="Mojarto Vision" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Artists & Communities</h2>
          <p>
            Mojarto empowers a wide spectrum of creators — from traditional
            folk artists practicing Madhubani, Gond, and Pattachitra, to
            contemporary painters and digital creators. This inclusivity ensures
            that both heritage and innovation find a home on the same platform.
          </p>
          <p>
            Beyond sales, Mojarto fosters a sense of community. Artists gain
            visibility, mentorship, and opportunities to collaborate, while
            audiences discover narratives that reflect India’s evolving identity.
          </p>
        </div>
        <div className="content-img">
          <img src={A2} alt="Mojarto Artists" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Heritage Meets Technology</h2>
          <p>
            By digitizing collections and curating art exhibitions online,
            Mojarto bridges the gap between heritage and technology. This
            allows artworks — which might otherwise be confined to local spaces —
            to be experienced by audiences across continents.
          </p>
          <p>
            Technology also enhances preservation, ensuring fragile works of art
            are documented, archived, and kept safe for future generations.
          </p>
        </div>
        <div className="content-img">
          <img src={A2} alt="Mojarto Tech" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Challenges & Opportunities</h2>
          <p>
            Like all digital platforms, Mojarto faces challenges — from
            ensuring fair compensation for artists to maintaining authenticity
            in a space where reproductions are common.
          </p>
          <p>
            At the same time, the opportunity is immense: expanding access to
            global markets, integrating AR/VR for immersive art experiences,
            and creating educational initiatives that connect young audiences
            with cultural heritage.
          </p>
        </div>
        <div className="content-img">
          <img src={A2} alt="Mojarto Challenges" />
        </div>
      </section>

      {/* Closing Section */}
      <section className="closing">
        <h2>The Future of Digital Art Platforms</h2>
        <p>
          Mojarto represents a new era where culture and commerce converge in
          meaningful ways. By combining technology, storytelling, and
          community-building, it ensures that India’s diverse artistic
          traditions not only survive but thrive globally.
        </p>
        <p>
          As digital art platforms grow, Mojarto’s role will be crucial in
          setting benchmarks for transparency, accessibility, and cultural
          preservation.
        </p>
      </section>
      <Footer />
    </div>
  );
};

export default Mojarto;
