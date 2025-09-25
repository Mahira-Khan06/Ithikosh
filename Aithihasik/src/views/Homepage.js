import React from "react";
import bg1 from "../images/Bg1.jpeg";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/HomeNavbar";
import ItinerarySection from "../components/ItinerarySection";
import Mission from "../components/Mission";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Arts from "../components/Arts";
import IndiaMap from "../components/Map";
import BlogsCarousel from "../components/BlogsCarousel";
import AtmanirbharMarketplaceSection from "../components/AtmanirbharMPS"; 

import Blog1 from "../images/Blog1.jpg";
import Blog2 from "../images/Blog3.jpg";
import Blog3 from "../images/Blog2.jpg";
import Blog4 from "../images/Blog4.jpeg";
import Blog5 from "../images/Blog6.jpeg";
import Blog6 from "../images/Blog5.jpeg";
import Blog7 from "../images/Blog7.jpeg";
import Blog8 from "../images/Blog8.jpeg";
import Blog9 from "../images/Blog9.jpeg";
import Blog10 from "../images/Blog10.jpeg";
import Blog11 from "../images/Blog11.jpeg";

import "./Homepage.css";

const Homepage = () => {
  const blogItems = [
    { category: "Heritage", title: "Qutub Minar", content: "Delhi’s iconic minar built in 1193 AD.", src: Blog1 },
    { category: "Culture", title: "Lodhi Garden", content: "Beautiful Mughal-era gardens in Delhi.", src: Blog2 },
    { category: "Nature", title: "Humayun's Tomb", content: "A UNESCO World Heritage site.", src: Blog3 },
    { category: "Temple", title: "Brihadeeswarar Temple", content: "Chola-era temple in Thanjavur dedicated to Lord Shiva.", src: Blog4 },
    { category: "Temple", title: "Thirunandikkara Cave Temple", content: "Ancient 8th–9th century Pallava cave temple in Kanyakumari, lesser-known and historically significant.", src: Blog5 },
    { category: "Monument", title: "Rani ki Vav", content: "Famous stepwell in Patan, UNESCO World Heritage Site and architectural marvel of the Solanki dynasty.", src: Blog6 },
    { category: "Temple", title: "Sun Temple, Modhera", content: "11th-century Solanki-era sun temple, a lesser-known architectural gem in Modhera.", src: Blog7 },
    { category: "Temple", title: "Badrinath Temple", content: "Famous Char Dham pilgrimage site dedicated to Lord Vishnu in Chamoli district.", src: Blog8 },
    { category: "Temple", title: "Baijnath Temple", content: "12th-century temple built by Katyuri dynasty in Bageshwar, lesser-known and ancient.", src: Blog9 },
    { category: "Temple", title: "Kamakhya Temple", content: "Famous Shakti Peetha in Guwahati, one of the most important Hindu temples in Northeast India.", src: Blog10 },
    { category: "Museum", title: "Assam State Museum", content: "Museum in Guwahati showcasing Assam's art, culture, and history.", src: Blog11 }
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

      {/* --- Atmanirbhar Marketplace Section --- */}
      <AtmanirbharMarketplaceSection /> {/* 👈 Added here */}

      {/* --- Itenaries ---*/}
      <ItinerarySection />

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
