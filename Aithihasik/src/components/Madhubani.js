import React from "react";
import "./Madhubani.css";
import A1 from "../images/A1.jpg";
import Navbar from "./navbar";
import Footer from "./Footer";

const Madhubani = () => {
  return (
    <div className="madhubani-page">
      <Navbar fixed={true} />
      {/* Hero Section */}
      <section className="madhubani-hero">
        <div className="hero-text">
          <h1>Madhubani Painting</h1>
          <p>
            A vibrant folk art tradition rooted in the Mithila region of Bihar,
            echoing stories of gods, nature, and rituals. This living art form
            reflects the cultural soul of Mithila, celebrated worldwide for its
            colors, patterns, and spiritual depth.
          </p>
        </div>
        <div className="hero-img">
          <img src={A1} alt="Madhubani Art" />
        </div>
      </section>

      {/* Table of Contents */}
      <section className="toc">
        <h2>Table of Contents</h2>
        <ul>
          <li>1. Origins of Madhubani</li>
          <li>2. Themes & Symbolism</li>
          <li>3. Techniques & Styles</li>
          <li>4. Rituals & Community Practices</li>
          <li>5. Influence on Temple Art</li>
          <li>6. Modern Adaptations</li>
          <li>7. Global Recognition</li>
        </ul>
      </section>

      {/* Content Sections */}
      <section className="content-block">
        <div className="content-text">
          <h2>Origins of Madhubani</h2>
          <p>
            Madhubani painting, also known as Mithila art, has its origins in
            the Mithila region of Bihar and parts of Nepal. It is said to date
            back to the time of King Janaka, who commissioned artists to paint
            murals during the marriage of his daughter, Sita, to Lord Rama.
          </p>
          <p>
            Originally created on walls, floors, and courtyards during festivals
            and rituals, the paintings became an intimate part of domestic and
            spiritual life, embodying the community’s devotion and identity.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani origin" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Themes & Symbolism</h2>
          <p>
            The subjects of Madhubani art are deeply rooted in religion, nature,
            and daily life. Artists depict Hindu deities like Krishna, Rama,
            Shiva, Durga, and Saraswati, alongside mythological tales from the
            Ramayana and Mahabharata.
          </p>
          <p>
            Nature plays a central role: the sun, moon, peacocks, elephants,
            fishes, and trees are recurring motifs. Each carries layered
            symbolism — for example, fish signify fertility and prosperity,
            while the lotus symbolizes purity and spiritual awakening.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani symbolism" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Techniques & Styles</h2>
          <p>
            Traditionally, Madhubani artists used natural dyes made from plants,
            minerals, and soot, applying them with twigs, bamboo sticks, and
            fingers. Today, artists use both natural and synthetic colors, but
            the bold lines and flat, vibrant fills remain distinctive.
          </p>
          <p>
            There are five recognized styles of Madhubani: Bharni, Kachni,
            Tantrik, Godna, and Kohbar. Bharni and Kachni focus on deities and
            intricate detailing, while Tantrik reflects esoteric symbolism,
            Godna connects to tattoo traditions, and Kohbar paintings are linked
            with marriage rituals.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani techniques" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Rituals & Community Practices</h2>
          <p>
            Madhubani is not just an art form but a ritual practice. Women of
            the household traditionally painted walls during marriages, births,
            and festivals, invoking blessings of prosperity, protection, and
            fertility.
          </p>
          <p>
            The art also serves as a storytelling medium, passed down through
            generations of women, ensuring cultural continuity and collective
            memory in the community.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani rituals" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Influence on Temple Art</h2>
          <p>
            Many Madhubani motifs echo temple carvings and murals of Mithila,
            where gods, animals, and natural forms appear in rhythmic patterns.
            Temples often borrowed Madhubani aesthetics to narrate epics and
            decorate sacred spaces.
          </p>
          <p>
            In turn, temple rituals influenced Madhubani — especially in its
            depictions of divine marriage ceremonies, cosmological diagrams, and
            protective wall paintings.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani temples" />
        </div>
      </section>

      <section className="content-block reverse">
        <div className="content-text">
          <h2>Modern Adaptations</h2>
          <p>
            In the 20th century, Madhubani transitioned from walls to paper and
            canvas, giving artists new opportunities to reach collectors and
            markets worldwide. NGOs and government initiatives further promoted
            this art, empowering rural women economically.
          </p>
          <p>
            Today, Madhubani motifs appear on textiles, pottery, home décor,
            and even digital designs, proving the versatility and timeless
            relevance of the tradition.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani modern" />
        </div>
      </section>

      <section className="content-block">
        <div className="content-text">
          <h2>Global Recognition</h2>
          <p>
            Madhubani painting has earned global admiration, with artworks
            exhibited in museums and galleries around the world. UNESCO has
            recognized it as an important piece of India’s intangible cultural
            heritage.
          </p>
          <p>
            Its journey from mud walls in rural Bihar to international platforms
            reflects not only the resilience of folk traditions but also their
            ability to adapt and inspire across cultures.
          </p>
        </div>
        <div className="content-img">
          <img src={A1} alt="Madhubani global" />
        </div>
      </section>

      {/* Closing Section */}
      <section className="closing">
        <h2>Madhubani in the Modern World</h2>
        <p>
          From temple murals to global exhibitions, Madhubani remains a symbol
          of India’s timeless blend of spirituality, creativity, and cultural
          identity. Its vibrant patterns continue to inspire designers,
          educators, and artists worldwide.
        </p>
        <p>
          Whether adorning a village wall or a contemporary gallery, Madhubani
          art tells the same story: of a people’s faith, imagination, and
          enduring connection with the divine and natural world.
        </p>
      </section>
      <Footer />
    </div>
  );
};

export default Madhubani;
