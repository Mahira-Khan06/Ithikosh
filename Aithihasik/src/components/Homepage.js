import React from "react";
import bg1 from "../images/Bg1.png";
import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Hero Image */}
      <img src={bg1} alt="Header" className="header-image" />

      {/* Navbar */}
      <nav className="navbar">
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
    </div>
  );
};

export default Homepage;
