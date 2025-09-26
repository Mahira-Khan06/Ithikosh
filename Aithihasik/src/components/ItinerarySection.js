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
    image:
      "/temple images/padmaswami.jpg",
  },
  {
    id: 3,
    key: "assam",
    title: "Assam Tea & Temples",
    path: "/assam",
    route: "Guwahati → Kaziranga → Majuli",
    price: "₹36,000",
    people: "2–4 people",
    description:
      "Explore tea gardens, Kaziranga’s wildlife.",
    tags: ["Kaziranga Safari", "Kamakhya Temple", "Majuli Island"],
    image:
      "/temple images/assam.jpg",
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
    image:
      "/temple images/uttrakhand.jpg",
  },
];

return (
  <div
  style={{
    backgroundImage: "url('/temple images/bg-map.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "900px",
  }}>
    <br />
    <h1>ITINERARIES</h1>
    <p>-- That beckon every traveller --</p>
    <div class="filter-buttons">
    <button class="btn-region">All regions</button>
    <button class="btn-region">North India</button>
    <button class="btn-region">South India</button>
    <button class="btn-region">Adventure</button>
    <button class="btn-region">Cultural</button>
    </div>
    <div className="new-itinerary-wrapper" >
      <Link to="/new-itinerary">
      <button className="btn-new">New Itinerary</button>
      </Link>
    </div>
    <div className="itinerary-container">
      {itineraries.map((item) => (
        <div key={item.id} className="card">
          <img src={item.image} alt={item.title} />
          <div className="card-header">
            <span className="price">{item.price}</span>
            <span className="people">{item.people}</span>
          </div>
          <h3>{item.title}</h3>
          <p className="route">{item.route}</p>
          <p className="desc">{item.description}</p>
          <div className="tags">
            {item.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
          <div className="buttons">
            <Link to={item.path}>
            <button className="view">View Details</button>
            </Link>
            <Link to={`/customize/${item.key}`}>
            <button className="customize">Customize</button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>  
  );
}


