import React from "react";
import bg1 from "../images/Bg1.jpeg";
import HeroSection from "../components/HeroSection"; 
import Navbar from "../components/navbar";
import "./Homepage.css";


const Homepage = () => {
  return (
    <div className="homepage">
      <img src={bg1} alt="Header" className="header-image" />
      <Navbar fixed={false} />
      <HeroSection />  
    </div>
  );
};

export default Homepage;
