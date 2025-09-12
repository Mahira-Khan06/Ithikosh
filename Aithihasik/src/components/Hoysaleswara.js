import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import H1 from "../images/H1.jpeg";     
import H2 from "../images/H2.jpeg";     
import "./Hoysaleswara.css";
import Navbar from "./navbar.js";

const Hoysaleswara = () => {
  const navigate = useNavigate();

  return (
    <>
    <div className ="banner">
    </div>
    <div className="temple-page">
      <Navbar />
      <section className="temple-custom-hero">
        <div className="temple-hero-left">
          <h1>Hoysaleswara Temple</h1>
          <p className="temple-subtitle">Halebidu, Karnataka</p>
          <button className="gradient-btn">
            <a
              href="https://www.google.com/maps?q=13.1539,75.8970"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 View on Map
            </a>
          </button>
        </div>
        <div className="temple-hero-right">
          <img src={H1} alt="Hoysaleswara Temple" />
        </div>
      </section>

      <section className="temple-about">
        <h2>About</h2>
        <p>
          The Hoysaleswara Temple is a 12th-century Hindu temple in Halebidu, 
          dedicated to Lord Shiva. A prime example of Hoysala architecture, it 
          features thousands of intricately carved stone panels depicting 
          mythological stories, celestial beings, musicians, dancers, animals, 
          and floral motifs. The temple has twin sanctums (double garbhagriha), 
          each housing a Shiva lingam, and a large open mandapa used for congregational worship.
        </p>
      </section>

      <section className="temple-history">
        <div className="temple-history-img">
          <img src={H2} alt="Temple History" />
        </div>
        <div className="temple-history-content">
          <h2>History</h2>
          <p>
            Political & Dynastic Background:

The Hoysaleswara Temple was commissioned in the early 12th century during the reign of King Vishnuvardhana (r. 1108–1142 CE) of the Hoysala dynasty, a prominent South Indian dynasty that ruled much of modern Karnataka.

Vishnuvardhana is known for converting from Jainism to Shaivism under the influence of the philosopher Ramanujacharya, and he patronized the construction of many temples dedicated to Lord Shiva and Vishnu.

The Hoysala dynasty, originally vassals of the Chalukyas, rose to political prominence and sought to establish Halebidu (Dwarasamudra) as a cultural and religious capital. The construction of grand temples was a way to display political power, wealth, and devotion.

Construction & Artisanship:

The temple’s construction began around 1121 CE and took decades to complete, employing hundreds of skilled artisans.

The temple was carved almost entirely out of soapstone, a material soft enough for detailed carving but hardens over time to endure centuries.

Each panel on the exterior walls tells a story from epic texts like the Ramayana, Mahabharata, Bhagavata Purana, as well as local legends and everyday life of the period.

The twin sanctums were likely intended to represent both Shiva as the cosmic destroyer and his divine consort, reflecting Hoysala theological thought and ritual practice.

Cultural Significance:

Halebidu became a cultural hub under the Hoysalas, with temples serving as centers for religious learning, arts, music, and dance.

The temple reflects a fusion of artistic and architectural techniques: rounded domes, ornate friezes, lathe-turned pillars, and star-shaped platforms.

Sculptors often left signatures and mason’s marks, giving insight into guilds and workshops operating during the 12th century.

Destruction & Preservation:

In the 14th century, Halebidu was invaded by the Delhi Sultanate, leading to significant damage. Many temple towers were destroyed, idols were defaced, and inscriptions were damaged.

Despite the destruction, the main sanctums, mandapas, and the majority of sculptures survived, preserving a detailed picture of Hoysala artistry.

Modern preservation efforts by the Archaeological Survey of India (ASI) have helped retain the temple’s intricate carvings and structural integrity.

Legends & Rituals:

According to local legend, Vishnuvardhana built the temple after a victorious campaign against the Cholas, offering gratitude to Shiva.

The temple was likely used for major religious festivals, including elaborate rituals, dance, and music performances for devotees and the royal court.

Many sculptures depict Yoginis, Apsaras, and other celestial beings, suggesting that the temple also symbolized cosmic balance and spiritual learning.

Significance Today:

Hoysaleswara Temple is a UNESCO-recognized architectural marvel, studied by historians, archaeologists, and artists worldwide.

It serves as a living example of medieval South Indian temple architecture, illustrating the Hoysala dynasty’s influence on art, culture, and politics.
          </p>
        </div>
      </section>

      <section className="temple-blogs">
        <h2>Explore More</h2>
        <ul>
          <li>
            <a
              href="https://www.taleof2backpackers.com/hoysaleswara-temple-halebidu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tale of 2 Backpackers
            </a>
          </li>
          <li>
            <a
              href="https://backpackersnovel.in/2018/07/halebidu-hoysaleswara-temple/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Backpackers Novel
            </a>
          </li>
          <li>
            <a
              href="https://en.wikipedia.org/wiki/Hoysaleswara_Temple"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wikipedia
            </a>
          </li>
        </ul>
      </section>

      <div className="temple-back">
        <button className="gradient-btn" onClick={() => navigate("/")}>
          ← Back to Explore
        </button>
      </div>

      <Footer />
    </div>
    </>
  );
};

export default Hoysaleswara;
