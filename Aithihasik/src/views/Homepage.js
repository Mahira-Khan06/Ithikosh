import React from "react";
import bg1 from "../images/Bg1.jpeg";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/HomeNavbar";
import Mission from "../components/Mission";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Arts from "../components/Arts";
import IndiaMap from "../components/Map";
import BlogsCarousel from "../components/BlogsCarousel";
import Blog1 from "../images/Blog1.jpg";
import Blog2 from "../images/Blog3.jpg";
import Blog3 from "../images/Blog2.jpg";
import Blog4 from "../images/Blog4.jpeg";
import Blog5 from "../images/Blog6.jpeg";
import Blog6 from "../images/Blog5.jpeg";
import Blog7 from "../images/Blog7.jpeg";
import Blog8 from "../images/Blog8.jpeg";
import Blog9 from "../images/Blog9.jpeg";

import "./Homepage.css";

const Homepage = () => {
  const blogItems = [
    { category: "Heritage", title: "Qutub Minar", content: "Delhi’s iconic minar built in 1193 AD.", src: Blog1 },
    { category: "Culture", title: "Lodhi Garden", content: "Beautiful Mughal-era gardens in Delhi.", src: Blog2 },
    { category: "Nature", title: "Humayun's Tomb", content: "A UNESCO World Heritage site.", src: Blog3 },
    { category: "Temple", title: "Brihadeeswarar Temple", content: "Chola-era temple in Thanjavur dedicated to Lord Shiva.", src: Blog4 },
    { category: "Temple", title: "Gangaikonda Cholapuram Temple", content: "Built by Rajendra Chola I, a masterpiece of Chola architecture.", src: Blog5 },
    { category: "Temple", title: "Airavatesvara Temple", content: "A UNESCO World Heritage site known for intricate sculptures.", src: Blog6 },
    { category: "Heritage", title: "Mahabalipuram Monuments", content: "Rock-cut temples and sculptures from the Pallava dynasty.", src: Blog7 },
    { category: "Temple", title: "Madurai Meenakshi Amman Temple", content: "Historic Dravidian temple dedicated to Goddess Meenakshi.", src: Blog8 },
    { category: "Temple", title: "Ramanathaswamy Temple", content: "One of the twelve Jyotirlinga temples, located in Rameswaram.", src: Blog9 },
  ];

  return (
    <div className="homepage">
      {/* --- Header Image & Navbar --- */}
      <img src={bg1} alt="Header" className="header-image" />
      <div className="header-image-glow"></div>
      <Navbar fixed={false} />
      <HeroSection />

      {/* --- Arts & Culture Section --- */}
      <Arts />

      {/* --- India Map Section --- */}
      <IndiaMap />
      {/* --- Blogs Carousel --- */}
      <BlogsCarousel items={blogItems} />

      {/* --- Mission Section --- */}
      <Mission />

      {/* --- CTA Section --- */}
      <CTA />

      {/* --- Footer --- */}
      <Footer />
    </div>
  );
};

export default Homepage;
