import React from "react";
import "./ItinerarySection.css";
import { Link } from "react-router-dom";
import { useRef } from "react";

export default function ItinerarySection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  const itineraries = [
    {
      id: 1,
      key: "gujarat",
      title: "Gujarat Heritage & Culture",
      path: "/gujarat",
      route: "Ahmedabad → Somnath → Gir → Dwarka",
      price: "₹38,000",
      people: "2–6 people",
      description: "Experience temples, wildlife, and coastal heritage.",
      tags: ["Gir Safari", "Somnath Temple", "Dwarka"],
      image:"/temple images/Gujarat1.jpg",
    },
    {
      id: 2,
      key: "tamilnadu",
      title: "Tamil Nadu Temple Trail",
      path: "/tamilnadu",
      route: "Chennai → Mahabalipuram → Thanjavur → Madurai",
      price: "₹42,000",
      people: "2–5 people",
      description: "Dive into Dravidian temple architecture and cultural heritage.",
      tags: ["Meenakshi Temple", "Brihadeeswarar", "Mahabalipuram"],
      image: "/temple images/padmaswami.jpg",
    },
    {
      id: 3,
      key: "assam",
      title: "Assam Tea & Temples",
      path: "/assam",
      route: "Guwahati → Kaziranga → Majuli",
      price: "₹36,000",
      people: "2–4 people",
      description: "Explore tea gardens, Kaziranga’s wildlife.",
      tags: ["Kaziranga Safari", "Kamakhya Temple", "Majuli Island"],
      image: "/temple images/assam.jpg",
    },
    {
      id: 4,
      key: "uttarakhand",
      title: "Uttarakhand Himalaya Escape",
      path: "/uttarakhand",
      route: "Rishikesh → Haridwar → Kedarnath → Auli",
      price: "₹40,000",
      people: "2–6 people",
      description: "Blend of spirituality, adventure, and Himalayan landscapes.",
      tags: ["Rishikesh Yoga", "Kedarnath Trek", "Auli Snow"],
      image: "/temple images/uttrakhand.jpg",
    },
  ];

  return (
    <div
      className="itinerary-section"
      style={{
        backgroundImage: "url('/temple images/bg-map.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100%",
        height: "900px",
      }}
    >
      <br />
      <h1 className="itinerary-title">ITINERARIES</h1>
      <p className="itinerary-subtitle">-- That beckon every traveller --</p>

      <div className="itinerary-filter-buttons">
        <button className="itinerary-btn-region">All regions</button>
        <button className="itinerary-btn-region">North India</button>
        <button className="itinerary-btn-region">South India</button>
        <button className="itinerary-btn-region">Adventure</button>
        <button className="itinerary-btn-region">Cultural</button>
      </div>

      <div className="itinerary-new-wrapper">
        <Link to="/new-itinerary">
          <button className="itinerary-btn-new">New Itinerary</button>
        </Link>
      </div>

      <div className="itinerary-container">
        {itineraries.map((item) => (
          <div key={item.id} className="itinerary-card">
            <img src={item.image} alt={item.title} className="itinerary-card-img"/>
            <div className="itinerary-card-header">
              <span className="itinerary-price">{item.price}</span>
              <span className="itinerary-people">{item.people}</span>
            </div>
            <h3 className="itinerary-card-title">{item.title}</h3>
            <p className="itinerary-route">{item.route}</p>
            <p className="itinerary-desc">{item.description}</p>
            <div className="itinerary-tags">
              {item.tags.map((tag, index) => (
                <span key={index} className="itinerary-tag">{tag}</span>
              ))}
            </div>
            <div className="itinerary-buttons">
              <Link to={item.path}>
                <button className="itinerary-view">View Details</button>
              </Link>
              <Link to={`/customize/${item.key}`}>
                <button className="itinerary-customize">Customize</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>  
  );
}
