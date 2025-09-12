import React from "react";
import { useNavigate } from "react-router-dom";
import "./Arts.css";

import A7 from "../images/A7.jpeg";
import A8 from "../images/A8.jpeg";
import A9 from "../images/A9.jpeg";
import A10 from "../images/A10.jpeg";

const artsData = [
  {
    id: 1,
    title: "Madhubani Painting",
    image: A7,
    route: "/arts/madhubani",
  },
  {
    id: 2,
    title: "Mojarto Temple Art",
    image: A8,
    route: "/arts/mojarto",
  },
  {
    id: 3,
    title: "Warli Painting",
    image: A9,
    route: "/arts/warli",
  },
  {
    id: 4,
    title: "Temple Stone Carvings",
    image: A10,
    route: "/arts/stone-carvings",
  },
];

const Arts = () => {
  const navigate = useNavigate();

  return (
    <section className="arts-section">
      <h2 className="arts-title">Arts & Culture</h2>
      <p className="arts-subtitle">
        Explore traditional arts, paintings, and cultural symbolism tied to
        Indian temples.
      </p>

      <div className="arts-grid">
        {artsData.map((art) => (
          <div
            key={art.id}
            className="art-card"
            onClick={() => navigate(art.route)}
          >
            <div className="art-circle">
              <img src={art.image} alt={art.title} className="art-image" />
            </div>
            <h3 className="art-title">{art.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Arts;
