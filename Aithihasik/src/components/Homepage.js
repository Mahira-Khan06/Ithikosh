import React from "react";
import bg1 from "../images/Bg1.jpg";
import bg2 from "../images/Bg2.png";
import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="homepage">

      <div className="hero">
        <img src={bg2} alt="bg-left" className="hero-side left" />
        <img src={bg1} alt="bg-center" className="hero-center" />
        <img src={bg2} alt="bg-right" className="hero-side right" />
      </div>

      <nav className="navbar">
        <div className="logo">Ithihasik</div>
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Destinations</li>
          <li>Tours</li>
          <li>Gallery</li>
          <li>Contact</li>
          <li>Blog</li>
        </ul>
      </nav>

      <div className="body-section"></div>
    </div>
  );
};

export default Homepage;
