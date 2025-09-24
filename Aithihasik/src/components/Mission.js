import React from "react";
import "./Mission.css";

// Images
import h1 from "../assets/h1.png";
import h2 from "../assets/h2.png";
import g1 from "../assets/g1.png";
import g2 from "../assets/g2.png";
import g3 from "../assets/g3.png";
import g4 from "../assets/g4.png";
import g5 from "../assets/g5.png";
import g6 from "../assets/g6.png"; // new 6th image

const Mission = () => {
  return (
    <section className="mission-section">
      {/* Heading */}
      <div className="mission-heading">
        <img src={h1} alt="heritage left" className="mission-icon" />
        <h2>Our Mission</h2>
        <img src={h2} alt="heritage right" className="mission-icon" />
      </div>

      {/* Mission Statement */}
      <p className="mission-statement">
        At <strong>Ithikosh</strong>, our mission is to preserve and promote India’s hidden heritage using the power of technology. We aim to make lesser-known cultural sites discoverable, engaging, and accessible for everyone.
      </p>

      {/* What is Ithikosh */}
      <div className="what-is">
        <h3>What is Ithikosh?</h3>
        <p>
          Ithikosh is a digital platform that maps ancient temples, monuments, and cultural gems across India. It empowers travelers with authentic information, smart recommendations, and immersive experiences while supporting communities and preserving history.
        </p>
      </div>
    </section>
  );
};

export default Mission;

