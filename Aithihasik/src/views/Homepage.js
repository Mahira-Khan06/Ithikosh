import React from "react";
import bg1 from "../images/Bg1.jpeg";
import HeroSection from "../components/HeroSection"; 
import "./Homepage.css";

const Homepage = () => {
  return (
    <div className="homepage">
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

      {/* Hero Section */}
      <HeroSection />  
    </div>
  );
};

export default Homepage;
