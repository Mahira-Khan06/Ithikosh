import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import Blog5 from "../assets/Thirunandikkara-Cave-Temple.jpg";
import Blog9 from "../images/baijnath.webp";
import Blog11 from "../images/assam-state-museum.webp";
import Blog6 from "../images/national-museum.webp";
import BlogsSection from "../components/BlogSection";
import ExpandableCard from "../components/ExpandableCard";
import "./Homepage.css";

const Homepage = () => {
  useEffect(() => {
    const popup = document.createElement("div");
    popup.id = "chat-popup";
    popup.innerText = "Namaste, welcome to Ithikosh";
    Object.assign(popup.style, {
      position: "fixed",
      bottom: "80px",
      right: "30px",
      backgroundColor: "#f1dfcf",
      color: "#854627",
      padding: "10px 16px",
      borderRadius: "8px",
      fontSize: "14px",
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: "700", // bold
      whiteSpace: "nowrap",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      zIndex: "9999",
      opacity: "0",
      transition: "opacity 1s ease-in-out",
    });

    // Arrow
    const arrow = document.createElement("div");
    Object.assign(arrow.style, {
      width: "0",
      height: "0",
      borderLeft: "6px solid transparent",
      borderRight: "6px solid transparent",
      borderTop: "6px solid #f1dfcf",
      position: "absolute",
      bottom: "-6px",
      right: "12px",
    });
    popup.appendChild(arrow);

    document.body.appendChild(popup);

    // Fade in
    setTimeout(() => {
      popup.style.opacity = "1";
    }, 200);

    // Fade out after 10s
    const timer = setTimeout(() => {
      popup.style.opacity = "0";
      setTimeout(() => document.body.removeChild(popup), 1000);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);


  const navigate = useNavigate();
  const featuredItems = [
    { category: "temple", title: "Brihadeeswarar Temple", siteId: "brihadeeswarar-temple", content: "Chola-era temple in Thanjavur dedicated to Lord Shiva.", src: "https://images.pexels.com/photos/28464755/pexels-photo-28464755.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    {
      category: "temple",
      title: "Madkhera Sun Temple",
      siteId: "madkhera-sun-temple",
      content: "9th century Pratihara-era Sun Temple in Madhya Pradesh, aligned with solar calendar and rich carvings.",
      src: "https://i.postimg.cc/SKTKyQhy/temp-Image-Nu0-JUY.avif?auto=compress&cs=tinysrgb&w=1600"

    },
    { category: "temple", title: "Thirunandikkara Cave Temple", siteId: "thirunandikkara-cave-temple", content: "Ancient 8th–9th century Pallava cave temple in Kanyakumari, historically significant.", src: Blog5 },
    { category: "temple", title: "Sun Temple, Konark", siteId: "sun-temple-konark", content: "11th-century Solanki-era sun temple, a lesser-known architectural gem in Modhera.", src: "https://images.pexels.com/photos/29065084/pexels-photo-29065084.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" },
    { category: "temple", title: "Badrinath Temple", siteId: "badrinath-temple", content: "Famous Char Dham pilgrimage site dedicated to Lord Vishnu in Chamoli district.", src: "https://images.pexels.com/photos/15017640/pexels-photo-15017640.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "temple", title: "Baijnath Temple", siteId: "baijnath-temple", content: "12th-century temple built by Katyuri dynasty in Bageshwar, ancient and historical.", src: Blog9 },
    { category: "temple", title: "Kamakhya Temple", siteId: "kamakhya-temple", content: "Important Shakti Peetha in Guwahati, major Hindu temple of Northeast India.", src: "https://images.pexels.com/photos/31726787/pexels-photo-31726787.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "monument", title: "Qutub Minar", siteId: "qutub-minar", content: "Delhi’s iconic minar built in 1193 AD, symbol of Indo-Islamic architecture.", src: "https://images.pexels.com/photos/13585045/pexels-photo-13585045.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "monument", title: "Humayun's Tomb", siteId: "humayuns-tomb", content: "UNESCO World Heritage site, Mughal-era tomb in Delhi.", src: "https://images.pexels.com/photos/27654620/pexels-photo-27654620.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "monument", title: "Rani ki Vav", siteId: "rani-ki-vav", content: "Famous stepwell in Patan, UNESCO World Heritage Site, architectural marvel of the Solanki dynasty.", src: "https://images.pexels.com/photos/30937105/pexels-photo-30937105.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "fort", title: "Red Fort", siteId: "red-fort", content: "Historic Mughal fort in Delhi, famous for its architecture and history.", src: "https://images.pexels.com/photos/29005685/pexels-photo-29005685.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { category: "museum", title: "Assam State Museum", siteId: "assam-state-museum", content: "Museum in Guwahati showcasing Assam's art, culture, and history.", src: Blog11 },
    { category: "museum", title: "National Museum, Delhi", siteId: "national-museum-delhi", content: "One of India’s largest museums, housing artifacts from all over India.", src: Blog6 }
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
      <section className="blogs-section">
        <div className="heritage-header-container">
          <h1 className="heritage-header">Featured Heritage Sites</h1>
          <p className="heritage-subtext">
            Explore the timeless beauty and cultural legacy of India's heritage.
          </p>
          <button className="discover-btn" onClick={() => navigate("/discover1")}>
            Discover More
          </button>
        </div>
        <div className="carousel-container">
          <BlogsCarousel items={featuredItems} />
        </div>
      </section>
      <BlogsSection />
      <ExpandableCard />

      {/* --- Atmanirbhar Marketplace Section --- */}
      <AtmanirbharMarketplaceSection />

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
